package javax.swing;

import java.awt.*;

public class JOptionPane extends JComponent {
    public static final int ERROR_MESSAGE = 0, INFORMATION_MESSAGE = 1, WARNING_MESSAGE = 2, QUESTION_MESSAGE = 3, PLAIN_MESSAGE = -1, DEFAULT_OPTION = -1, YES_NO_OPTION = 0, YES_NO_CANCEL_OPTION = 1, OK_CANCEL_OPTION = 2, YES_OPTION = 0, OK_OPTION = 0, NO_OPTION = 1, CANCEL_OPTION = 2, CLOSED_OPTION = -1;
    private static String ask(Object m, String title, int kind, String how, String[] options, String first) { if (EventQueue.isDispatchThread()) EventQueue.show2(); Json j = new Json(); j.open('{').put("title", title).put("icon", kind).put("how", how).put("text", first); if (m instanceof Component c) { j.open("body", '{'); c.write(j); j.close('}'); } else if (m instanceof Object[] a) { j.open("body", '{').put("id", 0).put("kind", "panel").raw("layout", "{\"k\":\"box\",\"axis\":1}").open("kids", '['); for (Object o : a) { j.open('{'); (o instanceof Component c ? c : new JLabel(String.valueOf(o))).write(j); j.close('}'); } j.close(']').close('}'); } else j.put("message", String.valueOf(m)); if (options != null) { j.open("options", '['); for (String s : options) j.item(s); j.close(']'); } j.close('}'); String a = Ct.ask(j.toString()); if (m instanceof Component || m instanceof Object[]) EventQueue.drain(); return a; }
    public static void showMessageDialog(Component p, Object m) { showMessageDialog(p, m, "Message", 1); }
    public static void showMessageDialog(Component p, Object m, String title, int kind) { ask(m, title, kind, "ok", new String[] {"OK"}, null); }
    public static void showMessageDialog(Component p, Object m, String title, int kind, Icon i) { showMessageDialog(p, m, title, kind); }
    public static String showInputDialog(Object m) { return ask(m, "Input", 3, "text", new String[] {"OK", "Cancel"}, ""); }
    public static String showInputDialog(Component p, Object m) { return showInputDialog(m); }
    public static String showInputDialog(Component p, Object m, Object first) { return ask(m, "Input", 3, "text", new String[] {"OK", "Cancel"}, String.valueOf(first)); }
    public static String showInputDialog(Object m, Object first) { return showInputDialog(null, m, first); }
    public static String showInputDialog(Component p, Object m, String title, int kind) { return ask(m, title, kind, "text", new String[] {"OK", "Cancel"}, ""); }
    public static Object showInputDialog(Component p, Object m, String title, int kind, Icon i, Object[] values, Object first) { if (values == null) return ask(m, title, kind, "text", new String[] {"OK", "Cancel"}, first == null ? "" : first.toString()); String[] s = new String[values.length]; for (int k = 0; k < s.length; k++) s[k] = String.valueOf(values[k]); String r = ask(m, title, kind, "choice", s, first == null ? null : first.toString()); return r == null ? null : values[Integer.parseInt(r)]; }
    public static int showConfirmDialog(Component p, Object m) { return showConfirmDialog(p, m, "Select an Option", 1, 3); }
    public static int showConfirmDialog(Component p, Object m, String title, int options) { return showConfirmDialog(p, m, title, options, 3); }
    public static int showConfirmDialog(Component p, Object m, String title, int options, int kind) { String r = ask(m, title, kind, "buttons", options == 0 ? new String[] {"Yes", "No"} : options == 1 ? new String[] {"Yes", "No", "Cancel"} : options == 2 ? new String[] {"OK", "Cancel"} : new String[] {"OK"}, null); if (r == null) return -1; int n = Integer.parseInt(r); return options == 2 && n == 1 ? 2 : n; }
    public static int showOptionDialog(Component p, Object m, String title, int options, int kind, Icon i, Object[] values, Object first) { if (values == null) return showConfirmDialog(p, m, title, options, kind); String[] s = new String[values.length]; for (int k = 0; k < s.length; k++) s[k] = String.valueOf(values[k]); String r = ask(m, title, kind, "buttons", s, null); return r == null ? -1 : Integer.parseInt(r); }
}
