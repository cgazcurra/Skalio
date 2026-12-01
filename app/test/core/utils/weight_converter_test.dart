import 'package:flutter_test/flutter_test.dart';
import 'package:skalio/core/utils/weight_converter.dart';
import 'package:skalio/shared/models/enums.dart';

void main() {
  group('WeightConverter', () {
    // ── kgToLbs / lbsToKg ────────────────────────────────────────────────

    test('kgToLbs: 1 kg converts to 2.20462 lbs', () {
      expect(WeightConverter.kgToLbs(1), closeTo(2.20462, 1e-5));
    });

    test('lbsToKg: 2.20462 lbs converts to 1 kg', () {
      expect(WeightConverter.lbsToKg(2.20462), closeTo(1, 1e-5));
    });

    test('kgToLbs and lbsToKg are exact inverse operations', () {
      const kg = 75.5;
      expect(
        WeightConverter.lbsToKg(WeightConverter.kgToLbs(kg)),
        closeTo(kg, 1e-5),
      );
    });

    // ── toDisplayUnit ─────────────────────────────────────────────────────

    test('toDisplayUnit: metric returns kg unchanged', () {
      expect(
        WeightConverter.toDisplayUnit(80, UnitSystem.metric),
        equals(80),
      );
    });

    test('toDisplayUnit: imperial converts to lbs', () {
      expect(
        WeightConverter.toDisplayUnit(80, UnitSystem.imperial),
        closeTo(WeightConverter.kgToLbs(80), 1e-5),
      );
    });

    // ── toStorageKg ───────────────────────────────────────────────────────

    test('toStorageKg: metric returns value unchanged', () {
      expect(
        WeightConverter.toStorageKg(80, UnitSystem.metric),
        equals(80),
      );
    });

    test('toStorageKg: imperial converts lbs to kg', () {
      const lbs = 176.37;
      expect(
        WeightConverter.toStorageKg(lbs, UnitSystem.imperial),
        closeTo(WeightConverter.lbsToKg(lbs), 1e-5),
      );
    });

    // ── Boundary values ───────────────────────────────────────────────────

    test('boundary: 30 kg converts to ~66.1386 lbs', () {
      expect(WeightConverter.kgToLbs(30), closeTo(66.1386, 1e-4));
    });

    test('boundary: 300 kg converts to ~661.386 lbs', () {
      expect(WeightConverter.kgToLbs(300), closeTo(661.386, 1e-3));
    });

    test('boundary: 66 lbs converts to ~29.9371 kg', () {
      expect(WeightConverter.lbsToKg(66), closeTo(29.9371, 1e-4));
    });

    test('boundary: 660 lbs converts to ~299.371 kg', () {
      expect(WeightConverter.lbsToKg(660), closeTo(299.371, 1e-3));
    });

    test('boundary: toDisplayUnit 30 kg imperial matches kgToLbs(30)', () {
      expect(
        WeightConverter.toDisplayUnit(30, UnitSystem.imperial),
        closeTo(WeightConverter.kgToLbs(30), 1e-5),
      );
    });

    test('boundary: toStorageKg 660 lbs imperial matches lbsToKg(660)', () {
      expect(
        WeightConverter.toStorageKg(660, UnitSystem.imperial),
        closeTo(WeightConverter.lbsToKg(660), 1e-5),
      );
    });

    // ── kgToLbsFactor constant ────────────────────────────────────────────

    test('kgToLbsFactor constant is 2.20462', () {
      expect(WeightConverter.kgToLbsFactor, equals(2.20462));
    });
  });
}
