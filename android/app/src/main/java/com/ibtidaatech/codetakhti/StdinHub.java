package com.ibtidaatech.codetakhti;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;

/**
 * Makes input() and prompt() wait for the person typing.
 *
 * A running program asks for a line with a blocking request to /__stdin. The
 * response body is a stream whose first read() waits here until the workspace
 * delivers the line, so no other request is held up. After WAIT_MS, or a shorter
 * time that the program chose, it answers "W" and the program simply goes on or
 * asks again, which means a stopped program can never leave a thread waiting for long.
 */
final class StdinHub {
    static final long WAIT_MS = 15000;

    private final Map<String, String> lines = new HashMap<>();

    private static String key(String session, String number) {
        return session + "#" + number;
    }

    synchronized void put(String session, String number, String text) {
        lines.put(key(session, number), "D" + text);
        notifyAll();
    }

    /** Forgets unread lines and releases a program that is still waiting. */
    synchronized void cancel(String session) {
        lines.keySet().removeIf(k -> k.startsWith(session + "#"));
        lines.put(key(session, "x"), "C");
        notifyAll();
    }

    private synchronized String take(String session, String number, long limit) throws InterruptedException {
        long end = System.currentTimeMillis() + limit;
        while (true) {
            String line = lines.remove(key(session, number));
            if (line != null) {
                return line;
            }
            if (lines.containsKey(key(session, "x"))) {
                return "C";
            }
            long left = end - System.currentTimeMillis();
            if (left <= 0) {
                return "W";
            }
            wait(left);
        }
    }

    /** millis: how long to wait, or null for the usual time. */
    InputStream open(final String session, final String number, String millis) {
        final long limit = millis != null && millis.matches("\\d{1,5}")
                ? Math.min(WAIT_MS, Long.parseLong(millis)) : WAIT_MS;
        return new InputStream() {
            private byte[] data;
            private int at;

            private void load() throws IOException {
                if (data == null) {
                    try {
                        data = take(session, number, limit).getBytes(StandardCharsets.UTF_8);
                    } catch (InterruptedException e) {
                        Thread.currentThread().interrupt();
                        throw new IOException("Interrupted");
                    }
                }
            }

            @Override
            public int read() throws IOException {
                load();
                return at < data.length ? data[at++] & 0xff : -1;
            }

            @Override
            public int read(byte[] b, int off, int len) throws IOException {
                if (len == 0) {
                    return 0;
                }
                load();
                if (at >= data.length) {
                    return -1;
                }
                int n = Math.min(len, data.length - at);
                System.arraycopy(data, at, b, off, n);
                at += n;
                return n;
            }

            @Override
            public int available() {
                return data == null ? 0 : data.length - at;
            }
        };
    }
}
