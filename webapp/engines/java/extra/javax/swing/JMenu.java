package javax.swing;

import java.awt.*;

public class JMenu extends JMenuItem {
    public JMenu() {}
    public JMenu(String s) { super(s); }
    protected String kind() { return "menu"; }
    public JMenuItem add(JMenuItem m) { super.add(m); return m; }
    public JMenuItem add(String s) { return add(new JMenuItem(s)); }
    public JMenuItem add(Action a) { return add(new JMenuItem(a)); }
    public void addSeparator() { super.add(new JSeparator()); }
    protected void fill(Json j) { j.put("text", text).open("kids", '['); for (Component c : getComponents()) if (c.isVisible()) { j.open('{'); c.write(j); j.close('}'); } j.close(']'); }
}
