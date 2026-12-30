package java.awt;

public class Color {
    public static final Color black = new Color(0, 0, 0), BLACK = black;
    public static final Color white = new Color(255, 255, 255), WHITE = white;
    public static final Color red = new Color(255, 0, 0), RED = red;
    public static final Color green = new Color(0, 255, 0), GREEN = green;
    public static final Color blue = new Color(0, 0, 255), BLUE = blue;
    public static final Color yellow = new Color(255, 255, 0), YELLOW = yellow;
    public static final Color orange = new Color(255, 200, 0), ORANGE = orange;
    public static final Color pink = new Color(255, 175, 175), PINK = pink;
    public static final Color cyan = new Color(0, 255, 255), CYAN = cyan;
    public static final Color magenta = new Color(255, 0, 255), MAGENTA = magenta;
    public static final Color gray = new Color(128, 128, 128), GRAY = gray;
    public static final Color lightGray = new Color(192, 192, 192), LIGHT_GRAY = lightGray;
    public static final Color darkGray = new Color(64, 64, 64), DARK_GRAY = darkGray;
    private final int v;
    public Color(int r, int g, int b) { this(r, g, b, 255); }
    public Color(int r, int g, int b, int a) { if ((r | g | b | a) < 0 || r > 255 || g > 255 || b > 255 || a > 255) throw new IllegalArgumentException("Color parameter outside of expected range"); v = a << 24 | r << 16 | g << 8 | b; }
    public Color(float r, float g, float b) { this((int) (r * 255 + .5), (int) (g * 255 + .5), (int) (b * 255 + .5)); }
    public Color(int rgb) { v = 0xff000000 | rgb; }
    public int getRed() { return v >> 16 & 255; }
    public int getGreen() { return v >> 8 & 255; }
    public int getBlue() { return v & 255; }
    public int getAlpha() { return v >>> 24; }
    public int getRGB() { return v; }
    public Color brighter() { return new Color(Math.min(255, Math.max(3, (int) (getRed() / .7))), Math.min(255, Math.max(3, (int) (getGreen() / .7))), Math.min(255, Math.max(3, (int) (getBlue() / .7)))); }
    public Color darker() { return new Color((int) (getRed() * .7), (int) (getGreen() * .7), (int) (getBlue() * .7)); }
    public static Color decode(String s) { return new Color(Integer.decode(s)); }
    public static Color getHSBColor(float h, float s, float b) { float x = (h - (float) Math.floor(h)) * 6; int i = (int) x; float f = x - i, p = b * (1 - s), q = b * (1 - s * f), t = b * (1 - s * (1 - f)); return switch (i) { case 0 -> new Color(b, t, p); case 1 -> new Color(q, b, p); case 2 -> new Color(p, b, t); case 3 -> new Color(p, q, b); case 4 -> new Color(t, p, b); default -> new Color(b, p, q); }; }
    /** As CSS writes it. */
    public String css() { return getAlpha() == 255 ? String.format("#%06x", v & 0xffffff) : "rgba(" + getRed() + "," + getGreen() + "," + getBlue() + "," + getAlpha() / 255.0 + ")"; }
    public boolean equals(Object o) { return o instanceof Color c && c.v == v; }
    public int hashCode() { return v; }
    public String toString() { return "java.awt.Color[r=" + getRed() + ",g=" + getGreen() + ",b=" + getBlue() + "]"; }
}
