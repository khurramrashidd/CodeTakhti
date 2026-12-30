package java.awt;

public class CardLayout implements LayoutManager {
    int at;
    public CardLayout() {}
    public CardLayout(int h, int v) {}
    public void show(Container p, String name) { for (int i = 0; i < p.kids.size(); i++) if (name.equals(p.kids.get(i).where)) at = i; Ct.change(); }
    public void next(Container p) { if (!p.kids.isEmpty()) at = (at + 1) % p.kids.size(); Ct.change(); }
    public void previous(Container p) { if (!p.kids.isEmpty()) at = (at + p.kids.size() - 1) % p.kids.size(); Ct.change(); }
    public void first(Container p) { at = 0; Ct.change(); }
    public void last(Container p) { at = Math.max(0, p.kids.size() - 1); Ct.change(); }
    public void write(Json j) { j.put("k", "card").put("at", at); }
}
