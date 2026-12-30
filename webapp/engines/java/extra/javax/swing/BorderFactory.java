package javax.swing;

import java.awt.*;
import javax.swing.border.*;

public class BorderFactory {
    public static Border createEmptyBorder(int t, int l, int b, int r) { return new EmptyBorder(t, l, b, r); }
    public static Border createEmptyBorder() { return new EmptyBorder(0, 0, 0, 0); }
    public static Border createLineBorder(Color c) { return new LineBorder(c); }
    public static Border createLineBorder(Color c, int n) { return new LineBorder(c, n); }
    public static Border createLineBorder(Color c, int n, boolean round) { return new LineBorder(c, n, round); }
    public static TitledBorder createTitledBorder(String t) { return new TitledBorder(t); }
    public static TitledBorder createTitledBorder(Border b, String t) { return new TitledBorder(t); }
    public static Border createEtchedBorder() { return new EtchedBorder(); }
    public static Border createRaisedBevelBorder() { return new EtchedBorder(); }
    public static Border createLoweredBevelBorder() { return new EtchedBorder(); }
    public static Border createCompoundBorder(Border a, Border b) { return new CompoundBorder(a, b); }
    public static Border createMatteBorder(int t, int l, int b, int r, Color c) { return new LineBorder(c, Math.max(Math.max(t, b), Math.max(l, r))); }
}
