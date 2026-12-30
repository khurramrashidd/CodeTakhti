package com.ibtidaatech.codetakhti;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.URI;
import java.net.URISyntaxException;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;

/**
 * Answers every request for the two private addresses CodeTakhti uses:
 *
 *   https://app.codetakhti.invalid            the workspace (bundled files)
 *   https://ID.preview.codetakhti.invalid     one project's web preview
 *
 * ".invalid" is reserved and never exists on the internet, so nothing here can
 * leave the phone. Each preview has its own origin, which keeps student code,
 * cloned repositories and shared assignments away from the workspace.
 */
final class AssetRouter {
    static final String APP_HOST = "app.codetakhti.invalid";
    static final String APP_ORIGIN = "https://" + APP_HOST;
    static final String PREVIEW_SUFFIX = ".preview.codetakhti.invalid";

    interface Assets {
        InputStream open(String path) throws IOException;
    }

    static final class Reply {
        final int status;
        final String reason;
        final String mime;
        final Map<String, String> headers = new LinkedHashMap<>();
        final InputStream body;

        Reply(int status, String reason, String mime, InputStream body) {
            this.status = status;
            this.reason = reason;
            this.mime = mime;
            this.body = body;
        }
    }

    private static final Map<String, String> TYPES = new HashMap<>();

    static {
        String[] pairs = {
                "html", "text/html", "htm", "text/html", "css", "text/css",
                "js", "text/javascript", "mjs", "text/javascript", "json", "application/json",
                "txt", "text/plain", "md", "text/plain", "csv", "text/csv", "xml", "text/xml",
                "svg", "image/svg+xml", "png", "image/png", "jpg", "image/jpeg", "jpeg", "image/jpeg",
                "gif", "image/gif", "webp", "image/webp", "ico", "image/x-icon", "avif", "image/avif",
                "woff", "font/woff", "woff2", "font/woff2", "ttf", "font/ttf", "otf", "font/otf",
                "mp3", "audio/mpeg", "wav", "audio/wav", "ogg", "audio/ogg", "mp4", "video/mp4",
                "webm", "video/webm", "pdf", "application/pdf", "wasm", "application/wasm",
                "zip", "application/zip"
        };
        for (int i = 0; i < pairs.length; i += 2) {
            TYPES.put(pairs[i], pairs[i + 1]);
        }
    }

    private final Assets assets;
    private final FileStore files;
    private final StdinHub stdin;

    AssetRouter(Assets assets, FileStore files, StdinHub stdin) {
        this.assets = assets;
        this.files = files;
        this.stdin = stdin;
    }

    static boolean handles(String host) {
        return host != null && (host.equals(APP_HOST) || host.endsWith(PREVIEW_SUFFIX));
    }

    static String mimeOf(String path) {
        int dot = path.lastIndexOf('.');
        String ext = dot < 0 ? "" : path.substring(dot + 1).toLowerCase(Locale.ROOT);
        String type = TYPES.get(ext);
        return type == null ? "application/octet-stream" : type;
    }

    Reply route(String url) {
        try {
            URI uri = parseUrl(url);
            String host = uri.getHost();
            String path = uri.getPath() == null ? "/" : uri.getPath();
            if (APP_HOST.equals(host)) {
                return app(path, uri.getQuery());
            }
            if (handles(host)) {
                return preview(host.substring(0, host.length() - PREVIEW_SUFFIX.length()), path);
            }
        } catch (Exception e) {
            return text(400, "Bad Request", "Bad request");
        }
        return text(404, "Not Found", "Not found");
    }

    /** Browsers leave signs such as "|" in the part after "?", which Java refuses. */
    private static URI parseUrl(String url) throws URISyntaxException {
        try {
            return new URI(url);
        } catch (URISyntaxException e) {
            int query = url.indexOf('?');
            if (query < 0) {
                throw e;
            }
            return new URI(url.substring(0, query));
        }
    }

