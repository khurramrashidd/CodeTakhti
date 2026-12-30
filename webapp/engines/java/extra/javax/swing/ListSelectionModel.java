package javax.swing;

public interface ListSelectionModel {
    int SINGLE_SELECTION = 0, SINGLE_INTERVAL_SELECTION = 1, MULTIPLE_INTERVAL_SELECTION = 2;
    void addListSelectionListener(javax.swing.event.ListSelectionListener l);
    void setSelectionMode(int m);
}
