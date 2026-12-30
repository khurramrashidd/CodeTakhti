package javax.swing;

import java.awt.*;
import java.awt.event.*;
import javax.swing.text.*;

public class JTextField extends JTextComponent implements SwingConstants {
    private int cols, align = LEFT;
    public JTextField() {}
    public JTextField(int n) { cols = n; }
    public JTextField(String s) { text = s == null ? "" : s; }
    public JTextField(String s, int n) { this(s); cols = n; }
    private final java.util.List<ActionListener> act = new java.util.ArrayList<>(); private String cmd;
    public void addActionListener(ActionListener l) { if (l != null) act.add(l); }
    public void removeActionListener(ActionListener l) { act.remove(l); }
    public void setActionCommand(String s) { cmd = s; }
    public void setColumns(int n) { cols = n; Ct.change(); }
    public int getColumns() { return cols; }
    public void setHorizontalAlignment(int a) { align = a; Ct.change(); }
    protected String kind() { return "field"; }
    protected void fill(Json j) { super.fill(j); j.put("cols", cols).put("align", align == CENTER ? "center" : align == RIGHT || align == TRAILING ? "right" : "left"); }
    protected void happened(String what, String v) { if (what.equals("action")) { for (ActionListener l : new java.util.ArrayList<>(act)) l.actionPerformed(new ActionEvent(this, 1001, cmd != null ? cmd : text)); } else super.happened(what, v); }
}
