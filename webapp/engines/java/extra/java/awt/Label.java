package java.awt;

public class Label extends Component {
    public static final int LEFT = 0, CENTER = 1, RIGHT = 2; private String text; private int align;
    public Label() { this(""); }
    public Label(String s) { this(s, LEFT); }
    public Label(String s, int a) { text = s; align = a; }
    protected String kind() { return "label"; }
    protected void fill(Json j) { j.put("text", text).put("align", align == 1 ? "center" : align == 2 ? "right" : "left"); }
    public void setText(String s) { text = s; Ct.change(); }
    public String getText() { return text; }
    public void setAlignment(int a) { align = a; Ct.change(); }
}
