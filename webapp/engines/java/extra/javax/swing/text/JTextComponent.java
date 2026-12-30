package javax.swing.text;

import java.awt.*;
import javax.swing.*;

public abstract class JTextComponent extends JComponent {
    protected String text = ""; private boolean edit = true; private final Document doc = new Document(this);
    public void setText(String s) { int n = text.length(); text = s == null ? "" : s; Ct.change(); doc.changed(n, text.length()); }
    public String getText() { return text; }
    public void setEditable(boolean b) { edit = b; Ct.change(); }
    public boolean isEditable() { return edit; }
    public Document getDocument() { return doc; }
    public void setCaretPosition(int p) {}
    public int getCaretPosition() { return text.length(); }
    public void selectAll() {}
    public String getSelectedText() { return null; }
    public void setMargin(Insets i) {}
    protected void fill(Json j) { j.put("text", text).put("fixed", !edit); }
    protected void happened(String what, String v) { if (what.equals("text")) { int n = text.length(); text = v; doc.changed(n, v.length()); } else super.happened(what, v); }
}
