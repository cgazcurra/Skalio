import 'package:flutter_test/flutter_test.dart';
import 'package:skalio/core/constants/app_constants.dart';
import 'package:skalio/core/utils/ema_calculator.dart';

void main() {
  group('EmaCalculator', () {
    // ── Empty / trivial inputs ────────────────────────────────────────────

    test('returns empty list for empty input', () {
      expect(EmaCalculator.compute([]), isEmpty);
    });

    test('returns single value equal to input for single-element list', () {
      final result = EmaCalculator.compute([80.0]);
      expect(result, hasLength(1));
      expect(result.first, equals(80.0));
    });

    // ── Output shape ──────────────────────────────────────────────────────

    test('output length matches input length', () {
      final weights = [80.0, 79.0, 81.0, 78.0, 80.5];
      expect(EmaCalculator.compute(weights), hasLength(weights.length));
    });

    test('first output always equals first input (seed value)', () {
      final result = EmaCalculator.compute([70.0, 72.0, 68.0]);
      expect(result.first, equals(70.0));
    });

    // ── Known sequence ────────────────────────────────────────────────────

    test('produces correct EMA values for a known three-entry sequence', () {
      // weights = [80.0, 82.0, 81.0], alpha = 0.1 (default)
      // seed      : ema = 80.0
      // i=0 w=80  : 0.1*80 + 0.9*80.0 = 80.0
      // i=1 w=82  : 0.1*82 + 0.9*80.0 = 8.2 + 72.0 = 80.2
      // i=2 w=81  : 0.1*81 + 0.9*80.2 = 8.1 + 72.18 = 80.28
      final result = EmaCalculator.compute([80.0, 82.0, 81.0]);
      expect(result[0], closeTo(80.00, 1e-10));
      expect(result[1], closeTo(80.20, 1e-10));
      expect(result[2], closeTo(80.28, 1e-10));
    });

    test('produces correct EMA values for a known five-entry sequence', () {
      // weights = [75.0, 76.0, 74.0, 75.5, 74.5], alpha = 0.1
      // seed      : ema = 75.0
      // i=0 w=75  : 0.1*75 + 0.9*75.0 = 75.0
      // i=1 w=76  : 0.1*76 + 0.9*75.0 = 7.6 + 67.5 = 75.1
      // i=2 w=74  : 0.1*74 + 0.9*75.1 = 7.4 + 67.59 = 74.99
      // i=3 w=75.5: 0.1*75.5 + 0.9*74.99 = 7.55 + 67.491 = 75.041
      // i=4 w=74.5: 0.1*74.5 + 0.9*75.041 = 7.45 + 67.5369 = 74.9869
      final result = EmaCalculator.compute([75.0, 76.0, 74.0, 75.5, 74.5]);
      expect(result[0], closeTo(75.0000, 1e-9));
      expect(result[1], closeTo(75.1000, 1e-9));
      expect(result[2], closeTo(74.9900, 1e-9));
      expect(result[3], closeTo(75.0410, 1e-9));
      expect(result[4], closeTo(74.9869, 1e-9));
    });

    // ── Alpha behaviour ───────────────────────────────────────────────────

    test('uses defaultAlpha of 0.1 sourced from AppConstants', () {
      expect(EmaCalculator.defaultAlpha, equals(0.1));
      expect(EmaCalculator.defaultAlpha, equals(AppConstants.emaAlpha));
    });

    test('second value applies EMA formula with default alpha', () {
      const alpha = 0.1;
      const w0 = 80.0;
      const w1 = 90.0;
      final result = EmaCalculator.compute([w0, w1]);
      const expected = alpha * w1 + (1 - alpha) * w0;
      expect(result[1], closeTo(expected, 1e-10));
    });

    test('custom alpha of 1.0 always returns the raw weight', () {
      // With alpha=1.0 the EMA collapses to the raw value each step.
      final result = EmaCalculator.compute([80.0, 70.0, 90.0], alpha: 1);
      expect(result[0], equals(80.0));
      expect(result[1], equals(70));
      expect(result[2], equals(90));
    });

    test('custom alpha of 0.0 always returns the seed value', () {
      // With alpha=0.0 the EMA never updates beyond the seed.
      final result = EmaCalculator.compute([80.0, 70.0, 60.0], alpha: 0);
      expect(result[0], equals(80.0));
      expect(result[1], equals(80.0));
      expect(result[2], equals(80));
    });

    // ── Convergence ───────────────────────────────────────────────────────

    test('trend converges toward a stable weight over many entries', () {
      final weights = List<double>.filled(200, 75);
      final result = EmaCalculator.compute(weights);
      expect(result.last, closeTo(75.0, 1e-6));
    });
  });
}
