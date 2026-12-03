import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:skalio/core/theme/app_colors.dart';
import 'package:skalio/core/utils/weight_converter.dart';
import 'package:skalio/shared/models/enums.dart';

const double _kRowHeight = 56;
const int _kVisibleItems = 5;

/// Scroll-wheel weight picker used in both onboarding and daily logging.
///
/// Two drum columns (whole number and decimal 0–9) with a locale-aware decimal
/// separator and an inline unit label. Reports every change in kg via
/// [onChanged] regardless of the displayed [unitSystem].
///
/// Valid scroll ranges:
/// - [UnitSystem.metric]:   whole 30–300, decimal 0–9
/// - [UnitSystem.imperial]: whole 66–660, decimal 0–9
class WeightPicker extends StatefulWidget {
  /// Creates a [WeightPicker].
  const WeightPicker({
    required this.initialValue,
    required this.unitSystem,
    required this.onChanged,
    super.key,
  });

  /// Initial weight in kg.
  final double initialValue;

  /// Controls the displayed unit and valid scroll range.
  final UnitSystem unitSystem;

  /// Fires with the new weight in kg whenever the selected value changes.
  final ValueChanged<double> onChanged;

  @override
  State<WeightPicker> createState() => _WeightPickerState();
}

class _WeightPickerState extends State<WeightPicker> {
  late int _selectedWhole;
  late int _selectedDecimal;

  int get _wholeMin => widget.unitSystem == UnitSystem.imperial ? 66 : 30;
  int get _wholeMax => widget.unitSystem == UnitSystem.imperial ? 660 : 300;

  @override
  void initState() {
    super.initState();
    _initFromKg(widget.initialValue);
  }

  void _initFromKg(double kg) {
    final display = WeightConverter.toDisplayUnit(kg, widget.unitSystem);
    final rawWhole = display.floor();
    _selectedWhole = rawWhole.clamp(_wholeMin, _wholeMax);
    _selectedDecimal = ((display - rawWhole) * 10).round().clamp(0, 9);
  }

  void _onWholeChanged(int index) {
    _selectedWhole = _wholeMin + index;
    _emit();
  }

  void _onDecimalChanged(int index) {
    _selectedDecimal = index;
    _emit();
  }

  void _emit() {
    final display = _selectedWhole + _selectedDecimal / 10.0;
    widget.onChanged(
      WeightConverter.toStorageKg(display, widget.unitSystem),
    );
  }

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    final bgColor = Theme.of(context).scaffoldBackgroundColor;
    final locale = Localizations.localeOf(context);
    final separator =
        NumberFormat.decimalPattern(locale.toString()).symbols.DECIMAL_SEP;
    final unitLabel =
        widget.unitSystem == UnitSystem.imperial ? 'LBS' : 'KG';

    final highlightColor = isDark
        ? AppColors.accentStart.withValues(alpha: 0.06)
        : AppColors.lightAccentTint;
    final borderColor = AppColors.accentEnd.withValues(alpha: 0.18);
    final primaryColor =
        isDark ? AppColors.darkTextPrimary : AppColors.lightTextPrimary;
    final mutedColor =
        isDark ? AppColors.darkTextMuted : AppColors.lightTextMuted;

    return SizedBox(
      height: _kRowHeight * _kVisibleItems,
      child: Stack(
        children: [
          // ── Selection highlight ───────────────────────────────────────────
          Align(
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 28),
              child: Container(
                height: _kRowHeight,
                decoration: BoxDecoration(
                  color: highlightColor,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: borderColor),
                ),
              ),
            ),
          ),

