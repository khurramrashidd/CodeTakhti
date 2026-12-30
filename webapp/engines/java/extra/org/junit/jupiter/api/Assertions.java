package org.junit.jupiter.api;

import java.util.*;
import java.util.function.*;
import org.junit.jupiter.api.function.*;
import org.opentest4j.AssertionFailedError;

/** The checks of JUnit 5 that programs use most. */
public class Assertions {
    protected Assertions() {}
    static void bad(String what, String m) { throw new AssertionFailedError((m == null || m.isEmpty() ? "" : m + ": ") + what); }
    static String show(Object o) { return o instanceof Object[] a ? Arrays.deepToString(a) : String.valueOf(o); }
    static void differ(Object want, Object got, String m) { String a = show(want), b = show(got); if (a.equals(b)) { a += " (" + (want == null ? "null" : want.getClass().getSimpleName()) + ")"; b += " (" + (got == null ? "null" : got.getClass().getSimpleName()) + ")"; } bad("expected <" + a + "> but was <" + b + ">", m); }
    public static void fail() { bad("fail() was called", null); }
    public static <V> V fail(String m) { throw new AssertionFailedError(m); }
    public static void assertTrue(boolean b) { assertTrue(b, (String) null); }
    public static void assertTrue(boolean b, String m) { if (!b) bad("expected <true> but was <false>", m); }
    public static void assertTrue(boolean b, Supplier<String> m) { if (!b) assertTrue(false, m.get()); }
    public static void assertTrue(BooleanSupplier b) { assertTrue(b.getAsBoolean()); }
    public static void assertFalse(boolean b) { assertFalse(b, (String) null); }
    public static void assertFalse(boolean b, String m) { if (b) bad("expected <false> but was <true>", m); }
    public static void assertNull(Object o) { assertNull(o, null); }
    public static void assertNull(Object o, String m) { if (o != null) bad("expected <null> but was <" + show(o) + ">", m); }
    public static void assertNotNull(Object o) { assertNotNull(o, null); }
    public static void assertNotNull(Object o, String m) { if (o == null) bad("expected something, but was <null>", m); }
    public static void assertEquals(Object want, Object got) { assertEquals(want, got, (String) null); }
    public static void assertEquals(Object want, Object got, String m) { if (!Objects.equals(want, got)) differ(want, got, m); }
    public static void assertEquals(Object want, Object got, Supplier<String> m) { if (!Objects.equals(want, got)) differ(want, got, m.get()); }
    public static void assertEquals(double want, double got, double near) { assertEquals(want, got, near, null); }
    public static void assertEquals(double want, double got, double near, String m) { if (!(Math.abs(want - got) <= near) && Double.compare(want, got) != 0) differ(want, got, m); }
    public static void assertEquals(float want, float got, float near) { assertEquals((double) want, (double) got, (double) near, null); }
    public static void assertEquals(long want, long got) { assertEquals(want, got, (String) null); }
    public static void assertEquals(long want, long got, String m) { if (want != got) differ(want, got, m); }
    public static void assertNotEquals(long no, long got) { if (!(no != got)) bad("expected something else than <" + no + ">", null); }
    public static void assertEquals(double want, double got) { assertEquals(want, got, (String) null); }
    public static void assertEquals(double want, double got, String m) { if (Double.compare(want, got) != 0) differ(want, got, m); }
    public static void assertNotEquals(double no, double got) { if (!(Double.compare(no, got) != 0)) bad("expected something else than <" + no + ">", null); }
    public static void assertEquals(float want, float got) { assertEquals(want, got, (String) null); }
    public static void assertEquals(float want, float got, String m) { if (Float.compare(want, got) != 0) differ(want, got, m); }
    public static void assertNotEquals(float no, float got) { if (!(Float.compare(no, got) != 0)) bad("expected something else than <" + no + ">", null); }
    public static void assertEquals(char want, char got) { assertEquals(want, got, (String) null); }
    public static void assertEquals(char want, char got, String m) { if (want != got) differ(want, got, m); }
    public static void assertNotEquals(char no, char got) { if (!(no != got)) bad("expected something else than <" + no + ">", null); }
    public static void assertNotEquals(Object no, Object got) { assertNotEquals(no, got, null); }
    public static void assertNotEquals(Object no, Object got, String m) { if (Objects.equals(no, got)) bad("expected something else than <" + show(no) + ">", m); }
    public static void assertSame(Object want, Object got) { if (want != got) bad("expected the same object <" + show(want) + "> but was <" + show(got) + ">", null); }
    public static void assertNotSame(Object no, Object got) { if (no == got) bad("expected another object", null); }
    public static void assertArrayEquals(Object[] want, Object[] got) { assertArrayEquals(want, got, (String) null); }
    public static void assertArrayEquals(Object[] want, Object[] got, String m) { if (!Arrays.deepEquals(want, got)) differ(want, got, m); }
    public static void assertArrayEquals(int[] want, int[] got) { assertArrayEquals(want, got, (String) null); }
    public static void assertArrayEquals(int[] want, int[] got, String m) { if (!java.util.Arrays.equals(want, got)) differ(java.util.Arrays.toString(want), java.util.Arrays.toString(got), m); }
    public static void assertArrayEquals(long[] want, long[] got) { assertArrayEquals(want, got, (String) null); }
    public static void assertArrayEquals(long[] want, long[] got, String m) { if (!java.util.Arrays.equals(want, got)) differ(java.util.Arrays.toString(want), java.util.Arrays.toString(got), m); }
    public static void assertArrayEquals(double[] want, double[] got) { assertArrayEquals(want, got, (String) null); }
    public static void assertArrayEquals(double[] want, double[] got, String m) { if (!java.util.Arrays.equals(want, got)) differ(java.util.Arrays.toString(want), java.util.Arrays.toString(got), m); }
    public static void assertArrayEquals(float[] want, float[] got) { assertArrayEquals(want, got, (String) null); }
    public static void assertArrayEquals(float[] want, float[] got, String m) { if (!java.util.Arrays.equals(want, got)) differ(java.util.Arrays.toString(want), java.util.Arrays.toString(got), m); }
    public static void assertArrayEquals(char[] want, char[] got) { assertArrayEquals(want, got, (String) null); }
    public static void assertArrayEquals(char[] want, char[] got, String m) { if (!java.util.Arrays.equals(want, got)) differ(java.util.Arrays.toString(want), java.util.Arrays.toString(got), m); }
    public static void assertArrayEquals(byte[] want, byte[] got) { assertArrayEquals(want, got, (String) null); }
    public static void assertArrayEquals(byte[] want, byte[] got, String m) { if (!java.util.Arrays.equals(want, got)) differ(java.util.Arrays.toString(want), java.util.Arrays.toString(got), m); }
    public static void assertArrayEquals(short[] want, short[] got) { assertArrayEquals(want, got, (String) null); }
    public static void assertArrayEquals(short[] want, short[] got, String m) { if (!java.util.Arrays.equals(want, got)) differ(java.util.Arrays.toString(want), java.util.Arrays.toString(got), m); }
    public static void assertArrayEquals(boolean[] want, boolean[] got) { assertArrayEquals(want, got, (String) null); }
    public static void assertArrayEquals(boolean[] want, boolean[] got, String m) { if (!java.util.Arrays.equals(want, got)) differ(java.util.Arrays.toString(want), java.util.Arrays.toString(got), m); }
    public static void assertArrayEquals(double[] want, double[] got, double near) { if (want.length != got.length) differ(Arrays.toString(want), Arrays.toString(got), null); for (int i = 0; i < want.length; i++) if (Math.abs(want[i] - got[i]) > near) differ(Arrays.toString(want), Arrays.toString(got), "place " + i); }
    public static void assertIterableEquals(Iterable<?> want, Iterable<?> got) { List<Object> a = new ArrayList<>(), b = new ArrayList<>(); want.forEach(a::add); got.forEach(b::add); if (!a.equals(b)) differ(a, b, null); }
    public static void assertLinesMatch(List<String> want, List<String> got) { if (!want.equals(got)) differ(want, got, null); }
    @SuppressWarnings("unchecked")
    public static <T extends Throwable> T assertThrows(Class<T> type, Executable code) { return assertThrows(type, code, (String) null); }
    @SuppressWarnings("unchecked")
    public static <T extends Throwable> T assertThrows(Class<T> type, Executable code, String m) { try { code.execute(); } catch (Throwable e) { if (type.isInstance(e)) return (T) e; bad("expected " + type.getSimpleName() + ", but " + e.getClass().getSimpleName() + " came: " + e.getMessage(), m); } bad("expected " + type.getSimpleName() + ", but nothing was thrown", m); return null; }
    public static <T extends Throwable> T assertThrowsExactly(Class<T> type, Executable code) { T e = assertThrows(type, code); if (e.getClass() != type) bad("expected exactly " + type.getSimpleName() + ", but " + e.getClass().getSimpleName() + " came", null); return e; }
    public static void assertDoesNotThrow(Executable code) { try { code.execute(); } catch (Throwable e) { bad("expected no exception, but " + e.getClass().getSimpleName() + " came: " + e.getMessage(), null); } }
    public static <T> T assertInstanceOf(Class<T> type, Object o) { if (!type.isInstance(o)) bad("expected a " + type.getSimpleName() + " but was " + (o == null ? "null" : "a " + o.getClass().getSimpleName()), null); return type.cast(o); }
    public static void assertAll(Executable... all) { assertAll((String) null, all); }
    public static void assertAll(String head, Executable... all) { StringBuilder s = new StringBuilder(); int n = 0; for (Executable e : all) try { e.execute(); } catch (Throwable t) { n++; s.append("\n  ").append(t.getMessage()); } if (n > 0) bad(n + " of " + all.length + " checks failed" + s, head); }
}
