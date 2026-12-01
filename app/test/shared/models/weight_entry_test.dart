import 'package:flutter_test/flutter_test.dart';
import 'package:skalio/shared/models/weight_entry.dart';

void main() {
  group('WeightEntry', () {
    final loggedAt = DateTime.utc(2026, 5, 19, 8);

    test('constructs with required fields', () {
      final entry = WeightEntry(
        id: 'abc123',
        weightKg: 80.5,
        loggedAt: loggedAt,
      );
      expect(entry.id, equals('abc123'));
      expect(entry.weightKg, equals(80.5));
      expect(entry.loggedAt, equals(loggedAt));
      expect(entry.note, isNull);
    });

    test('copyWith updates weightKg', () {
      final entry = WeightEntry(
        id: 'abc123',
        weightKg: 80.5,
        loggedAt: loggedAt,
      );
      final updated = entry.copyWith(weightKg: 79);
      expect(updated.weightKg, equals(79));
      expect(updated.id, equals('abc123'));
      expect(updated.loggedAt, equals(loggedAt));
    });

    test('copyWith preserves note when not changed', () {
      final entry = WeightEntry(
        id: 'abc123',
        weightKg: 80.5,
        loggedAt: loggedAt,
        note: 'morning',
      );
      final updated = entry.copyWith(weightKg: 79);
      expect(updated.note, equals('morning'));
    });

    test('equality holds for identical instances', () {
      final a = WeightEntry(id: 'x', weightKg: 70, loggedAt: loggedAt);
      final b = WeightEntry(id: 'x', weightKg: 70, loggedAt: loggedAt);
      expect(a, equals(b));
    });
  });
}
