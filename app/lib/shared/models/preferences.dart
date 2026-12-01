import 'package:freezed_annotation/freezed_annotation.dart';

part 'preferences.freezed.dart';
part 'preferences.g.dart';

/// Weight measurement unit system preference.
enum UnitSystem {
  /// Kilograms.
  metric,

  /// Pounds.
  imperial,
}

/// Direction of the user's weight goal.
enum WeightGoal {
  /// User wants to lose weight.
  lose,

  /// User wants to gain weight.
  gain,

  /// User wants to maintain weight.
  maintain,
}

/// App colour-scheme preference.
enum AppTheme {
  /// Always use the light theme.
  light,

  /// Always use the dark theme.
  dark,

  /// Follow the system theme.
  system,
}

/// User preference settings stored in Firestore.
@freezed
abstract class Preferences with _$Preferences {
  /// Creates a [Preferences] with the given settings.
  const factory Preferences({
    @Default(UnitSystem.metric) UnitSystem unitSystem,
    @Default(WeightGoal.lose) WeightGoal goal,

    /// Target weight in kg. Null when not set.
    double? targetWeightKg,
    @Default(true) bool notificationsEnabled,
    @Default(AppTheme.system) AppTheme theme,
  }) = _Preferences;

  /// Deserializes [Preferences] from a Firestore JSON map.
  factory Preferences.fromJson(Map<String, dynamic> json) =>
      _$PreferencesFromJson(json);
}
