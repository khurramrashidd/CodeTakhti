package javax.swing;

public class JCheckBoxMenuItem extends JMenuItem {
    public JCheckBoxMenuItem() {}
    public JCheckBoxMenuItem(String s) { setText(s); }
    public JCheckBoxMenuItem(String s, boolean b) { this(s); on = b; }
    public boolean getState() { return on; }
    public void setState(boolean b) { setSelected(b); }
    protected String kind() { return "checkitem"; }
}
