package javax.swing;

import java.util.*;

public class ButtonGroup {
    private final List<AbstractButton> all = new ArrayList<>(); private AbstractButton on;
    public void add(AbstractButton b) { all.add(b); b.group = this; if (b.on) { if (on == null) on = b; else b.on = false; } }
    public void remove(AbstractButton b) { all.remove(b); b.group = null; }
    void chosen(AbstractButton b) { AbstractButton old = on; on = b; if (old != null && old != b) old.setSelected(false); }
    public void clearSelection() { AbstractButton old = on; on = null; if (old != null) old.setSelected(false); }
    public ButtonModel getSelection() { return on == null ? null : new ButtonModel(on); }
    public Enumeration<AbstractButton> getElements() { return Collections.enumeration(all); }
    public int getButtonCount() { return all.size(); }
}
