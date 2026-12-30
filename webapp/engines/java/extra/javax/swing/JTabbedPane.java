package javax.swing;

import java.awt.*;
import java.awt.event.*;
import java.util.*;

import java.util.List;
import javax.swing.event.*;

public class JTabbedPane extends JComponent implements SwingConstants {
    private final List<String> names = new ArrayList<>(); private int at; private final List<ChangeListener> all = new ArrayList<>();
    public JTabbedPane() {}
    public JTabbedPane(int place) {}
    public void addTab(String n, Component c) { names.add(n); super.add(c); }
    public void addTab(String n, Icon i, Component c) { addTab(n, c); }
    public void addTab(String n, Icon i, Component c, String tip) { addTab(n, c); }
    public Component add(String n, Component c) { addTab(n, c); return c; }
    public int getSelectedIndex() { return names.isEmpty() ? -1 : at; }
    public void setSelectedIndex(int i) { at = i; Ct.change(); for (ChangeListener l : all) l.stateChanged(new ChangeEvent(this)); }
    public Component getSelectedComponent() { return getComponent(at); }
    public String getTitleAt(int i) { return names.get(i); }
    public int getTabCount() { return names.size(); }
    public void addChangeListener(ChangeListener l) { all.add(l); }
    protected String kind() { return "tabs"; }
    protected void fill(Json j) { j.put("at", at).open("items", '['); for (String s : names) j.item(s); j.close(']'); super.fill(j); }
    protected void happened(String what, String v) { if (what.equals("select")) setSelectedIndex(Integer.parseInt(v)); else super.happened(what, v); }
}
