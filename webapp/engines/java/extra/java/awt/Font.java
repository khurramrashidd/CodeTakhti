package java.awt;

public class Font {
    public static final int PLAIN = 0, BOLD = 1, ITALIC = 2; public static final String SERIF = "Serif", SANS_SERIF = "SansSerif", MONOSPACED = "Monospaced", DIALOG = "Dialog";
    private final String name; private final int style, size;
    public Font(String name, int style, int size) { this.name = name; this.style = style; this.size = size; }
    public String getName() { return name; }
    public String getFamily() { return name; }
    public int getSize() { return size; }
    public int getStyle() { return style; }
    public boolean isBold() { return (style & 1) != 0; }
    public boolean isItalic() { return (style & 2) != 0; }
    public Font deriveFont(float s) { return new Font(name, style, Math.round(s)); }
    public Font deriveFont(int st) { return new Font(name, st, size); }
    public Font deriveFont(int st, float s) { return new Font(name, st, Math.round(s)); }
    public String css() { String n = String.valueOf(name).toLowerCase(); return (isItalic() ? "italic " : "") + (isBold() ? "bold " : "") + size + "px " + (n.contains("mono") || n.contains("courier") || n.contains("consol") ? "monospace" : n.equals("serif") || n.contains("times") || n.contains("georgia") ? "serif" : "sans-serif"); }
    public String toString() { return "java.awt.Font[family=" + name + ",name=" + name + ",style=" + style + ",size=" + size + "]"; }
}
