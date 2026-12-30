package java.awt.event;

public class MouseEvent extends InputEvent {
    public static final int NOBUTTON = 0, BUTTON1 = 1, BUTTON2 = 2, BUTTON3 = 3; private final int x, y, n;
    public MouseEvent(java.awt.Component s, int id, int x, int y, int n) { super(s, id); this.x = x; this.y = y; this.n = n; }
    public int getX() { return x; }
    public int getY() { return y; }
    public java.awt.Point getPoint() { return new java.awt.Point(x, y); }
    public int getClickCount() { return n; }
    public int getButton() { return BUTTON1; }
}
