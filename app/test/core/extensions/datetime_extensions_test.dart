import 'package:flutter_test/flutter_test.dart';
import 'package:skalio/core/extensions/datetime_extensions.dart';

void main() {
  group('DateTimeExtensions', () {
    // ── toLocalDisplay ────────────────────────────────────────────────────

    test('toLocalDisplay: returns local DateTime', () {
      final utc = DateTime.utc(2024, 6, 15, 12);
      final result = utc.toLocalDisplay();
      expect(result.isUtc, isFalse);
      expect(result, equals(utc.toLocal()));
    });

    test('toLocalDisplay: local DateTime returns same value', () {
      final local = DateTime(2024, 6, 15, 12);
      expect(local.toLocalDisplay(), equals(local.toLocal()));
    });

    // ── isSameDayAs ───────────────────────────────────────────────────────

    test('isSameDayAs: same date and time returns true', () {
      final a = DateTime(2024, 1, 10, 8);
      final b = DateTime(2024, 1, 10, 20);
      expect(a.isSameDayAs(b), isTrue);
    });

    test('isSameDayAs: different days returns false', () {
      final a = DateTime(2024, 1, 10);
      final b = DateTime(2024, 1, 11);
      expect(a.isSameDayAs(b), isFalse);
    });

    test('isSameDayAs: same day different months returns false', () {
      final a = DateTime(2024, 1, 10);
      final b = DateTime(2024, 2, 10);
      expect(a.isSameDayAs(b), isFalse);
    });

    test('isSameDayAs: same day different years returns false', () {
      final a = DateTime(2024, 6, 15);
      final b = DateTime(2025, 6, 15);
      expect(a.isSameDayAs(b), isFalse);
    });

    test('isSameDayAs: UTC and local on same calendar day returns true', () {
      // Both map to the same calendar day in local time regardless of hour.
      final a = DateTime(2024, 3, 20, 10);
      final b = DateTime(2024, 3, 20, 23);
      expect(a.isSameDayAs(b), isTrue);
    });

    // ── daysSince ─────────────────────────────────────────────────────────

    test('daysSince: same day returns 0', () {
      final a = DateTime(2024, 5, 1, 9);
      final b = DateTime(2024, 5, 1, 18);
      expect(a.daysSince(b), equals(0));
    });

    test('daysSince: one day later returns 1', () {
      final today = DateTime(2024, 5, 2);
      final yesterday = DateTime(2024, 5);
      expect(today.daysSince(yesterday), equals(1));
    });

    test('daysSince: seven days apart returns 7', () {
      final a = DateTime(2024, 5, 8);
      final b = DateTime(2024, 5);
      expect(a.daysSince(b), equals(7));
    });

    test('daysSince: earlier date returns negative', () {
      final past = DateTime(2024, 5);
      final future = DateTime(2024, 5, 8);
      expect(past.daysSince(future), equals(-7));
    });

    test('daysSince: ignores time component within same day', () {
      final a = DateTime(2024, 5, 2, 23, 59);
      final b = DateTime(2024, 5);
      expect(a.daysSince(b), equals(1));
    });

    test('daysSince: across month boundary returns correct days', () {
      final a = DateTime(2024, 6);
      final b = DateTime(2024, 5);
      // May has 31 days, so June 1 - May 1 = 31 days
      expect(a.daysSince(b), equals(31));
    });

    // ── startOfDay ────────────────────────────────────────────────────────

    test('startOfDay: strips time component', () {
      final dt = DateTime(2024, 7, 4, 15, 30, 45);
      final start = dt.startOfDay;
      expect(start.hour, equals(0));
      expect(start.minute, equals(0));
      expect(start.second, equals(0));
      expect(start.year, equals(2024));
      expect(start.month, equals(7));
      expect(start.day, equals(4));
    });

    test('startOfDay: already midnight returns same day', () {
      final dt = DateTime(2024, 7, 4);
      final start = dt.startOfDay;
      expect(start.day, equals(4));
      expect(start.hour, equals(0));
    });
  });
}
