package java.awt;

import java.awt.event.*;

public class Choice extends Component {
    private final java.util.List<String> list = new java.util.ArrayList<>(); private int at; private final java.util.List<ItemListener> items = new java.util.ArrayList<>();
    public void add(String s) { list.add(s); Ct.change(); }
    public void addItem(String s) { add(s); }
    public String getSelectedItem() { return list.isEmpty() ? null : list.get(at); }
    public int getSelectedIndex() { return list.isEmpty() ? -1 : at; }
    public int getItemCount() { return list.size(); }
    public String getItem(int i) { return list.get(i); }
    public void select(int i) { at = i; Ct.change(); }
    public void select(String s) { int i = list.indexOf(s); if (i >= 0) select(i); }
    public void addItemListener(ItemListener l) { items.add(l); }
    protected String kind() { return "combo"; }
    protected void fill(Json j) { j.put("at", at).open("items", '['); for (String s : list) j.item(s); j.close(']'); }
    protected void happened(String what, String v) { if (what.equals("select")) { at = Integer.parseInt(v); for (ItemListener l : items) l.itemStateChanged(new ItemEvent(this, getSelectedItem(), 1)); } else super.happened(what, v); }
}
