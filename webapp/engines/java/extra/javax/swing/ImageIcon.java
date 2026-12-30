package javax.swing;

import java.awt.*;

public class ImageIcon implements Icon {
    private final java.awt.Image i;
    public ImageIcon(String f) { i = new java.awt.Image(f, -1, -1); }
    public ImageIcon(java.awt.Image i) { this.i = i; }
    public ImageIcon(java.net.URL u) { this(u == null ? "" : u.getPath()); }
    public java.awt.Image getImage() { return i; }
    public int getIconWidth() { return i.width(); }
    public int getIconHeight() { return i.height(); }
    static void write(Json j, Icon i) { if (i instanceof ImageIcon m) j.raw("icon", "[" + Json.quote(m.i.file()) + "," + m.i.width() + "," + m.i.height() + "]"); }
}
