package javax.swing;

public class JToggleButton extends AbstractButton {
    public JToggleButton() {}
    public JToggleButton(String s) { setText(s); }
    public JToggleButton(String s, boolean b) { this(s); on = b; }
    protected String kind() { return "toggle"; }
}
