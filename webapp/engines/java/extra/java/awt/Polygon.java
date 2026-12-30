package java.awt;

public class Polygon {
    public int npoints; public int[] xpoints = new int[4], ypoints = new int[4];
    public Polygon() {}
    public Polygon(int[] x, int[] y, int n) { npoints = n; xpoints = java.util.Arrays.copyOf(x, n); ypoints = java.util.Arrays.copyOf(y, n); }
    public void addPoint(int x, int y) { if (npoints == xpoints.length) { xpoints = java.util.Arrays.copyOf(xpoints, npoints * 2 + 1); ypoints = java.util.Arrays.copyOf(ypoints, npoints * 2 + 1); } xpoints[npoints] = x; ypoints[npoints++] = y; }
}
