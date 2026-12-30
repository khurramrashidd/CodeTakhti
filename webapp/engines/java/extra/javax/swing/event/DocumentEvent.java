package javax.swing.event;

public interface DocumentEvent {
    int getLength();
    int getOffset();
    javax.swing.text.Document getDocument();
}
