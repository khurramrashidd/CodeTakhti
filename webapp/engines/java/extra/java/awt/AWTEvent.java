package java.awt;

public class AWTEvent extends java.util.EventObject {
    protected final int id; private boolean used;
    public AWTEvent(Object s, int id) { super(s); this.id = id; }
    public int getID() { return id; }
    public void consume() { used = true; }
    public boolean isConsumed() { return used; }
}
