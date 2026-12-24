// CodeTakhti - designed and developed by Ibtidaa Tech.
//
// Flutter owns the window: launch screen, system bars, keyboard insets, the
// Android back gesture and recovery. The workspace itself (editor, console,
// lessons) is the bundled web app in android/app/src/main/assets/www, shown
// in a native WebView created by TakhtiActivity.java.
//
// Only package:flutter/widgets.dart is used, so this file does not depend on
// which Material version the installed Flutter SDK ships with.
import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/gestures.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';

const Color kNavy = Color(0xFF10223F);
const Color kPaper = Color(0xFFF6F8FB);
const Color kNight = Color(0xFF0E1828);
const Color kTeal = Color(0xFF1F8F82);
const Color kGold = Color(0xFFD9A12B);

const MethodChannel shellChannel = MethodChannel('codetakhti/shell');
const String workspaceViewType = 'codetakhti/workspace';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const CodeTakhtiApp());
}

class CodeTakhtiApp extends StatelessWidget {
  const CodeTakhtiApp({super.key});

  @override
  Widget build(BuildContext context) {
    return WidgetsApp(
      title: 'CodeTakhti',
      color: kNavy,
      debugShowCheckedModeBanner: false,
      pageRouteBuilder: <T>(RouteSettings settings, WidgetBuilder builder) {
        return PageRouteBuilder<T>(
          settings: settings,
          pageBuilder: (BuildContext context, Animation<double> a,
                  Animation<double> b) =>
              builder(context),
        );
      },
      home: const WorkspaceShell(),
    );
  }
}

class WorkspaceShell extends StatefulWidget {
  const WorkspaceShell({super.key});

  @override
  State<WorkspaceShell> createState() => _WorkspaceShellState();
}

