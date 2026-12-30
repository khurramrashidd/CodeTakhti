package javax.swing.table;

public interface TableModel {
    int getRowCount();
    int getColumnCount();
    String getColumnName(int c);
    boolean isCellEditable(int r, int c);
    Object getValueAt(int r, int c);
    void setValueAt(Object v, int r, int c);
    default Class<?> getColumnClass(int c) { return Object.class; }
    default void addTableModelListener(javax.swing.event.TableModelListener l) {}
}
