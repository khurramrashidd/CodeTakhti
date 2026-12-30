package java.awt.event;

public class WindowEvent extends ComponentEvent {
    public static final int WINDOW_CLOSING = 201;
    public WindowEvent(java.awt.Window s, int id) { super(s, id); }
    public java.awt.Window getWindow() { return (java.awt.Window) getSource(); }
}
