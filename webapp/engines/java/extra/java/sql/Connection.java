package java.sql;

public class Connection implements AutoCloseable, Wrapper {
    public static final int TRANSACTION_READ_COMMITTED = 2, TRANSACTION_SERIALIZABLE = 8;
    final int db; final String url; private boolean closed, auto = true, open;
    Connection(int db, String url) { this.db = db; this.url = url; }
    void check() throws SQLException { if (closed) throw new SQLException("The connection is closed", "08003", 0); }
    /** Without auto commit a transaction begins with the first command. */
    void before(String sql) throws SQLException { check(); if (!auto && !open) { Ct.exec(db, "BEGIN", null); open = true; } }
    public Statement createStatement() throws SQLException { check(); return new Statement(this); }
    public Statement createStatement(int type, int concurrency) throws SQLException { return createStatement(); }
    public PreparedStatement prepareStatement(String sql) throws SQLException { check(); return new PreparedStatement(this, sql); }
    public PreparedStatement prepareStatement(String sql, int keys) throws SQLException { return prepareStatement(sql); }
    public PreparedStatement prepareStatement(String sql, int type, int concurrency) throws SQLException { return prepareStatement(sql); }
    public void setAutoCommit(boolean on) throws SQLException { check(); if (on && open) commit(); auto = on; }
    public boolean getAutoCommit() { return auto; }
    public void commit() throws SQLException { check(); if (open) { Ct.exec(db, "COMMIT", null); open = false; } }
    public void rollback() throws SQLException { check(); if (open) { Ct.exec(db, "ROLLBACK", null); open = false; } }
    public void close() throws SQLException { if (closed) return; if (open) rollback(); closed = true; Ct.close(db); }
    public boolean isClosed() { return closed; }
    public boolean isValid(int seconds) { return !closed; }
    public void setTransactionIsolation(int level) {}
    public DatabaseMetaData getMetaData() { return new DatabaseMetaData(this); }
    public String getCatalog() { return null; }
}
