package java.awt;

public class BasicStroke implements Stroke {
    public static final int CAP_BUTT = 0, CAP_ROUND = 1, CAP_SQUARE = 2, JOIN_MITER = 0, JOIN_ROUND = 1, JOIN_BEVEL = 2; final float width;
    public BasicStroke() { this(1); }
    public BasicStroke(float w) { width = w; }
    public BasicStroke(float w, int cap, int join) { width = w; }
    public BasicStroke(float w, int cap, int join, float limit, float[] dash, float phase) { width = w; }
    public float getLineWidth() { return width; }
}
