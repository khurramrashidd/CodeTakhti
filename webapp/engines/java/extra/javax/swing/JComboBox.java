package javax.swing;

import java.awt.*;
import java.awt.event.*;
import java.util.*;

import java.util.List;

public class JComboBox<E> extends JComponent {
    private ListModel<E> m; private int at = -1; private boolean edit; private String typed; private final List<ActionListener> act = new ArrayList<>(); private final List<ItemListener> items = new ArrayList<>();
    public JComboBox() { m = new DefaultListModel<>(); }
    public JComboBox(E[] a) { this(); for (E e : a) addItem(e); }
    public JComboBox(Vector<E> a) { this(); for (E e : a) addItem(e); }
    public JComboBox(ComboBoxModel<E> m) { this.m = m; at = m.getSize() > 0 ? 0 : -1; }
    public void setModel(ComboBoxModel<E> m) { this.m = m; at = m.getSize() > 0 ? 0 : -1; Ct.change(); }
    private DefaultListModel<E> own() { return (DefaultListModel<E>) m; }
    public void addItem(E e) { own().addElement(e); if (at < 0) at = 0; }
    public void insertItemAt(E e, int i) { own().add(i, e); }
    public void removeItem(Object o) { own().removeElement(o); at = Math.min(at, m.getSize() - 1); }
    public void removeItemAt(int i) { own().remove(i); at = Math.min(at, m.getSize() - 1); }
    public void removeAllItems() { own().clear(); at = -1; }
    public int getItemCount() { return m.getSize(); }
    public E getItemAt(int i) { return m.getElementAt(i); }
    public Object getSelectedItem() { return typed != null ? typed : at < 0 ? null : m.getElementAt(at); }
    public int getSelectedIndex() { return at; }
    public void setSelectedIndex(int i) { if (i >= m.getSize()) throw new IllegalArgumentException("setSelectedIndex: " + i + " out of bounds"); int old = at; at = i; typed = null; Ct.change(); if (old != i) told(old); }
    public void setSelectedItem(Object o) { for (int i = 0; i < m.getSize(); i++) if (Objects.equals(m.getElementAt(i), o)) { setSelectedIndex(i); return; } }
    public void setEditable(boolean b) { edit = b; Ct.change(); }
    public void setMaximumRowCount(int n) {}
    public void addActionListener(ActionListener l) { act.add(l); }
    public void addItemListener(ItemListener l) { items.add(l); }
    private void told(int old) { if (old >= 0 && old < m.getSize()) for (ItemListener l : new ArrayList<>(items)) l.itemStateChanged(new ItemEvent(this, m.getElementAt(old), 2)); for (ItemListener l : new ArrayList<>(items)) l.itemStateChanged(new ItemEvent(this, getSelectedItem(), 1)); for (ActionListener l : new ArrayList<>(act)) l.actionPerformed(new ActionEvent(this, 1001, "comboBoxChanged")); }
    protected String kind() { return "combo"; }
    protected void fill(Json j) { j.put("at", at).put("edit", edit).put("text", edit ? String.valueOf(getSelectedItem()) : null).open("items", '['); for (int i = 0; i < m.getSize(); i++) j.item(String.valueOf(m.getElementAt(i))); j.close(']'); }
    protected void happened(String what, String v) { if (what.equals("select")) { int old = at; at = Integer.parseInt(v); typed = null; told(old); } else if (what.equals("text")) typed = v; else super.happened(what, v); }
}
