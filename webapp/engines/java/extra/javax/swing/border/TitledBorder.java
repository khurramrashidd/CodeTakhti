package javax.swing.border;

import java.awt.*;

public class TitledBorder implements Border {
    public static final int LEFT = 1, CENTER = 2, RIGHT = 3; private final String title;
    public TitledBorder(String t) { title = t; }
    public void write(Json j) { j.put("titled", title); }
}
