package javax.swing.table;

import java.util.*;

public class DefaultTableModel extends AbstractTableModel {
    private final Vector<Vector<Object>> rows = new Vector<>(); private final Vector<Object> cols = new Vector<>();
    public DefaultTableModel() {}
    public DefaultTableModel(int r, int c) { for (int i = 0; i < c; i++) cols.add(null); for (int i = 0; i < r; i++) addRow(new Object[c]); }
    public DefaultTableModel(Object[] names, int r) { cols.addAll(Arrays.asList(names)); for (int i = 0; i < r; i++) addRow(new Object[names.length]); }
    public DefaultTableModel(Object[][] data, Object[] names) { cols.addAll(Arrays.asList(names)); for (Object[] r : data) addRow(r); }
    public int getRowCount() { return rows.size(); }
    public int getColumnCount() { return cols.size(); }
    public String getColumnName(int c) { return cols.get(c) == null ? super.getColumnName(c) : cols.get(c).toString(); }
    public boolean isCellEditable(int r, int c) { return true; }
    public Object getValueAt(int r, int c) { return rows.get(r).get(c); }
    public void setValueAt(Object v, int r, int c) { rows.get(r).set(c, v); fireTableDataChanged(); }
    public void addColumn(Object n) { cols.add(n); for (Vector<Object> r : rows) r.add(null); fireTableDataChanged(); }
    public void addRow(Object[] r) { Vector<Object> v = new Vector<>(Arrays.asList(r)); v.setSize(cols.size()); rows.add(v); fireTableDataChanged(); }
    public void addRow(Vector<?> r) { addRow(r.toArray()); }
    public void insertRow(int i, Object[] r) { Vector<Object> v = new Vector<>(Arrays.asList(r)); v.setSize(cols.size()); rows.add(i, v); fireTableDataChanged(); }
    public void removeRow(int i) { rows.remove(i); fireTableDataChanged(); }
    public void setRowCount(int n) { while (rows.size() > n) rows.remove(rows.size() - 1); while (rows.size() < n) addRow(new Object[cols.size()]); fireTableDataChanged(); }
    public void setColumnIdentifiers(Object[] n) { cols.clear(); cols.addAll(Arrays.asList(n)); for (Vector<Object> r : rows) r.setSize(cols.size()); fireTableDataChanged(); }
    public void setDataVector(Object[][] d, Object[] n) { rows.clear(); cols.clear(); cols.addAll(Arrays.asList(n)); for (Object[] r : d) addRow(r); fireTableDataChanged(); }
}
