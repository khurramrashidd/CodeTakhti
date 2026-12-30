package com.ibtidaatech.codetakhti;

import android.Manifest;
import android.app.Activity;
import android.app.ActivityManager;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.provider.OpenableColumns;
import android.util.Base64;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.UUID;

import io.flutter.embedding.android.FlutterActivity;
import io.flutter.embedding.engine.FlutterEngine;
import io.flutter.plugin.common.MethodChannel;
import io.flutter.plugin.common.StandardMessageCodec;
import io.flutter.plugin.platform.PlatformView;
import io.flutter.plugin.platform.PlatformViewFactory;

/**
 * Android side of CodeTakhti: creates the workspace view and performs the
 * things only an Activity can do (pick, save, share, print, camera permission).
 */
public class TakhtiActivity extends FlutterActivity {
    private static final int REQUEST_PICK = 7101;
    private static final int REQUEST_SAVE = 7102;
    private static final int REQUEST_WEB_FILE = 7103;
    private static final int REQUEST_CAMERA = 7104;
    private static final long MAX_PICK_BYTES = 60L * 1024 * 1024;

    /** Finishes one workspace call. Exactly one of the two methods is used. */
    interface Reply {
        void ok(Object value);

        void fail(String message);
    }

    private MethodChannel shell;
    private Core core;
    private AssetRouter router;
    private WorkspaceView workspace;
    private WebView printView;
    private ChromeTab chrome;

    private Reply pickReply;
    private Reply saveReply;
    private byte[] saveData;
    private ValueCallback<Uri[]> webFileReply;
    private PermissionRequest cameraRequest;

    @Override
    public void configureFlutterEngine(FlutterEngine engine) {
        super.configureFlutterEngine(engine);
        try {
            FileStore files = new FileStore(new File(getFilesDir(), "takhti"));
            core = new Core(files, new StdinHub(), new SecretBox(getApplicationContext()),
                    new Core.Base64() {
                        @Override
                        public String encode(byte[] data) {
                            return Base64.encodeToString(data, Base64.NO_WRAP);
                        }

                        @Override
                        public byte[] decode(String text) {
                            return Base64.decode(text, Base64.DEFAULT);
                        }
                    });
        } catch (IOException e) {
            throw new IllegalStateException("CodeTakhti storage is not available", e);
        }
        router = new AssetRouter(path -> getAssets().open(path), core.files, core.stdin);
        core.site.workspace = request -> runOnUiThread(() -> {
            if (workspace != null) {
                workspace.eval("window.__ct.visit(" + request + ")", value -> { });
            }
        });

        shell = new MethodChannel(engine.getDartExecutor().getBinaryMessenger(), "codetakhti/shell");
        UpdateLock updates = new UpdateLock(this);
        shell.setMethodCallHandler((call, result) -> {
            if (call.method.equals("checkUpdate")) {
                updates.check(result::success);
                return;
            }
            if (call.method.equals("startUpdate")) {
                updates.start();
                result.success(true);
                return;
            }
            if (workspace == null) {
                result.success(false);
                return;
            }
            switch (call.method) {
                case "back":
                    workspace.eval("window.__ct?window.__ct.back():false",
                            value -> result.success("true".equals(value)));
                    break;
                case "flush":
                    workspace.eval("window.__ct&&window.__ct.flush()", value -> result.success(true));
                    break;
                default:
                    result.notImplemented();
            }
        });

        engine.getPlatformViewsController().getRegistry().registerViewFactory("codetakhti/workspace",
                new PlatformViewFactory(StandardMessageCodec.INSTANCE) {
                    @Override
                    public PlatformView create(Context context, int viewId, Object args) {
                        workspace = new WorkspaceView(TakhtiActivity.this);
                        return workspace;
                    }
                });
    }

    Core core() {
        return core;
    }

    void viewDisposed(WorkspaceView view) {
        if (workspace == view) {
            workspace = null;
            core.site.stop();
        }
    }

    @Override
    protected void onDestroy() {
        if (core != null) {
            core.site.stop();
        }
        if (chrome != null) {
            chrome.close();
        }
        super.onDestroy();
    }

