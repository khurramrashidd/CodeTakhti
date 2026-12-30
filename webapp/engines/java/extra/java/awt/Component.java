package java.awt;

import java.awt.event.*;
import java.util.*;
import java.util.List;

public abstract class Component {
    public static final float LEFT_ALIGNMENT = 0, CENTER_ALIGNMENT = .5f, RIGHT_ALIGNMENT = 1, TOP_ALIGNMENT = 0, BOTTOM_ALIGNMENT = 1;
    protected final int id = Ct.id(); Container parent; protected int x, y, w, h; boolean visible = true, enabled = true, sized; protected Color fg, bg; protected Font font; private String name; Dimension want, least, most; public Object where; private float alignX = -1; private boolean focus;
    private final List<MouseListener> mouse = new ArrayList<>(); private final List<MouseMotionListener> motion = new ArrayList<>(); private final List<KeyListener> keys = new ArrayList<>(); private final List<FocusListener> focused = new ArrayList<>(); private final List<ComponentListener> moved = new ArrayList<>();
    /** What the page calls this part. */
    protected abstract String kind();
    protected void fill(Json j) {}
    public void write(Json j) {
        EventQueue.all.put(id, this); j.put("id", id).put("kind", kind()); if (!enabled) j.put("off", true); if (fg != null) j.put("fg", fg.css()); if (bg != null && opaque()) j.put("bg", bg.css()); if (font != null) j.put("font", font.css()); if (want != null) j.raw("want", "[" + want.width + "," + want.height + "]"); if (sized || parent != null && parent.layout == null) j.raw("at", "[" + x + "," + y + "," + w + "," + h + "]");
        if (where instanceof GridBagConstraints g) g.write(j); else if (where != null) j.put("where", String.valueOf(where)); if (alignX >= 0) j.put("ax", (int) (alignX * 100)); if (!mouse.isEmpty() || !motion.isEmpty()) j.put("mouse", true); if (!motion.isEmpty()) j.put("motion", true); if (!keys.isEmpty()) j.put("keys", true); if (!focused.isEmpty()) j.put("focused", true); if (focus) { focus = false; j.put("focus", true); }
        StringBuilder b = new StringBuilder(); Graphics2D g = new Graphics2D(b); if (w > 0 || parent != null && parent.layout == null) { g.color = getForeground(); if (font != null) g.font = font; paintOn(g); } if (b.length() > 0) j.raw("paint", "[[\"C\"," + Json.quote(getForeground().css()) + "],[\"F\"," + Json.quote(getFont().css()) + "]," + b + "]"); fill(j);
    }
    protected void paintOn(Graphics g) { paint(g); }
    protected boolean opaque() { return true; }
    public void paint(Graphics g) {}
    public void update(Graphics g) { paint(g); }
    /** Something happened to this part on the page. */
    protected void happened(String what, String v) {
        switch (what) {
            case "size" -> { String[] p = v.split(" "); int a = Integer.parseInt(p[0]), b = Integer.parseInt(p[1]); if (a != w || b != h) { w = a; h = b; Ct.change(); for (ComponentListener l : moved) l.componentResized(new ComponentEvent(this, 101)); } }
            case "press", "release", "click", "enter", "leave", "drag", "move" -> { String[] p = v.split(" "); MouseEvent e = new MouseEvent(this, switch (what) { case "press" -> 501; case "release" -> 502; case "click" -> 500; case "enter" -> 504; case "leave" -> 505; case "drag" -> 506; default -> 503; }, Integer.parseInt(p[0]), Integer.parseInt(p[1]), p.length > 2 ? Integer.parseInt(p[2]) : 1); if (what.equals("drag") || what.equals("move")) for (MouseMotionListener l : new ArrayList<>(motion)) { if (what.equals("drag")) l.mouseDragged(e); else l.mouseMoved(e); } else for (MouseListener l : new ArrayList<>(mouse)) switch (what) { case "press" -> l.mousePressed(e); case "release" -> l.mouseReleased(e); case "click" -> l.mouseClicked(e); case "enter" -> l.mouseEntered(e); default -> l.mouseExited(e); } }
            case "down", "up" -> { String[] p = v.split(" "); int c = Integer.parseInt(p[1]); KeyEvent e = new KeyEvent(this, what.equals("down") ? 401 : 402, Integer.parseInt(p[0]), c < 0 ? KeyEvent.CHAR_UNDEFINED : (char) c, Integer.parseInt(p[2])); for (KeyListener l : new ArrayList<>(keys)) if (what.equals("down")) l.keyPressed(e); else l.keyReleased(e); if (what.equals("down") && c >= 0) for (KeyListener l : new ArrayList<>(keys)) l.keyTyped(new KeyEvent(this, 400, 0, (char) c, 0)); }
            case "focus" -> { for (FocusListener l : focused) l.focusGained(new FocusEvent(this, 1004)); } case "blur" -> { for (FocusListener l : focused) l.focusLost(new FocusEvent(this, 1005)); } default -> {}
        }
    }
    public void repaint() { Ct.change(); }
    public void repaint(int a, int b, int c, int d) { Ct.change(); }
    public void repaint(long ms) { Ct.change(); }
    public void revalidate() { Ct.change(); }
    public void invalidate() {}
    public void validate() { Ct.change(); }
    public void setBounds(int a, int b, int c, int d) { x = a; y = b; w = c; h = d; Ct.change(); }
    public void setBounds(Rectangle r) { setBounds(r.x, r.y, r.width, r.height); }
    public Rectangle getBounds() { return new Rectangle(x, y, w, h); }
    public void setSize(int a, int b) { w = a; h = b; Ct.change(); }
    public void setSize(Dimension d) { setSize(d.width, d.height); }
    public Dimension getSize() { return new Dimension(w, h); }
    public void setLocation(int a, int b) { x = a; y = b; Ct.change(); }
    public void setLocation(Point p) { setLocation(p.x, p.y); }
    public Point getLocation() { return new Point(x, y); }
    public int getX() { return x; }
    public int getY() { return y; }
    public int getWidth() { return w; }
    public int getHeight() { return h; }
    public void setPreferredSize(Dimension d) { want = d; if (w == 0 && d != null) { w = d.width; h = d.height; } Ct.change(); }
    public Dimension getPreferredSize() { return want != null ? want : new Dimension(Math.max(w, 60), Math.max(h, 24)); }
    public void setMinimumSize(Dimension d) { least = d; }
    public void setMaximumSize(Dimension d) { most = d; }
    public Dimension getMinimumSize() { return least; }
    public Dimension getMaximumSize() { return most; }
    public void setAlignmentX(float a) { alignX = a; Ct.change(); }
    public void setAlignmentY(float a) {}
    public void setVisible(boolean b) { visible = b; Ct.change(); }
    public void show() { setVisible(true); }
    public void hide() { setVisible(false); }
    public boolean isVisible() { return visible; }
    public boolean isShowing() { return visible; }
    public void setEnabled(boolean b) { enabled = b; Ct.change(); }
    public boolean isEnabled() { return enabled; }
    public void setForeground(Color c) { fg = c; Ct.change(); }
    public Color getForeground() { return fg != null ? fg : parent != null ? parent.getForeground() : Color.black; }
    public void setBackground(Color c) { bg = c; Ct.change(); }
    public Color getBackground() { return bg != null ? bg : parent != null ? parent.getBackground() : new Color(238, 238, 238); }
    public void setFont(Font f) { font = f; Ct.change(); }
    public Font getFont() { return font != null ? font : parent != null ? parent.getFont() : new Font("Dialog", 0, 12); }
    public FontMetrics getFontMetrics(Font f) { return new FontMetrics(f); }
    public Graphics getGraphics() { return new Graphics2D(new StringBuilder()); }
    public Image createImage(int w, int h) { return new java.awt.image.BufferedImage(w, h, 1); }
    public void setCursor(Cursor c) {}
    public void setName(String s) { name = s; }
    public String getName() { return name; }
    public Container getParent() { return parent; }
    public void requestFocus() { focus = true; Ct.change(); }
    public boolean requestFocusInWindow() { requestFocus(); return true; }
    public void setFocusable(boolean b) {}
    public void setFocusTraversalKeysEnabled(boolean b) {}
    public void addMouseListener(MouseListener l) { mouse.add(l); Ct.change(); }
    public void removeMouseListener(MouseListener l) { mouse.remove(l); }
    public void addMouseMotionListener(MouseMotionListener l) { motion.add(l); Ct.change(); }
    public void addMouseWheelListener(MouseWheelListener l) {}
    public void addKeyListener(KeyListener l) { keys.add(l); Ct.change(); }
    public void removeKeyListener(KeyListener l) { keys.remove(l); }
    public void addFocusListener(FocusListener l) { focused.add(l); Ct.change(); }
    public void addComponentListener(ComponentListener l) { moved.add(l); }
}
