# CodeTakhti

Write, run and learn code on an Android phone. Designed and developed by Ibtidaa Tech.
Supports SDG 4 (Quality Education). Languages: Python, C, C++, Java, Go, PHP, JavaScript,
TypeScript, HTML and CSS, SQL.

- Package: `com.ibtidaatech.codetakhti`
- Version: `1.0.0+1`

## Run it

Connect a phone with USB debugging on, then double-click `run_codetakhti.bat`, or in CMD:

```
flutter create --platforms=android --org com.ibtidaatech --project-name codetakhti .
flutter pub get
flutter run
```

`flutter create` is needed once. It adds the Gradle files that match the Flutter version on your
computer and does not touch any file that is already here, so `android/app/build.gradle.kts` stays ours.
It also adds an unused `MainActivity.kt`; the app starts from `TakhtiActivity.java`.

## Make the Play Store file

Double-click `release_codetakhti.bat`, or in CMD:

```
release_codetakhti.bat
```

The first run asks for a password and creates your signing key in `C:\Users\<you>\CodeTakhti-key`, outside
this project. Later runs use the same key and never replace it. The result is `release\codetakhti_<version>.aab`.
Back up the `CodeTakhti-key` folder and never put it in GitHub or share it.

`docs/PLAY_STORE.md` has every answer and text for Play Console.

## How it is built

| Part | Where | What it does |
| --- | --- | --- |
| Flutter shell | `lib/main.dart` | Launch screen, system bars, keyboard space, back button, recovery if Android stops the WebView |
| Android layer | `android/app/src/main/java/...` | Files, encrypted keys, network, camera permission, save, share, print, private addresses for the workspace and previews, the local address for Open in Chrome |
| Workspace | `webapp/src` (source), `android/app/src/main/assets/www` (built) | Editor, console, lessons, practice, GitHub, assignments, PDFs |
| Language tools | `webapp/src/see` | Ten tools for each language: pictures, tables, checks and makers |
| Python | `android/app/src/main/assets/www/py` | Pyodide 314.0.8 (Python 3.14) with NumPy, Pandas, Matplotlib and autopep8 |
| C and C++ | `android/app/src/main/assets/www/c` | Clang 22, wasi-libc and libc++, packed with gzip (about 37 MB) |
| Java | `android/app/src/main/assets/www/java` | javac and the OpenJDK 21 library, packed (about 5 MB), run by our own Java machine in `webapp/src/workers/java` |
| TypeScript | `www/ts-worker.js`, `www/ts` | TypeScript 6.0.3 checks types, suggests and formats in its own worker. The JavaScript worker runs the result. `npm run build` makes both parts from the npm package |
| PHP | `android/app/src/main/assets/www/php` | PHP 8.4.29 with SQLite, compiled by us to WebAssembly (2.3 MB). `webapp/src/phpsite.js` is the small web server behind PHP pages |
| Go | `android/app/src/main/assets/www/go` | Go 1.27.5: compiler, linker, gofmt and 95 packages of the library, compiled by us to WebAssembly (13.9 MB). `webapp/src/workers/go` finds the packages of a project, builds it and runs it |

There are no pub.dev packages, so there is nothing to upgrade or break on the Flutter side. The one Android
library is Google's Play in-app updates (`com.google.android.play:app-update`), set in `android/app/build.gradle.kts`.

## Update lock

`UpdateLock.java` asks Google Play for a newer version each time the app opens, and `lib/main.dart` shows the
lock screen. It never appears in copies installed by `flutter run`, without internet, or in the middle of work.

## GitHub sign-in (coming soon in this version)

`githubClientId` in `webapp/src/config.js` is empty, so uploading and publishing show "coming soon". Cloning and
updating public repositories works. To switch it on, put the OAuth app's Client ID there and rebuild the
workspace. A Client ID is public. Never add a client secret.

## Changing the workspace

Needed only when something in `webapp/src` changes. Requires Node 20 or newer.

```
cd webapp
npm install
npm run build
```

The C and C++ compiler is already packed. After a new version of `@yowasp/clang`, run `node engines/c/make.mjs` and
`node engines/cpp/make.mjs`. The C++ library in `engines/cpp/lib` must come from the same LLVM version:
`node engines/cpp/build-lib.mjs <llvm-source>` builds it.

The Java engine is packed too. `node engines/java/make.mjs` packs it again and needs JDK 21 on the PATH. Our own small
versions of JUnit, JDBC, AWT and Swing are in `engines/java/extra`, and `node engines/java/extra.mjs` packs them. The compiler
leaves out the names of variables, which the step-by-step view needs; `node engines/java/names.mjs` changes that.