class _WorkspaceShellState extends State<WorkspaceShell>
    with WidgetsBindingObserver {
  bool _ready = false;
  bool _slow = false;
  bool _dark = false;
  int _generation = 0;
  Timer? _slowTimer;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    shellChannel.setMethodCallHandler(_onNativeCall);
    _armSlowTimer();
  }

  @override
  void dispose() {
    _slowTimer?.cancel();
    WidgetsBinding.instance.removeObserver(this);
    super.dispose();
  }

  void _armSlowTimer() {
    _slowTimer?.cancel();
    _slowTimer = Timer(const Duration(seconds: 20), () {
      if (mounted && !_ready) {
        setState(() => _slow = true);
      }
    });
  }

  Future<dynamic> _onNativeCall(MethodCall call) async {
    if (!mounted) {
      return null;
    }
    switch (call.method) {
      case 'ready':
        _slowTimer?.cancel();
        setState(() {
          _ready = true;
          _slow = false;
        });
        break;
      case 'theme':
        setState(() => _dark = call.arguments == true);
        break;
      case 'gone':
        // Android stopped the WebView (usually low memory). Work is already
        // saved on disk, so build a fresh one instead of crashing.
        _restart();
        break;
    }
    return null;
  }

  void _restart() {
    setState(() {
      _ready = false;
      _slow = false;
      _generation++;
    });
    _armSlowTimer();
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state == AppLifecycleState.inactive ||
        state == AppLifecycleState.paused) {
      unawaited(_invoke('flush'));
    }
  }

  Future<Object?> _invoke(String method) async {
    try {
      return await shellChannel.invokeMethod<Object?>(method);
    } on PlatformException {
      return null;
    } on MissingPluginException {
      return null;
    }
  }

  Future<void> _onBack() async {
    final Object? handled = _ready ? await _invoke('back') : false;
    if (handled != true) {
      await SystemNavigator.pop();
    }
  }

  @override
  Widget build(BuildContext context) {
    final MediaQueryData media = MediaQuery.of(context);
    final Color background = _dark ? kNight : kPaper;
    final EdgeInsets safe = media.padding;
    final double keyboard = media.viewInsets.bottom;

    return AnnotatedRegion<SystemUiOverlayStyle>(
      value: SystemUiOverlayStyle(
        statusBarColor: background,
        statusBarIconBrightness: _dark ? Brightness.light : Brightness.dark,
        systemNavigationBarColor: background,
        systemNavigationBarIconBrightness:
            _dark ? Brightness.light : Brightness.dark,
      ),
      child: PopScope<Object?>(
        canPop: false,
        onPopInvokedWithResult: (bool didPop, Object? result) {
          if (!didPop) {
            unawaited(_onBack());
          }
        },
        child: ColoredBox(
          color: background,
          child: Padding(
            padding: EdgeInsets.fromLTRB(
              safe.left,
              safe.top,
              safe.right,
              keyboard > 0 ? keyboard : safe.bottom,
            ),
            child: Stack(
              fit: StackFit.expand,
              children: <Widget>[
                if (defaultTargetPlatform == TargetPlatform.android)
                  _WorkspaceView(key: ValueKey<int>(_generation)),
                if (!_ready)
                  LaunchPanel(slow: _slow, onRetry: _restart),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _WorkspaceView extends StatelessWidget {
  const _WorkspaceView({super.key});

  @override
  Widget build(BuildContext context) {
    return PlatformViewLink(
      viewType: workspaceViewType,
      surfaceFactory:
          (BuildContext context, PlatformViewController controller) {
        return AndroidViewSurface(
          controller: controller as AndroidViewController,
          hitTestBehavior: PlatformViewHitTestBehavior.opaque,
          gestureRecognizers: <Factory<OneSequenceGestureRecognizer>>{
            Factory<OneSequenceGestureRecognizer>(
              () => EagerGestureRecognizer(),
            ),
          },
        );
      },
      onCreatePlatformView: (PlatformViewCreationParams params) {
        return PlatformViewsService.initExpensiveAndroidView(
          id: params.id,
          viewType: workspaceViewType,
          layoutDirection: TextDirection.ltr,
          onFocus: () => params.onFocusChanged(true),
        )
          ..addOnPlatformViewCreatedListener(params.onPlatformViewCreated)
          ..create();
      },
    );
  }
}

/// Shown while the workspace loads, and as the recovery screen if it does not.
class LaunchPanel extends StatelessWidget {
  const LaunchPanel({super.key, required this.slow, required this.onRetry});

  final bool slow;
  final VoidCallback onRetry;

  @override
  Widget build(BuildContext context) {
    return ColoredBox(
      color: kNavy,
      child: Center(
        child: Padding(
          padding: const EdgeInsets.all(32),
          child: DefaultTextStyle(
            style: const TextStyle(
              color: Color(0xFFFFFFFF),
              fontSize: 16,
              height: 1.45,
              decoration: TextDecoration.none,
            ),
            textAlign: TextAlign.center,
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: <Widget>[
                const Text(
                  'CodeTakhti',
                  style: TextStyle(
                    fontSize: 34,
                    fontWeight: FontWeight.w700,
                    color: Color(0xFFFFFFFF),
                  ),
                ),
                const SizedBox(height: 8),
                const Text('by Ibtidaa Tech',
                    style: TextStyle(color: Color(0xFFB9C6DC), fontSize: 15)),
                if (slow) ...<Widget>[
                  const SizedBox(height: 28),
                  const Text(
                    'This is taking longer than usual. Update '
                    '"Android System WebView" and "Chrome" from the Play '
                    'Store, then try again. Your projects are safe.',
                  ),
                  const SizedBox(height: 20),
                  Semantics(
                    button: true,
                    child: GestureDetector(
                      onTap: onRetry,
                      child: Container(
                        padding: const EdgeInsets.symmetric(
                            horizontal: 24, vertical: 14),
                        decoration: BoxDecoration(
                          color: kGold,
                          borderRadius: BorderRadius.circular(6),
                        ),
                        child: const Text(
                          'Try again',
                          style: TextStyle(
                            color: kNavy,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                      ),
                    ),
                  ),
                ],
              ],
            ),
          ),
        ),
      ),
    );
  }
}
