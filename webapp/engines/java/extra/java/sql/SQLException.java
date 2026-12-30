package java.sql;

public class SQLException extends Exception implements Iterable<Throwable> {
    private final String state; private final int code; private SQLException next;
    public SQLException() { this(null, null, 0); }
    public SQLException(String m) { this(m, null, 0); }
    public SQLException(String m, String state) { this(m, state, 0); }
    public SQLException(String m, String state, int code) { super(m); this.state = state; this.code = code; }
    public SQLException(Throwable c) { super(c); state = null; code = 0; }
    public SQLException(String m, Throwable c) { super(m, c); state = null; code = 0; }
    public String getSQLState() { return state; }
    public int getErrorCode() { return code; }
    public SQLException getNextException() { return next; }
    public void setNextException(SQLException e) { next = e; }
    public java.util.Iterator<Throwable> iterator() { return java.util.List.<Throwable>of(this).iterator(); }
}
