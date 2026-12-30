package java.awt;

public class Panel extends Container {
    public Panel() { layout = new FlowLayout(); }
    public Panel(LayoutManager l) { layout = l; }
}
