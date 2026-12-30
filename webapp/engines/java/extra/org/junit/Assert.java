package org.junit;

import org.junit.jupiter.api.Assertions;

/** JUnit 4: the message comes first. */
public class Assert {
    protected Assert() {}
    public interface ThrowingRunnable { void run() throws Throwable; }
    public static void fail() { Assertions.fail(); }
    public static void fail(String m) { Assertions.fail(m); }
    public static void assertTrue(boolean b) { Assertions.assertTrue(b); }
    public static void assertTrue(String m, boolean b) { Assertions.assertTrue(b, m); }
    public static void assertFalse(boolean b) { Assertions.assertFalse(b); }
    public static void assertFalse(String m, boolean b) { Assertions.assertFalse(b, m); }
    public static void assertNull(Object o) { Assertions.assertNull(o); }
    public static void assertNull(String m, Object o) { Assertions.assertNull(o, m); }
    public static void assertNotNull(Object o) { Assertions.assertNotNull(o); }
    public static void assertNotNull(String m, Object o) { Assertions.assertNotNull(o, m); }
    public static void assertEquals(Object want, Object got) { Assertions.assertEquals(want, got); }
    public static void assertEquals(String m, Object want, Object got) { Assertions.assertEquals(want, got, m); }
    public static void assertEquals(long want, long got) { Assertions.assertEquals(want, got); }
    public static void assertEquals(String m, long want, long got) { Assertions.assertEquals(want, got, m); }
    public static void assertEquals(double want, double got, double near) { Assertions.assertEquals(want, got, near); }
    public static void assertEquals(String m, double want, double got, double near) { Assertions.assertEquals(want, got, near, m); }
    public static void assertNotEquals(Object no, Object got) { Assertions.assertNotEquals(no, got); }
    public static void assertNotEquals(long no, long got) { Assertions.assertNotEquals(no, got); }
    public static void assertSame(Object want, Object got) { Assertions.assertSame(want, got); }
    public static void assertNotSame(Object no, Object got) { Assertions.assertNotSame(no, got); }
    public static void assertArrayEquals(Object[] want, Object[] got) { Assertions.assertArrayEquals(want, got); }
    public static void assertArrayEquals(int[] want, int[] got) { Assertions.assertArrayEquals(want, got); }
    public static void assertArrayEquals(long[] want, long[] got) { Assertions.assertArrayEquals(want, got); }
    public static void assertArrayEquals(double[] want, double[] got) { Assertions.assertArrayEquals(want, got); }
    public static void assertArrayEquals(float[] want, float[] got) { Assertions.assertArrayEquals(want, got); }
    public static void assertArrayEquals(char[] want, char[] got) { Assertions.assertArrayEquals(want, got); }
    public static void assertArrayEquals(byte[] want, byte[] got) { Assertions.assertArrayEquals(want, got); }
    public static void assertArrayEquals(short[] want, short[] got) { Assertions.assertArrayEquals(want, got); }
    public static void assertArrayEquals(boolean[] want, boolean[] got) { Assertions.assertArrayEquals(want, got); }
    public static void assertArrayEquals(double[] want, double[] got, double near) { Assertions.assertArrayEquals(want, got, near); }
    public static <T extends Throwable> T assertThrows(Class<T> type, ThrowingRunnable code) { return Assertions.assertThrows(type, code::run); }
}
