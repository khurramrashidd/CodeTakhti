package javax.swing;

public class JButton extends AbstractButton {
    public JButton() {}
    public JButton(String s) { setText(s); }
    public JButton(Icon i) { setIcon(i); }
    public JButton(String s, Icon i) { this(s); setIcon(i); }
    public JButton(Action a) { setAction(a); }
    protected String kind() { return "button"; }
}
