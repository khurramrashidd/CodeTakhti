package java.awt;

import java.awt.event.*;

public class Button extends Component {
    private String text;
    public Button() { this(""); }
    public Button(String s) { text = s; }
    protected final java.util.List<ActionListener> act = new java.util.ArrayList<>(); protected String cmd;
    public void addActionListener(ActionListener l) { if (l != null) act.add(l); }
    public void removeActionListener(ActionListener l) { act.remove(l); }
    public void setActionCommand(String s) { cmd = s; }
    protected void fire(String c) { for (ActionListener l : new java.util.ArrayList<>(act)) l.actionPerformed(new ActionEvent(this, 1001, cmd != null ? cmd : c)); }
    protected String kind() { return "button"; }
    protected void fill(Json j) { j.put("text", text); }
    protected void happened(String what, String v) { if (what.equals("action")) fire(text); else super.happened(what, v); }
    public void setLabel(String s) { text = s; Ct.change(); }
    public String getLabel() { return text; }
    public String getActionCommand() { return cmd != null ? cmd : text; }
}
