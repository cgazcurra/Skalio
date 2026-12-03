import 'package:flutter_test/flutter_test.dart';
import 'package:skalio/core/extensions/double_extensions.dart';
import 'package:skalio/shared/models/enums.dart';

void main() {
  group('DoubleExtensions', () {
    // ── roundToOneDecimal ─────────────────────────────────────────────────

    test('roundToOneDecimal: already one decimal place returns same', () {
      expect(75.2.roundToOneDecimal(), equals(75.2));
    });

    test('roundToOneDecimal: rounds up at midpoint', () {
      expect(75.25.roundToOneDecimal(), equals(75.3));
    });

    test('roundToOneDecimal: rounds down below midpoint', () {
      expect(75.24.roundToOneDecimal(), equals(75.2));
    });

    test('roundToOneDecimal: whole number gains one decimal', () {
      expect(80.0.roundToOneDecimal(), equals(80.0));
    });

    test('roundToOneDecimal: negative value rounds correctly', () {
      expect((-75.25).roundToOneDecimal(), equals(-75.3));
    });

    test('roundToOneDecimal: returns double type', () {
      expect(75.2.roundToOneDecimal(), isA<double>());
    });

    // ── toOneDecimal (getter) ─────────────────────────────────────────────

    test(
      'toOneDecimal getter: matches roundToOneDecimal for positive value',
      () {
        const value = 73.456;
        expect(value.toOneDecimal, equals(value.roundToOneDecimal()));
      },
    );

    // ── toWeightDisplay ───────────────────────────────────────────────────

    test('toWeightDisplay: metric appends kg label', () {
      final result = 75.2.toWeightDisplay(UnitSystem.metric);
      expect(result, endsWith('kg'));
    });

    test('toWeightDisplay: imperial appends lbs label', () {
      final result = 165.7.toWeightDisplay(UnitSystem.imperial);
      expect(result, endsWith('lbs'));
    });

    test('toWeightDisplay: metric formats to one decimal place', () {
      final result = 75.0.toWeightDisplay(UnitSystem.metric);
      // Result should contain the number formatted to 1dp followed by ' kg'
      expect(result, endsWith(' kg'));
      // Strip the unit label and verify numeric part
      final numeric = result.replaceAll(' kg', '').replaceAll(',', '.');
      expect(double.parse(numeric), equals(75.0));
    });

    test('toWeightDisplay: imperial formats to one decimal place', () {
      final result = 165.0.toWeightDisplay(UnitSystem.imperial);
      expect(result, endsWith(' lbs'));
      final numeric = result.replaceAll(' lbs', '').replaceAll(',', '.');
      expect(double.parse(numeric), equals(165.0));
    });

    test('toWeightDisplay: rounds correctly before formatting metric', () {
      final result = 75.25.toWeightDisplay(UnitSystem.metric);
      final numeric = result.replaceAll(' kg', '').replaceAll(',', '.');
      expect(double.parse(numeric), equals(75.3));
    });

    test('toWeightDisplay: rounds correctly before formatting imperial', () {
      final result = 165.24.toWeightDisplay(UnitSystem.imperial);
      final numeric = result.replaceAll(' lbs', '').replaceAll(',', '.');
      expect(double.parse(numeric), equals(165.2));
    });

    test('toWeightDisplay: minimum kg value formats correctly', () {
      final result = 30.0.toWeightDisplay(UnitSystem.metric);
      expect(result, endsWith(' kg'));
    });

    test('toWeightDisplay: maximum kg value formats correctly', () {
      final result = 300.0.toWeightDisplay(UnitSystem.metric);
      expect(result, endsWith(' kg'));
    });

    test('toWeightDisplay: minimum lbs value formats correctly', () {
      final result = 66.0.toWeightDisplay(UnitSystem.imperial);
      expect(result, endsWith(' lbs'));
    });

    test('toWeightDisplay: maximum lbs value formats correctly', () {
      final result = 660.0.toWeightDisplay(UnitSystem.imperial);
      expect(result, endsWith(' lbs'));
    });
  });
}
