package javax.swing.table;

import java.util.*;
import javax.swing.event.*;

public abstract class AbstractTableModel implements TableModel {
    private final List<TableModelListener> all = new ArrayList<>();
    public String getColumnName(int c) { String s = ""; for (int i = c; i >= 0; i = i / 26 - 1) s = (char) ('A' + i % 26) + s; return s; }
    public boolean isCellEditable(int r, int c) { return false; }
    public void setValueAt(Object v, int r, int c) {}
    public void addTableModelListener(TableModelListener l) { all.add(l); }
    public void fireTableDataChanged() { java.awt.Ct.change(); for (TableModelListener l : all) l.tableChanged(new TableModelEvent(this)); }
    public void fireTableStructureChanged() { fireTableDataChanged(); }
    public void fireTableRowsInserted(int a, int b) { fireTableDataChanged(); }
    public void fireTableRowsDeleted(int a, int b) { fireTableDataChanged(); }
    public void fireTableRowsUpdated(int a, int b) { fireTableDataChanged(); }
    public void fireTableCellUpdated(int a, int b) { fireTableDataChanged(); }
}
