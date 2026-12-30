package java.awt;

public class Rectangle {
    public int x, y, width, height;
    public Rectangle() {}
    public Rectangle(int x, int y, int w, int h) { this.x = x; this.y = y; width = w; height = h; }
    public Rectangle(int w, int h) { this(0, 0, w, h); }
    public double getX() { return x; }
    public double getY() { return y; }
    public double getWidth() { return width; }
    public double getHeight() { return height; }
    public boolean contains(int a, int b) { return a >= x && b >= y && a < x + width && b < y + height; }
    public boolean contains(Point p) { return contains(p.x, p.y); }
    public boolean intersects(Rectangle r) { return r.width > 0 && r.height > 0 && width > 0 && height > 0 && r.x < x + width && r.x + r.width > x && r.y < y + height && r.y + r.height > y; }
    public void setBounds(int a, int b, int w, int h) { x = a; y = b; width = w; height = h; }
    public void setLocation(int a, int b) { x = a; y = b; }
    public void translate(int a, int b) { x += a; y += b; }
    public String toString() { return "java.awt.Rectangle[x=" + x + ",y=" + y + ",width=" + width + ",height=" + height + "]"; }
}
