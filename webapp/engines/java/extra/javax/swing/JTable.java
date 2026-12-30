package javax.swing;

import java.awt.*;
import java.util.*;
import javax.swing.event.*;
import javax.swing.table.*;

public class JTable extends JComponent {
    public static final int AUTO_RESIZE_OFF = 0, AUTO_RESIZE_ALL_COLUMNS = 4; private TableModel m; private final JTableHeader head = new JTableHeader();
    public JTable() { this(new DefaultTableModel()); }
    public JTable(int r, int c) { this(new DefaultTableModel(r, c)); }
    public JTable(TableModel m) { this.m = m; }
    public JTable(Object[][] d, Object[] n) { this(new DefaultTableModel(d, n)); }
    protected final java.util.TreeSet<Integer> sel = new java.util.TreeSet<>(); private boolean many = true; private final java.util.List<ListSelectionListener> pick = new java.util.ArrayList<>();
    public void setSelectionMode(int m) { many = m != 0; Ct.change(); }
    public void addListSelectionListener(ListSelectionListener l) { pick.add(l); }
    public void clearSelection() { sel.clear(); Ct.change(); }
    protected void chosen(String v) { sel.clear(); for (String s : v.split(" ")) if (!s.isEmpty()) sel.add(Integer.parseInt(s)); for (ListSelectionListener l : new java.util.ArrayList<>(pick)) l.valueChanged(new ListSelectionEvent(this, sel.isEmpty() ? -1 : sel.first())); }
    protected void write2(Json j) { j.raw("sel", sel.toString()).put("many", many); }
    public ListSelectionModel getSelectionModel() { return new ListSelectionModel() { public void addListSelectionListener(ListSelectionListener l) { JTable.this.addListSelectionListener(l); } public void setSelectionMode(int n) { JTable.this.setSelectionMode(n); } }; }
    public TableModel getModel() { return m; }
    public void setModel(TableModel m) { this.m = m; sel.clear(); Ct.change(); }
    public int getRowCount() { return m.getRowCount(); }
    public int getColumnCount() { return m.getColumnCount(); }
    public String getColumnName(int c) { return m.getColumnName(c); }
    public Object getValueAt(int r, int c) { return m.getValueAt(r, c); }
    public void setValueAt(Object v, int r, int c) { m.setValueAt(v, r, c); Ct.change(); }
    public int getSelectedRow() { return sel.isEmpty() || sel.first() >= m.getRowCount() ? -1 : sel.first(); }
    public int[] getSelectedRows() { return sel.stream().mapToInt(i -> i).toArray(); }
    public int getSelectedColumn() { return sel.isEmpty() ? -1 : 0; }
    public void setRowSelectionInterval(int a, int b) { sel.clear(); for (int i = a; i <= b; i++) sel.add(i); Ct.change(); }
    public int convertRowIndexToModel(int r) { return r; }
    public JTableHeader getTableHeader() { return head; }
    public void setRowHeight(int n) {}
    public void setAutoResizeMode(int n) {}
    public void setFillsViewportHeight(boolean b) {}
    public void setAutoCreateRowSorter(boolean b) {}
    public void setGridColor(Color c) {}
    public void setShowGrid(boolean b) {}
    protected String kind() { return "table"; }
    protected void fill(Json j) { write2(j); int n = m.getColumnCount(); j.open("cols", '['); for (int c = 0; c < n; c++) j.item(m.getColumnName(c)); j.close(']'); j.open("rows", '['); for (int r = 0; r < Math.min(500, m.getRowCount()); r++) { j.open('['); for (int c = 0; c < n; c++) { Object o = m.getValueAt(r, c); j.item(o == null ? "" : o.toString()); } j.close(']'); } j.close(']').put("edit", m.getRowCount() > 0 && n > 0 && m.isCellEditable(0, n - 1)); }
    protected void happened(String what, String v) { if (what.equals("select")) chosen(v); else if (what.equals("cell")) { String[] p = v.split(" ", 3); int r = Integer.parseInt(p[0]), c = Integer.parseInt(p[1]); if (m.isCellEditable(r, c)) m.setValueAt(p[2], r, c); Ct.change(); } else super.happened(what, v); }
}
