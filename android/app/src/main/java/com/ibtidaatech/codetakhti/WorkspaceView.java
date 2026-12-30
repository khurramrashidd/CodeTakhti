package com.ibtidaatech.codetakhti;

import android.annotation.SuppressLint;
import android.content.Context;
import android.content.pm.ApplicationInfo;
import android.graphics.Color;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONObject;

import java.util.UUID;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.RejectedExecutionException;

import io.flutter.plugin.platform.PlatformView;

/** The WebView that shows the workspace, and the bridge it talks through. */
final class WorkspaceView implements PlatformView {
    private final TakhtiActivity activity;
    private final WebView web;
    private final Handler main = new Handler(Looper.getMainLooper());
    private final ExecutorService workers = Executors.newFixedThreadPool(4);
    /**
     * Android exposes a bridge to every frame, including web previews that run
     * student code. Only the workspace page is given this value, and calls
     * without it are ignored.
     */
    private final String pass = UUID.randomUUID().toString();
    private volatile boolean disposed;
    private boolean awake;

    @SuppressLint("SetJavaScriptEnabled")
    WorkspaceView(TakhtiActivity activity) {
        this.activity = activity;
        web = new Web(activity);
        web.setBackgroundColor(Color.TRANSPARENT);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setSupportZoom(false);
        s.setTextZoom(100); // The app has its own text size setting.
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);

        boolean debug = (activity.getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0;
        WebView.setWebContentsDebuggingEnabled(debug);

        web.addJavascriptInterface(new Port(), "CTNative");
        web.setWebViewClient(new Client());
        web.setWebChromeClient(new Chrome());
        web.loadUrl(AssetRouter.APP_ORIGIN + "/");
    }

    /**
     * A web view that is not seen gets slow timers and may be paused. While Chrome shows a
     * page that is made here (PHP or Go), this one keeps working as if it were seen.
     */
    private final class Web extends WebView {
        Web(Context context) {
            super(context);
        }

        @Override
        protected void onWindowVisibilityChanged(int visibility) {
            super.onWindowVisibilityChanged(awake ? View.VISIBLE : visibility);
        }
    }

    void keepAwake(boolean on) {
        awake = on;
    }

    @Override
    public View getView() {
        return web;
    }

    @Override
    public void dispose() {
        if (disposed) {
            return;
        }
        disposed = true;
        workers.shutdown();
        activity.viewDisposed(this);
        web.removeJavascriptInterface("CTNative");
        web.stopLoading();
        web.destroy();
    }

    void eval(String script, ValueCallback<String> callback) {
        if (disposed) {
            callback.onReceiveValue("null");
            return;
        }
        web.evaluateJavascript(script, callback);
    }

    private void reply(int id, boolean ok, Object value) {
        String json;
        if (value == null || value == JSONObject.NULL) {
            json = "null";
        } else if (value instanceof String) {
            json = JSONObject.quote((String) value);
        } else {
            json = value.toString();
        }
        String script = "window.__ct.reply(" + id + "," + ok + "," + json + ")";
        main.post(() -> {
            if (!disposed) {
                web.evaluateJavascript(script, null);
            }
        });
    }

    private final class Port {
        @JavascriptInterface
        public void post(String givenPass, int id, String method, String args) {
            if (!pass.equals(givenPass)) {
                return;
            }
            try {
                workers.execute(() -> run(id, method, args));
            } catch (RejectedExecutionException ignored) {
                // The view is closing.
            }
        }

        private void run(int id, String method, String args) {
            try {
                JSONObject a = new JSONObject(args);
                Object value = activity.core().call(method, a);
                if (value != Core.NOT_HANDLED) {
                    reply(id, true, value);
                    return;
                }
                activity.androidCall(method, a, new TakhtiActivity.Reply() {
                    @Override
                    public void ok(Object result) {
                        reply(id, true, result);
                    }

                    @Override
                    public void fail(String message) {
                        reply(id, false, message);
                    }
                });
            } catch (OutOfMemoryError e) {
                reply(id, false, "This file is too large for this phone");
            } catch (Exception e) {
                String message = e.getMessage();
                reply(id, false, message == null ? e.getClass().getSimpleName() : message);
            }
        }
    }

    private final class Client extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            return activity.intercept(request);
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            if (!request.isForMainFrame()) {
                return false;
            }
            if (AssetRouter.APP_HOST.equals(uri.getHost())) {
                return false;
            }
            activity.openOutside(uri);
            return true;
        }

        @Override
        public void onPageFinished(WebView view, String url) {
            if (url != null && url.startsWith(AssetRouter.APP_ORIGIN + "/")) {
                view.evaluateJavascript("window.__ctPass=" + JSONObject.quote(pass)
                        + ";window.__ctStart&&window.__ctStart()", null);
            }
        }

        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            activity.tellShell("gone", null);
            return true;
        }
    }

    private final class Chrome extends WebChromeClient {
        @Override
        public void onPermissionRequest(PermissionRequest request) {
            main.post(() -> activity.askCamera(request));
        }

        @Override
        public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback,
                                         FileChooserParams params) {
            return activity.chooseWebFile(callback, params);
        }
    }
}
