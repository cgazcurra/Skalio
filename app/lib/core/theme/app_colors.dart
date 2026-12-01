import 'package:flutter/material.dart';

/// Design token color constants for the Skalio theme.
///
/// Never use raw hex values in widget files — always reference these tokens.
abstract class AppColors {
  // Accent gradient
  /// Accent gradient start color (indigo-400).
  static const Color accentStart = Color(0xFF818CF8);

  /// Accent gradient end color (violet-400).
  static const Color accentEnd = Color(0xFFA78BFA);

  // Dark theme surfaces
  /// Dark theme background color.
  static const Color darkBackground = Color(0xFF0F0F13);

  /// Dark theme surface color.
  static const Color darkSurface = Color(0xFF16161D);

  /// Dark theme elevated surface color.
  static const Color darkSurfaceHigh = Color(0xFF1E1E2E);

  // Light theme surfaces
  /// Light theme background color.
  static const Color lightBackground = Color(0xFFF8F8FC);

  /// Light theme surface color.
  static const Color lightSurface = Color(0xFFFFFFFF);

  /// Light theme elevated surface color.
  static const Color lightSurfaceHigh = Color(0xFFF0F0F8);

  // Text (dark theme)
  /// Primary text color for the dark theme.
  static const Color textPrimary = Color(0xFFF0F0F5);

  /// Secondary text color for the dark theme.
  static const Color textSecondary = Color(0xFF9090A8);

  /// Muted text color for the dark theme.
  static const Color textMuted = Color(0xFF5A5A6E);

  // Semantic
  /// Semantic success color (green-400).
  static const Color success = Color(0xFF4ADE80);

  /// Semantic error color (red-400).
  static const Color error = Color(0xFFF87171);
}
