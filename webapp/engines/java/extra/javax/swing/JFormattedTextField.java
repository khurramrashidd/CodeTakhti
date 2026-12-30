package javax.swing;

public class JFormattedTextField extends JTextField {
    public JFormattedTextField() {}
    public JFormattedTextField(Object o) { super(String.valueOf(o)); }
    public Object getValue() { return text; }
    public void setValue(Object o) { setText(String.valueOf(o)); }
}
