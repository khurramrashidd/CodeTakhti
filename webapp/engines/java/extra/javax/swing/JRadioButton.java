package javax.swing;

public class JRadioButton extends JToggleButton {
    public JRadioButton() {}
    public JRadioButton(String s) { setText(s); }
    public JRadioButton(String s, boolean b) { this(s); on = b; }
    protected String kind() { return "radio"; }
}
