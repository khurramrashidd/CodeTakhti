package javax.swing;

public class DefaultComboBoxModel<E> extends DefaultListModel<E> implements ComboBoxModel<E> {
    public DefaultComboBoxModel() {}
    @SafeVarargs public DefaultComboBoxModel(E... a) { for (E e : a) addElement(e); }
}
