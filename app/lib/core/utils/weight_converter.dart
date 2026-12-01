import 'package:skalio/shared/models/enums.dart';

/// Pure functions for converting between kg and lbs.
///
/// All conversion logic lives here. Never perform inline arithmetic in widgets.
abstract class WeightConverter {
  /// Conversion factor from kg to lbs.
  static const double kgToLbsFactor = 2.20462;

  /// Converts [kg] to pounds.
  static double kgToLbs(double kg) => kg * kgToLbsFactor;

  /// Converts [lbs] to kilograms.
  static double lbsToKg(double lbs) => lbs / kgToLbsFactor;

  /// Returns [kg] in the appropriate display unit for [unit].
  static double toDisplayUnit(double kg, UnitSystem unit) =>
      unit == UnitSystem.imperial ? kgToLbs(kg) : kg;

  /// Converts a user-entered [value] in [unit] back to kg for storage.
  static double toStorageKg(double value, UnitSystem unit) =>
      unit == UnitSystem.imperial ? lbsToKg(value) : value;
}
