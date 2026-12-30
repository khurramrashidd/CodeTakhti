package java.awt;

public class FlowLayout implements LayoutManager {
    public static final int LEFT = 0, CENTER = 1, RIGHT = 2, LEADING = 3, TRAILING = 4; private final int align, h, v;
    public FlowLayout() { this(CENTER, 5, 5); }
    public FlowLayout(int align) { this(align, 5, 5); }
    public FlowLayout(int align, int h, int v) { this.align = align; this.h = h; this.v = v; }
    public void write(Json j) { j.put("k", "flow").put("align", align).put("h", h).put("v", v); }
}
