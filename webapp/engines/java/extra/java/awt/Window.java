package java.awt;

import java.awt.event.*;
import java.util.*;
import java.util.List;

public class Window extends Container {
    protected final List<WindowListener> watch = new ArrayList<>(); boolean opened;
    public Window() { visible = false; layout = new BorderLayout(); }
    protected String kind() { return "window"; }
    public void setVisible(boolean b) { if (b && !EventQueue.windows.contains(this)) EventQueue.windows.add(this); visible = b; EventQueue.start(); Ct.change(); if (b && !opened) { opened = true; EventQueue.invokeLater(() -> { for (WindowListener l : watch) l.windowOpened(new WindowEvent(this, 200)); }); } }
    public void dispose() { visible = false; EventQueue.windows.remove(this); Ct.change(); for (WindowListener l : watch) l.windowClosed(new WindowEvent(this, 202)); }
    public void pack() { Ct.change(); }
    public void toFront() {}
    public void setLocationRelativeTo(Component c) {}
    public void setLocationByPlatform(boolean b) {}
    public void setAlwaysOnTop(boolean b) {}
    public void addWindowListener(WindowListener l) { watch.add(l); }
    protected void closing() { for (WindowListener l : new ArrayList<>(watch)) l.windowClosing(new WindowEvent(this, 201)); }
    public void dispatchEvent(AWTEvent e) { if (e.getID() == 201) happened("close", ""); }
    protected void happened(String what, String v) { if (what.equals("close")) closing(); else super.happened(what, v); }
}
