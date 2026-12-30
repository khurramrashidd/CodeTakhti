package javax.swing;

public class JMenuBar extends JComponent {
    protected String kind() { return "bar"; }
    public JMenu add(JMenu m) { super.add(m); return m; }
    public int getMenuCount() { return getComponentCount(); }
}
