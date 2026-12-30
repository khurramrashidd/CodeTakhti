import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;
import java.util.regex.Pattern;
import java.util.zip.GZIPOutputStream;
import jdk.internal.org.objectweb.asm.*;

/**
 * Packs the part of the OpenJDK library that programs in CodeTakhti can use.
 *   lib.z  the classes that run, without debug information
 *   api.z  only the declarations, which the compiler reads
 * Called by make.mjs with: classes folder, folder with our own classes, output folder, time zone file.
 */
public class Pack {
    /** Where the search begins: everything a program may name. */
    static final Pattern OPEN = Pattern.compile("java/(lang/[A-Z][^/]*|lang/(annotation|invoke|ref|reflect|runtime|constant)/[^/]*|util/[^/]*|util/(function|stream|regex|random|zip)/[^/]*|util/concurrent/.*|io/[^/]*|math/[^/]*|text/[^/]*|time/.*|nio/[A-Z][^/]*|nio/charset/[^/]*|nio/file/[^/]*|nio/file/attribute/[^/]*|nio/channels/[^/]*|net/(URI|URL|URLEncoder|URLDecoder|InetAddress|UnknownHostException|MalformedURLException|URISyntaxException)[^/]*|security/(MessageDigest|SecureRandom|NoSuchAlgorithmException|GeneralSecurityException|DigestException|Key|Principal|Provider|Security)[^/]*)");
    /** Not part of the finished Java 21, or of no use on a phone. */
    static final Pattern SHUT = Pattern.compile("java/lang/(StringTemplate|ScopedValue|Process|ProcessBuilder|ProcessImpl|ProcessHandle|ProcessEnvironment|ModuleLayer|Compiler|WeakPairMap)[^/]*|java/util/(FormatProcessor|FormatterBuilder|Digraph)[^/]*|java/util/concurrent/(StructuredTaskScope|StructureViolation)[^/]*|java/lang/(foreign|module)/.*|jdk/internal/(foreign|classfile|jimage|jrtfs|org|joptsimple|icu|net|platform|agent|javac|jmod|constant)/.*|jdk/internal/module/(?!ModuleBootstrap|ServicesCatalog|Checks|Resources|ModuleLoaderMap)[^/]*|jdk/internal/(reflect|vm|util/xml|util/random|logger|event|loader|access|perf|opt|invoke|io)/__none__|sun/net/(?!util/IPAddressUtil|util/URLUtil|www/ParseUtil).*|sun/(launcher|invoke|security/(ssl|x509|validator|tools|pkcs.*|ec|rsa|timestamp|internal|provider/certpath))/.*|java/lang/invoke/(?!MethodHandles|MethodHandle|MethodType|VarHandle|LambdaMetafactory|StringConcat|CallSite|ConstantCallSite|MutableCallSite|SerializedLambda|TypeDescriptor|WrongMethodType|LambdaConversion|ConstantBootstraps)[^/]*|java/lang/invoke/(MethodHandles\\$(?!Lookup)|VarHandle(s|\\$AccessDescriptor|[A-Z])|MethodHandle(Impl|Natives|Statics|\\$)).*|java/net/(?!URI|URL|UnknownHost|MalformedURL|InetAddress|Inet4|Inet6)[^/]*|java/util/jar/.*|java/util/zip/(?!CRC32|Adler32|Checksum|DataFormat|Zip|Inflater|Deflater|GZIP|Checked)[^/]*|sun/nio/ch/(?!FileChannel|FileDispatcher|UnixFileDispatcher|LinuxFileDispatcher|NativeDispatcher|IOUtil|IOStatus|Util|NativeThread|ChannelInputStream|ChannelOutputStream|FileKey|FileLock|Interruptible|DirectBuffer|SelChImpl|Streams|IOVec|Default)[^/]*|sun/nio/cs/(?!UTF_8|ISO_8859_1|US_ASCII|UTF_16|UTF_32|Unicode|StandardCharsets|StreamDecoder|StreamEncoder|ArrayDecoder|ArrayEncoder|CESU|MS1252|SingleByte|HistoricallyNamedCharset|Surrogate|DelegatableDecoder|IBM437|DoubleByte)[^/]*|sun/security/provider/(?!MD5|MD2|SHA|DigestBase|ByteArrayAccess|Sun|SecureRandom|DRBG|AbstractDrbg|AbstractHashDrbg|HashDrbg|HmacDrbg|CtrDrbg|EntropySource|SeedGenerator|NativePRNG|MoreDrbg|FileInput)[^/]*|java/security/(cert|spec|interfaces)/.*|java/util/ResourceBundle\\$__none__");

    /** Classes that the library looks up by name. */
    static final Pattern KEEP = Pattern.compile("sun/invoke/util/Wrapper.*|java/net/(NetPermission|SocketPermission).*|java/util/concurrent/StructureViolationException|java/security/cert/(Certificate|CertStoreParameters)|sun/(text|util)/resources/.*|sun/security/provider/(MD5|SHA|SHA2|SHA5|SHA3|DigestBase|ByteArrayAccess|SecureRandom|DRBG|NativePRNG)[^/]*");

