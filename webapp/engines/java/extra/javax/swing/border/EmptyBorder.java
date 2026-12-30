package javax.swing.border;

import java.awt.*;

public class EmptyBorder implements Border {
    private final int t, l, b, r;
    public EmptyBorder(int t, int l, int b, int r) { this.t = t; this.l = l; this.b = b; this.r = r; }
    public void write(Json j) { j.raw("pad", "[" + t + "," + r + "," + b + "," + l + "]"); }
}
