/// App-wide constants: EMA alpha, chart window, etc.
abstract class AppConstants {
  /// Alpha factor for the exponential moving average.
  static const double emaAlpha = 0.1;

  /// Number of days shown in the default chart window.
  static const int defaultChartWindowDays = 90;
}