    static byte[] read(Path root, Path own, String name) throws IOException {
        Path a = own.resolve(name + ".class"); if (Files.exists(a)) return Files.readAllBytes(a);
        Path b = root.resolve(name + ".class"); return Files.exists(b) ? Files.readAllBytes(b) : null;
    }

    public static void main(String[] args) throws Exception {
        Path root = Path.of(args[0]), own = Path.of(args[1]), out = Path.of(args[2]); 
        Deque<String> work = new ArrayDeque<>(); Set<String> seen = new TreeSet<>();
        try (var s = Files.walk(root)) { s.map(p -> root.relativize(p).toString().replace('\\', '/')).filter(p -> p.endsWith(".class")).map(p -> p.substring(0, p.length() - 6)).filter(n -> KEEP.matcher(n).matches() || OPEN.matcher(n).matches() && !SHUT.matcher(n).matches()).sorted().forEach(work::add); }
        work.add("java/lang/IO"); seen.addAll(work); Map<String, byte[]> lib = new TreeMap<>(); Map<String, byte[]> api = new TreeMap<>(); Set<String> packages = new TreeSet<>();
        while (!work.isEmpty()) {
            String n = work.poll(); byte[] b = read(root, own, n); if (b == null) continue; ClassReader r = new ClassReader(b);
            ClassWriter w = new ClassWriter(0); r.accept(new Slim(w), ClassReader.SKIP_DEBUG | ClassReader.SKIP_FRAMES); byte[] slim = w.toByteArray(); lib.put(n, slim);
            for (String c : names(new ClassReader(slim))) { if (!seen.contains(c) && (KEEP.matcher(c).matches() || !SHUT.matcher(c).matches())) { seen.add(c); work.add(c); } }
            if (OPEN.matcher(n).matches() || n.equals("java/lang/IO")) { byte[] d = declarations(r); if (d != null) { api.put(n, d); packages.add(n.substring(0, n.lastIndexOf('/'))); } }
        }
        ClassWriter m = new ClassWriter(0); m.visit(Opcodes.V21, Opcodes.ACC_MODULE, "module-info", null, null, null); ModuleVisitor mv = m.visitModule("java.base", Opcodes.ACC_OPEN, null); for (String p : packages) mv.visitExport(p, 0, (String[]) null); mv.visitEnd(); m.visitEnd(); api.put("module-info", m.toByteArray());
        lib.put("/java/lib/tzdb.dat", Files.readAllBytes(Path.of(args[3]))); lib.put("/java/res/java/util/currency.data", Files.readAllBytes(root.resolve("java/util/currency.data"))); lib.put("/java/conf/security/java.security", "security.provider.1=SUN\nsecurerandom.source=\nsecurerandom.strongAlgorithms=DRBG:SUN\nkeystore.type=pkcs12\n".getBytes(StandardCharsets.UTF_8));
        write(out.resolve("lib.z"), lib, false); write(out.resolve("api.z"), api, true);
        System.out.println(lib.size() + " classes, " + api.size() + " declarations");
    }

    /** Names of all classes that a class file mentions. */
    static Set<String> names(ClassReader r) {
        Set<String> s = new TreeSet<>(); char[] buf = new char[r.getMaxStringLength()];
        for (int i = 1; i < r.getItemCount(); i++) {
            int at = r.getItem(i); if (at == 0) continue; int tag = r.readByte(at - 1);
            if (tag == 7) { String c = r.readUTF8(at, buf); while (c.startsWith("[")) c = c.substring(1); if (c.startsWith("L") && c.endsWith(";")) c = c.substring(1, c.length() - 1); if (c.length() > 1) s.add(c); }
            if (tag == 18) { int nt = r.getItem(r.readUnsignedShort(at + 2)); String d = r.readUTF8(nt + 2, buf); d = d.substring(d.indexOf(')') + 1); if (d.startsWith("L")) s.add(d.substring(1, d.length() - 1)); } // the interface of a lambda
        }
        return s;
    }