    void tellShell(String method, Object argument) {
        runOnUiThread(() -> {
            if (shell != null) {
                shell.invokeMethod(method, argument);
            }
        });
    }

    /** Serves our two private addresses. Everything else goes to the internet as usual. */
    WebResourceResponse intercept(WebResourceRequest request) {
        if (!AssetRouter.handles(request.getUrl().getHost())) {
            return null;
        }
        AssetRouter.Reply r = router.route(request.getUrl().toString());
        String charset = r.mime.startsWith("text/") || r.mime.contains("json") ? "utf-8" : null;
        return new WebResourceResponse(r.mime, charset, r.status, r.reason, r.headers, r.body);
    }

    void openOutside(Uri uri) {
        String scheme = uri.getScheme();
        if (!"https".equals(scheme) && !"http".equals(scheme) && !"mailto".equals(scheme)) {
            return;
        }
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, uri));
        } catch (ActivityNotFoundException ignored) {
            // No browser or mail app on this phone.
        }
    }

    /** Called on a background thread. */
    void androidCall(String method, JSONObject a, Reply reply) throws IOException, JSONException {
        switch (method) {
            case "app.info":
                reply.ok(info());
                break;
            case "app.ready":
                tellShell("ready", null);
                reply.ok(true);
                break;
            case "app.theme":
                tellShell("theme", a.optBoolean("dark"));
                reply.ok(true);
                break;
            case "app.openUrl": {
                Uri uri = Uri.parse(a.getString("url"));
                runOnUiThread(() -> openOutside(uri));
                reply.ok(true);
                break;
            }
            case "site.open": {
                Uri uri = Uri.parse(a.getString("url"));
                boolean awake = a.optBoolean("awake");
                runOnUiThread(() -> {
                    if (workspace != null) {
                        workspace.keepAwake(awake);
                    }
                    chrome = chrome == null ? new ChromeTab(this) : chrome;
                    if (chrome.open(uri)) {
                        reply.ok(true);
                    } else {
                        reply.fail("No browser was found on this phone");
                    }
                });
                break;
            }
            case "site.end":
                core.site.stop();
                runOnUiThread(() -> {
                    if (workspace != null) {
                        workspace.keepAwake(false);
                    }
                    if (chrome != null) {
                        chrome.close();
                    }
                    reply.ok(true);
                });
                break;
            case "clip.set": {
                String text = a.getString("text");
                runOnUiThread(() -> {
                    ClipboardManager board = (ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
                    board.setPrimaryClip(ClipData.newPlainText("CodeTakhti", text));
                    reply.ok(true);
                });
                break;
            }
            case "clip.get":
                runOnUiThread(() -> {
                    ClipboardManager board = (ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
                    ClipData clip = board.getPrimaryClip();
                    CharSequence text = clip == null || clip.getItemCount() == 0
                            ? "" : clip.getItemAt(0).coerceToText(this);
                    reply.ok(text == null ? "" : text.toString());
                });
                break;
            case "file.pick":
                runOnUiThread(() -> pick(reply));
                break;
            case "file.save": {
                byte[] data = Base64.decode(a.getString("data"), Base64.DEFAULT);
                String name = a.getString("name");
                String mime = a.optString("mime", "application/octet-stream");
                runOnUiThread(() -> save(name, mime, data, reply));
                break;
            }
            case "file.share": {
                byte[] data = Base64.decode(a.getString("data"), Base64.DEFAULT);
                Uri uri = writeShare(a.getString("name"), data);
                String mime = a.optString("mime", "application/octet-stream");
                runOnUiThread(() -> share(uri, mime, reply));
                break;
            }
            case "print": {
                String html = a.getString("html");
                String name = a.optString("name", "CodeTakhti");
                int margin = a.optInt("margin", 0);
                runOnUiThread(() -> print(html, name, margin, reply));
                break;
            }
            default:
                reply.fail("Unknown call: " + method);
        }
    }

    private JSONObject info() throws JSONException {
        JSONObject out = new JSONObject();
        try {
            PackageInfo p = getPackageManager().getPackageInfo(getPackageName(), 0);
            out.put("version", p.versionName);
            out.put("build", Build.VERSION.SDK_INT >= 28 ? p.getLongVersionCode() : oldCode(p));
        } catch (PackageManager.NameNotFoundException e) {
            out.put("version", "");
        }
        ActivityManager.MemoryInfo memory = new ActivityManager.MemoryInfo();
        ActivityManager manager = (ActivityManager) getSystemService(ACTIVITY_SERVICE);
        manager.getMemoryInfo(memory);
        out.put("ramMb", memory.totalMem / (1024 * 1024));
        out.put("lowRam", manager.isLowRamDevice());
        out.put("sdk", Build.VERSION.SDK_INT);
        out.put("device", Build.MODEL);
        if (Build.VERSION.SDK_INT >= 26) {
            PackageInfo web = WebView.getCurrentWebViewPackage();
            out.put("webview", web == null ? "" : web.versionName);
        }
        return out;
    }

    @SuppressWarnings("deprecation")
    private static long oldCode(PackageInfo p) {
        return p.versionCode;
    }

    // ---- pick, save, share, print ------------------------------------------------

    private void pick(Reply reply) {
        if (pickReply != null) {
            pickReply.ok(JSONObject.NULL);
        }
        pickReply = reply;
        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT)
                .addCategory(Intent.CATEGORY_OPENABLE)
                .setType("*/*");
        start(intent, REQUEST_PICK);
    }

    private void save(String name, String mime, byte[] data, Reply reply) {
        if (saveReply != null) {
            saveReply.ok(false);
        }
        saveReply = reply;
        saveData = data;
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT)
                .addCategory(Intent.CATEGORY_OPENABLE)
                .setType(mime)
                .putExtra(Intent.EXTRA_TITLE, name);
        start(intent, REQUEST_SAVE);
    }

    private void start(Intent intent, int request) {
        try {
            startActivityForResult(intent, request);
        } catch (ActivityNotFoundException e) {
            onActivityResult(request, Activity.RESULT_CANCELED, null);
        }
    }

    private Uri writeShare(String name, byte[] data) throws IOException {
        File root = ShareProvider.folder(this);
        deleteOld(root);
        File dir = new File(root, UUID.randomUUID().toString());
        if (!dir.mkdirs()) {
            throw new IOException("Cannot prepare the file");
        }
        File file = new File(dir, name.replaceAll("[^\\p{L}\\p{M}\\p{N}._ -]", "_"));
        try (FileOutputStream out = new FileOutputStream(file)) {
            out.write(data);
        }
        return ShareProvider.uriFor(this, file);
    }

    private static void deleteOld(File root) {
        long limit = System.currentTimeMillis() - 60L * 60 * 1000;
        File[] dirs = root.listFiles();
        if (dirs == null) {
            return;
        }
        for (File dir : dirs) {
            if (dir.lastModified() < limit) {
                File[] files = dir.listFiles();
                if (files != null) {
                    for (File file : files) {
                        //noinspection ResultOfMethodCallIgnored
                        file.delete();
                    }
                }
                //noinspection ResultOfMethodCallIgnored
                dir.delete();
            }
        }
    }

    private void share(Uri uri, String mime, Reply reply) {
        Intent send = new Intent(Intent.ACTION_SEND)
                .setType(mime)
                .putExtra(Intent.EXTRA_STREAM, uri)
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        send.setClipData(ClipData.newRawUri("", uri));
        startActivity(Intent.createChooser(send, null)
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION));
        reply.ok(true);
    }

    /** Opens Android's print screen, where "Save as PDF" is always available. */
    private void print(String html, String name, int marginMm, Reply reply) {
        WebView view = new WebView(this);
        view.getSettings().setJavaScriptEnabled(false);
        view.setWebViewClient(new WebViewClient() {
            private boolean started;

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest request) {
                return intercept(request);
            }

            @Override
            public void onPageFinished(WebView v, String url) {
                if (started) {
                    return;
                }
                started = true;
                PrintManager manager = (PrintManager) getSystemService(PRINT_SERVICE);
                int mils = Math.round(marginMm * 1000 / 25.4f);
                manager.print(name, v.createPrintDocumentAdapter(name),
                        new PrintAttributes.Builder()
                                .setMediaSize(PrintAttributes.MediaSize.ISO_A4)
                                .setMinMargins(new PrintAttributes.Margins(mils, mils, mils, mils))
                                .build());
                reply.ok(true);
            }
        });
        printView = view; // Must stay referenced until the print screen has read it.
        view.loadDataWithBaseURL(AssetRouter.APP_ORIGIN + "/", html, "text/html", "utf-8", null);
    }

    // ---- file chooser and camera for the WebView -----------------------------------

    boolean chooseWebFile(ValueCallback<Uri[]> callback, WebChromeClient.FileChooserParams params) {
        if (webFileReply != null) {
            webFileReply.onReceiveValue(null);
        }
        webFileReply = callback;
        start(params.createIntent(), REQUEST_WEB_FILE);
        return true;
    }

    void askCamera(PermissionRequest request) {
        String host = request.getOrigin() == null ? null : request.getOrigin().getHost();
        boolean video = false;
        for (String resource : request.getResources()) {
            video |= PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(resource);
        }
        // Only CodeTakhti's own QR scanner may use the camera, never a preview.
        if (!video || !AssetRouter.APP_HOST.equals(host)) {
            request.deny();
            return;
        }
        if (checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED) {
            request.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE});
            return;
        }
        if (cameraRequest != null) {
            cameraRequest.deny();
        }
        cameraRequest = request;
        requestPermissions(new String[]{Manifest.permission.CAMERA}, REQUEST_CAMERA);
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(code, permissions, results);
        if (code != REQUEST_CAMERA || cameraRequest == null) {
            return;
        }
        if (results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED) {
            cameraRequest.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE});
        } else {
            cameraRequest.deny();
        }
        cameraRequest = null;
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        Uri uri = result == Activity.RESULT_OK && data != null ? data.getData() : null;
        switch (request) {
            case REQUEST_PICK: {
                Reply reply = pickReply;
                pickReply = null;
                if (reply != null) {
                    new Thread(() -> readPicked(uri, reply)).start();
                }
                return;
            }
            case REQUEST_SAVE: {
                Reply reply = saveReply;
                byte[] bytes = saveData;
                saveReply = null;
                saveData = null;
                if (reply != null) {
                    new Thread(() -> writeSaved(uri, bytes, reply)).start();
                }
                return;
            }
            case REQUEST_WEB_FILE:
                if (webFileReply != null) {
                    webFileReply.onReceiveValue(
                            WebChromeClient.FileChooserParams.parseResult(result, data));
                    webFileReply = null;
                }
                return;
            case UpdateLock.REQUEST_UPDATE:
                return; // Finished or cancelled: the lock screen checks again when it is shown.
            default:
                super.onActivityResult(request, result, data);
        }
    }

    private void readPicked(Uri uri, Reply reply) {
        if (uri == null) {
            reply.ok(JSONObject.NULL);
            return;
        }
        try (InputStream in = getContentResolver().openInputStream(uri)) {
            if (in == null) {
                throw new IOException("This file cannot be opened");
            }
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            FileStore.pipe(in, out, MAX_PICK_BYTES);
            String name = "file";
            try (Cursor c = getContentResolver().query(uri,
                    new String[]{OpenableColumns.DISPLAY_NAME}, null, null, null)) {
                if (c != null && c.moveToFirst() && c.getString(0) != null) {
                    name = c.getString(0);
                }
            }
            reply.ok(new JSONObject().put("name", name)
                    .put("data", Base64.encodeToString(out.toByteArray(), Base64.NO_WRAP)));
        } catch (IOException | JSONException | RuntimeException e) {
            reply.fail("This file could not be read: " + e.getMessage());
        }
    }

    private void writeSaved(Uri uri, byte[] bytes, Reply reply) {
        if (uri == null) {
            reply.ok(false);
            return;
        }
        try (OutputStream out = getContentResolver().openOutputStream(uri, "wt")) {
            if (out == null) {
                throw new IOException("This place is not writable");
            }
            out.write(bytes);
            reply.ok(true);
        } catch (IOException | RuntimeException e) {
            reply.fail("The file could not be saved: " + e.getMessage());
        }
    }
}
