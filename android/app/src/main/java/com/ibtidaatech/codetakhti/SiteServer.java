package com.ibtidaatech.codetakhti;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.RejectedExecutionException;
import java.util.concurrent.SynchronousQueue;
import java.util.concurrent.ThreadPoolExecutor;
import java.util.concurrent.TimeUnit;

/**
 * "Open in Chrome": shows one project to the browser of this phone.
 *
 * The server listens on 127.0.0.1, which no other device can reach. The address
 * carries a secret code (notes-k3f9x2a7qd.localhost), and a request for any other
 * name is refused, so other apps and websites on this phone cannot read the
 * project either. The server stops when the project is closed.
 *
 * Ready files are read from the project folder. PHP pages and programs that are
 * web servers themselves run in the workspace: it gets the request through
 * Workspace.visit() and gives the answer back with answer().
 */
final class SiteServer {
    interface Workspace {
        void visit(String request);
    }

    /** What the project is: ready files, files with PHP pages, a program that answers itself, or only a made page. */
    static final String FILES = "files";
    static final String PHP = "php";
    static final String PROGRAM = "program";
    static final String PAGE = "page";

    private static final int USUAL_PORT = 47830;
    private static final int MAX_HEAD = 64 * 1024;
    private static final int MAX_BODY = 40 * 1024 * 1024;
    private static final long ANSWER_MS = 60000;
    private static final long PING_MS = 15000;
    private static final String LIVE = "<script src=\"/__ct/live.js\"></script>";
    private static final String LIVE_JS = "new EventSource('/__ct/live').onmessage=function(){location.reload()};";

    volatile Workspace workspace;
    private final FileStore files;
    private final Core.Base64 base64;
    private Run run;

    SiteServer(FileStore files, Core.Base64 base64) {
        this.files = files;
        this.base64 = base64;
    }

    /** Starts the server, or keeps the one that already shows this project. Returns the address without a path. */
    synchronized String start(String project, String name, String kind) throws IOException {
        if (!project.matches("[a-z0-9]{1,40}") || !name.matches("[a-z0-9-]{8,50}")
                || !kind.matches("files|php|program|page")) {
            throw new IOException("Bad project");
        }
        if (run != null && run.project.equals(project) && run.name.equals(name)) {
            run.kind = kind;
            run.changed();
        } else {
            stop();
            run = new Run(project, name, kind, listen());
        }
        return "http://" + run.host;
    }

    synchronized void stop() {
        if (run != null) {
            run.close();
            run = null;
        }
    }

    /** A file was saved: open pages load again. */
    synchronized void changed() {
        if (run != null) {
            run.changed();
        }
    }

    /** What the workspace answers to a visit. */
    synchronized void answer(JSONObject answer) throws JSONException {
        if (run != null) {
            run.answer(answer.getString("id"), answer);
        }
    }

    /** The usual port keeps the address the same, so a page finds what it stored in the browser. */
    private static ServerSocket listen() throws IOException {
        InetAddress phone = InetAddress.getByName("127.0.0.1");
        for (int port = USUAL_PORT; port < USUAL_PORT + 5; port++) {
            try {
                return new ServerSocket(port, 50, phone);
            } catch (IOException taken) {
                // Another program uses this port.
            }
        }
        return new ServerSocket(0, 50, phone);
    }

    private static final class Request {
        String method;
        /** As the browser sent it, with the part after "?". */
        String target;
        /** Decoded, without the part after "?". */
        String path;
        final List<String[]> headers = new ArrayList<>();
        byte[] body = new byte[0];

        String header(String name) {
            for (String[] h : headers) {
                if (h[0].equalsIgnoreCase(name)) {
                    return h[1];
                }
            }
            return null;
        }
    }

    private static final class Refused extends Exception {
        private static final long serialVersionUID = 1;
        final int status;

        Refused(int status, String message) {
            super(message);
            this.status = status;
        }
    }

