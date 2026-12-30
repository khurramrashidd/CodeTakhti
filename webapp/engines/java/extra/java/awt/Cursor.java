package java.awt;

public class Cursor {
    public static final int DEFAULT_CURSOR = 0, HAND_CURSOR = 12, WAIT_CURSOR = 3, TEXT_CURSOR = 2, CROSSHAIR_CURSOR = 1;
    public Cursor(int t) {}
    public static Cursor getPredefinedCursor(int t) { return new Cursor(t); }
}
