package java.sql;

public class Time extends java.util.Date {
    public Time(long t) { super(t); }
    public static Time valueOf(String s) { return new Time(java.time.LocalTime.parse(s).atDate(java.time.LocalDate.EPOCH).atZone(java.time.ZoneId.systemDefault()).toInstant().toEpochMilli()); }
    public String toString() { return java.time.Instant.ofEpochMilli(getTime()).atZone(java.time.ZoneId.systemDefault()).toLocalTime().withNano(0).format(java.time.format.DateTimeFormatter.ISO_LOCAL_TIME); }
}
