package java.awt;

import java.awt.event.*;

public class Checkbox extends Component {
    private final String text; private boolean on; private CheckboxGroup g; private final java.util.List<ItemListener> items = new java.util.ArrayList<>();
    public Checkbox() { this(""); }
    public Checkbox(String s) { this(s, false); }
    public Checkbox(String s, boolean b) { text = s; on = b; }
    public Checkbox(String s, boolean b, CheckboxGroup g) { this(s, b); this.g = g; if (b) g.on = this; }
    public Checkbox(String s, CheckboxGroup g, boolean b) { this(s, b, g); }
    public void addItemListener(ItemListener l) { items.add(l); }
    public boolean getState() { return on; }
    public void setState(boolean b) { on = b; if (g != null && b) { if (g.on != null && g.on != this) g.on.on = false; g.on = this; } Ct.change(); }
    public String getLabel() { return text; }
    protected String kind() { return g == null ? "check" : "radio"; }
    protected void fill(Json j) { j.put("text", text).put("on", on); }
    protected void happened(String what, String v) { if (what.equals("check")) { setState(g != null || v.equals("1")); for (ItemListener l : items) l.itemStateChanged(new ItemEvent(this, text, on ? 1 : 2)); } else super.happened(what, v); }
}
