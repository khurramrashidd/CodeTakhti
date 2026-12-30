package java.lang;

/** Simple input and output, as in Java 25. Written for CodeTakhti. */
public final class IO {
    private static java.io.BufferedReader in;

    private IO() { }

    public static void println(Object obj) { System.out.println(obj); }

    public static void println() { System.out.println(); }

    public static void print(Object obj) { System.out.print(obj); System.out.flush(); }

    public static String readln() {
        try {
            if (in == null) in = new java.io.BufferedReader(new java.io.InputStreamReader(System.in));
            return in.readLine();
        } catch (java.io.IOException e) {
            throw new java.io.UncheckedIOException(e);
        }
    }

    public static String readln(String prompt) { print(prompt); return readln(); }
}
