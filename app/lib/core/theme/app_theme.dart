import 'package:flutter/material.dart';
import 'package:skalio/core/theme/app_colors.dart';

/// Provides light and dark [ThemeData] for the Skalio app.
abstract class AppTheme {
  /// Dark theme (default).
  static ThemeData get dark => ThemeData(
        brightness: Brightness.dark,
        scaffoldBackgroundColor: AppColors.darkBackground,
        colorScheme: const ColorScheme.dark(
          primary: AppColors.accentStart,
          secondary: AppColors.accentEnd,
          surface: AppColors.darkSurface,
          error: AppColors.error,
        ),
      );

  /// Light theme.
  static ThemeData get light => ThemeData(
        brightness: Brightness.light,
        scaffoldBackgroundColor: AppColors.lightBackground,
        colorScheme: const ColorScheme.light(
          primary: AppColors.accentStart,
          secondary: AppColors.accentEnd,
          error: AppColors.error,
        ),
      );
}
