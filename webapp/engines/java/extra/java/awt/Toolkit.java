package java.awt;

public class Toolkit {
    private static final Toolkit T = new Toolkit();
    public static Toolkit getDefaultToolkit() { return T; }
    public Dimension getScreenSize() { return new Dimension(1280, 720); }
    public void beep() {}
    public Image getImage(String f) { return new Image(f, -1, -1); }
}
