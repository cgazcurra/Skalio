import 'package:flutter/material.dart';

/// Design token color constants for the Skalio theme.
///
/// Never use raw hex values in widget files — always reference these tokens.
/// Light and dark theme surfaces are separated to avoid confusion.
abstract class AppColors {
  // ── Accent (shared across both themes) ────────────────────────────────────

  /// Accent gradient start: indigo-400 (#818CF8).
  static const Color accentStart = Color(0xFF818CF8);

  /// Accent gradient end: violet-400 (#A78BFA).
  static const Color accentEnd = Color(0xFFA78BFA);

  /// Fallback solid accent for small areas where gradients don't apply.
  static const Color accentSolid = Color(0xFF8B8FF5);

  // ── Dark theme surfaces ───────────────────────────────────────────────────

  /// Dark theme page background.
  static const Color darkBackground = Color(0xFF0E0F13);

  /// Dark theme card / sheet surface.
  static const Color darkSurface = Color(0xFF16181F);

  /// Dark theme nested surface / chip bed.
  static const Color darkSurfaceHigh = Color(0xFF1D2029);

  // ── Dark theme text ───────────────────────────────────────────────────────

  /// Primary text on dark backgrounds.
  static const Color darkTextPrimary = Color(0xFFECECEF);

  /// Secondary / supporting text on dark backgrounds.
  static const Color darkTextSecondary = Color(0xFFA4A7B3);

  /// Muted / placeholder text on dark backgrounds.
  static const Color darkTextMuted = Color(0xFF6B6E7A);

  // ── Dark theme borders & dividers ─────────────────────────────────────────

  /// Border color for dark theme outlines.
  static const Color darkBorder = Color(0xFF232631);

  /// Divider / separator color for dark theme.
  static const Color darkDivider = Color(0xFF1C1E26);

  // ── Dark theme semantic ───────────────────────────────────────────────────

  /// Success / positive delta on dark backgrounds.
  static const Color darkSuccess = Color(0xFF6DD29C);

  /// Error / negative indicator on dark backgrounds.
  static const Color darkError = Color(0xFFE88A72);

  /// Accent text color (WCAG AA on dark surface).
  static const Color darkAccentText = Color(0xFFA5ACFF);

  /// Accent tint / selection bed on dark surfaces.
  static const Color darkAccentTint = Color(0x1F818CF8);

  /// Dark scrim / modal overlay.
  static const Color darkScrim = Color(0x66000000);

  // ── Light theme surfaces ──────────────────────────────────────────────────

  /// Light theme page background.
  static const Color lightBackground = Color(0xFFFAFAF7);

  /// Light theme card / sheet surface.
  static const Color lightSurface = Color(0xFFFFFFFF);

  /// Light theme nested surface / chip bed.
  static const Color lightSurfaceHigh = Color(0xFFF3F3EE);

  // ── Light theme text ──────────────────────────────────────────────────────

  /// Primary text on light backgrounds.
  static const Color lightTextPrimary = Color(0xFF1A1B1F);

  /// Secondary / supporting text on light backgrounds.
  static const Color lightTextSecondary = Color(0xFF4D4F57);

  /// Muted / placeholder text on light backgrounds.
  static const Color lightTextMuted = Color(0xFF8B8D96);

  // ── Light theme borders & dividers ────────────────────────────────────────

  /// Border color for light theme outlines.
  static const Color lightBorder = Color(0xFFECECEA);

  /// Divider / separator color for light theme.
  static const Color lightDivider = Color(0xFFF1F1EE);

  // ── Light theme semantic ──────────────────────────────────────────────────

  /// Success / positive delta on light backgrounds.
  static const Color lightSuccess = Color(0xFF2E8A5C);

  /// Error / negative indicator on light backgrounds.
  static const Color lightError = Color(0xFFC2543D);

  /// Accent text color (WCAG AA on light surface).
  static const Color lightAccentText = Color(0xFF6C63E8);

  /// Accent tint / selection bed on light surfaces.
  static const Color lightAccentTint = Color(0xFFEEEFFF);

  /// Light scrim / modal overlay.
  static const Color lightScrim = Color(0x0A080912);
}
