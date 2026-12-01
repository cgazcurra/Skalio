import 'package:flutter/material.dart';
import 'package:skalio/shared/models/weight_entry.dart';

/// fl_chart wrapper that renders the EMA trend line over raw weight dots.
class TrendChart extends StatelessWidget {
  /// Creates a [TrendChart] widget.
  const TrendChart({
    required this.entries,
    required this.trendValues,
    super.key,
    this.showRawDots = true,
  });

  /// Sorted weight entries (oldest first) to plot.
  final List<WeightEntry> entries;

  /// Pre-computed EMA values aligned 1:1 with [entries].
  final List<double> trendValues;

  /// Whether to render the raw daily weight dots alongside the trend line.
  final bool showRawDots;

  @override
  Widget build(BuildContext context) {
    // TODO(impl): implement fl_chart line chart
    return const SizedBox.shrink();
  }
}
