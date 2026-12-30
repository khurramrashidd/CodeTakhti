package java.awt;

public class Point {
    public int x, y;
    public Point() {}
    public Point(int x, int y) { this.x = x; this.y = y; }
    public Point(Point p) { this(p.x, p.y); }
    public double getX() { return x; }
    public double getY() { return y; }
    public void setLocation(int x, int y) { this.x = x; this.y = y; }
    public void translate(int a, int b) { x += a; y += b; }
    public double distance(Point p) { return Math.hypot(x - p.x, y - p.y); }
    public boolean equals(Object o) { return o instanceof Point p && p.x == x && p.y == y; }
    public int hashCode() { return x * 31 + y; }
    public String toString() { return "java.awt.Point[x=" + x + ",y=" + y + "]"; }
}
