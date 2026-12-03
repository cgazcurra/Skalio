import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:skalio/core/utils/weight_converter.dart';
import 'package:skalio/shared/models/enums.dart';
import 'package:skalio/shared/widgets/weight_picker.dart';

Widget _wrap(Widget child) => MaterialApp(
      home: Scaffold(body: Center(child: child)),
    );

void main() {
  group('WeightPicker', () {
    testWidgets('renders without error for kg', (tester) async {
      await tester.pumpWidget(
        _wrap(
          WeightPicker(
            initialValue: 85,
            unitSystem: UnitSystem.metric,
            onChanged: (_) {},
          ),
        ),
      );

      expect(find.byType(WeightPicker), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('renders without error for lbs', (tester) async {
      await tester.pumpWidget(
        _wrap(
          WeightPicker(
            // 85 kg ≈ 187 lbs — well within 66–660 lbs range.
            initialValue: 85,
            unitSystem: UnitSystem.imperial,
            onChanged: (_) {},
          ),
        ),
      );

      expect(find.byType(WeightPicker), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets(
      'onChanged callback fires with correct value',
      (tester) async {
        final values = <double>[];

        await tester.pumpWidget(
          _wrap(
            WeightPicker(
              initialValue: 85,
              unitSystem: UnitSystem.metric,
              onChanged: values.add,
            ),
          ),
        );

        // Drag the whole-number column upward by two items (↑ = higher value).
        final wholeWheel = find.byType(ListWheelScrollView).first;
        await tester.drag(wholeWheel, const Offset(0, -112));
        await tester.pumpAndSettle();

        expect(values, isNotEmpty,
            reason: 'onChanged should have fired after drag');
        // Whole increased by ~2; decimal stays at 0 → ~87.0 kg.
        expect(
          values.last,
          closeTo(87, 2),
          reason: 'value after +2 whole increments should be near 87 kg',
        );
      },
    );

    testWidgets(
      'kg limits enforced — cannot go below 30 or above 300',
      (tester) async {
        final values = <double>[];

        // ── Lower bound ───────────────────────────────────────────────────
        await tester.pumpWidget(
          _wrap(
            WeightPicker(
              initialValue: 32,
              unitSystem: UnitSystem.metric,
              onChanged: values.add,
            ),
          ),
        );

        // Drag down hard → tries to scroll below minimum (whole = 30).
        await tester.drag(
          find.byType(ListWheelScrollView).first,
          const Offset(0, 2000),
        );
        await tester.pumpAndSettle();

        for (final v in values) {
          expect(
            v,
            greaterThanOrEqualTo(30),
            reason: 'kg whole minimum is 30, got $v',
          );
        }

        // ── Upper bound ───────────────────────────────────────────────────
        values.clear();

        await tester.pumpWidget(
          _wrap(
            WeightPicker(
              initialValue: 298,
              unitSystem: UnitSystem.metric,
              onChanged: values.add,
            ),
          ),
        );

        // Drag up hard → tries to scroll above maximum (whole = 300).
        await tester.drag(
          find.byType(ListWheelScrollView).first,
          const Offset(0, -2000),
        );
        await tester.pumpAndSettle();

        for (final v in values) {
          // Max displayable is 300.9 kg.
          expect(
            v,
            lessThanOrEqualTo(300.9),
            reason: 'kg whole maximum is 300, got $v',
          );
        }
      },
    );

    testWidgets(
      'lbs limits enforced — cannot go below 66 or above 660',
      (tester) async {
        final values = <double>[];

        // ── Lower bound ───────────────────────────────────────────────────
        await tester.pumpWidget(
          _wrap(
            WeightPicker(
              // 70 lbs converted to kg as the initial value.
              initialValue: WeightConverter.lbsToKg(70),
              unitSystem: UnitSystem.imperial,
              onChanged: values.add,
            ),
          ),
        );

        await tester.drag(
          find.byType(ListWheelScrollView).first,
          const Offset(0, 2000),
        );
        await tester.pumpAndSettle();

        for (final v in values) {
          final lbs = WeightConverter.kgToLbs(v);
          expect(
            lbs,
            greaterThanOrEqualTo(66),
            reason: 'lbs whole minimum is 66, got $lbs lbs',
          );
        }

        // ── Upper bound ───────────────────────────────────────────────────
        values.clear();

        await tester.pumpWidget(
          _wrap(
            WeightPicker(
              initialValue: WeightConverter.lbsToKg(658),
              unitSystem: UnitSystem.imperial,
              onChanged: values.add,
            ),
          ),
        );

        await tester.drag(
          find.byType(ListWheelScrollView).first,
          const Offset(0, -2000),
        );
        await tester.pumpAndSettle();

        for (final v in values) {
          final lbs = WeightConverter.kgToLbs(v);
          // Max displayable is 660.9 lbs.
          expect(
            lbs,
            lessThanOrEqualTo(660.9 + 0.01),
            reason: 'lbs whole maximum is 660, got $lbs lbs',
          );
        }
      },
    );
  });
}
