package java.awt;

public class GridBagLayout implements LayoutManager {
    public void setConstraints(Component c, GridBagConstraints g) { c.where = g.clone(); }
    public void write(Json j) { j.put("k", "bag"); }
}
