package javax.swing;

import java.awt.*;

public class JDialog extends Frame implements WindowConstants, RootPaneContainer {
    private boolean modal;
    public JDialog() {}
    public JDialog(Frame f) {}
    public JDialog(Frame f, String t) { super(t); }
    public JDialog(Frame f, String t, boolean modal) { super(t); this.modal = modal; }
    public JDialog(Frame f, boolean modal) { this.modal = modal; }
    public void setModal(boolean b) { modal = b; }
    private Container pane = new JPanel(new BorderLayout()); private JMenuBar bar; private int close = 1;
    public Container getContentPane() { return pane; }
    public void setContentPane(Container c) { pane = c; Ct.change(); }
    protected void put(Component c, Object where, int at) { pane.add(c, where, at); }
    public void setLayout(LayoutManager l) { if (pane == null) super.setLayout(l); else pane.setLayout(l); }
    public LayoutManager getLayout() { return pane.getLayout(); }
    public void remove(Component c) { pane.remove(c); }
    public void removeAll() { pane.removeAll(); }
    public void setJMenuBar(JMenuBar b) { bar = b; Ct.change(); }
    public JMenuBar getJMenuBar() { return bar; }
    public JRootPane getRootPane() { return new JRootPane(); }
    public void setDefaultCloseOperation(int n) { close = n; }
    public int getDefaultCloseOperation() { return close; }
    public void setBackground(Color c) { super.setBackground(c); }
    protected void fill(Json j) { j.put("title", title).raw("size", "[" + w + "," + h + "]"); if (bar != null) { j.open("bar", '{'); bar.write(j); j.close('}'); } j.open("kids", '['); j.open('{'); pane.write(j); j.close('}'); j.close(']'); }
    protected void closing() { super.closing(); if (close == 3) System.exit(0); if (close == 2) dispose(); if (close == 1) setVisible(false); }
}
