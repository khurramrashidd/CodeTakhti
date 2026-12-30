package java.awt;

public class Dimension {
    public int width, height;
    public Dimension() {}
    public Dimension(int w, int h) { width = w; height = h; }
    public Dimension(Dimension d) { this(d.width, d.height); }
    public double getWidth() { return width; }
    public double getHeight() { return height; }
    public void setSize(int w, int h) { width = w; height = h; }
    public String toString() { return "java.awt.Dimension[width=" + width + ",height=" + height + "]"; }
}
