package javax.swing;

import java.awt.*;
import javax.swing.border.*;

public abstract class JComponent extends Container {
    public static final int WHEN_FOCUSED = 0, WHEN_ANCESTOR_OF_FOCUSED_COMPONENT = 1, WHEN_IN_FOCUSED_WINDOW = 2; private final InputMap in = new InputMap(); private final ActionMap acts = new ActionMap(); private Border border; private String tip; private boolean opaque = true;
    public void setBorder(Border b) { border = b; Ct.change(); }
    public Border getBorder() { return border; }
    public void setToolTipText(String s) { tip = s; Ct.change(); }
    public String getToolTipText() { return tip; }
    public void setOpaque(boolean b) { opaque = b; Ct.change(); }
    public boolean isOpaque() { return opaque; }
    protected boolean opaque() { return opaque; }
    public void setDoubleBuffered(boolean b) {}
    public InputMap getInputMap() { return in; }
    public InputMap getInputMap(int when) { return in; }
    public ActionMap getActionMap() { return acts; }
    public void registerKeyboardAction(java.awt.event.ActionListener l, KeyStroke k, int when) { Object n = new Object(); in.put(k, n); acts.put(n, new AbstractAction() { public void actionPerformed(java.awt.event.ActionEvent e) { l.actionPerformed(e); } }); }
    protected void happened(String what, String v) { if ((what.equals("down") || what.equals("up")) && !in.m.isEmpty()) { Object n = in.m.get(Integer.parseInt(v.split(" ")[0]) * (what.equals("up") ? -1 : 1)); Action a = n == null ? null : acts.get(n); if (a != null) a.actionPerformed(new java.awt.event.ActionEvent(this, 1001, String.valueOf(n))); } super.happened(what, v); }
    public void grabFocus() { requestFocus(); }
    protected void paintComponent(Graphics g) {}
    protected void paintBorder(Graphics g) {}
    protected void paintChildren(Graphics g) {}
    public void paint(Graphics g) { paintComponent(g); paintBorder(g); }
    public void write(Json j) { super.write(j); if (!in.m.isEmpty()) j.put("keys", true); if (border != null) { j.open("border", '{'); border.write(j); j.close('}'); } if (tip != null) j.put("tip", tip); }
}
