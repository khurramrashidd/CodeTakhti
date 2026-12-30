package javax.swing;

import java.awt.*;
import java.util.*;
import javax.swing.event.*;

public class JSpinner extends JComponent {
    private SpinnerModel m; private final java.util.List<ChangeListener> all = new ArrayList<>();
    public JSpinner() { this(new SpinnerNumberModel()); }
    public JSpinner(SpinnerModel m) { this.m = m; }
    public Object getValue() { return m.getValue(); }
    public void setValue(Object o) { m.setValue(o); Ct.change(); for (ChangeListener l : new ArrayList<>(all)) l.stateChanged(new ChangeEvent(this)); }
    public SpinnerModel getModel() { return m; }
    public void addChangeListener(ChangeListener l) { all.add(l); }
    protected String kind() { return "spinner"; }
    protected void fill(Json j) { j.put("text", String.valueOf(m.getValue())); if (m instanceof SpinnerNumberModel n) { j.put("step", String.valueOf(n.step)); if (n.min != null) j.put("min", String.valueOf(n.min)); if (n.max != null) j.put("max", String.valueOf(n.max)); } }
    protected void happened(String what, String v) { if (what.equals("text")) { try { setValue(m.getValue() instanceof Integer ? (Object) (int) Double.parseDouble(v) : (Object) Double.parseDouble(v)); } catch (NumberFormatException e) { Ct.change(); } } else super.happened(what, v); }
}
