import 'package:skalio/core/constants/app_constants.dart';

/// Computes exponential moving averages for weight series.
///
/// All methods are pure functions — no state, no side effects, fully testable.
abstract class EmaCalculator {
  /// Alpha factor matching the Happy Scale algorithm.
  ///
  /// Single-sourced from [AppConstants.emaAlpha].
  static const double defaultAlpha = AppConstants.emaAlpha;

  /// Computes EMA for a sorted list of weights (oldest first).
  ///
  /// Returns a list of trend values aligned 1:1 with [weights].
  /// Returns an empty list when [weights] is empty.
  ///
  /// The first entry seeds the EMA, so [result][0] always equals [weights][0].
  static List<double> compute(
    List<double> weights, {
    double alpha = defaultAlpha,
  }) {
    if (weights.isEmpty) return [];
    final result = <double>[];
    var ema = weights.first;
    for (final weight in weights) {
      ema = alpha * weight + (1 - alpha) * ema;
      result.add(ema);
    }
    return result;
  }
}
