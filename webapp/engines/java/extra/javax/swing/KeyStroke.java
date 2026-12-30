package javax.swing;

import java.awt.event.KeyEvent;

public class KeyStroke {
    final int code; final boolean up;
    private KeyStroke(int code, boolean up) { this.code = code; this.up = up; }
    public static KeyStroke getKeyStroke(int k, int m) { return new KeyStroke(k, false); }
    public static KeyStroke getKeyStroke(int k, int m, boolean up) { return new KeyStroke(k, up); }
    public static KeyStroke getKeyStroke(char c) { return new KeyStroke(Character.toUpperCase(c), false); }
    public static KeyStroke getKeyStroke(String s) {
        String[] w = s.trim().split(" +"); String n = w[w.length - 1].toUpperCase(); boolean up = s.contains("released"); int k = n.length() == 1 ? n.charAt(0) : switch (n) { case "LEFT" -> 37; case "UP" -> 38; case "RIGHT" -> 39; case "DOWN" -> 40; case "SPACE" -> 32; case "ENTER" -> 10; case "ESCAPE" -> 27; case "TAB" -> 9; case "DELETE" -> 127; case "BACK_SPACE" -> 8; case "HOME" -> 36; case "END" -> 35; case "SHIFT" -> 16; case "CONTROL" -> 17; default -> n.matches("F\\d+") ? 111 + Integer.parseInt(n.substring(1)) : -1; }; return k < 0 ? null : new KeyStroke(k, up);
    }
    public int getKeyCode() { return code; }
    public String toString() { return (up ? "released " : "pressed ") + KeyEvent.getKeyText(code).toUpperCase(); }
}
