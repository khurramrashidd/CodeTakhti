package javax.swing;

import java.awt.*;

public class BoxLayout implements LayoutManager {
    public static final int X_AXIS = 0, Y_AXIS = 1, LINE_AXIS = 2, PAGE_AXIS = 3; private final int axis;
    public BoxLayout(Container c, int axis) { this.axis = axis; }
    public void write(Json j) { j.put("k", "box").put("axis", axis % 2); }
}
