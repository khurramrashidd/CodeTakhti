package javax.swing;

import java.awt.*;
import java.awt.event.*;
import java.util.*;

import java.util.List;
import javax.swing.event.*;

public abstract class AbstractButton extends JComponent implements SwingConstants {
    protected String text = ""; private String cmd; protected boolean on; ButtonGroup group; private Icon icon; private final List<ActionListener> act = new ArrayList<>(); private final List<ItemListener> items = new ArrayList<>(); private final List<ChangeListener> change = new ArrayList<>();
    public void addActionListener(ActionListener l) { if (l != null) act.add(l); }
    public void removeActionListener(ActionListener l) { act.remove(l); }
    public ActionListener[] getActionListeners() { return act.toArray(new ActionListener[0]); }
    public void addItemListener(ItemListener l) { items.add(l); }
    public void addChangeListener(ChangeListener l) { change.add(l); }
    public void setAction(Action a) { setText(String.valueOf(a.getValue(Action.NAME))); addActionListener(a); }
    public void setText(String s) { text = s == null ? "" : s; Ct.change(); }
    public String getText() { return text; }
    public void setActionCommand(String s) { cmd = s; }
    public String getActionCommand() { return cmd != null ? cmd : text; }
    public void setIcon(Icon i) { icon = i; Ct.change(); }
    public void setMnemonic(int k) {}
    public void setMnemonic(char k) {}
    public void setFocusPainted(boolean b) {}
    public void setBorderPainted(boolean b) {}
    public void setContentAreaFilled(boolean b) {}
    public void setMargin(Insets i) {}
    public void setHorizontalAlignment(int a) {}
    public void setHorizontalTextPosition(int a) {}
    public void setVerticalTextPosition(int a) {}
    public boolean isSelected() { return on; }
    public void setSelected(boolean b) { if (on == b) return; on = b; if (group != null && b) group.chosen(this); Ct.change(); for (ItemListener l : new ArrayList<>(items)) l.itemStateChanged(new ItemEvent(this, this, b ? 1 : 2)); for (ChangeListener l : new ArrayList<>(change)) l.stateChanged(new ChangeEvent(this)); }
    public void doClick() { happened("action", ""); }
    protected void fire() { for (ActionListener l : new ArrayList<>(act)) l.actionPerformed(new ActionEvent(this, 1001, getActionCommand())); }
    protected void fill(Json j) { j.put("text", text).put("on", on); ImageIcon.write(j, icon); }
    protected void happened(String what, String v) { if (what.equals("action")) fire(); else if (what.equals("check")) { setSelected(group != null || v.equals("1")); fire(); } else super.happened(what, v); }
}