    /** Leaves out what only tools read. */
    static class Slim extends ClassVisitor {
        Slim(ClassVisitor v) { super(Opcodes.ASM9, v); }
        @Override public void visit(int v, int a, String n, String s, String sup, String[] i) { super.visit(v, a, n, null, sup, i); }
        @Override public AnnotationVisitor visitAnnotation(String d, boolean v) { return null; }
        @Override public AnnotationVisitor visitTypeAnnotation(int r, TypePath p, String d, boolean v) { return null; }
        @Override public FieldVisitor visitField(int a, String n, String d, String s, Object v) { return new FieldVisitor(Opcodes.ASM9, super.visitField(a, n, d, null, v)) { @Override public AnnotationVisitor visitAnnotation(String x, boolean y) { return null; } @Override public AnnotationVisitor visitTypeAnnotation(int r, TypePath p, String x, boolean y) { return null; } }; }
        @Override public MethodVisitor visitMethod(int a, String n, String d, String s, String[] e) {
            return new MethodVisitor(Opcodes.ASM9, super.visitMethod(a, n, d, null, null)) {
                @Override public AnnotationVisitor visitAnnotation(String x, boolean y) { return null; }
                @Override public AnnotationVisitor visitTypeAnnotation(int r, TypePath p, String x, boolean y) { return null; }
                @Override public AnnotationVisitor visitParameterAnnotation(int p, String x, boolean y) { return null; }
                @Override public void visitAnnotableParameterCount(int c, boolean y) { }
                @Override public AnnotationVisitor visitAnnotationDefault() { return null; }
                @Override public AnnotationVisitor visitInsnAnnotation(int r, TypePath p, String x, boolean y) { return null; }
                @Override public AnnotationVisitor visitTryCatchAnnotation(int r, TypePath p, String x, boolean y) { return null; }
            };
        }
    }

    /** Only what other classes may use, without code. */
    static byte[] declarations(ClassReader r) {
        boolean note = (r.getAccess() & Opcodes.ACC_ANNOTATION) != 0; ClassWriter w = new ClassWriter(0); boolean[] skip = {false};
        r.accept(new ClassVisitor(Opcodes.ASM9, w) {
            String me;
            @Override public void visit(int v, int a, String n, String s, String sup, String[] i) { me = n; if (n.matches(".*\\$\\d+.*")) skip[0] = true; super.visit(Opcodes.V21, a, n, s, sup, i); }
            @Override public void visitInnerClass(String n, String o, String i, int a) { if (n.equals(me) && (a & Opcodes.ACC_PRIVATE) != 0) skip[0] = true; if (o != null) super.visitInnerClass(n, o, i, a); }
            @Override public void visitOuterClass(String o, String n, String d) { skip[0] = true; }
            @Override public void visitNestHost(String h) { } @Override public void visitNestMember(String m) { }
            @Override public AnnotationVisitor visitAnnotation(String d, boolean v) { return note || d.equals("Ljava/lang/FunctionalInterface;") ? super.visitAnnotation(d, v) : null; }
            @Override public AnnotationVisitor visitTypeAnnotation(int x, TypePath p, String d, boolean v) { return null; }
            @Override public FieldVisitor visitField(int a, String n, String d, String s, Object v) { return open(a) ? new FieldVisitor(Opcodes.ASM9, super.visitField(a, n, d, s, v)) { @Override public AnnotationVisitor visitAnnotation(String x, boolean y) { return null; } } : null; }
            @Override public MethodVisitor visitMethod(int a, String n, String d, String s, String[] e) {
                if (!open(a) || n.equals("<clinit>")) return null; MethodVisitor m = super.visitMethod(a, n, d, s, e); boolean poly = me.equals("java/lang/invoke/MethodHandle") || me.equals("java/lang/invoke/VarHandle");
                return new MethodVisitor(Opcodes.ASM9, m) { @Override public AnnotationVisitor visitAnnotation(String x, boolean y) { return poly || x.equals("Ljava/lang/SafeVarargs;") ? super.visitAnnotation(x, y) : null; } @Override public AnnotationVisitor visitTypeAnnotation(int q, TypePath p, String x, boolean y) { return null; } @Override public AnnotationVisitor visitParameterAnnotation(int p, String x, boolean y) { return null; } @Override public void visitAnnotableParameterCount(int c, boolean y) { } };
            }
            boolean open(int a) { return (a & (Opcodes.ACC_PUBLIC | Opcodes.ACC_PROTECTED)) != 0 && (a & Opcodes.ACC_SYNTHETIC) == 0; }
        }, ClassReader.SKIP_CODE | ClassReader.SKIP_DEBUG | ClassReader.SKIP_FRAMES);
        return skip[0] || (r.getAccess() & Opcodes.ACC_SYNTHETIC) != 0 ? null : w.toByteArray();
    }

    /** api: the compiler's own format. lib: number of classes, then name and length of each, then all bytes. */
    static void write(Path file, Map<String, byte[]> all, boolean api) throws IOException {
        try (var o = new DataOutputStream(new BufferedOutputStream(new GZIPOutputStream(Files.newOutputStream(file)) {{ def.setLevel(9); }}))) {
            if (api) { for (var e : all.entrySet()) { byte[] n = (e.getKey() + ".class").getBytes(StandardCharsets.UTF_8); o.writeShort(n.length); o.write(n); o.writeInt(e.getValue().length); o.write(e.getValue()); } } else { o.writeInt(all.size()); for (var e : all.entrySet()) { byte[] n = e.getKey().getBytes(StandardCharsets.UTF_8); o.writeShort(n.length); o.write(n); o.writeInt(e.getValue().length); } for (byte[] b : all.values()) o.write(b); }
        }
    }
}
