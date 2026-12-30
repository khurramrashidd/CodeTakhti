package javax.swing;

import java.awt.*;

public class JScrollPane extends JComponent implements ScrollPaneConstants {
    public JScrollPane() {}
    public JScrollPane(Component c) { setViewportView(c); }
    public JScrollPane(Component c, int v, int h) { this(c); }
    public void setViewportView(Component c) { removeAll(); if (c != null) super.add(c); }
    public JViewport getViewport() { JViewport p = new JViewport(); p.c = getComponentCount() > 0 ? getComponent(0) : null; return p; }
    public void setVerticalScrollBarPolicy(int n) {}
    public void setHorizontalScrollBarPolicy(int n) {}
    protected String kind() { return "scroll"; }
}
