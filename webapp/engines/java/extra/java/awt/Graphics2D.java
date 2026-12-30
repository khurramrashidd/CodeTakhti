package java.awt;

public class Graphics2D extends Graphics {
    public Graphics2D(StringBuilder b) { super(b); }
    Graphics2D(StringBuilder b, int w, int h) { super(b); all = new int[] {w, h}; }
    public void setStroke(Stroke s) { if (s instanceof BasicStroke k) add("W", k.width); }
    public void setPaint(Color c) { setColor(c); }
    public void setBackground(Color c) {}
    public void setRenderingHint(RenderingHints.Key k, Object v) {}
    public void rotate(double a) { add("Q", a); }
    public void rotate(double a, double x, double y) { add("T", x, y); add("Q", a); add("T", -x, -y); }
    public void scale(double x, double y) { add("S", x, y); }
    public void translate(double x, double y) { add("T", x, y); }
    public void draw(Rectangle r) { drawRect(r.x, r.y, r.width, r.height); }
    public void fill(Rectangle r) { fillRect(r.x, r.y, r.width, r.height); }
}
