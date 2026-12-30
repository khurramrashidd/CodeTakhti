package org.junit;

/** Runs the tests one by one and tells the app about each. */
public class Ct {
    public interface Code { void go() throws Throwable; }
    static native void begin(String name);
    /** state: 0 good, 1 failed, 2 left out. */
    static native void end(int state, Throwable t);
    public static void one(String name, Class<?> expected, Code before, Code body, Code after) {
        begin(name); Throwable bad = null;
        try { before.go(); try { body.go(); if (expected != null) bad = new AssertionError("expected " + expected.getSimpleName() + ", but nothing was thrown"); } catch (Throwable t) { if (expected == null || !expected.isInstance(t)) bad = t; } } catch (Throwable t) { bad = t; }
        try { after.go(); } catch (Throwable t) { if (bad == null) bad = t; }
        end(bad == null ? 0 : 1, bad);
    }
    public static void skip(String name) { begin(name); end(2, null); }
}
