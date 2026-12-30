package javax.swing.event;

public class ListSelectionEvent extends java.util.EventObject {
    private final int i;
    public ListSelectionEvent(Object s, int i) { super(s); this.i = i; }
    public boolean getValueIsAdjusting() { return false; }
    public int getFirstIndex() { return i; }
    public int getLastIndex() { return i; }
}
