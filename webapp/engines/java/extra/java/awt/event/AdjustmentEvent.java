package java.awt.event;

public class AdjustmentEvent extends java.awt.AWTEvent {
    private final int v;
    public AdjustmentEvent(Object s, int v) { super(s, 601); this.v = v; }
    public int getValue() { return v; }
}
