package java.awt;

import java.awt.event.*;

public class TextField extends TextComponent {
    private int cols; private char echo;
    public TextField() {}
    public TextField(int n) { cols = n; }
    public TextField(String s) { text = s; }
    public TextField(String s, int n) { text = s; cols = n; }
    protected final java.util.List<ActionListener> act = new java.util.ArrayList<>(); protected String cmd;
    public void addActionListener(ActionListener l) { if (l != null) act.add(l); }
    public void removeActionListener(ActionListener l) { act.remove(l); }
    public void setActionCommand(String s) { cmd = s; }
    protected void fire(String c) { for (ActionListener l : new java.util.ArrayList<>(act)) l.actionPerformed(new ActionEvent(this, 1001, cmd != null ? cmd : c)); }
    protected String kind() { return "field"; }
    protected void fill(Json j) { super.fill(j); j.put("cols", cols).put("secret", echo != 0); }
    protected void happened(String what, String v) { if (what.equals("action")) fire(text); else super.happened(what, v); }
    public void setEchoChar(char c) { echo = c; Ct.change(); }
    public void setColumns(int n) { cols = n; }
}
