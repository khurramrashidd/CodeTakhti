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
computer and does not touch any file that is already here. It also adds an unused `MainActivity.kt`;
the app starts from `TakhtiActivity.java`.

## How it is built

| Part | Where | What it does |
| --- | --- | --- |
| Flutter shell | `lib/main.dart` | Launch screen, system bars, keyboard space, back button, recovery if Android stops the WebView |
| Android layer | `android/app/src/main/java/...` | Files, encrypted keys, network, camera permission, save, share, print, private addresses for the workspace and previews |
| Workspace | `webapp/src` (source), `android/app/src/main/assets/www` (built) | Editor, console, lessons, practice, GitHub, assignments, PDFs |
| Python | `android/app/src/main/assets/www/py` | Pyodide 314.0.8 (Python 3.14) with NumPy, Pandas, Matplotlib and autopep8 |

There are no pub.dev packages, so there is nothing to upgrade or break on the Flutter side.

## GitHub sign-in

Put the OAuth app's Client ID in `webapp/src/config.js` (`githubClientId`) and rebuild the workspace,
or paste it in the app under Settings, GitHub. A Client ID is public. Never add a client secret.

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
