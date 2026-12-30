package java.awt.event;

public class ItemEvent extends java.awt.AWTEvent {
    public static final int SELECTED = 1, DESELECTED = 2; private final Object item; private final int state;
    public ItemEvent(Object s, Object item, int state) { super(s, 701); this.item = item; this.state = state; }
    public Object getItem() { return item; }
    public int getStateChange() { return state; }
    public Object getItemSelectable() { return getSource(); }
}
