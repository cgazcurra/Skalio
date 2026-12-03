import 'package:flutter/material.dart';

/// Type scale for the Skalio design system.
///
/// UI text uses DM Sans; numeric / monospaced text uses DM Mono with tabular
/// figures. Colors are intentionally omitted — apply them via
/// [TextStyle.copyWith] against the relevant AppColors token so the same
/// scale works in both themes.
abstract class AppTypography {
  // ── Font family constants ─────────────────────────────────────────────────

  static const String _sans = 'DMSans';
  static const String _mono = 'DMMono';

  // ── Display ───────────────────────────────────────────────────────────────

  /// Hero weight number on the dashboard (64 sp, bold, tabular mono).
  static const TextStyle displayWeight = TextStyle(
    fontFamily: _mono,
    fontSize: 64,
    fontWeight: FontWeight.w700,
    fontFeatures: [FontFeature.tabularFigures()],
    letterSpacing: -1,
    height: 1,
  );

  /// Large supporting label next to displayWeight (20 sp, medium sans).
  static const TextStyle displayLabel = TextStyle(
    fontFamily: _sans,
    fontSize: 20,
    fontWeight: FontWeight.w500,
    letterSpacing: -0.2,
  );

  // ── Headline ──────────────────────────────────────────────────────────────

  /// Screen-level headings (24 sp, bold sans).
  static const TextStyle headline = TextStyle(
    fontFamily: _sans,
    fontSize: 24,
    fontWeight: FontWeight.w700,
    letterSpacing: -0.5,
  );

  // ── Title ─────────────────────────────────────────────────────────────────

  /// Section / card titles (18 sp, semibold sans).
  static const TextStyle titleLarge = TextStyle(
    fontFamily: _sans,
    fontSize: 18,
    fontWeight: FontWeight.w600,
    letterSpacing: -0.3,
  );

  /// Row / list item titles (16 sp, medium sans).
  static const TextStyle titleMedium = TextStyle(
    fontFamily: _sans,
    fontSize: 16,
    fontWeight: FontWeight.w500,
  );

  // ── Body ──────────────────────────────────────────────────────────────────

  /// Standard body copy (16 sp, regular sans).
  static const TextStyle bodyLarge = TextStyle(
    fontFamily: _sans,
    fontSize: 16,
    fontWeight: FontWeight.w400,
    height: 1.5,
  );

  /// Compact body / description text (14 sp, regular sans).
  static const TextStyle bodyMedium = TextStyle(
    fontFamily: _sans,
    fontSize: 14,
    fontWeight: FontWeight.w400,
    height: 1.4,
  );

  // ── Label ─────────────────────────────────────────────────────────────────

  /// Button / chip labels (15 sp, semibold sans).
  static const TextStyle labelLarge = TextStyle(
    fontFamily: _sans,
    fontSize: 15,
    fontWeight: FontWeight.w600,
    letterSpacing: 0.1,
  );

  /// Secondary labels / tab items (13 sp, medium sans).
  static const TextStyle labelMedium = TextStyle(
    fontFamily: _sans,
    fontSize: 13,
    fontWeight: FontWeight.w500,
  );

  // ── Caption ───────────────────────────────────────────────────────────────

  /// Timestamps, metadata (12 sp, regular sans).
  static const TextStyle caption = TextStyle(
    fontFamily: _sans,
    fontSize: 12,
    fontWeight: FontWeight.w400,
    letterSpacing: 0.1,
  );

  // ── Numeric / monospaced ──────────────────────────────────────────────────

  /// Weight values in logbook rows and charts (16 sp, medium mono, tabular).
  static const TextStyle weightMedium = TextStyle(
    fontFamily: _mono,
    fontSize: 16,
    fontWeight: FontWeight.w500,
    fontFeatures: [FontFeature.tabularFigures()],
  );

  /// Compact weight values and secondary numbers (14 sp, regular mono).
  static const TextStyle weightSmall = TextStyle(
    fontFamily: _mono,
    fontSize: 14,
    fontWeight: FontWeight.w400,
    fontFeatures: [FontFeature.tabularFigures()],
  );

  /// Axis labels and tick values in charts (11 sp, regular mono, tabular).
  static const TextStyle chartAxis = TextStyle(
    fontFamily: _mono,
    fontSize: 11,
    fontWeight: FontWeight.w400,
    fontFeatures: [FontFeature.tabularFigures()],
  );
}
