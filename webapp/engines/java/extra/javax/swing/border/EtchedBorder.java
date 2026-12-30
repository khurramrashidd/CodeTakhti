package javax.swing.border;

import java.awt.*;

public class EtchedBorder implements Border {
    public void write(Json j) { j.put("line", "#b8b8b8").put("thick", 1); }
}
