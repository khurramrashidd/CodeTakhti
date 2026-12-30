package javax.swing;

import java.awt.event.*;
import java.util.*;

public class Timer {
    public static int running; private int wait, first; private boolean again = true; private Thread t; private final List<ActionListener> all = new ArrayList<>();
    public Timer(int ms, ActionListener l) { wait = first = ms; if (l != null) all.add(l); }
    public void addActionListener(ActionListener l) { all.add(l); }
    public void setRepeats(boolean b) { again = b; }
    public void setDelay(int ms) { wait = ms; }
    public int getDelay() { return wait; }
    public void setInitialDelay(int ms) { first = ms; }
    public boolean isRunning() { return t != null; }
    public synchronized void start() { if (t != null) return; running++; Thread me = t = new Thread(() -> run(), "Timer"); me.setDaemon(true); me.start(); }
    public synchronized void stop() { if (t != null) { t = null; running--; } }
    public void restart() { stop(); start(); }
    private void run() { Thread me = Thread.currentThread(); try { Thread.sleep(Math.max(1, first)); while (t == me) { boolean[] done = {false}; java.awt.EventQueue.invokeLater(() -> { if (t == me) for (ActionListener l : new ArrayList<>(all)) l.actionPerformed(new ActionEvent(this, 1001, null)); done[0] = true; }); if (!again) { while (!done[0]) Thread.sleep(1); if (t == me) stop(); return; } Thread.sleep(Math.max(1, wait)); } } catch (InterruptedException e) { stop(); } }
}
