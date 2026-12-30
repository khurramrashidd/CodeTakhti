package java.awt.event;

public class KeyEvent extends InputEvent {
    public static final int VK_ENTER = 10, VK_BACK_SPACE = 8, VK_TAB = 9, VK_SHIFT = 16, VK_CONTROL = 17, VK_ALT = 18, VK_ESCAPE = 27, VK_SPACE = 32, VK_PAGE_UP = 33, VK_PAGE_DOWN = 34, VK_END = 35, VK_HOME = 36, VK_LEFT = 37, VK_UP = 38, VK_RIGHT = 39, VK_DOWN = 40, VK_DELETE = 127, VK_COMMA = 44, VK_PERIOD = 46, VK_SLASH = 47, VK_0 = 48, VK_1 = 49, VK_2 = 50, VK_3 = 51, VK_4 = 52, VK_5 = 53, VK_6 = 54, VK_7 = 55, VK_8 = 56, VK_9 = 57, VK_A = 65, VK_B = 66, VK_C = 67, VK_D = 68, VK_E = 69, VK_F = 70, VK_G = 71, VK_H = 72, VK_I = 73, VK_J = 74, VK_K = 75, VK_L = 76, VK_M = 77, VK_N = 78, VK_O = 79, VK_P = 80, VK_Q = 81, VK_R = 82, VK_S = 83, VK_T = 84, VK_U = 85, VK_V = 86, VK_W = 87, VK_X = 88, VK_Y = 89, VK_Z = 90, VK_F1 = 112, VK_F2 = 113, VK_F3 = 114, VK_F4 = 115, VK_F5 = 116, VK_F6 = 117, VK_F7 = 118, VK_F8 = 119, VK_F9 = 120, VK_F10 = 121, VK_F11 = 122, VK_F12 = 123;
    public static final char CHAR_UNDEFINED = 0xffff; private final int code; private final char c;
    public KeyEvent(java.awt.Component s, int id, int code, char c, int mods) { super(s, id); this.code = code; this.c = c; this.mods = mods; }
    public int getKeyCode() { return code; }
    public char getKeyChar() { return c; }
    public static String getKeyText(int k) { return k >= 48 && k <= 90 ? String.valueOf((char) k) : switch (k) { case 10 -> "Enter"; case 32 -> "Space"; case 37 -> "Left"; case 38 -> "Up"; case 39 -> "Right"; case 40 -> "Down"; case 27 -> "Escape"; case 8 -> "Backspace"; default -> "Key " + k; }; }
}
