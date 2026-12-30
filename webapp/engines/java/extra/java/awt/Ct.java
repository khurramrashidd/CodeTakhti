package java.awt;

/** The door to the page that shows the windows. */
public class Ct {
    public static native void send(String json);
    /** Waits for the next event of the page, or for wake(). */
    public static native String next();
    /** The next event, or null when there is none. */
    public static native String poll();
    public static native void wake();
    /** Width * 65536 + height of a picture file of the project, or -1. */
    public static native int size(String file);
    /** Shows a question and waits for the answer. */
    public static native String ask(String json);
    static boolean dirty; private static int ids;
    public static int id() { return ++ids; }
    public static void change() { if (!dirty) { dirty = true; wake(); } }
}
