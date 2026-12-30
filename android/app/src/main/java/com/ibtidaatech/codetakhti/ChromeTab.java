package com.ibtidaatech.codetakhti;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.ServiceConnection;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.net.Uri;
import android.os.Binder;
import android.os.Bundle;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.Parcel;
import android.os.RemoteException;

/**
 * Opens an address in Chrome, in a window in front of CodeTakhti (a "Custom Tab").
 *
 * Such a window can be asked to hold on to KeepAliveService. Without that Android would put
 * CodeTakhti to sleep and a page made by PHP or Go would never arrive. Chrome does it only
 * for an app that has opened a session, so this class first asks for one. These are the few
 * calls of the androidx.browser library that are needed, written out.
 */
final class ChromeTab {
    private static final String CHROME = "com.android.chrome";
    private static final String SERVICE = "android.support.customtabs.action.CustomTabsService";
    private static final String DOOR = "android.support.customtabs.ICustomTabsService";
    private static final int NEW_SESSION = IBinder.FIRST_CALL_TRANSACTION + 2;
    private static final String EXTRA = "android.support.customtabs.extra.";
    private static final long WAIT_MS = 1500;

    private final Activity activity;
    private final Handler main = new Handler(Looper.getMainLooper());
    /** Stands for our session. The browser reports what happens in the window here; nothing is needed from it. */
    private final Binder session = new Binder() {
        @Override
        protected boolean onTransact(int code, Parcel data, Parcel reply, int flags) throws RemoteException {
            if (code < IBinder.FIRST_CALL_TRANSACTION || code > IBinder.LAST_CALL_TRANSACTION) {
                return super.onTransact(code, data, reply, flags);
            }
            if (reply != null) {
                reply.writeNoException();
            }
            return true;
        }
    };
    private ServiceConnection line;
    private String browser;
    private boolean known;
    private Uri next;

    ChromeTab(Activity activity) {
        this.activity = activity;
    }

    /** Returns false when this phone has no browser. Runs on the main thread. */
    boolean open(Uri uri) {
        browser = browser == null ? find() : browser;
        if (browser == null) {
            return show(new Intent(Intent.ACTION_VIEW, uri));
        }
        if (known) {
            return launch(uri);
        }
        next = uri;
        connect();
        main.postDelayed(this::launchNext, WAIT_MS); // the window opens even if the browser gives no session
        return true;
    }

    private void launchNext() {
        Uri uri = next;
        next = null;
        if (uri != null) {
            launch(uri);
        }
    }

    private void connect() {
        if (line != null) {
            return;
        }
        ServiceConnection connection = new ServiceConnection() {
            @Override
            public void onServiceConnected(ComponentName name, IBinder service) {
                known = ask(service);
                launchNext();
            }

            @Override
            public void onServiceDisconnected(ComponentName name) {
                known = false;
            }
        };
        try {
            if (activity.bindService(new Intent(SERVICE).setPackage(browser), connection,
                    Context.BIND_AUTO_CREATE | Context.BIND_WAIVE_PRIORITY)) {
                line = connection;
            }
        } catch (SecurityException ignored) {
            // The window still opens, only without a session.
        }
    }

    /** newSession(callback) of the browser. */
    private boolean ask(IBinder service) {
        Parcel data = Parcel.obtain();
        Parcel reply = Parcel.obtain();
        try {
            data.writeInterfaceToken(DOOR);
            data.writeStrongBinder(session);
            boolean done = service.transact(NEW_SESSION, data, reply, 0);
            reply.readException();
            return done && reply.readInt() != 0;
        } catch (RemoteException | RuntimeException e) {
            return false;
        } finally {
            reply.recycle();
            data.recycle();
        }
    }

    private boolean launch(Uri uri) {
        Bundle extras = new Bundle();
        extras.putBinder(EXTRA + "SESSION", known ? session : null);
        Intent intent = new Intent(Intent.ACTION_VIEW, uri).setPackage(browser).putExtras(extras);
        intent.putExtra(EXTRA + "TITLE_VISIBILITY", 1);
        intent.putExtra(EXTRA + "TOOLBAR_COLOR", 0xFF10223F);
        intent.putExtra(EXTRA + "KEEP_ALIVE", new Intent().setClass(activity, KeepAliveService.class));
        return show(intent) || show(new Intent(Intent.ACTION_VIEW, uri));
    }

    private boolean show(Intent intent) {
        try {
            activity.startActivity(intent);
            return true;
        } catch (ActivityNotFoundException e) {
            return false;
        }
    }

    /** Chrome, or else the usual browser of the phone, if it has such windows. */
    private String find() {
        PackageManager packages = activity.getPackageManager();
        Intent web = new Intent(Intent.ACTION_VIEW, Uri.parse("http://localhost"))
                .addCategory(Intent.CATEGORY_BROWSABLE);
        ResolveInfo usual = packages.resolveActivity(web, PackageManager.MATCH_DEFAULT_ONLY);
        String[] names = {CHROME, usual == null || usual.activityInfo == null ? null : usual.activityInfo.packageName};
        for (String name : names) {
            if (name != null && packages.resolveService(new Intent(SERVICE).setPackage(name), 0) != null) {
                return name;
            }
        }
        return null;
    }

    void close() {
        next = null;
        known = false;
        if (line != null) {
            activity.unbindService(line);
            line = null;
        }
    }
}
