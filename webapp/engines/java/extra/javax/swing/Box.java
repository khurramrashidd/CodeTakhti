package javax.swing;

import java.awt.*;

public class Box extends JComponent {
    private int a, b, glue;
    public Box(int axis) { setLayout(new BoxLayout(this, axis)); }
    private static Box gap(int a, int b, int glue) { Box x = new Box(0); x.a = a; x.b = b; x.glue = glue; return x; }
    public static Box createHorizontalBox() { return new Box(0); }
    public static Box createVerticalBox() { return new Box(1); }
    public static Component createVerticalStrut(int n) { return gap(0, n, 0); }
    public static Component createHorizontalStrut(int n) { return gap(n, 0, 0); }
    public static Component createRigidArea(Dimension d) { return gap(d.width, d.height, 0); }
    public static Component createVerticalGlue() { return gap(0, 0, 1); }
    public static Component createHorizontalGlue() { return gap(0, 0, 1); }
    public static Component createGlue() { return gap(0, 0, 1); }
    protected String kind() { return a + b + glue > 0 ? "gap" : "panel"; }
    protected void fill(Json j) { if (a + b + glue > 0) j.put("gw", a).put("gh", b).put("glue", glue); else super.fill(j); }
}
