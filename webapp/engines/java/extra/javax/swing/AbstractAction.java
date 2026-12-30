package javax.swing;

public abstract class AbstractAction implements Action {
    private final java.util.Map<String, Object> m = new java.util.HashMap<>();
    public AbstractAction() {}
    public AbstractAction(String n) { m.put(NAME, n); }
    public Object getValue(String k) { return m.get(k); }
    public void putValue(String k, Object v) { m.put(k, v); }
}