    private final class Run {
        final String project;
        final String name;
        final String host;
        volatile String kind;
        private final ServerSocket door;
        private final ThreadPoolExecutor workers = new ThreadPoolExecutor(0, 48, 20, TimeUnit.SECONDS,
                new SynchronousQueue<>());
        private final Map<String, JSONObject> answers = new HashMap<>();
        private final Object news = new Object();
        private int version;
        private int visits;
        private volatile boolean closed;

        Run(String project, String name, String kind, ServerSocket door) {
            this.project = project;
            this.name = name;
            this.kind = kind;
            this.door = door;
            this.host = name + ".localhost:" + door.getLocalPort();
            Thread thread = new Thread(this::listen, "site");
            thread.setDaemon(true);
            thread.start();
        }

        private void listen() {
            while (!closed) {
                try {
                    Socket socket = door.accept();
                    try {
                        workers.execute(() -> serve(socket));
                    } catch (RejectedExecutionException full) {
                        socket.close();
                    }
                } catch (IOException e) {
                    if (closed || door.isClosed()) {
                        return;
                    }
                }
            }
        }

        void close() {
            closed = true;
            try {
                door.close();
            } catch (IOException ignored) {
                // Closed already.
            }
            changed();
            synchronized (answers) {
                answers.notifyAll();
            }
            workers.shutdownNow();
        }

        void changed() {
            synchronized (news) {
                version++;
                news.notifyAll();
            }
        }

        void answer(String id, JSONObject answer) {
            synchronized (answers) {
                if (answers.containsKey(id)) {
                    answers.put(id, answer);
                    answers.notifyAll();
                }
            }
        }

        private void serve(Socket socket) {
            try (Socket s = socket) {
                s.setSoTimeout(15000);
                s.setTcpNoDelay(true);
                OutputStream out = s.getOutputStream();
                Request q = null;
                try {
                    q = read(new BufferedInputStream(s.getInputStream()));
                    if (q == null) {
                        return;
                    }
                    if (!host.equalsIgnoreCase(q.header("Host"))) {
                        throw new Refused(403, "This address is private.");
                    }
                    handle(q, out);
                } catch (Refused e) {
                    page(out, q, e.status, e.getMessage());
                }
                out.flush();
            } catch (IOException | InterruptedException | JSONException ignored) {
                // The browser went away, or the project was closed.
            }
        }

        private void handle(Request q, OutputStream out)
                throws IOException, InterruptedException, JSONException, Refused {
            if (q.path.equals("/__ct/live")) {
                live(out);
                return;
            }
            if (q.path.equals("/__ct/live.js")) {
                byte[] js = LIVE_JS.getBytes(StandardCharsets.UTF_8);
                head(out, 200, "text/javascript", js.length, null);
                out.write(js);
                return;
            }
            if (kind.equals(PROGRAM)) {
                JSONObject a = ask(q);
                File file = a.optInt("status") == 404 && isPlain(q) ? find(q.path) : null;
                if (file != null && file.isFile()) { // the preview shows such a picture or style too
                    send(q, out, file);
                } else {
                    write(q, out, a);
                }
                return;
            }
            File file = find(q.path);
            if (file != null && file.isDirectory()) {
                if (!q.path.endsWith("/")) {
                    int query = q.target.indexOf('?');
                    head(out, 301, "text/plain", 0, "Location: " + (query < 0 ? q.target + "/"
                            : q.target.substring(0, query) + "/" + q.target.substring(query)) + "\r\n");
                    return;
                }
                boolean php = kind.equals(PHP) && new File(file, "index.php").isFile();
                file = php ? new File(file, "index.php") : new File(file, "index.html");
            }
            if (kind.equals(PHP) && (q.path.matches("(?i).*\\.php(/.*)?")
                    || file != null && file.getName().equals("index.php"))) {
                write(q, out, ask(q));
                return;
            }
            if (file == null || !file.isFile()) {
                throw new Refused(404, "\"" + q.path.substring(1) + "\" is not in this project.");
            }
            if (!isPlain(q)) {
                throw new Refused(405, "A ready page cannot receive a form. That needs a program on a server, "
                        + "for example in PHP or Go.");
            }
            send(q, out, file);
        }

