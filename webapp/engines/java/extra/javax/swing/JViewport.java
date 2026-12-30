package javax.swing;

public class JViewport extends JComponent {
    java.awt.Component c;
    public java.awt.Component getView() { return c; }
    public void setView(java.awt.Component c) { this.c = c; }
}
