/// Extension methods on [double] for weight display formatting.
extension DoubleExtensions on double {
  /// Rounds to one decimal place for display.
  double get toOneDecimal => double.parse(toStringAsFixed(1));
}
