import 'package:intl/intl.dart';
import 'package:skalio/shared/models/enums.dart';

/// Extension methods on [double] for weight display formatting.
extension DoubleExtensions on double {
  /// Rounds to one decimal place.
  double roundToOneDecimal() => double.parse(toStringAsFixed(1));

  /// Rounds to one decimal place for display.
  double get toOneDecimal => double.parse(toStringAsFixed(1));

  /// Formats this value with one decimal place and appends the unit label
  /// for the given [unit] system. The decimal separator follows device locale.
  String toWeightDisplay(UnitSystem unit) {
    final formatted =
        NumberFormat.decimalPatternDigits(decimalDigits: 1).format(this);
    final label = unit == UnitSystem.imperial ? 'lbs' : 'kg';
    return '$formatted $label';
  }
}
