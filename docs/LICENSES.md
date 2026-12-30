# Open-source software in CodeTakhti

| Software | Version | License |
| --- | --- | --- |
| Pyodide | 314.0.8 | MPL 2.0 (source: github.com/pyodide/pyodide) |
| Python | 3.14 | PSF License |
| NumPy, Pandas | 2.4.6, 3.0.2 | BSD 3-Clause |
| Matplotlib, contourpy, cycler, kiwisolver | 3.10.8 and others | Matplotlib License, BSD 3-Clause |
| Pillow | 12.2.0 | MIT-CMU |
| fontTools, pyparsing, six, pytz, autopep8, pycodestyle | various | MIT |
| packaging, python-dateutil | various | Apache 2.0, BSD |
| CodeMirror 6, Lezer, Acorn, fflate, Prettier, sql.js, qrcode-generator | see webapp/package.json | MIT |
| Clang, LLVM and LLD, YoWASP build (@yowasp/clang) | 22 | Apache 2.0 with LLVM exception; packaging ISC. Text: licenses/Apache-2.0-LLVM.txt |
| libc++, libc++abi and libunwind | LLVM 22.1.6, built again with WebAssembly exceptions (`webapp/engines/cpp/build-lib.mjs`); `__assertion_handler` replaced | Apache 2.0 with LLVM exception. Text: licenses/Apache-2.0-LLVM.txt |
| wasi-libc, with musl | from the same build | Apache 2.0 with LLVM exception, MIT, BSD. Text: licenses/ |
| OpenJDK class library (`www/java/lib.z`, `api.z`) | 21.0.13 | GPL 2 with Classpath Exception. Text: `www/java/LICENSE.txt`, notices: `www/java/NOTICES.txt` |
| javac from OpenJDK 25, with TeaVM and teavm-javac (`@live-codes/java-wasm`, `www/java/javac.z`) | 0.1.0 | javac: GPL 2 with Classpath Exception. TeaVM: Apache 2.0 |
| TypeScript (`www/ts-worker.js`, `www/ts`) | 6.0.3 | Apache 2.0. Text: `www/ts/LICENSE.txt`, notices: `www/ts/NOTICES.txt` |
| PHP with the Zend Engine (`www/php`), changed and compiled by us | 8.4.29 | PHP License 3.01, Zend Engine License 2.00. Text: `www/php/LICENSE.txt`, notices: `www/php/NOTICES.txt` |
| libmbfl and libbcmath, parts of PHP | from PHP 8.4.29 | LGPL 2.1. Text: `www/php/NOTICES.txt` |
| PCRE2, timelib, xxHash and other parts of PHP | from PHP 8.4.29 | BSD, MIT. Text: `www/php/NOTICES.txt` |
| SQLite, inside PHP | 3.54.1 | Public domain |
| Prettier plugin for PHP, php-parser | 0.26.0, 3.x | MIT, BSD 3-Clause |
| Go: compiler, linker, gofmt and library (`www/go`), changed and compiled by us | 1.27.5 | BSD 3-Clause, with Google's patent grant. Text: `www/go/LICENSE.txt` |
| zstddec, with Zstandard inside | 0.3.4 | MIT, BSD 3-Clause |
| CodeMirror Java and Go modes | 6 | MIT |
| browser_wasi_shim | 0.4.2 | MIT or Apache 2.0 |
| jsQR | 1.4.0 | Apache 2.0 |
| Source Serif 4, Source Sans 3, JetBrains Mono, OpenDyslexic | | SIL Open Font License 1.1 |
| Flutter | your installed version | BSD 3-Clause |
| Google Play in-app updates (app-update, play-services-tasks) | 2.1.0, 18.2.0 | Play Core SDK Terms of Service, Android SDK License |

## Source code of the Java parts

The GPL asks that everyone who gets the app can also get the source code of these parts:

- Class library: https://github.com/openjdk/jdk21u, tag for 21.0.13. The classes come from an unchanged OpenJDK 21
  build. `webapp/engines/java/Pack.java` chooses the classes and removes debug information. One class of our own is
  added, `webapp/engines/java/src/java/lang/IO.java`.
- JUnit, JDBC, AWT and Swing (`www/java/extra.z`) are small versions written for CodeTakhti, in `webapp/engines/java/extra`.
  They have the same names as the originals, so programs from books work, but contain none of their code.
- Compiler: https://github.com/Vsprocessing/teavm-javac at commit d1514ab, and https://github.com/live-codes/java.
  We changed one place in it, so that the compiler keeps the names of variables: `webapp/engines/java/names.mjs`.
- If one of these addresses stops working, write to Ibtidaa Tech and we send you the source code. This offer holds for
  at least three years after a version of the app was given out.

## Go

Our changes to Go are in `webapp/engines/go` (`trim.py`, `patch.py` and the `.go` files, among them the recorder for the
step-by-step view), and `build.sh` there builds `www/go`
from the official release. Go is a trademark of Google. CodeTakhti is not made, sponsored or approved by Google, and the
app uses neither the Go logo nor the gopher.

## Source code of PHP

This product includes PHP software, freely available from <http://www.php.net/software/>.

- PHP: https://github.com/php/php-src, tag php-8.4.29. `webapp/engines/php/patch.py` holds every change we made, and
  `webapp/engines/php/build.sh` builds `www/php/php.z` from it. With both you can build PHP again with another version
  of libmbfl or libbcmath (LGPL) and put the file in the place of ours.
- The offer above, to send the source code for three years, also covers these parts.

The machine that runs the class files (`webapp/src/workers/java`) was written for CodeTakhti and contains no OpenJDK code.
