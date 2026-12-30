package java.awt;

public class BorderLayout implements LayoutManager {
    public static final String NORTH = "North", SOUTH = "South", EAST = "East", WEST = "West", CENTER = "Center", PAGE_START = "North", PAGE_END = "South", LINE_START = "West", LINE_END = "East"; private final int h, v;
    public BorderLayout() { this(0, 0); }
    public BorderLayout(int h, int v) { this.h = h; this.v = v; }
    public void write(Json j) { j.put("k", "border").put("h", h).put("v", v); }
}
