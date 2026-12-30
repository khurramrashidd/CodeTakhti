package javax.swing;

public class ActionMap {
    final java.util.Map<Object, Action> m = new java.util.HashMap<>();
    public void put(Object name, Action a) { m.put(name, a); }
    public Action get(Object name) { return m.get(name); }
}
