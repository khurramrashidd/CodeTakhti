package java.awt;

public class Image {
    public static final int SCALE_SMOOTH = 4, SCALE_DEFAULT = 1, SCALE_FAST = 2; final String file; protected int w, h; protected StringBuilder drawn; private Graphics2D g;
    public Image(String file, int w, int h) { this.file = file; if (w < 0 && file != null) { int n = Ct.size(file); if (n > 0) { w = n >> 16; h = n & 65535; } } this.w = w; this.h = h; }
    public Image getScaledInstance(int w, int h, int how) { if (w < 0) w = Math.max(1, this.w * h / Math.max(1, this.h)); if (h < 0) h = Math.max(1, this.h * w / Math.max(1, this.w)); Image i = new Image(file, w, h); i.drawn = drawn; return i; }
    public String file() { return file; }
    public int width() { return w; }
    public int height() { return h; }
    public int getWidth(Object o) { return w; }
    public int getHeight(Object o) { return h; }
    public Graphics getGraphics() { if (g == null) { drawn = new StringBuilder(); g = new Graphics2D(drawn, w, h); } return g; }
    public void flush() {}
    /** For the page: a file, or what was drawn. */
    void write(Graphics to, int x, int y, int a, int b) { if (drawn != null) { StringBuilder s = to.b; if (s.length() > 0) s.append(','); s.append("[\"B\",").append(x).append(',').append(y).append(',').append(a).append(',').append(b).append(',').append(w).append(',').append(h).append(",[").append(drawn).append("]]"); } else if (file != null) to.add("i", file, x, y, a, b); }
}
