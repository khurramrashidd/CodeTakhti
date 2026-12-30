package javax.swing;

public class JMenuItem extends AbstractButton {
    public JMenuItem() {}
    public JMenuItem(String s) { setText(s); }
    public JMenuItem(String s, int k) { this(s); }
    public JMenuItem(Action a) { setAction(a); }
    public void setAccelerator(KeyStroke k) {}
    protected String kind() { return "item"; }
}