          // ── Drum columns ──────────────────────────────────────────────────
          Positioned.fill(
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 28),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  // Whole number column
                  Expanded(
                    child: _DrumColumn(
                      count: _wholeMax - _wholeMin + 1,
                      valueOffset: _wholeMin,
                      initialIndex: _selectedWhole - _wholeMin,
                      alignRight: true,
                      onChanged: _onWholeChanged,
                      isDark: isDark,
                    ),
                  ),
                  // Locale decimal separator
                  Center(
                    child: Text(
                      separator,
                      style: TextStyle(
                        fontFamily: 'DMMono',
                        fontSize: 44,
                        fontWeight: FontWeight.w500,
                        letterSpacing: -0.88,
                        color: primaryColor,
                        fontFeatures: const [FontFeature.tabularFigures()],
                      ),
                    ),
                  ),
                  // Decimal column
                  Expanded(
                    child: _DrumColumn(
                      count: 10,
                      valueOffset: 0,
                      initialIndex: _selectedDecimal,
                      alignRight: false,
                      onChanged: _onDecimalChanged,
                      isDark: isDark,
                    ),
                  ),
                  // Unit label
                  Center(
                    child: Padding(
                      padding: const EdgeInsetsDirectional.only(
                        start: 22,
                        end: 4,
                      ),
                      child: Text(
                        unitLabel,
                        style: TextStyle(
                          fontFamily: 'DMSans',
                          fontSize: 13,
                          fontWeight: FontWeight.w500,
                          letterSpacing: 1.82,
                          color: mutedColor,
                        ),
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),

          // ── Top fade gradient ─────────────────────────────────────────────
          Align(
            alignment: Alignment.topCenter,
            child: IgnorePointer(
              child: Container(
                height: _kRowHeight * 2,
                decoration: BoxDecoration(
                  gradient: LinearGradient(
                    begin: Alignment.topCenter,
                    end: Alignment.bottomCenter,
                    colors: [bgColor, bgColor.withValues(alpha: 0)],
                  ),
                ),
              ),
            ),
          ),

          // ── Bottom fade gradient ──────────────────────────────────────────
          Align(
            alignment: Alignment.bottomCenter,
            child: IgnorePointer(
              child: Container(
                height: _kRowHeight * 2,
                decoration: BoxDecoration(
                  gradient: LinearGradient(
                    begin: Alignment.bottomCenter,
                    end: Alignment.topCenter,
                    colors: [bgColor, bgColor.withValues(alpha: 0)],
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

/// A single drum-scroll column.
///
/// Tracks the scroll position to compute per-item opacity and font size.
/// Private to this file — do not extract to a separate widget file.
class _DrumColumn extends StatefulWidget {
  const _DrumColumn({
    required this.count,
    required this.valueOffset,
    required this.initialIndex,
    required this.alignRight,
    required this.onChanged,
    required this.isDark,
  });

  final int count;
  final int valueOffset;
  final int initialIndex;

  /// True → numbers right-aligned (whole column).
  /// False → numbers left-aligned (decimal column).
  final bool alignRight;

  /// Reports the newly selected index (not the value).
  final ValueChanged<int> onChanged;
  final bool isDark;

  @override
  State<_DrumColumn> createState() => _DrumColumnState();
}

class _DrumColumnState extends State<_DrumColumn> {
  late final FixedExtentScrollController _ctrl;

  /// Current scroll offset in logical pixels.
  double _currentPixel = 0;

  @override
  void initState() {
    super.initState();
    _currentPixel = widget.initialIndex * _kRowHeight;
    _ctrl = FixedExtentScrollController(initialItem: widget.initialIndex);
    _ctrl.addListener(_onScroll);
  }

  void _onScroll() {
    if (!mounted || !_ctrl.hasClients) return;
    setState(() => _currentPixel = _ctrl.offset);
  }

  @override
  void dispose() {
    _ctrl
      ..removeListener(_onScroll)
      ..dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final primaryColor =
        widget.isDark ? AppColors.darkTextPrimary : AppColors.lightTextPrimary;
    final secondaryColor = widget.isDark
        ? AppColors.darkTextSecondary
        : AppColors.lightTextSecondary;
    final alignment =
        widget.alignRight ? Alignment.centerRight : Alignment.centerLeft;

    return ListWheelScrollView.useDelegate(
      controller: _ctrl,
      itemExtent: _kRowHeight,
      physics: const FixedExtentScrollPhysics(),
      diameterRatio: 1000,
      onSelectedItemChanged: widget.onChanged,
      childDelegate: ListWheelChildBuilderDelegate(
        childCount: widget.count,
        builder: (context, index) {
          final centerIndex = _currentPixel / _kRowHeight;
          final dist = (index - centerIndex).abs();
          final opacity = (1.0 - dist * 0.42).clamp(0.18, 1.0);
          final isSelected = dist < 0.5;

          return Opacity(
            opacity: opacity,
            child: Align(
              alignment: alignment,
              child: Text(
                '${widget.valueOffset + index}',
                style: TextStyle(
                  fontFamily: 'DMMono',
                  fontSize: isSelected ? 44.0 : 32.0,
                  fontWeight:
                      isSelected ? FontWeight.w500 : FontWeight.w400,
                  letterSpacing: isSelected ? -0.88 : -0.64,
                  color: isSelected ? primaryColor : secondaryColor,
                  fontFeatures: const [FontFeature.tabularFigures()],
                ),
              ),
            ),
          );
        },
      ),
    );
  }
}
