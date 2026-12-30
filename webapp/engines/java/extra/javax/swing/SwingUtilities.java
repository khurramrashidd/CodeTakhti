package javax.swing;

public class SwingUtilities implements SwingConstants {
    public static void invokeLater(Runnable r) { java.awt.EventQueue.invokeLater(r); }
    public static void invokeAndWait(Runnable r) throws InterruptedException { java.awt.EventQueue.invokeAndWait(r); }
    public static boolean isEventDispatchThread() { return java.awt.EventQueue.isDispatchThread(); }
    public static void updateComponentTreeUI(java.awt.Component c) {}
    public static boolean isLeftMouseButton(java.awt.event.MouseEvent e) { return true; }
    public static boolean isRightMouseButton(java.awt.event.MouseEvent e) { return false; }
    public static java.awt.Window getWindowAncestor(java.awt.Component c) { java.awt.Component p = c; while (p != null && !(p instanceof java.awt.Window)) p = p.getParent(); return (java.awt.Window) p; }
}
