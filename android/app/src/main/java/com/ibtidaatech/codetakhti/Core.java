package com.ibtidaatech.codetakhti;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;

/** Workspace calls that need no Android screen: files, network, input lines. */
final class Core {
    interface Secrets extends NetClient.Keys {
        void put(String name, String value) throws IOException;
    }

    interface Base64 {
        String encode(byte[] data);

        byte[] decode(String text);
    }

    static final Object NOT_HANDLED = new Object();

    final FileStore files;
    final StdinHub stdin;
    final NetClient net;
    final SiteServer site;
    private final Secrets secrets;
    private final Base64 base64;

    Core(FileStore files, StdinHub stdin, Secrets secrets, Base64 base64) {
        this.files = files;
        this.stdin = stdin;
        this.secrets = secrets;
        this.base64 = base64;
        this.net = new NetClient(secrets);
        this.site = new SiteServer(files, base64);
    }

    Object call(String method, JSONObject a) throws IOException, JSONException {
        switch (method) {
            case "fs.list":
                return files.list(a.getString("path"));
            case "fs.exists":
                return files.exists(a.getString("path"));
            case "fs.read": {
                byte[] data = files.read(a.getString("path"));
                return "base64".equals(a.optString("enc"))
                        ? base64.encode(data) : new String(data, StandardCharsets.UTF_8);
            }
            case "fs.write": {
                String data = a.getString("data");
                files.write(a.getString("path"), "base64".equals(a.optString("enc"))
                        ? base64.decode(data) : data.getBytes(StandardCharsets.UTF_8));
                return true;
            }
            case "fs.mkdir":
                files.makeDir(a.getString("path"));
                return true;
            case "fs.delete":
                files.delete(a.getString("path"));
                return true;
            case "fs.move":
                files.move(a.getString("from"), a.getString("to"));
                return true;
            case "fs.copy":
                files.copy(a.getString("from"), a.getString("to"));
                return true;
            case "stdin.put":
                stdin.put(a.getString("sid"), a.getString("n"), a.getString("text"));
                return true;
            case "stdin.cancel":
                stdin.cancel(a.getString("sid"));
                return true;
            case "site.start":
                return site.start(a.getString("project"), a.getString("name"), a.getString("kind"));
            case "site.answer":
                site.answer(a);
                return true;
            case "site.changed":
                site.changed();
                return true;
            case "http": {
                NetClient.Result r = net.send(a.optString("method", "GET"), a.getString("url"),
                        a.optJSONObject("headers"), a.isNull("body") ? null : a.optString("body"));
                boolean binary = a.optBoolean("binary") && r.status < 400;
                return new JSONObject()
                        .put("status", r.status)
                        .put("headers", r.headers)
                        .put("body", binary ? base64.encode(r.body)
                                : new String(r.body, StandardCharsets.UTF_8));
            }
            case "secret.set":
                secrets.put(secretName(a), a.getString("value").trim());
                return true;
            case "secret.has": {
                String value = secrets.get(secretName(a));
                return value != null && !value.isEmpty();
            }
            case "secret.clear":
                secrets.put(secretName(a), null);
                return true;
            case "github.start":
                return form("https://github.com/login/device/code",
                        "client_id=" + enc(a.getString("clientId")) + "&scope=repo");
            case "github.poll": {
                JSONObject r = form("https://github.com/login/oauth/access_token",
                        "client_id=" + enc(a.getString("clientId"))
                                + "&device_code=" + enc(a.getString("deviceCode"))
                                + "&grant_type=" + enc("urn:ietf:params:oauth:grant-type:device_code"));
                String token = r.optString("access_token", "");
                if (!token.isEmpty()) {
                    secrets.put("github", token);
                    return new JSONObject().put("status", "ok");
                }
                return new JSONObject()
                        .put("status", r.optString("error", "unknown"))
                        .put("interval", r.optInt("interval", 0));
            }
            default:
                return NOT_HANDLED;
        }
    }

    private static String secretName(JSONObject a) throws JSONException, IOException {
        String name = a.getString("name");
        if (!name.matches("github|gemini|openai|groq|openrouter")) {
            throw new IOException("Unknown key name");
        }
        return name;
    }

    private JSONObject form(String url, String body) throws IOException, JSONException {
        JSONObject headers = new JSONObject()
                .put("Accept", "application/json")
                .put("Content-Type", "application/x-www-form-urlencoded");
        NetClient.Result r = net.send("POST", url, headers, body);
        String text = new String(r.body, StandardCharsets.UTF_8);
        try {
            return new JSONObject(text).put("http", r.status);
        } catch (JSONException e) {
            return new JSONObject().put("error", "http_" + r.status).put("http", r.status);
        }
    }

    private static String enc(String s) throws IOException {
        return URLEncoder.encode(s, "UTF-8");
    }
}
