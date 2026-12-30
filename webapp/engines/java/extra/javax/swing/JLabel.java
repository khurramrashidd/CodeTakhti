package javax.swing;

import java.awt.*;

public class JLabel extends JComponent implements SwingConstants {
    private String text; private int align = LEFT; private Icon icon;
    public JLabel() { this(""); }
    public JLabel(String s) { text = s; setOpaque(false); }
    public JLabel(String s, int a) { this(s); align = a; }
    public JLabel(Icon i) { this(""); icon = i; align = CENTER; }
    public JLabel(String s, Icon i, int a) { this(s, a); icon = i; }
    protected String kind() { return "label"; }
    protected void fill(Json j) { j.put("text", text).put("align", align == CENTER ? "center" : align == RIGHT || align == TRAILING ? "right" : "left"); ImageIcon.write(j, icon); }
    public void setText(String s) { text = s; Ct.change(); }
    public String getText() { return text; }
    public void setHorizontalAlignment(int a) { align = a; Ct.change(); }
    public void setVerticalAlignment(int a) {}
    public void setHorizontalTextPosition(int a) {}
    public void setVerticalTextPosition(int a) {}
    public void setIcon(Icon i) { icon = i; Ct.change(); }
    public Icon getIcon() { return icon; }
    public void setLabelFor(Component c) {}
}
