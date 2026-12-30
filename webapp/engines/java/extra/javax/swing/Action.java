package javax.swing;

public interface Action extends java.awt.event.ActionListener {
    String NAME = "Name";
    Object getValue(String k);
    void putValue(String k, Object v);
}
