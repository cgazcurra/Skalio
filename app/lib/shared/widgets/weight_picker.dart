import 'package:flutter/material.dart';
import 'package:skalio/shared/models/preferences.dart';

/// Scroll-wheel weight picker shared across log and onboarding screens.
class WeightPicker extends StatelessWidget {
  /// Creates a [WeightPicker] widget.
  const WeightPicker({
    required this.initialWeightKg,
    required this.unitSystem,
    required this.onChanged,
    super.key,
  });

  /// Starting weight value in kg.
  final double initialWeightKg;

  /// Determines the display unit and scroll range.
  final UnitSystem unitSystem;

  /// Called with the selected weight in kg whenever the picker value changes.
  final ValueChanged<double> onChanged;

  @override
  Widget build(BuildContext context) {
    // TODO(impl): implement ListWheelScrollView picker
    return const SizedBox.shrink();
  }
}
