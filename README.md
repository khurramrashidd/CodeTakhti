# CodeTakhti

Write, run and learn code on an Android phone. Designed and developed by Ibtidaa Tech.
Supports SDG 4 (Quality Education), with SDG 8 and SDG 10.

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
| Android layer | `android/app/src/main/java/...` | Files, encrypted keys, network, camera permission, save, share, print, private addresses for the workspace and previews |
| Workspace | `webapp/src` (source), `android/app/src/main/assets/www` (built) | Editor, console, lessons, practice, GitHub, assignments, PDFs |
| Python | `android/app/src/main/assets/www/py` | Pyodide 314.0.8 (Python 3.14) with NumPy, Pandas, Matplotlib and autopep8 |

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

## Tests

```
flutter test
```

`webapp/test` holds the browser tests. They run the app's own Java storage and routing code through
`tools/dev/.../DevHost.java`, which is a computer-only test tool and is not part of the app. They need
the `org.json` classes on the class path and two variables: `DEV_CLASSES` and `CHROME`.

## Safety design

- Student code, cloned repositories and shared assignments run in a separate origin or worker. They cannot
  reach the Android bridge: every bridge call needs a one-time pass that only the workspace page receives.
- GitHub and AI keys are encrypted with Android Keystore and attached in native code, each only to its own service.
- File paths are checked so nothing outside the app's own folder can be read or written.
- Previews cannot use the camera.

## Licence

© 2026 Ibtidaa Tech. All rights reserved. The code is here to read. To use, copy or change it, ask ibtidaatech@gmail.com
first. Parts made by others keep their own licences. See [LICENSE](LICENSE).
