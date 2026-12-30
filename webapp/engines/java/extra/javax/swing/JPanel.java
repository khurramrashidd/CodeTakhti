package javax.swing;

import java.awt.*;

public class JPanel extends JComponent {
    public JPanel() { setLayout(new FlowLayout()); }
    public JPanel(boolean b) { this(); }
    public JPanel(LayoutManager l) { setLayout(l); }
}