        private boolean isPlain(Request q) {
            return q.method.equals("GET") || q.method.equals("HEAD");
        }

        /** A file or folder of the project, or null. Prepared copies win over the originals. */
        private File find(String path) throws IOException {
            for (String part : path.split("/")) {
                if (part.startsWith(".")) { // also ".."
                    return null;
                }
            }
            String[] roots = kind.equals(PAGE) ? new String[]{"chrome/" + project}
                    : new String[]{"chrome/" + project, "projects/" + project};
            File folder = null;
            for (String root : roots) {
                File base = files.resolve(root);
                File file = files.resolve(root + path);
                if (!file.equals(base) && !file.getPath().startsWith(base.getPath() + File.separator)) {
                    return null;
                }
                if (file.isFile()) {
                    return file;
                }
                if (file.isDirectory() && (folder == null || hasIndex(file))) {
                    folder = file;
                }
            }
            return folder;
        }

        private boolean hasIndex(File folder) {
            return new File(folder, "index.html").isFile()
                    || kind.equals(PHP) && new File(folder, "index.php").isFile();
        }

        private void send(Request q, OutputStream out, File file) throws IOException {
            String mime = AssetRouter.mimeOf(file.getName());
            boolean html = mime.equals("text/html");
            byte[] tail = html ? LIVE.getBytes(StandardCharsets.UTF_8) : new byte[0];
            long size = file.length();
            long from = 0;
            long to = size - 1;
            String range = html ? null : q.header("Range"); // sound and video are read in pieces
            if (range != null && range.matches("bytes=\\d{1,15}-\\d{0,15}")) {
                String[] ends = range.substring(6).split("-");
                from = Long.parseLong(ends[0]);
                to = ends.length > 1 ? Math.min(to, Long.parseLong(ends[1])) : to;
                if (from >= size || to < from) {
                    head(out, 416, "text/plain", 0, "Content-Range: bytes */" + size + "\r\n");
                    return;
                }
                head(out, 206, mime, to - from + 1, "Content-Range: bytes " + from + "-" + to + "/" + size + "\r\n");
            } else {
                head(out, 200, mime, size + tail.length, html ? null : "Accept-Ranges: bytes\r\n");
            }
            if (q.method.equals("HEAD")) {
                return;
            }
            try (InputStream in = new FileInputStream(file)) {
                long skip = from;
                while (skip > 0) {
                    long n = in.skip(skip);
                    if (n <= 0) {
                        return;
                    }
                    skip -= n;
                }
                byte[] part = new byte[32768];
                long left = to - from + 1;
                while (left > 0) {
                    int n = in.read(part, 0, (int) Math.min(part.length, left));
                    if (n < 0) {
                        return;
                    }
                    out.write(part, 0, n);
                    left -= n;
                }
            }
            out.write(tail);
        }

        /** Hands the request to the workspace and waits for its answer. */
        private JSONObject ask(Request q) throws JSONException, InterruptedException, Refused {
            Workspace target = workspace;
            JSONArray headers = new JSONArray();
            for (String[] h : q.headers) {
                headers.put(new JSONArray().put(h[0]).put(h[1]));
            }
            String id;
            synchronized (answers) {
                id = "v" + ++visits;
                answers.put(id, null);
            }
            if (target != null) {
                target.visit(new JSONObject().put("id", id).put("method", q.method).put("url", "http://" + host + q.target)
                        .put("headers", headers).put("body", base64.encode(q.body)).toString());
            }
            synchronized (answers) {
                long end = System.currentTimeMillis() + ANSWER_MS;
                try {
                    while (!closed && answers.get(id) == null) {
                        long left = end - System.currentTimeMillis();
                        if (left <= 0 || target == null) {
                            throw new Refused(504, "CodeTakhti did not answer in time. Open the app and look at the program.");
                        }
                        answers.wait(left);
                    }
                    if (closed) {
                        throw new Refused(503, "The project was closed in CodeTakhti.");
                    }
                    return answers.get(id);
                } finally {
                    answers.remove(id);
                }
            }
        }

