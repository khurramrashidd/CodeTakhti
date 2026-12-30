package javax.swing;

import java.awt.*;

public class JSplitPane extends JComponent {
    public static final int HORIZONTAL_SPLIT = 1, VERTICAL_SPLIT = 0; private final int o;
    public JSplitPane(int o, Component a, Component b) { this(o); add(a); add(b); }
    public JSplitPane(int o) { this.o = o; setLayout(new GridLayout(o == 1 ? 1 : 0, o == 1 ? 0 : 1, 6, 6)); }
    public JSplitPane() { this(1); }
    public void setLeftComponent(Component c) { add(c, 0); }
    public void setRightComponent(Component c) { add(c); }
    public void setTopComponent(Component c) { add(c, 0); }
    public void setBottomComponent(Component c) { add(c); }
    public void setDividerLocation(int n) {}
    public void setDividerLocation(double n) {}
    public void setResizeWeight(double n) {}
}
