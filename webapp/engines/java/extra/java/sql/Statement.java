package java.sql;

import java.util.*;

public class Statement implements AutoCloseable, Wrapper {
    public static final int RETURN_GENERATED_KEYS = 1, NO_GENERATED_KEYS = 2, SUCCESS_NO_INFO = -2, EXECUTE_FAILED = -3;
    final Connection c; private ResultSet last; private int changed = -1; private boolean closed; private final List<String> batch = new ArrayList<>();
    Statement(Connection c) { this.c = c; }
    boolean run(String sql, String[] v) throws SQLException { if (closed) throw new SQLException("The statement is closed"); c.before(sql); if (last != null) last.close(); last = null; int r = Ct.exec(c.db, sql, v); if (r >= 0) { last = new ResultSet(this, r); changed = -1; return true; } changed = Ct.changes(c.db); return false; }
    public ResultSet executeQuery(String sql) throws SQLException { if (!run(sql, null)) throw new SQLException("This command gives no result. Use executeUpdate for it."); return last; }
    public int executeUpdate(String sql) throws SQLException { if (run(sql, null)) throw new SQLException("This command gives a result. Use executeQuery for it."); return changed; }
    public int executeUpdate(String sql, int keys) throws SQLException { return executeUpdate(sql); }
    public boolean execute(String sql) throws SQLException { return run(sql, null); }
    public boolean execute(String sql, int keys) throws SQLException { return run(sql, null); }
    public ResultSet getResultSet() { return last; }
    public int getUpdateCount() { return changed; }
    public boolean getMoreResults() { return false; }
    public ResultSet getGeneratedKeys() throws SQLException { return new Statement(c).executeQuery("SELECT last_insert_rowid() AS GENERATED_KEY"); }
    public void addBatch(String sql) throws SQLException { batch.add(sql); }
    public void clearBatch() { batch.clear(); }
    public int[] executeBatch() throws SQLException { int[] n = new int[batch.size()]; for (int i = 0; i < n.length; i++) n[i] = executeUpdate(batch.get(i)); batch.clear(); return n; }
    public void setMaxRows(int n) {}
    public void setQueryTimeout(int s) {}
    public void setFetchSize(int n) {}
    public Connection getConnection() { return c; }
    public void close() throws SQLException { if (last != null) last.close(); closed = true; }
    public boolean isClosed() { return closed; }
}
