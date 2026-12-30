package javax.swing;

public class InputMap {
    final java.util.Map<Integer, Object> m = new java.util.HashMap<>();
    public void put(KeyStroke k, Object name) { if (k != null) m.put(k.code * (k.up ? -1 : 1), name); }
    public Object get(KeyStroke k) { return m.get(k.code * (k.up ? -1 : 1)); }
}
