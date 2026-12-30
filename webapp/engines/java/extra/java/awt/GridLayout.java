package java.awt;

public class GridLayout implements LayoutManager {
    private int rows, cols, h, v;
    public GridLayout() { this(1, 0, 0, 0); }
    public GridLayout(int rows, int cols) { this(rows, cols, 0, 0); }
    public GridLayout(int rows, int cols, int h, int v) { if (rows == 0 && cols == 0) throw new IllegalArgumentException("rows and cols cannot both be zero"); this.rows = rows; this.cols = cols; this.h = h; this.v = v; }
    public void setHgap(int n) { h = n; }
    public void setVgap(int n) { v = n; }
    public void write(Json j) { j.put("k", "grid").put("rows", rows).put("cols", cols).put("h", h).put("v", v); }
}