        private void write(Request q, OutputStream out, JSONObject a) throws IOException, JSONException {
            byte[] body = base64.decode(a.optString("body"));
            StringBuilder more = new StringBuilder();
            String type = null;
            boolean cache = false;
            JSONArray headers = a.optJSONArray("headers");
            for (int i = 0; headers != null && i < headers.length(); i++) {
                String key = headers.getJSONArray(i).getString(0);
                String value = headers.getJSONArray(i).getString(1);
                if (key.equalsIgnoreCase("Content-Type")) {
                    type = value;
                } else if (key.matches("[\\w-]+")
                        && !key.matches("(?i)content-length|connection|transfer-encoding|status|keep-alive")) {
                    cache |= key.equalsIgnoreCase("Cache-Control");
                    more.append(key).append(": ").append(value.replaceAll("[\\r\\n]", " ")).append("\r\n");
                }
            }
            int status = a.optInt("status", 200);
            boolean live = status == 200 && q.method.equals("GET") && type != null
                    && type.toLowerCase(Locale.ROOT).startsWith("text/html")
                    && !more.toString().toLowerCase(Locale.ROOT).contains("content-security-policy")
                    && !more.toString().toLowerCase(Locale.ROOT).contains("content-encoding")
                    && q.header("X-Requested-With") == null && "document".equals(q.header("Sec-Fetch-Dest"));
            byte[] tail = live ? LIVE.getBytes(StandardCharsets.UTF_8) : new byte[0];
            boolean none = status == 204 || status == 304;
            line(out, status, type, none ? -1 : body.length + tail.length, more.toString(), !cache);
            if (!none && !q.method.equals("HEAD")) {
                out.write(body);
                out.write(tail);
            }
        }

        /** Stays open and tells the page when the project was saved. */
        private void live(OutputStream out) throws IOException, InterruptedException {
            head(out, 200, "text/event-stream", -1, null);
            int seen;
            synchronized (news) {
                seen = version;
            }
            while (!closed) {
                out.write(":\n\n".getBytes(StandardCharsets.UTF_8));
                out.flush();
                boolean fresh;
                synchronized (news) {
                    if (version == seen) {
                        news.wait(PING_MS);
                    }
                    fresh = version != seen;
                    seen = version;
                }
                if (fresh && !closed) {
                    out.write("data: saved\n\n".getBytes(StandardCharsets.UTF_8));
                    out.flush();
                }
            }
        }

        private void page(OutputStream out, Request q, int status, String text) throws IOException {
            byte[] body = ("<!DOCTYPE html><html><head><meta charset=\"utf-8\"><meta name=\"viewport\" "
                    + "content=\"width=device-width, initial-scale=1\"><title>" + status + "</title></head>"
                    + "<body style=\"font:1rem system-ui,sans-serif;padding:1.5rem\"><h1 style=\"font-size:1.3rem\">"
                    + reason(status) + "</h1><p>" + text.replace("&", "&amp;").replace("<", "&lt;") + "</p></body></html>")
                    .getBytes(StandardCharsets.UTF_8);
            head(out, status, "text/html", body.length, null);
            if (q == null || !"HEAD".equals(q.method)) {
                out.write(body);
            }
        }
    }

    private static void head(OutputStream out, int status, String mime, long size, String more) throws IOException {
        boolean text = mime.startsWith("text/") || mime.contains("json");
        line(out, status, mime + (text ? "; charset=utf-8" : ""), size, more, true);
    }

