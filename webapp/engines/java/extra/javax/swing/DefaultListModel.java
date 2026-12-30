package javax.swing;

import java.util.*;

public class DefaultListModel<E> implements ListModel<E> {
    private final List<E> l = new ArrayList<>();
    private void c() { java.awt.Ct.change(); }
    public void addElement(E e) { l.add(e); c(); }
    public void add(int i, E e) { l.add(i, e); c(); }
    public void insertElementAt(E e, int i) { l.add(i, e); c(); }
    public E remove(int i) { E e = l.remove(i); c(); return e; }
    public void removeElementAt(int i) { l.remove(i); c(); }
    public boolean removeElement(Object o) { boolean b = l.remove(o); c(); return b; }
    public void clear() { l.clear(); c(); }
    public void removeAllElements() { clear(); }
    public E get(int i) { return l.get(i); }
    public E set(int i, E e) { E o = l.set(i, e); c(); return o; }
    public E getElementAt(int i) { return l.get(i); }
    public E elementAt(int i) { return l.get(i); }
    public int getSize() { return l.size(); }
    public int size() { return l.size(); }
    public boolean isEmpty() { return l.isEmpty(); }
    public boolean contains(Object o) { return l.contains(o); }
    public int indexOf(Object o) { return l.indexOf(o); }
}
