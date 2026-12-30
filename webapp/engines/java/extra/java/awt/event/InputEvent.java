package java.awt.event;

public class InputEvent extends ComponentEvent {
    protected int mods;
    public InputEvent(java.awt.Component s, int id) { super(s, id); }
    public boolean isShiftDown() { return (mods & 1) != 0; }
    public boolean isControlDown() { return (mods & 2) != 0; }
    public boolean isAltDown() { return (mods & 8) != 0; }
    public int getModifiers() { return mods; }
}
