import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:skalio/gen_l10n/app_localizations.dart';
import 'package:skalio/shared/widgets/empty_state.dart';

Widget _wrap(Widget child) => MaterialApp(
      localizationsDelegates: const [
        AppLocalizations.delegate,
        GlobalMaterialLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
      ],
      supportedLocales: AppLocalizations.supportedLocales,
      home: Scaffold(body: Center(child: child)),
    );

void main() {
  group('EmptyState', () {
    testWidgets('dashboard type renders without error', (tester) async {
      await tester.pumpWidget(
        _wrap(EmptyState(type: EmptyStateType.dashboard)),
      );
      await tester.pumpAndSettle();

      expect(find.byType(EmptyState), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('logbook type renders without error', (tester) async {
      await tester.pumpWidget(
        _wrap(EmptyState(type: EmptyStateType.logbook)),
      );
      await tester.pumpAndSettle();

      expect(find.byType(EmptyState), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('graph type renders without error', (tester) async {
      await tester.pumpWidget(
        _wrap(EmptyState(type: EmptyStateType.graph)),
      );
      await tester.pumpAndSettle();

      expect(find.byType(EmptyState), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('dashboard type shows CTA button', (tester) async {
      await tester.pumpWidget(
        _wrap(EmptyState(type: EmptyStateType.dashboard)),
      );
      await tester.pumpAndSettle();

      expect(find.byType(FilledButton), findsOneWidget);
      expect(find.text("Log today's weight"), findsOneWidget);
    });

    testWidgets('logbook type shows CTA button', (tester) async {
      await tester.pumpWidget(
        _wrap(EmptyState(type: EmptyStateType.logbook)),
      );
      await tester.pumpAndSettle();

      expect(find.byType(FilledButton), findsOneWidget);
      expect(find.text('Log weight'), findsOneWidget);
    });

    testWidgets('graph type shows no CTA button', (tester) async {
      await tester.pumpWidget(
        _wrap(EmptyState(type: EmptyStateType.graph)),
      );
      await tester.pumpAndSettle();

      expect(find.byType(FilledButton), findsNothing);
    });

    testWidgets('onAction fires when dashboard CTA tapped', (tester) async {
      var tapped = false;

      await tester.pumpWidget(
        _wrap(
          EmptyState(
            type: EmptyStateType.dashboard,
            onAction: () => tapped = true,
          ),
        ),
      );
      await tester.pumpAndSettle();

      await tester.tap(find.byType(FilledButton));
      expect(tapped, isTrue);
    });

    testWidgets('onAction fires when logbook CTA tapped', (tester) async {
      var tapped = false;

      await tester.pumpWidget(
        _wrap(
          EmptyState(
            type: EmptyStateType.logbook,
            onAction: () => tapped = true,
          ),
        ),
      );
      await tester.pumpAndSettle();

      await tester.tap(find.byType(FilledButton));
      expect(tapped, isTrue);
    });
  });
}
