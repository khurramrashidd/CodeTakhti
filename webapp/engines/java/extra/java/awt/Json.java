package java.awt;

/** Writes the description of a window. */
public class Json {
    private final StringBuilder b = new StringBuilder(); private boolean first = true;
    private void comma() { if (!first) b.append(','); first = false; }
    public static String quote(String s) { if (s == null) return "null"; StringBuilder q = new StringBuilder("\""); for (int i = 0; i < s.length(); i++) { char c = s.charAt(i); if (c == '"' || c == '\\') q.append('\\').append(c); else if (c < 32) q.append(String.format("\\u%04x", (int) c)); else q.append(c); } return q.append('"').toString(); }
    public Json open(char c) { comma(); b.append(c); first = true; return this; }
    public Json open(String k, char c) { comma(); b.append(quote(k)).append(':').append(c); first = true; return this; }
    public Json close(char c) { b.append(c); first = false; return this; }
    public Json put(String k, String v) { if (v == null) return this; comma(); b.append(quote(k)).append(':').append(quote(v)); return this; }
    public Json put(String k, int v) { comma(); b.append(quote(k)).append(':').append(v); return this; }
    public Json put(String k, boolean v) { if (!v) return this; comma(); b.append(quote(k)).append(":1"); return this; }
    public Json raw(String k, String v) { comma(); b.append(quote(k)).append(':').append(v); return this; }
    public Json item(String v) { comma(); b.append(quote(v)); return this; }
    public Json rawItem(String v) { comma(); b.append(v); return this; }
    public String toString() { return b.toString(); }
}
