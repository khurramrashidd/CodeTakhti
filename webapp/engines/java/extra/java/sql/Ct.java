package java.sql;

/** The door to SQLite. Every value goes through as text with a letter in front that says its type. */
class Ct {
    static native int open(String file);
    static native void close(int db);
    /** Runs one command. Gives the number of the result, or -1 for commands without one. */
    static native int run(int db, String sql, String[] values);
    static native String error();
    static native int changes(int db);
    static native long lastId(int db);
    static native String[] columns(int result);
    static native String[] types(int result);
    static native int count(int result);
    static native String cell(int result, int row, int column);
    static native void drop(int result);
    static int exec(int db, String sql, String[] v) throws SQLException {
        int r = run(db, sql, v); String e = error(); if (e == null) return r; if (e.contains("constraint")) throw new SQLIntegrityConstraintViolationException(e); if (e.contains("syntax") || e.contains("no such")) throw new SQLSyntaxErrorException(e); throw new SQLException(e, "HY000", 1);
    }
}
