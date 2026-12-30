package java.awt.event;

public class ActionEvent extends java.awt.AWTEvent {
    public static final int ACTION_PERFORMED = 1001, CTRL_MASK = 2, SHIFT_MASK = 1, ALT_MASK = 8; private final String cmd;
    public ActionEvent(Object s, int id, String cmd) { super(s, id); this.cmd = cmd; }
    public String getActionCommand() { return cmd; }
    public int getModifiers() { return 0; }
    public long getWhen() { return System.currentTimeMillis(); }
}
