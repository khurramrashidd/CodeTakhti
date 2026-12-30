package java.sql;

public class ResultSetMetaData {
    private final String[] cols, types;
    ResultSetMetaData(String[] c, String[] t) { cols = c; types = t; }
    public int getColumnCount() { return cols.length; }
    public String getColumnName(int i) { return cols[i - 1]; }
    public String getColumnLabel(int i) { return cols[i - 1]; }
    public String getColumnTypeName(int i) { return types[i - 1]; }
    public int getColumnType(int i) { return switch (types[i - 1]) { case "INTEGER" -> Types.INTEGER; case "REAL" -> Types.DOUBLE; default -> Types.VARCHAR; }; }
    public int getColumnDisplaySize(int i) { return 20; }
}
