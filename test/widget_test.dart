import 'package:codetakhti/main.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('launch panel offers a retry only when loading is slow',
      (WidgetTester tester) async {
    int retries = 0;
    Widget panel({required bool slow}) => Directionality(
          textDirection: TextDirection.ltr,
          child: LaunchPanel(slow: slow, onRetry: () => retries++),
        );

    await tester.pumpWidget(panel(slow: false));
    expect(find.text('CodeTakhti'), findsOneWidget);
    expect(find.text('Try again'), findsNothing);

    await tester.pumpWidget(panel(slow: true));
    await tester.tap(find.text('Try again'));
    expect(retries, 1);
  });
}
