/// App-wide constants: EMA alpha, weight limits, chart windows, etc.
abstract class AppConstants {
  /// Alpha factor for the exponential moving average.
  static const double emaAlpha = 0.1;

  /// Number of days shown in the default chart window.
  static const int defaultChartWindowDays = 90;

  /// Minimum allowed weight in kilograms.
  static const double weightMinKg = 30;

  /// Maximum allowed weight in kilograms.
  static const double weightMaxKg = 300;

  /// Minimum allowed weight in pounds.
  static const double weightMinLbs = 66;

  /// Maximum allowed weight in pounds.
  static const double weightMaxLbs = 660;

  /// Minimum number of logged entries before showing a full trend weight.
  static const int emaMinEntriesForDisplay = 5;

  /// Maximum number of weeks to look back when searching for a comparison
  /// period for the weekly delta calculation.
  static const int deltaLookbackMaxWeeks = 8;

  /// Number of consecutive days with no entry that constitutes a data gap,
  /// causing a visual break in the trend line.
  static const int gapThresholdDays = 3;

  /// Number of days of inactivity after which the welcome-back
  /// message is shown.
  static const int welcomeBackThresholdDays = 14;
}
