package javax.swing;

public class JCheckBox extends JToggleButton {
    public JCheckBox() {}
    public JCheckBox(String s) { setText(s); }
    public JCheckBox(String s, boolean b) { this(s); on = b; }
    protected String kind() { return "check"; }
}
