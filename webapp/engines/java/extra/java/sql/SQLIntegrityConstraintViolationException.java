package java.sql;

public class SQLIntegrityConstraintViolationException extends SQLException {
    public SQLIntegrityConstraintViolationException(String m) { super(m, "23000", 19); }
}
