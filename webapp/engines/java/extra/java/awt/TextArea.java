package java.awt;

public class TextArea extends TextComponent {
    public static final int SCROLLBARS_BOTH = 0, SCROLLBARS_VERTICAL_ONLY = 1, SCROLLBARS_NONE = 3; private int rows = 4, cols = 20;
    public TextArea() {}
    public TextArea(int r, int c) { rows = r; cols = c; }
    public TextArea(String s) { text = s; }
    public TextArea(String s, int r, int c) { text = s; rows = r; cols = c; }
    public TextArea(String s, int r, int c, int bars) { this(s, r, c); }
    protected String kind() { return "area"; }
    protected void fill(Json j) { super.fill(j); j.put("rows", rows).put("cols", cols); }
    public void append(String s) { setText(text + s); }
}
