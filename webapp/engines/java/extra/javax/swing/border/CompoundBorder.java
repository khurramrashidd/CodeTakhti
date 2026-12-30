package javax.swing.border;

import java.awt.*;

public class CompoundBorder implements Border {
    private final Border a, b;
    public CompoundBorder(Border a, Border b) { this.a = a; this.b = b; }
    public void write(Json j) { if (a != null) a.write(j); if (b != null) b.write(j); }
}
