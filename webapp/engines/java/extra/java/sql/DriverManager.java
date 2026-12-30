package java.sql;

import java.util.Properties;

public class DriverManager {
    private DriverManager() {}
    public static Connection getConnection(String url, String user, String password) throws SQLException { return getConnection(url); }
    public static Connection getConnection(String url, Properties p) throws SQLException { return getConnection(url); }
    /** Any address works. The last word of it becomes the name of an SQLite file in the project. */
    public static Connection getConnection(String url) throws SQLException {
        if (url == null || !url.startsWith("jdbc:")) throw new SQLException("No suitable driver found for " + url, "08001", 0);
        String s = url.substring(5); int q = s.indexOf('?'); if (q >= 0) s = s.substring(0, q); q = s.indexOf(';'); if (q >= 0) s = s.substring(0, q); boolean own = s.startsWith("sqlite:"); s = own ? s.substring(7) : s.substring(Math.max(s.lastIndexOf('/'), Math.max(s.lastIndexOf(':'), s.lastIndexOf('@'))) + 1);
        if (s.isEmpty() && !own) s = "database"; if (!s.isEmpty() && !s.equals(":memory:") && !s.contains(".")) s += ".db"; return new Connection(Ct.open(s.equals(":memory:") ? "" : s), url);
    }
    public static void registerDriver(Driver d) {}
    public static void setLoginTimeout(int s) {}
}
