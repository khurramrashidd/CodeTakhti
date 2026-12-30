package javax.swing.border;

import java.awt.*;

public class LineBorder implements Border {
    private final Color c; private final int n; private final boolean round;
    public LineBorder(Color c) { this(c, 1); }
    public LineBorder(Color c, int n) { this(c, n, false); }
    public LineBorder(Color c, int n, boolean round) { this.c = c; this.n = n; this.round = round; }
    public void write(Json j) { j.put("line", c.css()).put("thick", n).put("round", round); }
}
