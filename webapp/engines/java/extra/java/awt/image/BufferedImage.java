package java.awt.image;

import java.awt.*;

public class BufferedImage extends Image {
    public static final int TYPE_INT_RGB = 1, TYPE_INT_ARGB = 2, TYPE_3BYTE_BGR = 5;
    public BufferedImage(int w, int h, int type) { super(null, w, h); getGraphics(); }
    public BufferedImage(String file) { super(file, -1, -1); }
    public int getWidth() { return w; }
    public int getHeight() { return h; }
    public Graphics2D createGraphics() { return (Graphics2D) getGraphics(); }
    public void setRGB(int x, int y, int rgb) { Graphics g = getGraphics(); g.setColor(new Color(rgb)); g.fillRect(x, y, 1, 1); }
}
