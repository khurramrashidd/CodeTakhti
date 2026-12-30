package java.sql;

import java.util.*;

public class PreparedStatement extends Statement {
    private final String sql; private final String[] v; private final boolean[] set; private final List<String[]> sets = new ArrayList<>();
    PreparedStatement(Connection c, String sql) { super(c); this.sql = sql; int n = 0; char in = 0; for (char x : sql.toCharArray()) { if (in != 0) { if (x == in) in = 0; } else if (x == '\'' || x == '"') in = x; else if (x == '?') n++; } v = new String[n]; set = new boolean[n]; }
    private void put(int i, String x) throws SQLException { if (i < 1 || i > v.length) throw new SQLException("There is no place number " + i + ". The command has " + v.length + (v.length == 1 ? " question mark." : " question marks.")); v[i - 1] = x; set[i - 1] = true; }
    private String[] ready() throws SQLException { for (int i = 0; i < v.length; i++) if (!set[i]) throw new SQLException("No value specified for parameter " + (i + 1)); return v.clone(); }
    public void setInt(int i, int v) throws SQLException { put(i, "i" + v); }
    public void setLong(int i, long v) throws SQLException { put(i, "i" + v); }
    public void setShort(int i, short v) throws SQLException { put(i, "i" + v); }
    public void setByte(int i, byte v) throws SQLException { put(i, "i" + v); }
    public void setDouble(int i, double v) throws SQLException { put(i, "r" + v); }
    public void setFloat(int i, float v) throws SQLException { put(i, "r" + v); }
    public void setBoolean(int i, boolean v) throws SQLException { put(i, v ? "i1" : "i0"); }
    public void setString(int i, String v) throws SQLException { put(i, v == null ? null : "t" + v); }
    public void setDate(int i, Date v) throws SQLException { put(i, v == null ? null : "t" + v); }
    public void setTime(int i, Time v) throws SQLException { put(i, v == null ? null : "t" + v); }
    public void setTimestamp(int i, Timestamp v) throws SQLException { put(i, v == null ? null : "t" + v); }
    public void setBigDecimal(int i, java.math.BigDecimal v) throws SQLException { put(i, v == null ? null : "r" + v); }
    public void setNull(int i, int type) throws SQLException { put(i, null); }
    public void setObject(int i, Object o) throws SQLException { put(i, o == null ? null : o instanceof Double || o instanceof Float || o instanceof java.math.BigDecimal ? "r" + o : o instanceof Number ? "i" + o : o instanceof Boolean b ? (b ? "i1" : "i0") : "t" + o); }
    public void clearParameters() { Arrays.fill(set, false); }
    public ResultSet executeQuery() throws SQLException { if (!run(sql, ready())) throw new SQLException("This command gives no result. Use executeUpdate for it."); return getResultSet(); }
    public int executeUpdate() throws SQLException { if (run(sql, ready())) throw new SQLException("This command gives a result. Use executeQuery for it."); return getUpdateCount(); }
    public boolean execute() throws SQLException { return run(sql, ready()); }
    public void addBatch() throws SQLException { sets.add(ready()); }
    public int[] executeBatch() throws SQLException { int[] n = new int[sets.size()]; for (int i = 0; i < n.length; i++) { run(sql, sets.get(i)); n[i] = getUpdateCount(); } sets.clear(); return n; }
}
