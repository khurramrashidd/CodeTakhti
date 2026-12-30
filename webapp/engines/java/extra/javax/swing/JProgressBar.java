package javax.swing;

import java.awt.*;

public class JProgressBar extends JComponent {
    private int min, max = 100, v; private boolean text, busy; private String s;
    public JProgressBar() {}
    public JProgressBar(int a, int b) { min = a; max = b; v = a; }
    public JProgressBar(int o, int a, int b) { this(a, b); }
    public void setValue(int n) { v = Math.max(min, Math.min(max, n)); Ct.change(); }
    public int getValue() { return v; }
    public void setMinimum(int n) { min = n; Ct.change(); }
    public void setMaximum(int n) { max = n; Ct.change(); }
    public int getMaximum() { return max; }
    public void setStringPainted(boolean b) { text = b; Ct.change(); }
    public void setString(String t) { s = t; Ct.change(); }
    public void setIndeterminate(boolean b) { busy = b; Ct.change(); }
    protected String kind() { return "progress"; }
    protected void fill(Json j) { j.put("min", min).put("max", max).put("v", v).put("busy", busy); if (text) j.put("text", s != null ? s : Math.round((v - min) * 100.0 / Math.max(1, max - min)) + "%"); }
}
