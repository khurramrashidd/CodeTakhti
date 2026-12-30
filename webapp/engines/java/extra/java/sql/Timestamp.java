package java.sql;

public class Timestamp extends java.util.Date {
    public Timestamp(long t) { super(t); }
    public static Timestamp valueOf(String s) { return valueOf(java.time.LocalDateTime.parse(s.trim().replace(' ', 'T'))); }
    public static Timestamp valueOf(java.time.LocalDateTime d) { return new Timestamp(d.atZone(java.time.ZoneId.systemDefault()).toInstant().toEpochMilli()); }
    public java.time.LocalDateTime toLocalDateTime() { return java.time.Instant.ofEpochMilli(getTime()).atZone(java.time.ZoneId.systemDefault()).toLocalDateTime(); }
    public String toString() { String s = toLocalDateTime().toString().replace('T', ' '); return s.length() == 16 ? s + ":00" : s; }
}
