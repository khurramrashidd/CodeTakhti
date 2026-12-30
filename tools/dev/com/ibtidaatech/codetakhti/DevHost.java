package com.ibtidaatech.codetakhti;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import org.json.JSONObject;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.Executors;

/** Test tool, not part of the app: runs the app's own Java storage, routing and input code on a computer. */
public final class DevHost {
    public static void main(String[] a) throws Exception {
        File www = new File(a[0]);
        FileStore files = new FileStore(new File(a[1]));
        StdinHub stdin = new StdinHub();
        Map<String, String> keys = new HashMap<>();
        Core core = new Core(files, stdin, new Core.Secrets() {
            public void put(String n, String v) { if (v == null) keys.remove(n); else keys.put(n, v); }
            public String get(String n) { return keys.get(n); }
        }, new Core.Base64() {
            public String encode(byte[] d) { return java.util.Base64.getEncoder().encodeToString(d); }
            public byte[] decode(String s) { return java.util.Base64.getMimeDecoder().decode(s); }
        });
        AssetRouter router = new AssetRouter(p -> new FileInputStream(new File(www.getParentFile(), p)), files, stdin);
        HttpServer s = HttpServer.create(new InetSocketAddress("127.0.0.1", Integer.parseInt(a[2])), 0);
        s.setExecutor(Executors.newCachedThreadPool());
        s.createContext("/call", x -> {
            JSONObject out = new JSONObject();
            try {
                JSONObject q = new JSONObject(new String(FileStore.readAll(x.getRequestBody()), StandardCharsets.UTF_8));
                Object v = core.call(q.getString("method"), q.getJSONObject("args"));
                if (v == Core.NOT_HANDLED) out.put("android", true); else out.put("ok", true).put("value", v == null ? JSONObject.NULL : v);
            } catch (Exception e) { out.put("ok", false).put("value", String.valueOf(e.getMessage())); }
            send(x, 200, "application/json", new java.io.ByteArrayInputStream(out.toString().getBytes(StandardCharsets.UTF_8)));
        });
        java.util.concurrent.LinkedBlockingQueue<String> visits = new java.util.concurrent.LinkedBlockingQueue<>();
        core.site.workspace = visits::add;
        s.createContext("/visits", x -> { // the test page fetches here what Android would tell it
            String v = null;
            try { v = visits.poll(20, java.util.concurrent.TimeUnit.SECONDS); } catch (InterruptedException ignored) { }
            send(x, 200, "application/json", new java.io.ByteArrayInputStream((v == null ? "null" : v).getBytes(StandardCharsets.UTF_8)));
        });
        s.createContext("/end", x -> { core.site.stop(); send(x, 200, "text/plain", new java.io.ByteArrayInputStream(new byte[0])); });
        s.createContext("/route", x -> {
            AssetRouter.Reply r = router.route(URLDecoder.decode(x.getRequestURI().getRawQuery().substring(2), "UTF-8"));
            for (Map.Entry<String, String> e : r.headers.entrySet()) x.getResponseHeaders().set(e.getKey(), e.getValue());
            send(x, r.status, r.mime, r.body);
        });
        s.start();
        System.out.println("ready");
    }

    private static void send(HttpExchange x, int status, String mime, InputStream body) throws IOException {
        x.getResponseHeaders().set("Content-Type", mime + (mime.startsWith("text/") ? "; charset=utf-8" : ""));
        x.sendResponseHeaders(status, 0);
        try (OutputStream o = x.getResponseBody(); InputStream in = body) { FileStore.pipe(in, o, Long.MAX_VALUE); }
    }
}
