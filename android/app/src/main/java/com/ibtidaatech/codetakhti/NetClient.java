package com.ibtidaatech.codetakhti;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.Iterator;
import java.util.Locale;

/**
 * The workspace can only reach the services listed here, and each saved key is
 * attached here, in native code, only for the service it belongs to. The
 * workspace itself never sees a key again after it is saved.
 */
final class NetClient {
    interface Keys {
        String get(String name) throws IOException;
    }

    static final class Result {
        final int status;
        final JSONObject headers;
        final byte[] body;

        Result(int status, JSONObject headers, byte[] body) {
            this.status = status;
            this.headers = headers;
            this.body = body;
        }
    }

    private static final long MAX_BYTES = 80L * 1024 * 1024;

    private final Keys keys;

    NetClient(Keys keys) {
        this.keys = keys;
    }

    static boolean allowed(String host) {
        switch (host) {
            case "api.github.com":
            case "github.com":
            case "codeload.github.com":
            case "generativelanguage.googleapis.com":
            case "api.openai.com":
            case "api.groq.com":
            case "openrouter.ai":
                return true;
            default:
                return false;
        }
    }

    private void addKey(HttpURLConnection c, String host) throws IOException {
        String name;
        switch (host) {
            case "api.github.com":
                name = "github";
                break;
            case "generativelanguage.googleapis.com":
                name = "gemini";
                break;
            case "api.openai.com":
                name = "openai";
                break;
            case "api.groq.com":
                name = "groq";
                break;
            case "openrouter.ai":
                name = "openrouter";
                break;
            default:
                return;
        }
        String key = keys.get(name);
        if (key == null || key.isEmpty()) {
            return;
        }
        if (name.equals("gemini")) {
            c.setRequestProperty("x-goog-api-key", key);
        } else {
            c.setRequestProperty("Authorization", "Bearer " + key);
        }
    }

    Result send(String method, String address, JSONObject headers, String body)
            throws IOException, JSONException {
        String verb = method == null ? "GET" : method.toUpperCase(Locale.ROOT);
        URL url = new URL(address);
        for (int hop = 0; hop < 5; hop++) {
            String host = url.getHost().toLowerCase(Locale.ROOT);
            if (!"https".equals(url.getProtocol()) || !allowed(host)) {
                throw new IOException("Address not allowed: " + host);
            }
            HttpURLConnection c = (HttpURLConnection) url.openConnection();
            try {
                c.setInstanceFollowRedirects(false);
                c.setConnectTimeout(20000);
                c.setReadTimeout(90000);
                c.setRequestProperty("User-Agent", "CodeTakhti-Android");
                if (headers != null) {
                    Iterator<String> names = headers.keys();
                    while (names.hasNext()) {
                        String name = names.next();
                        if (!name.equalsIgnoreCase("authorization")) {
                            c.setRequestProperty(name, headers.getString(name));
                        }
                    }
                }
                addKey(c, host);
                setMethod(c, verb);
                if (body != null) {
                    byte[] data = body.getBytes(StandardCharsets.UTF_8);
                    c.setDoOutput(true);
                    c.setFixedLengthStreamingMode(data.length);
                    try (OutputStream out = c.getOutputStream()) {
                        out.write(data);
                    }
                }
                int status = c.getResponseCode();
                String next = c.getHeaderField("Location");
                if (status >= 300 && status < 400 && status != 304 && next != null) {
                    url = new URL(url, next);
                    if (status == 303 || (status < 307 && verb.equals("POST"))) {
                        verb = "GET";
                        body = null;
                    }
                    continue;
                }
                JSONObject reply = new JSONObject();
                for (String name : new String[]{"X-RateLimit-Remaining", "X-RateLimit-Reset", "Link"}) {
                    String value = c.getHeaderField(name);
                    if (value != null) {
                        reply.put(name.toLowerCase(Locale.ROOT), value);
                    }
                }
                InputStream in = status >= 400 ? c.getErrorStream() : c.getInputStream();
                ByteArrayOutputStream out = new ByteArrayOutputStream();
                if (in != null) {
                    try (InputStream stream = in) {
                        FileStore.pipe(stream, out, MAX_BYTES);
                    }
                }
                return new Result(status, reply, out.toByteArray());
            } finally {
                c.disconnect();
            }
        }
        throw new IOException("Too many redirects");
    }

    /** Android's own client accepts PATCH directly; GitHub also accepts the override header. */
    private static void setMethod(HttpURLConnection c, String verb) throws IOException {
        try {
            c.setRequestMethod(verb);
        } catch (java.net.ProtocolException e) {
            c.setRequestMethod("POST");
            c.setRequestProperty("X-HTTP-Method-Override", verb);
        }
    }
}
