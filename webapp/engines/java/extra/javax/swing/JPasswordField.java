package javax.swing;

import java.awt.*;

public class JPasswordField extends JTextField {
    public JPasswordField() {}
    public JPasswordField(int n) { super(n); }
    public JPasswordField(String s) { super(s); }
    public JPasswordField(String s, int n) { super(s, n); }
    public char[] getPassword() { return text.toCharArray(); }
    public void setEchoChar(char c) {}
    protected void fill(Json j) { super.fill(j); j.put("secret", true); }
}
