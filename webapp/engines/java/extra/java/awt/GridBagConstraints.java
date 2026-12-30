package java.awt;

public class GridBagConstraints implements Cloneable {
    public static final int RELATIVE = -1, REMAINDER = 0, NONE = 0, BOTH = 1, HORIZONTAL = 2, VERTICAL = 3, CENTER = 10, NORTH = 11, NORTHEAST = 12, EAST = 13, SOUTHEAST = 14, SOUTH = 15, SOUTHWEST = 16, WEST = 17, NORTHWEST = 18, LINE_START = 21, LINE_END = 22;
    public int gridx = -1, gridy = -1, gridwidth = 1, gridheight = 1, anchor = CENTER, fill = NONE, ipadx, ipady; public double weightx, weighty; public Insets insets = new Insets(0, 0, 0, 0);
    public GridBagConstraints clone() { try { GridBagConstraints g = (GridBagConstraints) super.clone(); g.insets = new Insets(insets.top, insets.left, insets.bottom, insets.right); return g; } catch (CloneNotSupportedException e) { throw new AssertionError(e); } }
    void write(Json j) { j.open("bag", '{').put("x", gridx).put("y", gridy).put("w", gridwidth).put("h", gridheight).put("a", anchor).put("f", fill).put("wx", (int) (weightx * 100)).put("wy", (int) (weighty * 100)).raw("in", "[" + insets.top + "," + insets.right + "," + insets.bottom + "," + insets.left + "]").close('}'); }
}
