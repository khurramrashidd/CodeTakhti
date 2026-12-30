package javax.swing;

public class SpinnerNumberModel implements SpinnerModel {
    double v, step; Double min, max; private final boolean whole;
    public SpinnerNumberModel() { this(0, null, null, 1); }
    public SpinnerNumberModel(int v, int min, int max, int step) { this(v, (Number) min, (Number) max, step); }
    public SpinnerNumberModel(double v, double min, double max, double step) { this(v, (Number) min, (Number) max, step); }
    private SpinnerNumberModel(Number v, Number min, Number max, Number step) { this.v = v.doubleValue(); this.min = min == null ? null : min.doubleValue(); this.max = max == null ? null : max.doubleValue(); this.step = step.doubleValue(); whole = v instanceof Integer; }
    public Object getValue() { if (whole) return (int) v; return v; }
    public void setValue(Object o) { v = ((Number) o).doubleValue(); }
}