    private static void line(OutputStream out, int status, String type, long size, String more, boolean fresh)
            throws IOException {
        String head = "HTTP/1.1 " + status + " " + reason(status) + "\r\n"
                + (type == null ? "" : "Content-Type: " + type.replaceAll("[\\r\\n]", " ") + "\r\n")
                + (size < 0 ? "" : "Content-Length: " + size + "\r\n")
                + (fresh ? "Cache-Control: no-store\r\n" : "")
                + (more == null ? "" : more)
                + "Connection: close\r\n\r\n";
        out.write(head.getBytes(StandardCharsets.ISO_8859_1));
    }

    private static String reason(int status) {
        switch (status) {
            case 200: return "OK";
            case 206: return "Partial Content";
            case 301: return "Moved Permanently";
            case 302: return "Found";
            case 400: return "Bad Request";
            case 403: return "Forbidden";
            case 404: return "Not Found";
            case 405: return "Method Not Allowed";
            case 411: return "Length Required";
            case 413: return "Too Large";
            case 503: return "Closed";
            case 504: return "No Answer";
            default: return "Status " + status;
        }
    }

    /** Reads one request, or returns null when the browser closed the line without asking. */
    private static Request read(InputStream in) throws IOException, Refused {
        ByteArrayOutputStream head = new ByteArrayOutputStream();
        int ends = 0;
        while (ends < 2) {
            int c = in.read();
            if (c < 0) {
                return null;
            }
            head.write(c);
            if (head.size() > MAX_HEAD) {
                throw new Refused(413, "The request is too long.");
            }
            ends = c == '\n' ? ends + 1 : c == '\r' ? ends : 0;
        }
        String[] lines = new String(head.toByteArray(), StandardCharsets.ISO_8859_1).split("\r?\n");
        String[] first = lines[0].split(" ");
        Request q = new Request();
        if (first.length != 3 || !first[0].matches("[A-Z]{3,10}") || !first[1].startsWith("/")) {
            throw new Refused(400, "This is not a request for a page.");
        }
        q.method = first[0];
        q.target = first[1];
        int query = q.target.indexOf('?');
        q.path = decode(query < 0 ? q.target : q.target.substring(0, query));
        for (int i = 1; i < lines.length; i++) {
            int colon = lines[i].indexOf(':');
            if (colon > 0) {
                q.headers.add(new String[]{lines[i].substring(0, colon).trim(), lines[i].substring(colon + 1).trim()});
            }
        }
        if (q.header("Transfer-Encoding") != null) {
            throw new Refused(411, "The size of the request is missing.");
        }
        String length = q.header("Content-Length");
        if (length != null && !length.equals("0")) {
            if (!length.matches("\\d{1,9}") || Integer.parseInt(length) > MAX_BODY) {
                throw new Refused(413, "This is too large. The limit is 40 MB.");
            }
            q.body = new byte[Integer.parseInt(length)];
            int at = 0;
            while (at < q.body.length) {
                int n = in.read(q.body, at, q.body.length - at);
                if (n < 0) {
                    return null;
                }
                at += n;
            }
        }
        return q;
    }

    private static String decode(String path) throws Refused {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        for (int i = 0; i < path.length(); i++) {
            char c = path.charAt(i);
            if (c == '%' && i + 2 < path.length()
                    && Character.digit(path.charAt(i + 1), 16) >= 0 && Character.digit(path.charAt(i + 2), 16) >= 0) {
                c = (char) Integer.parseInt(path.substring(i + 1, i + 3), 16);
                i += 2;
            }
            if (c < ' ' || c == '\\') {
                throw new Refused(400, "This address has a sign that is not allowed.");
            }
            out.write(c);
        }
        return new String(out.toByteArray(), StandardCharsets.UTF_8);
    }
}
