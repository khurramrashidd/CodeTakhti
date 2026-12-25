import 'package:codetakhti/main.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';

Widget screen(Widget child) =>
    Directionality(textDirection: TextDirection.ltr, child: child);

void main() {
  testWidgets('launch panel offers a retry only when loading is slow',
      (WidgetTester tester) async {
    int retries = 0;
    await tester.pumpWidget(
        screen(LaunchPanel(slow: false, onRetry: () => retries++)));
    expect(find.text('CodeTakhti'), findsOneWidget);
    expect(find.text('Try again'), findsNothing);

    await tester.pumpWidget(
        screen(LaunchPanel(slow: true, onRetry: () => retries++)));
    await tester.tap(find.text('Try again'));
    expect(retries, 1);
  });

  testWidgets('update panel has one way on', (WidgetTester tester) async {
    int updates = 0;
    await tester
        .pumpWidget(screen(UpdatePanel(onUpdate: () => updates++)));
    expect(find.byType(GestureDetector), findsOneWidget);
    await tester.tap(find.textContaining('Update now'));
    expect(updates, 1);
  });

  test('only a clear, quick answer from Play locks the app', () {
    const Duration quick = Duration(seconds: 2);
    expect(mayLock('available', quick), isTrue);
    expect(mayLock('running', quick), isTrue);
    expect(mayLock('current', quick), isFalse);
    expect(mayLock('unknown', quick), isFalse);
    expect(mayLock(null, quick), isFalse);
    expect(mayLock('available', const Duration(seconds: 30)), isFalse);
  });

  test('a short trip to another app is not a new opening', () {
    expect(isNewOpening(const Duration(minutes: 5)), isFalse);
    expect(isNewOpening(const Duration(minutes: 45)), isTrue);
  });
}
