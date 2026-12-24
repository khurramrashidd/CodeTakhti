package com.ibtidaatech.codetakhti;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;

/**
 * Every project, setting and history snapshot lives under one private folder.
 * Paths coming from the workspace are relative; anything that would leave that
 * folder is refused. Plain java.io, so it can be tested without a phone.
 */
final class FileStore {
    private final File root;

    FileStore(File root) throws IOException {
        this.root = root.getCanonicalFile();
        if (!this.root.isDirectory() && !this.root.mkdirs()) {
            throw new IOException("Storage is not available");
        }
    }

    File resolve(String relative) throws IOException {
        if (relative == null || relative.indexOf('\0') >= 0) {
            throw new IOException("Bad path");
        }
        File file = new File(root, relative).getCanonicalFile();
        String base = root.getPath();
        String path = file.getPath();
        if (!path.equals(base) && !path.startsWith(base + File.separator)) {
            throw new IOException("Path is outside the workspace");
        }
        return file;
    }

    private File resolveInside(String relative) throws IOException {
        File file = resolve(relative);
        if (file.equals(root)) {
            throw new IOException("Bad path");
        }
        return file;
    }

    JSONArray list(String relative) throws IOException, JSONException {
        JSONArray out = new JSONArray();
        File dir = resolve(relative);
        if (dir.isDirectory()) {
            walk(dir, "", out);
        }
        return out;
    }

    private void walk(File dir, String prefix, JSONArray out) throws JSONException {
        File[] children = dir.listFiles();
        if (children == null) {
            return;
        }
        for (File child : children) {
            String path = prefix + child.getName();
            if (child.isDirectory()) {
                File[] inside = child.listFiles();
                if (inside == null || inside.length == 0) {
                    out.put(new JSONObject().put("path", path).put("dir", true));
                } else {
                    walk(child, path + "/", out);
                }
            } else {
                out.put(new JSONObject()
                        .put("path", path)
                        .put("size", child.length())
                        .put("mtime", child.lastModified()));
            }
        }
    }

    boolean exists(String relative) throws IOException {
        return resolve(relative).exists();
    }

    byte[] read(String relative) throws IOException {
        File file = resolve(relative);
        if (!file.isFile()) {
            throw new IOException("File not found: " + relative);
        }
        try (InputStream in = new FileInputStream(file)) {
            return readAll(in);
        }
    }

    /** Writes to a temporary file first, so a crash never leaves half a file. */
    void write(String relative, byte[] data) throws IOException {
        File file = resolveInside(relative);
        File parent = file.getParentFile();
        if (parent != null && !parent.isDirectory() && !parent.mkdirs() && !parent.isDirectory()) {
            throw new IOException("Cannot create folder for " + relative);
        }
        if (file.isDirectory()) {
            throw new IOException("A folder with this name already exists");
        }
        File temp = File.createTempFile(".ct", ".tmp", parent);
        boolean done = false;
        try {
            try (FileOutputStream out = new FileOutputStream(temp)) {
                out.write(data);
                out.flush();
                out.getFD().sync();
            }
            if (!temp.renameTo(file)) {
                if (file.exists() && !file.delete()) {
                    throw new IOException("Cannot replace " + relative);
                }
                if (!temp.renameTo(file)) {
                    throw new IOException("Cannot save " + relative);
                }
            }
            done = true;
        } finally {
            if (!done) {
                //noinspection ResultOfMethodCallIgnored
                temp.delete();
            }
        }
    }

    void makeDir(String relative) throws IOException {
        File dir = resolveInside(relative);
        if (!dir.isDirectory() && !dir.mkdirs()) {
            throw new IOException("Cannot create folder " + relative);
        }
    }

    void delete(String relative) throws IOException {
        deleteTree(resolveInside(relative));
    }

    private void deleteTree(File file) throws IOException {
        if (!file.exists()) {
            return;
        }
        File[] children = file.isDirectory() ? file.listFiles() : null;
        if (children != null) {
            for (File child : children) {
                deleteTree(child);
            }
        }
        if (!file.delete()) {
            throw new IOException("Cannot delete " + file.getName());
        }
    }

    void move(String from, String to) throws IOException {
        File source = resolveInside(from);
        File target = resolveInside(to);
        if (!source.exists()) {
            throw new IOException("File not found: " + from);
        }
        if (target.exists()) {
            throw new IOException("That name is already used");
        }
        if (target.getPath().startsWith(source.getPath() + File.separator)) {
            throw new IOException("A folder cannot be moved inside itself");
        }
        File parent = target.getParentFile();
        if (parent != null && !parent.isDirectory() && !parent.mkdirs()) {
            throw new IOException("Cannot create folder for " + to);
        }
        if (!source.renameTo(target)) {
            throw new IOException("Cannot rename " + from);
        }
    }

    void copy(String from, String to) throws IOException {
        copyTree(resolveInside(from), resolveInside(to));
    }

    private void copyTree(File from, File to) throws IOException {
        if (from.isDirectory()) {
            if (!to.isDirectory() && !to.mkdirs()) {
                throw new IOException("Cannot create folder " + to.getName());
            }
            File[] children = from.listFiles();
            if (children != null) {
                for (File child : children) {
                    copyTree(child, new File(to, child.getName()));
                }
            }
            return;
        }
        try (InputStream in = new FileInputStream(from);
             OutputStream out = new FileOutputStream(to)) {
            pipe(in, out, Long.MAX_VALUE);
        }
    }

    static byte[] readAll(InputStream in) throws IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        pipe(in, out, Long.MAX_VALUE);
        return out.toByteArray();
    }

    static void pipe(InputStream in, OutputStream out, long limit) throws IOException {
        byte[] buffer = new byte[32 * 1024];
        long total = 0;
        int n;
        while ((n = in.read(buffer)) > 0) {
            total += n;
            if (total > limit) {
                throw new IOException("The download is too large");
            }
            out.write(buffer, 0, n);
        }
    }
}
