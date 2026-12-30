package javax.swing;

import java.awt.*;
import java.util.*;
import javax.swing.event.*;

public class JSlider extends JComponent implements SwingConstants {
    private int min, max, v; private boolean labels; private final java.util.List<ChangeListener> all = new ArrayList<>();
    public JSlider() { this(0, 100, 50); }
    public JSlider(int a, int b) { this(a, b, (a + b) / 2); }
    public JSlider(int a, int b, int v) { min = a; max = b; this.v = v; }
    public JSlider(int o, int a, int b, int v) { this(a, b, v); }
    public int getValue() { return v; }
    public void setValue(int n) { n = Math.max(min, Math.min(max, n)); if (n == v) return; v = n; Ct.change(); for (ChangeListener l : new ArrayList<>(all)) l.stateChanged(new ChangeEvent(this)); }
    public void setMinimum(int n) { min = n; Ct.change(); }
    public void setMaximum(int n) { max = n; Ct.change(); }
    public int getMinimum() { return min; }
    public int getMaximum() { return max; }
    public boolean getValueIsAdjusting() { return false; }
    public void setMajorTickSpacing(int n) {}
    public void setMinorTickSpacing(int n) {}
    public void setPaintTicks(boolean b) {}
    public void setPaintLabels(boolean b) { labels = b; Ct.change(); }
    public void setOrientation(int o) {}
    public void addChangeListener(ChangeListener l) { all.add(l); }
    protected String kind() { return "slider"; }
    protected void fill(Json j) { j.put("min", min).put("max", max).put("v", v).put("labels", labels); }
    protected void happened(String what, String x) { if (what.equals("value")) setValue(Integer.parseInt(x)); else super.happened(what, x); }
}
