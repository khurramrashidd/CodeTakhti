package java.sql;

public class ResultSet implements AutoCloseable, Wrapper {
    public static final int TYPE_FORWARD_ONLY = 1003, TYPE_SCROLL_INSENSITIVE = 1004, TYPE_SCROLL_SENSITIVE = 1005, CONCUR_READ_ONLY = 1007, CONCUR_UPDATABLE = 1008;
    private final Statement st; final int id; private final int n; private final String[] cols; private int at = -1; private boolean closed, wasNull;
    ResultSet(Statement st, int id) { this.st = st; this.id = id; n = Ct.count(id); cols = Ct.columns(id); }
    private String cell(int i) throws SQLException { if (closed) throw new SQLException("The result is closed"); if (at < 0) throw new SQLException("Call next() before reading the first row"); if (at >= n) throw new SQLException("There are no more rows"); if (i < 1 || i > cols.length) throw new SQLException("There is no column number " + i + ". The result has " + cols.length + "."); String s = Ct.cell(id, at, i - 1); wasNull = s == null; return s; }
    private String raw(int i) throws SQLException { String s = cell(i); return s == null ? null : s.substring(1); }
    private double number(int i) throws SQLException { String s = raw(i); if (s == null) return 0; try { return Double.parseDouble(s.trim()); } catch (NumberFormatException e) { throw new SQLException("'" + s + "' in column " + cols[i - 1] + " is not a number"); } }
    public int findColumn(String c) throws SQLException { for (int i = 0; i < cols.length; i++) if (cols[i].equalsIgnoreCase(c)) return i + 1; throw new SQLException("Column '" + c + "' not found"); }
    public int getInt(int i) throws SQLException { return (int) number(i); }
    public int getInt(String c) throws SQLException { return getInt(findColumn(c)); }
    public long getLong(int i) throws SQLException { String s = raw(i); if (s == null) return 0; try { return Long.parseLong(s); } catch (NumberFormatException e) { return (long) number(i); } }
    public long getLong(String c) throws SQLException { return getLong(findColumn(c)); }
    public short getShort(int i) throws SQLException { return (short) number(i); }
    public short getShort(String c) throws SQLException { return getShort(findColumn(c)); }
    public byte getByte(int i) throws SQLException { return (byte) number(i); }
    public byte getByte(String c) throws SQLException { return getByte(findColumn(c)); }
    public double getDouble(int i) throws SQLException { return number(i); }
    public double getDouble(String c) throws SQLException { return getDouble(findColumn(c)); }
    public float getFloat(int i) throws SQLException { return (float) number(i); }
    public float getFloat(String c) throws SQLException { return getFloat(findColumn(c)); }
    public boolean getBoolean(int i) throws SQLException { String s = raw(i); return s != null && !s.equals("0") && !s.isEmpty() && !s.equalsIgnoreCase("false"); }
    public boolean getBoolean(String c) throws SQLException { return getBoolean(findColumn(c)); }
    public String getString(int i) throws SQLException { return raw(i); }
    public String getString(String c) throws SQLException { return getString(findColumn(c)); }
    public Date getDate(int i) throws SQLException { String s = raw(i); return s == null ? null : Date.valueOf(s.length() > 10 ? s.substring(0, 10) : s); }
    public Date getDate(String c) throws SQLException { return getDate(findColumn(c)); }
    public Time getTime(int i) throws SQLException { String s = raw(i); return s == null ? null : Time.valueOf(s); }
    public Time getTime(String c) throws SQLException { return getTime(findColumn(c)); }
    public Timestamp getTimestamp(int i) throws SQLException { String s = raw(i); return s == null ? null : Timestamp.valueOf(s.length() == 10 ? s + " 00:00:00" : s); }
    public Timestamp getTimestamp(String c) throws SQLException { return getTimestamp(findColumn(c)); }
    public java.math.BigDecimal getBigDecimal(int i) throws SQLException { String s = raw(i); return s == null ? null : new java.math.BigDecimal(s); }
    public java.math.BigDecimal getBigDecimal(String c) throws SQLException { return getBigDecimal(findColumn(c)); }
    public Object getObject(int i) throws SQLException { String s = cell(i); if (s == null) return null; String x = s.substring(1); if (s.charAt(0) == 'i') { long n = Long.parseLong(x); return (int) n == n ? (Object) (int) n : (Object) n; } return s.charAt(0) == 'r' ? (Object) Double.parseDouble(x) : x; }
    public Object getObject(String c) throws SQLException { return getObject(findColumn(c)); }
    public boolean next() throws SQLException { if (closed) throw new SQLException("The result is closed"); if (at < n) at++; return at < n; }
    public boolean previous() { if (at >= 0) at--; return at >= 0; }
    public boolean first() { at = 0; return n > 0; }
    public boolean last() { at = n - 1; return n > 0; }
    public boolean absolute(int row) { at = row < 0 ? n + row : row - 1; return at >= 0 && at < n; }
    public void beforeFirst() { at = -1; }
    public void afterLast() { at = n; }
    public boolean isBeforeFirst() { return at < 0 && n > 0; }
    public boolean isAfterLast() { return at >= n && n > 0; }
    public boolean isFirst() { return at == 0; }
    public boolean isLast() { return at == n - 1; }
    public int getRow() { return at < 0 || at >= n ? 0 : at + 1; }
    public boolean wasNull() { return wasNull; }
    public ResultSetMetaData getMetaData() { return new ResultSetMetaData(cols, Ct.types(id)); }
    public Statement getStatement() { return st; }
    public void close() { if (!closed) { closed = true; Ct.drop(id); } }
    public boolean isClosed() { return closed; }
}
