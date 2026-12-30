package java.awt;

public class FontMetrics {
    private final Font f;
    FontMetrics(Font f) { this.f = f; }
    public int stringWidth(String s) { double n = 0; boolean mono = f.css().endsWith("monospace"); for (char c : s.toCharArray()) n += mono ? .6 : "iljt.,;:!|'I ".indexOf(c) >= 0 ? .28 : "mwMW@".indexOf(c) >= 0 ? .85 : Character.isUpperCase(c) ? .67 : .53; return (int) Math.round(n * f.getSize() * (f.isBold() ? 1.06 : 1)); }
    public int charWidth(char c) { return stringWidth(String.valueOf(c)); }
    public int getHeight() { return Math.round(f.getSize() * 1.17f); }
    public int getAscent() { return Math.round(f.getSize() * .93f); }
    public int getDescent() { return Math.round(f.getSize() * .21f); }
}
