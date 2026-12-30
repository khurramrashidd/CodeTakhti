package java.sql;

public class SQLSyntaxErrorException extends SQLException {
    public SQLSyntaxErrorException(String m) { super(m, "42000", 1); }
}
