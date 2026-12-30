package java.awt;

import java.util.*;
import java.util.List;

/** One thread does all the work with windows, as in real Java. */
public class EventQueue {
    private static final LinkedList<Runnable> tasks = new LinkedList<>(); private static Thread thread;
    static final Map<Integer, Component> all = new HashMap<>(); static final List<Window> windows = new ArrayList<>();
    public static synchronized void invokeLater(Runnable r) { tasks.add(r); start(); Ct.wake(); }
    public static void invokeAndWait(Runnable r) throws InterruptedException { if (isDispatchThread()) throw new Error("Cannot call invokeAndWait from the event dispatcher thread"); boolean[] done = {false}; Object lock = new Object(); invokeLater(() -> { try { r.run(); } finally { synchronized (lock) { done[0] = true; lock.notifyAll(); } } }); synchronized (lock) { while (!done[0]) lock.wait(); } }
    public static boolean isDispatchThread() { return Thread.currentThread() == thread; }
    static synchronized void start() { if (thread == null) { thread = new Thread(EventQueue::loop, "AWT-EventQueue-0"); thread.start(); } }
    private static synchronized Runnable poll() { return tasks.poll(); }
    private static synchronized boolean over() { if (!tasks.isEmpty()) return false; for (Window w : windows) if (w.isVisible()) return false; if (javax.swing.Timer.running > 0) return false; thread = null; return true; }
    private static void safe(Runnable r) { try { r.run(); } catch (Throwable t) { System.err.print("Exception in thread \"AWT-EventQueue-0\" "); t.printStackTrace(); } }
    private static void loop() {
        for (;;) {
            for (Runnable r; (r = poll()) != null; ) safe(r);
            if (Ct.dirty) { Ct.dirty = false; safe(EventQueue::show); }
            if (over()) { show(); return; } String e = Ct.next(); if (e != null) tell(e);
        }
    }
    private static void tell(String e) { String[] p = e.split("\t", 3); Component c = all.get(Integer.parseInt(p[0])); if (c != null) safe(() -> c.happened(p[1], p.length > 2 ? p[2] : "")); }
    /** What was typed into a question before it was answered. */
    public static void drain() { for (String e; (e = Ct.poll()) != null; ) tell(e); }
    public static void show2() { Ct.dirty = false; show(); }
    static void show() { Json j = new Json(); j.open('['); all.clear(); for (Window w : new ArrayList<>(windows)) if (w.isVisible()) { j.open('{'); w.write(j); j.close('}'); } j.close(']'); Ct.send(j.toString()); }
}
