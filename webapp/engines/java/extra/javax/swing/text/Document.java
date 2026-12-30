package javax.swing.text;

import javax.swing.event.*;
import java.util.*;

public class Document {
    private final JTextComponent c; private final List<DocumentListener> all = new ArrayList<>();
    Document(JTextComponent c) { this.c = c; }
    public void addDocumentListener(DocumentListener l) { all.add(l); }
    public void removeDocumentListener(DocumentListener l) { all.remove(l); }
    public int getLength() { return c.getText().length(); }
    public String getText(int a, int n) { return c.getText().substring(a, a + n); }
    void changed(int was, int now) { if (all.isEmpty()) return; DocumentEvent e = new DocumentEvent() { public int getLength() { return Math.abs(now - was); } public int getOffset() { return Math.min(was, now); } public Document getDocument() { return Document.this; } }; for (DocumentListener l : new ArrayList<>(all)) if (now >= was) l.insertUpdate(e); else l.removeUpdate(e); }
}
