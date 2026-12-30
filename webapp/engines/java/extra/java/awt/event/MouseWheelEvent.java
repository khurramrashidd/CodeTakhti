package java.awt.event;

public class MouseWheelEvent extends MouseEvent {
    private final int turn;
    public MouseWheelEvent(java.awt.Component s, int x, int y, int turn) { super(s, 507, x, y, 0); this.turn = turn; }
    public int getWheelRotation() { return turn; }
}
