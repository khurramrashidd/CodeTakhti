package javax.swing;

import java.awt.*;
import javax.swing.text.*;

public class JTextArea extends JTextComponent {
    private int rows, cols; private boolean wrap;
    public JTextArea() {}
    public JTextArea(int r, int c) { rows = r; cols = c; }
    public JTextArea(String s) { text = s == null ? "" : s; }
    public JTextArea(String s, int r, int c) { this(s); rows = r; cols = c; }
    public void append(String s) { setText(text + s); }
    public void insert(String s, int at) { setText(text.substring(0, at) + s + text.substring(at)); }
    public void setLineWrap(boolean b) { wrap = b; Ct.change(); }
    public void setWrapStyleWord(boolean b) {}
    public void setRows(int n) { rows = n; }
    public void setColumns(int n) { cols = n; }
    public int getLineCount() { return text.split("\n", -1).length; }
    protected String kind() { return "area"; }
    protected void fill(Json j) { super.fill(j); j.put("rows", rows).put("cols", cols).put("wrap", wrap); }
}
