package java.sql;

public class DatabaseMetaData {
    private final Connection c;
    DatabaseMetaData(Connection c) { this.c = c; }
    public String getDatabaseProductName() { return "SQLite"; }
    public String getDatabaseProductVersion() throws SQLException { try (ResultSet r = c.createStatement().executeQuery("SELECT sqlite_version()")) { r.next(); return r.getString(1); } }
    public String getDriverName() { return "CodeTakhti JDBC"; }
    public String getDriverVersion() { return "1.0"; }
    public String getURL() { return c.url; }
    public String getUserName() { return ""; }
    public ResultSet getTables(String cat, String schema, String name, String[] types) throws SQLException { PreparedStatement p = c.prepareStatement("SELECT NULL AS TABLE_CAT, NULL AS TABLE_SCHEM, name AS TABLE_NAME, upper(type) AS TABLE_TYPE FROM sqlite_master WHERE type IN ('table', 'view') AND name NOT LIKE 'sqlite_%' AND name LIKE ? ORDER BY name"); p.setString(1, name == null ? "%" : name); return p.executeQuery(); }
    public ResultSet getColumns(String cat, String schema, String table, String column) throws SQLException { PreparedStatement p = c.prepareStatement("SELECT m.name AS TABLE_NAME, c.name AS COLUMN_NAME, c.type AS TYPE_NAME, c.cid + 1 AS ORDINAL_POSITION FROM sqlite_master m JOIN pragma_table_info(m.name) c WHERE m.type = 'table' AND m.name LIKE ? AND c.name LIKE ? ORDER BY m.name, c.cid"); p.setString(1, table == null ? "%" : table); p.setString(2, column == null ? "%" : column); return p.executeQuery(); }
}
