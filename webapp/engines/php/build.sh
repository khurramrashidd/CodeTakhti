#!/bin/bash
# Builds PHP for WebAssembly from the official source. Needed only for a new PHP version.
# Linux with git, python3 (pip), npm, cmake, autoconf, bison, gcc and make. Takes about 10 minutes.
# usage: bash engines/php/build.sh [work folder]
set -e
PHP=php-8.4.29; ZIG=0.17.1; SQLITE=better-sqlite3@13.2.0 # SQLite 3.54.1, taken from this npm package
HERE=$(cd "$(dirname "$0")" && pwd); W=${1:-/tmp/codetakhti-php}; mkdir -p "$W"; cd "$W"
OUT=$HERE/../../../android/app/src/main/assets/www/php; mkdir -p "$OUT"

# 1. Tools and sources
[ -d zig ] || { pip download ziglang==$ZIG --no-deps -d wheel -q; mkdir zig; python3 -m zipfile -e wheel/ziglang*.whl zig; chmod +x zig/ziglang/zig; }
[ -d re2c ] || git clone -q --depth 1 https://github.com/skvadrik/re2c
[ -x re2c/b/re2c ] || { mkdir -p re2c/b; (cd re2c/b && cmake .. -DCMAKE_BUILD_TYPE=Release -DRE2C_BUILD_RE2GO=OFF -DRE2C_BUILD_LIBS=OFF > /dev/null && make -j"$(nproc)" re2c > /dev/null 2>&1); }
[ -d php ] || git clone -q --depth 1 --branch $PHP https://github.com/php/php-src php
[ -d sqlite ] || { mkdir sqlite; (cd sqlite && npm pack $SQLITE --silent > /dev/null && tar xzf ./*.tgz && mv package/deps/sqlite3/sqlite3.[ch] .); }
export PATH=$W/re2c/b:$PATH
grep -q CT_WASI php/Zend/zend_fibers.c || python3 "$HERE/patch.py" php

# 2. The compiler. setjmp uses WebAssembly exceptions, in the older form that Chrome 96 knows.
mkdir -p bin
cat > bin/cc <<X
#!/bin/sh
exec $W/zig/ziglang/zig cc -target wasm32-wasi -mcpu=generic+exception_handling -fno-sanitize=undefined -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=true -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_GETPID -D_WASI_EMULATED_MMAN \$CT_EXTRA "\$@"
X
for t in ar ranlib; do printf '#!/bin/sh\nexec %s/zig/ziglang/zig %s "$@"\n' "$W" $t > bin/$t; done; chmod +x bin/*
printf '/* The tag that longjmp throws. The library uses it but leaves it to the program. */\n__asm__(".globl __c_longjmp\\n.tagtype __c_longjmp i32\\n__c_longjmp:\\n");\n' > tag.c
bin/cc -O2 -c tag.c -o tag.o
[ -f sqlite/sqlite3.o ] || bin/cc -Oz -DSQLITE_THREADSAFE=0 -DSQLITE_OMIT_LOAD_EXTENSION -DSQLITE_ENABLE_FTS5 -DSQLITE_ENABLE_MATH_FUNCTIONS -DSQLITE_ENABLE_COLUMN_METADATA -DSQLITE_OMIT_SHARED_CACHE -c sqlite/sqlite3.c -o sqlite/sqlite3.o
[ -f sqlite/libsqlite3.a ] || bin/ar rcs sqlite/libsqlite3.a sqlite/sqlite3.o

# 3. Configure
export CC=$W/bin/cc CXX=$W/bin/cc AR=$W/bin/ar RANLIB=$W/bin/ranlib NM="$W/zig/ziglang/zig nm" BUILD_CC=gcc
command -v llvm-nm > /dev/null && export NM=llvm-nm
export CFLAGS="-O2 -DZEND_ENABLE_ZVAL_LONG64=1 -D_WASI_EMULATED_MMAN" LDFLAGS="-lwasi-emulated-signal -lwasi-emulated-process-clocks -lwasi-emulated-getpid -lwasi-emulated-mman $W/tag.o"
export SQLITE_CFLAGS="-I$W/sqlite" SQLITE_LIBS="-L$W/sqlite -lsqlite3"
export ac_cv_header_sys_un_h=no ac_cv_header_sys_statvfs_h=no ac_cv_func_statvfs=no ac_cv_func_getrusage=no ac_cv_header_pwd_h=no ac_cv_header_grp_h=no
[ -x php/configure ] || (cd php && ./buildconf --force > /dev/null)
if [ ! -f build/Makefile ]; then
  mkdir -p build; (cd build && ../php/configure --host=wasm32-unknown-wasi --build=x86_64-pc-linux-gnu --prefix=/usr --disable-all --disable-cli --disable-cgi --disable-phpdbg --enable-embed=static --disable-zend-signals --disable-fiber-asm --without-pcre-jit --disable-rtld-now --enable-ctype --enable-filter --enable-session --enable-tokenizer --enable-mbstring --disable-mbregex --enable-bcmath --enable-calendar --enable-pdo --with-pdo-sqlite --with-sqlite3 > configure.log 2>&1)
  sed -i 's/define SIZEOF_PTRDIFF_T 8/define SIZEOF_PTRDIFF_T 4/; s/define SIZEOF_SSIZE_T 8/define SIZEOF_SSIZE_T 4/' build/main/php_config.h # configure guesses 64 bits when it cannot run a test
fi

# 4. Compile. The last step of make fails on purpose: libtool cannot join these files, so it is done below.
export CT_EXTRA="-I$HERE/compat -include wasi_compat.h -Wno-date-time -Wno-error=date-time -w"
(cd build && make -k -j"$(nproc)" libphp.la > make.log 2>&1) || true
if grep -q ' error: ' build/make.log; then grep ' error: ' build/make.log | head; exit 1; fi
INC="-I$W/php -I$W/build -I$W/build/main -I$W/php/main -I$W/build/Zend -I$W/php/Zend -I$W/build/TSRM -I$W/php/TSRM"
bin/cc -O2 -D_GNU_SOURCE -DZEND_ENABLE_ZVAL_LONG64=1 $INC -c "$HERE/takhti.c" -o takhti.o
bin/cc -O2 -c "$HERE/stubs.c" -o stubs.o
CT_EXTRA='' bin/cc -O2 -s $(find build -name '*.o' ! -path 'build/sapi/*' ! -name internal_functions_cli.o | sort) takhti.o stubs.o tag.o sqlite/sqlite3.o -o php.wasm -lwasi-emulated-signal -lwasi-emulated-process-clocks -lwasi-emulated-getpid -lwasi-emulated-mman -Wl,-z,stack-size=8388608

# 5. Pack, with the licences of everything inside
gzip -9nc php.wasm > "$OUT/php.z"
{ cat php/LICENSE; printf '\n\nThis product includes PHP software, freely available from <http://www.php.net/software/>.\nIt also includes the Zend Engine, freely available at http://www.zend.com.\nCodeTakhti changed it for WebAssembly. The changes and the build script are in webapp/engines/php of the source code:\nhttps://github.com/khurramrashidd/codetakhti\nThe unchanged source: https://github.com/php/php-src/tree/%s\nSQLite is in the public domain: https://sqlite.org/copyright.html\n' $PHP; } > "$OUT/LICENSE.txt"
{ printf 'PARTS OF PHP WITH THEIR OWN LICENCES\n\n'; cat php/README.REDIST.BINS; for f in Zend/LICENSE ext/date/lib/LICENSE.rst ext/mbstring/libmbfl/LICENSE ext/bcmath/libbcmath/LICENSE; do printf '\n\n===== %s =====\n\n' $f; cat php/$f; done; } > "$OUT/NOTICES.txt"
echo "$PHP" > "$OUT/release.txt"; ls -la "$OUT"
