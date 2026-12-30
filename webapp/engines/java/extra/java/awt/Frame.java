package java.awt;

public class Frame extends Window {
    public static final int NORMAL = 0, ICONIFIED = 1, MAXIMIZED_BOTH = 6;
    protected String title = ""; private boolean resizable = true;
    public Frame() {}
    public Frame(String t) { title = t; }
    public void setTitle(String t) { title = t; Ct.change(); }
    public String getTitle() { return title; }
    public void setResizable(boolean b) { resizable = b; }
    public boolean isResizable() { return resizable; }
    public void setExtendedState(int s) {}
    public void setUndecorated(boolean b) {}
    public void setIconImage(Image i) {}
    protected void fill(Json j) { j.put("title", title).raw("size", "[" + w + "," + h + "]"); super.fill(j); }
}
