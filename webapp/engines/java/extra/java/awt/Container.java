package java.awt;

import java.util.*;
import java.util.List;

public class Container extends Component {
    final List<Component> kids = new ArrayList<>(); LayoutManager layout;
    protected String kind() { return "panel"; }
    public Component add(Component c) { put(c, null, -1); return c; }
    public Component add(Component c, int at) { put(c, null, at); return c; }
    public Component add(String where, Component c) { put(c, where, -1); return c; }
    public void add(Component c, Object where) { put(c, where, -1); }
    public void add(Component c, Object where, int at) { put(c, where, at); }
    protected void put(Component c, Object where, int at) { if (c == null) throw new NullPointerException(); if (c instanceof Window) throw new IllegalArgumentException("adding a window to a container"); for (Container p = this; p != null; p = p.parent) if (p == c) throw new IllegalArgumentException("adding container's parent to itself"); if (c.parent != null) c.parent.kids.remove(c); if (where != null) c.where = where instanceof GridBagConstraints g ? g.clone() : where; c.parent = this; if (at < 0) kids.add(c); else kids.add(at, c); Ct.change(); }
    public void remove(Component c) { if (kids.remove(c)) c.parent = null; Ct.change(); }
    public void remove(int i) { remove(kids.get(i)); }
    public void removeAll() { for (Component c : kids) c.parent = null; kids.clear(); Ct.change(); }
    public void setLayout(LayoutManager l) { layout = l; Ct.change(); }
    public LayoutManager getLayout() { return layout; }
    public Component[] getComponents() { return kids.toArray(new Component[0]); }
    public Component getComponent(int i) { return kids.get(i); }
    public int getComponentCount() { return kids.size(); }
    public Insets getInsets() { return new Insets(0, 0, 0, 0); }
    protected void fill(Json j) { if (layout != null) { j.open("layout", '{'); layout.write(j); j.close('}'); } j.open("kids", '['); for (Component c : new ArrayList<>(kids)) if (c.visible) { j.open('{'); c.write(j); j.close('}'); } j.close(']'); }
}
