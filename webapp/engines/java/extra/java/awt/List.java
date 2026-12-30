package java.awt;

import java.awt.event.*;

public class List extends Component {
    private final java.util.List<String> list = new java.util.ArrayList<>(); private int at = -1; private final java.util.List<ItemListener> items = new java.util.ArrayList<>();
    public List() {}
    public List(int rows) {}
    public void add(String s) { list.add(s); Ct.change(); }
    public void remove(int i) { list.remove(i); Ct.change(); }
    public void removeAll() { list.clear(); at = -1; Ct.change(); }
    public String getSelectedItem() { return at < 0 ? null : list.get(at); }
    public int getSelectedIndex() { return at; }
    public int getItemCount() { return list.size(); }
    public void addItemListener(ItemListener l) { items.add(l); }
    protected String kind() { return "list"; }
    protected void fill(Json j) { j.raw("sel", "[" + (at < 0 ? "" : at) + "]").open("items", '['); for (String s : list) j.item(s); j.close(']'); }
    protected void happened(String what, String v) { if (what.equals("select")) { at = v.isEmpty() ? -1 : Integer.parseInt(v.split(" ")[0]); for (ItemListener l : items) l.itemStateChanged(new ItemEvent(this, at, 1)); } else super.happened(what, v); }
}