    private Reply app(String path, String query) {
        if (path.equals("/__stdin")) {
            Map<String, String> q = parse(query);
            Reply reply = new Reply(200, "OK", "text/plain", stdin.open(q.get("sid"), q.get("n"), q.get("w")));
            reply.headers.put("Cache-Control", "no-store");
            return reply;
        }
        String name = path.equals("/") ? "/index.html" : path;
        if (name.contains("..")) {
            return text(404, "Not Found", "Not found");
        }
        try {
            Reply reply = new Reply(200, "OK", mimeOf(name), assets.open("www" + name));
            reply.headers.put("Cache-Control", "no-cache");
            if (name.equals("/index.html")) {
                reply.headers.put("Content-Security-Policy",
                        "default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; "
                                + "style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; "
                                + "font-src 'self'; connect-src 'self'; media-src 'self' blob:; "
                                + "worker-src 'self'; frame-src https://*" + PREVIEW_SUFFIX);
            }
            return reply;
        } catch (IOException e) {
            return text(404, "Not Found", "Not found");
        }
    }

    private Reply preview(String project, String path) throws IOException {
        if (!project.matches("[a-z0-9]{1,40}")) {
            return text(404, "Not Found", "Not found");
        }
        if (path.equals("/__ct/hook.js")) {
            Reply hook = new Reply(200, "OK", "text/javascript", assets.open("www/preview-hook.js"));
            hook.headers.put("Cache-Control", "no-store");
            return hook;
        }
        // Prepared copies (with console and loop protection) win over the originals.
        String[] roots = {"preview/" + project, "projects/" + project};
        // A program of the person answers all addresses of its site, except for ready files.
        boolean server = files.resolve("preview/" + project + "/__server").isFile();
        if (server ? !isAsset(path) : isPhpPage(roots, path)) {
            return new Reply(200, "OK", "text/html",
                    new ByteArrayInputStream(PHP_PAGE.getBytes(StandardCharsets.UTF_8)));
        }
        String name = path.endsWith("/") ? path + "index.html" : path;
        for (String root : roots) {
            File base = files.resolve(root);
            File file = files.resolve(root + name);
            if (file.isFile() && file.getPath().startsWith(base.getPath() + File.separator)) {
                Reply reply = new Reply(200, "OK", mimeOf(name), new FileInputStream(file));
                reply.headers.put("Cache-Control", "no-store");
                return reply;
            }
        }
        return text(404, "Not Found", "CodeTakhti preview: \"" + name.substring(1)
                + "\" is not in this project. Check the file name and folder.");
    }

    private static boolean isAsset(String path) {
        return path.startsWith("/__out/") || path.matches(
                "(?i).*\\.(css|m?js|map|png|jpe?g|gif|svg|webp|ico|woff2?|ttf|otf|mp3|wav|ogg|mp4|webm|wasm)");
    }

    /** PHP and Go run in the workspace. Such an address gets this empty page, which asks for its content. */
    private static final String PHP_PAGE = "<!DOCTYPE html><html><head><meta charset=\"utf-8\">"
            + "<script src=\"/__ct/hook.js\" data-php=\"open\"></script></head><body></body></html>";

    private boolean isPhpPage(String[] roots, String path) throws IOException {
        if (path.matches("(?i).*\\.php(/.*)?")) {
            return true;
        }
        if (path.contains("..")) {
            return false;
        }
        for (String root : roots) { // a folder with an index.php
            File folder = files.resolve(root + (path.equals("/") ? "" : path));
            if (new File(folder, "index.php").isFile()) {
                return true;
            }
        }
        return false;
    }

    private static Reply text(int status, String reason, String message) {
        return new Reply(status, reason, "text/plain",
                new ByteArrayInputStream(message.getBytes(StandardCharsets.UTF_8)));
    }

    private static Map<String, String> parse(String query) {
        Map<String, String> out = new HashMap<>();
        if (query != null) {
            for (String part : query.split("&")) {
                int eq = part.indexOf('=');
                if (eq > 0) {
                    out.put(part.substring(0, eq), part.substring(eq + 1));
                }
            }
        }
        return out;
    }
}
