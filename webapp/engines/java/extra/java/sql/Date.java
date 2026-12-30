package java.sql;

public class Date extends java.util.Date {
    public Date(long t) { super(t); }
    public static Date valueOf(String s) { return valueOf(java.time.LocalDate.parse(s)); }
    public static Date valueOf(java.time.LocalDate d) { return new Date(d.atStartOfDay(java.time.ZoneId.systemDefault()).toInstant().toEpochMilli()); }
    public java.time.LocalDate toLocalDate() { return java.time.Instant.ofEpochMilli(getTime()).atZone(java.time.ZoneId.systemDefault()).toLocalDate(); }
    public String toString() { return toLocalDate().toString(); }
}
