package javax.swing;

import java.awt.*;
import java.util.*;
import javax.swing.event.*;

public class JList<E> extends JComponent {
    private ListModel<E> m;
    public JList() { this(new DefaultListModel<>()); }
    public JList(ListModel<E> m) { this.m = m; }
    public JList(E[] a) { DefaultListModel<E> d = new DefaultListModel<>(); for (E e : a) d.addElement(e); m = d; }
    public JList(Vector<E> a) { DefaultListModel<E> d = new DefaultListModel<>(); for (E e : a) d.addElement(e); m = d; }
    protected final java.util.TreeSet<Integer> sel = new java.util.TreeSet<>(); private boolean many = true; private final java.util.List<ListSelectionListener> pick = new java.util.ArrayList<>();
    public void setSelectionMode(int m) { many = m != 0; Ct.change(); }
    public void addListSelectionListener(ListSelectionListener l) { pick.add(l); }
    public void clearSelection() { sel.clear(); Ct.change(); }
    protected void chosen(String v) { sel.clear(); for (String s : v.split(" ")) if (!s.isEmpty()) sel.add(Integer.parseInt(s)); for (ListSelectionListener l : new java.util.ArrayList<>(pick)) l.valueChanged(new ListSelectionEvent(this, sel.isEmpty() ? -1 : sel.first())); }
    protected void write2(Json j) { j.raw("sel", sel.toString()).put("many", many); }
    public void setModel(ListModel<E> m) { this.m = m; sel.clear(); Ct.change(); }
    public ListModel<E> getModel() { return m; }
    public void setListData(E[] a) { DefaultListModel<E> d = new DefaultListModel<>(); for (E e : a) d.addElement(e); setModel(d); }
    public int getSelectedIndex() { return sel.isEmpty() || sel.first() >= m.getSize() ? -1 : sel.first(); }
    public int[] getSelectedIndices() { return sel.stream().mapToInt(i -> i).toArray(); }
    public E getSelectedValue() { int i = getSelectedIndex(); return i < 0 ? null : m.getElementAt(i); }
    public java.util.List<E> getSelectedValuesList() { java.util.List<E> l = new ArrayList<>(); for (int i : sel) if (i < m.getSize()) l.add(m.getElementAt(i)); return l; }
    public void setSelectedIndex(int i) { sel.clear(); if (i >= 0) sel.add(i); Ct.change(); }
    public boolean isSelectionEmpty() { return sel.isEmpty(); }
    public void setVisibleRowCount(int n) {}
    public void setFixedCellHeight(int n) {}
    public void setFixedCellWidth(int n) {}
    protected String kind() { return "list"; }
    protected void fill(Json j) { write2(j); j.open("items", '['); for (int i = 0; i < m.getSize(); i++) j.item(String.valueOf(m.getElementAt(i))); j.close(']'); }
    protected void happened(String what, String v) { if (what.equals("select")) chosen(v); else super.happened(what, v); }
}
