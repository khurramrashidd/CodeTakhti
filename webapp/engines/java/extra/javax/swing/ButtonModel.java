package javax.swing;

public class ButtonModel {
    private final AbstractButton b;
    ButtonModel(AbstractButton b) { this.b = b; }
    public String getActionCommand() { return b.getActionCommand(); }
    public boolean isSelected() { return b.isSelected(); }
}
