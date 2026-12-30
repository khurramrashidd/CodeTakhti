package java.awt;

import java.awt.event.*;
import java.util.*;

public abstract class TextComponent extends Component {
    protected String text = ""; private boolean edit = true; private final java.util.List<TextListener> change = new ArrayList<>();
    public void setText(String s) { text = s == null ? "" : s; Ct.change(); }
    public String getText() { return text; }
    public void setEditable(boolean b) { edit = b; Ct.change(); }
    public void addTextListener(TextListener l) { change.add(l); }
    public String getSelectedText() { return ""; }
    public void selectAll() {}
    protected void fill(Json j) { j.put("text", text).put("fixed", !edit); }
    protected void happened(String what, String v) { if (what.equals("text")) { text = v; for (TextListener l : change) l.textValueChanged(new TextEvent(this)); } else super.happened(what, v); }
}
