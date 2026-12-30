package java.awt;

/** Writes down what is drawn. The page does the drawing. */
public abstract class Graphics {
    protected final StringBuilder b; protected Color color = Color.black; protected Font font = new Font("Dialog", 0, 12); protected int[] all;
    /** A picture that is painted over as a whole does not need what was drawn before. */
    private boolean covers(String k, Object[] v) { return (k.equals("R") || k.equals("c")) && color.getAlpha() == 255 && (Integer) v[0] <= 0 && (Integer) v[1] <= 0 && (Integer) v[0] + (Integer) v[2] >= all[0] && (Integer) v[1] + (Integer) v[3] >= all[1]; }
    protected Graphics(StringBuilder b) { this.b = b; }
    protected void add(String k, Object... v) { if (b.length() > 2000000) return; if (all != null && covers(k, v)) { b.setLength(0); if (!k.equals("c")) { add("C", color.css()); add("F", font.css()); } } if (b.length() > 0) b.append(','); b.append("[\"").append(k).append('"'); for (Object o : v) b.append(',').append(o instanceof String s ? Json.quote(s) : o); b.append(']'); }
    public void setColor(Color c) { if (c == null) return; color = c; add("C", c.css()); }
    public Color getColor() { return color; }
    public void setFont(Font f) { if (f == null) return; font = f; add("F", f.css()); }
    public Font getFont() { return font; }
    public FontMetrics getFontMetrics() { return new FontMetrics(font); }
    public FontMetrics getFontMetrics(Font f) { return new FontMetrics(f); }
    public void drawLine(int a, int b, int c, int d) { add("l", a, b, c, d); }
    public void drawRect(int a, int b, int c, int d) { add("r", a, b, c, d); }
    public void fillRect(int a, int b, int c, int d) { add("R", a, b, c, d); }
    public void clearRect(int a, int b, int c, int d) { add("c", a, b, c, d); }
    public void drawOval(int a, int b, int c, int d) { add("o", a, b, c, d); }
    public void fillOval(int a, int b, int c, int d) { add("O", a, b, c, d); }
    public void drawRoundRect(int a, int b, int c, int d, int e, int f) { add("u", a, b, c, d, e, f); }
    public void fillRoundRect(int a, int b, int c, int d, int e, int f) { add("U", a, b, c, d, e, f); }
    public void drawArc(int a, int b, int c, int d, int e, int f) { add("a", a, b, c, d, e, f); }
    public void fillArc(int a, int b, int c, int d, int e, int f) { add("A", a, b, c, d, e, f); }
    public void draw3DRect(int a, int b, int c, int d, boolean up) { drawRect(a, b, c, d); }
    private static String list(int[] x, int[] y, int n) { StringBuilder s = new StringBuilder(); for (int i = 0; i < n; i++) s.append(i > 0 ? " " : "").append(x[i]).append(' ').append(y[i]); return s.toString(); }
    public void drawPolygon(int[] x, int[] y, int n) { add("p", list(x, y, n)); }
    public void fillPolygon(int[] x, int[] y, int n) { add("P", list(x, y, n)); }
    public void drawPolyline(int[] x, int[] y, int n) { add("y", list(x, y, n)); }
    public void drawPolygon(Polygon p) { drawPolygon(p.xpoints, p.ypoints, p.npoints); }
    public void fillPolygon(Polygon p) { fillPolygon(p.xpoints, p.ypoints, p.npoints); }
    public void drawString(String s, int x, int y) { add("t", s, x, y); }
    public void drawString(String s, float x, float y) { add("t", s, x, y); }
    public boolean drawImage(Image i, int x, int y, Object o) { if (i != null) i.write(this, x, y, i.w, i.h); return true; }
    public boolean drawImage(Image i, int x, int y, int w, int h, Object o) { if (i != null) i.write(this, x, y, w, h); return true; }
    public void translate(int x, int y) { add("T", x, y); }
    public void setClip(int a, int b, int c, int d) {}
    public Graphics create() { return this; }
    public void dispose() {}
}
