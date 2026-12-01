import 'package:freezed_annotation/freezed_annotation.dart';

part 'weight_entry.freezed.dart';
part 'weight_entry.g.dart';

/// A single scale reading logged by the user.
///
/// Weight is always stored in kg. Display conversion is a UI-layer concern.
/// [loggedAt] is always stored as UTC; convert to local time for display.
@freezed
abstract class WeightEntry with _$WeightEntry {
  /// Creates a [WeightEntry].
  const factory WeightEntry({
    required String id,

    /// Scale weight in kilograms. Never store pounds.
    required double weightKg,

    /// When the entry was logged, in UTC.
    required DateTime loggedAt,
    String? note,
  }) = _WeightEntry;

  /// Deserializes a [WeightEntry] from a Firestore JSON map.
  factory WeightEntry.fromJson(Map<String, dynamic> json) =>
      _$WeightEntryFromJson(json);
}