PHP is packed as well. `bash engines/php/build.sh` builds it again from the official source on Linux. Our changes to PHP
are in `engines/php/patch.py`, and `engines/php/takhti.c` starts programs and answers requests for pages.

Go is packed too. `bash engines/go/build.sh` builds it again on Linux in about 5 minutes. `trim.py` and `patch.py` hold our
changes, and `packages.txt` lists the packages of the library that the app has.

## How PHP pages work

The Android side answers every `.php` address with an empty page. A script in it (`preview-hook.js`) asks the workspace
for the content, `phpsite.js` runs the file with PHP in a worker, and the answer is written into the page. Forms,
`fetch` and uploads take the same way, so the preview needs no open port. Cookies and sessions are
kept for as long as the project is open.

Programs with `mysqli`, or PDO for MySQL, get a SQLite file: `workers/php/db.php` has the functions and `see/mysql.js` translates
the commands. JDBC in Java uses the same translation.

## How Go web servers work

The program runs in a worker with Go's own `net/http`. There is no real network: `http.ListenAndServe` listens on a socket
that `workers/go/host.js` makes. While a server runs, the marker `preview/<id>/__server` tells the Android side to answer
every address with the same empty page as for PHP. The request goes to the worker through `StdinHub`, which holds the
worker's call until something arrives, so a waiting server uses no processor time. Files that the server writes are saved
as soon as it has nothing else to do.

## How Open in Chrome works

`SiteServer.java` listens on 127.0.0.1, which only this phone can reach. The address carries a secret code
(`notes-k3f9x2a7qdmw.localhost`), and a request for any other name is refused, so other apps and websites cannot read the
project. The server starts with the button and stops when the project is closed.

Ready files are sent as they are. TypeScript is turned into JavaScript first (`see/chrome.js` writes it to `chrome/<id>`).
Requests for PHP pages and Go servers go to the workspace, which answers with the same engines as in the preview. For other
languages `chrome.js` makes a page with the code, the output and the charts. After a change is saved, open pages load again.

`ChromeTab.java` opens the address in a Custom Tab. Chrome then holds on to `KeepAliveService`, so Android does not put
CodeTakhti to sleep while it has to answer. If a page is moved to the full Chrome app, ready pages stay, but PHP and Go
pages load only while CodeTakhti is awake.

## How the tools work

`webapp/src/see/tools.js` lists them. Step by step, the memory pictures, tables and call trees all draw one kind of recording
(described at the top of `see/trace.js`). Each language makes it in its own way: Python with `sys.settrace`, C and C++ from the
debug information of Clang (`workers/native`), Java in our Java machine (`workers/java/trace.js`), Go with calls that
`engines/go/record.go` adds to the program, JavaScript and TypeScript with calls that `see/jstrace.js` adds, and PHP with
calls that `see/phptrace.js` adds. A recording ends after 2,000 steps.

## Adding a language

1. Add it to `webapp/src/langs.js` and write its worker in `webapp/src/workers`. A language that compiles to
   WebAssembly can use `program.js` for input, output and files.
2. Add editor colours in `editor.js`, suggestions in `content/snippets.js` and starter projects in `content/templates.js`.
3. Write lessons (`content/lessons-*.js`, listed in `learn.js`), problems (`content/problems-*.js`) and error
   explanations (`content/errors-*.js`).
4. `node test/content.mjs` then runs every lesson and every answer on the real engine.

## Tests

```
flutter test
```

`webapp/test` holds the browser tests. They run the app's own Java storage and routing code through
`tools/dev/.../DevHost.java`, which is a computer-only test tool and is not part of the app. They need
the `org.json` classes on the class path and two variables: `DEV_CLASSES` and `CHROME`. `tools.mjs` starts each of the
100 language tools (`tools.mjs odd` and `odd2` do it with empty and broken files), and `chrome.mjs` opens projects of all kinds in a second browser tab, as Open in Chrome does.

## Licence

All rights reserved, Ibtidaa Tech. See `LICENSE`. Work by others is listed in `docs/LICENSES.md`.

## Safety design

- Student code, cloned repositories and shared assignments run in a separate origin or worker. They cannot
  reach the Android bridge: every bridge call needs a one-time pass that only the workspace page receives.
- GitHub and AI keys are encrypted with Android Keystore and attached in native code, each only to its own service.
- File paths are checked so nothing outside the app's own folder can be read or written.
- Previews cannot use the camera.
- Open in Chrome answers only on this phone, only to its secret address, and only while the project is open.
