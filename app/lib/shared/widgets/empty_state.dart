import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:skalio/core/theme/app_colors.dart';
import 'package:skalio/core/theme/app_typography.dart';
import 'package:skalio/gen_l10n/app_localizations.dart';

/// The type of empty state to display.
enum EmptyStateType {
  /// Dashboard before any weight entries exist.
  dashboard,

  /// Logbook when no entries have been logged.
  logbook,

  /// Graph when there is insufficient data for a trend.
  graph,
}

/// Reusable empty-state widget showing a type-specific illustration, title,
/// subtitle, and an optional call-to-action button.
///
/// [EmptyStateType.graph] renders no CTA button; the other types show one and
/// fire [onAction] when tapped.
class EmptyState extends StatelessWidget {
  /// Creates an [EmptyState] widget.
  const EmptyState({
    required this.type,
    super.key,
    this.onAction,
  });

  /// Determines the illustration, copy, and CTA shown.
  final EmptyStateType type;

  /// Called when the CTA button is tapped.
  ///
  /// Ignored for [EmptyStateType.graph], which renders no button.
  final VoidCallback? onAction;

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final isDark = ColorScheme.of(context).brightness == Brightness.dark;

    final textPrimary =
        isDark ? AppColors.darkTextPrimary : AppColors.lightTextPrimary;
    final textSecondary =
        isDark ? AppColors.darkTextSecondary : AppColors.lightTextSecondary;
    final accentColor = AppColors.accentStart;
    final mutedColor =
        isDark ? AppColors.darkTextMuted : AppColors.lightTextMuted;

    final String title;
    final String subtitle;
    final String? actionLabel;
    final CustomPainter painter;

    switch (type) {
      case EmptyStateType.dashboard:
        title = l10n.emptyStateDashboardTitle;
        subtitle = l10n.emptyStateDashboardSubtitle;
        actionLabel = l10n.emptyStateDashboardAction;
        painter = _DashboardPainter(accent: accentColor, muted: mutedColor);
      case EmptyStateType.logbook:
        title = l10n.emptyStateLogbookTitle;
        subtitle = l10n.emptyStateLogbookSubtitle;
        actionLabel = l10n.emptyStateLogbookAction;
        painter = _LogbookPainter(muted: mutedColor);
      case EmptyStateType.graph:
        title = l10n.emptyStateGraphTitle;
        subtitle = l10n.emptyStateGraphSubtitle;
        actionLabel = null;
        painter = _GraphPainter(accent: accentColor, muted: mutedColor);
    }

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 32),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          CustomPaint(size: const Size(200, 100), painter: painter),
          const SizedBox(height: 24),
          Text(
            title,
            style: AppTypography.titleLarge.copyWith(color: textPrimary),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 8),
          Text(
            subtitle,
            style: AppTypography.bodyMedium.copyWith(color: textSecondary),
            textAlign: TextAlign.center,
          ),
          if (actionLabel != null) ...[
            const SizedBox(height: 24),
            FilledButton(
              onPressed: onAction,
              child: Text(actionLabel),
            ),
          ],
        ],
      ),
    );
  }
}

// ── Dashboard illustration ────────────────────────────────────────────────────
// A dotted upward-trending line with solid dots at waypoints, suggesting
// a trend that is "waiting to appear".

class _DashboardPainter extends CustomPainter {
  const _DashboardPainter({required this.accent, required this.muted});

  final Color accent;
  final Color muted;

  @override
  void paint(Canvas canvas, Size size) {
    // Control points for a gentle upward curve.
    final points = [
      Offset(size.width * 0.05, size.height * 0.80),
      Offset(size.width * 0.25, size.height * 0.65),
      Offset(size.width * 0.45, size.height * 0.50),
      Offset(size.width * 0.65, size.height * 0.35),
      Offset(size.width * 0.85, size.height * 0.20),
    ];

    // Dashed line connecting the points.
    final dashPaint = Paint()
      ..color = accent.withAlpha(100)
      ..strokeWidth = 2
      ..style = PaintingStyle.stroke
      ..strokeCap = StrokeCap.round;

    for (int i = 0; i < points.length - 1; i++) {
      _drawDashedLine(canvas, points[i], points[i + 1], dashPaint, 5, 4);
    }

    // Solid dots: first two are accent-coloured; the rest are muted (pending).
    for (int i = 0; i < points.length; i++) {
      final dotColor = i < 2 ? accent.withAlpha(220) : muted.withAlpha(100);
      canvas.drawCircle(points[i], 4, Paint()..color = dotColor);
      // Outer ring on the accent dots.
      if (i < 2) {
        canvas.drawCircle(
          points[i],
          7,
          Paint()
            ..color = accent.withAlpha(40)
            ..style = PaintingStyle.stroke
            ..strokeWidth = 1.5,
        );
      }
    }
  }

  @override
  bool shouldRepaint(_DashboardPainter old) =>
      old.accent != accent || old.muted != muted;
}

// ── Logbook illustration ──────────────────────────────────────────────────────
// Three faded placeholder rows, each slightly shorter than the last,
// suggesting a list waiting to be filled.

class _LogbookPainter extends CustomPainter {
  const _LogbookPainter({required this.muted});

  final Color muted;

  @override
  void paint(Canvas canvas, Size size) {
    final rowHeights = [size.height * 0.18, size.height * 0.42, size.height * 0.66];
    final rowWidths = [size.width * 0.80, size.width * 0.60, size.width * 0.70];
    final alphas = [100, 70, 45];

    for (int i = 0; i < rowHeights.length; i++) {
      final rect = RRect.fromRectAndRadius(
        Rect.fromLTWH(
          size.width * 0.10,
          rowHeights[i],
          rowWidths[i],
          size.height * 0.14,
        ),
        const Radius.circular(6),
      );
      canvas.drawRRect(
        rect,
        Paint()..color = muted.withAlpha(alphas[i]),
      );

      // Small circle at the left of each row (avatar / icon placeholder).
      canvas.drawCircle(
        Offset(size.width * 0.10 + 10, rowHeights[i] + size.height * 0.07),
        7,
        Paint()..color = muted.withAlpha(alphas[i] + 20),
      );
    }
  }

  @override
  bool shouldRepaint(_LogbookPainter old) => old.muted != muted;
}

// ── Graph illustration ────────────────────────────────────────────────────────
// Clean X/Y axes with tick marks and a single accent dot at the origin,
// conveying "ready to chart, just needs data".

class _GraphPainter extends CustomPainter {
  const _GraphPainter({required this.accent, required this.muted});

  final Color accent;
  final Color muted;

  @override
  void paint(Canvas canvas, Size size) {
    final originX = size.width * 0.15;
    final originY = size.height * 0.80;
    final axisEndX = size.width * 0.90;
    final axisEndY = size.height * 0.10;

    final axisPaint = Paint()
      ..color = muted.withAlpha(160)
      ..strokeWidth = 1.5
      ..strokeCap = StrokeCap.round;

    // X axis.
    canvas.drawLine(Offset(originX, originY), Offset(axisEndX, originY), axisPaint);
    // Y axis.
    canvas.drawLine(Offset(originX, originY), Offset(originX, axisEndY), axisPaint);

    // Tick marks on X axis.
    final tickCount = 4;
    final xStep = (axisEndX - originX) / (tickCount + 1);
    for (int i = 1; i <= tickCount; i++) {
      final x = originX + xStep * i;
      canvas.drawLine(
        Offset(x, originY - 3),
        Offset(x, originY + 3),
        axisPaint..color = muted.withAlpha(100),
      );
    }

    // Tick marks on Y axis.
    final yStep = (originY - axisEndY) / (tickCount + 1);
    for (int i = 1; i <= tickCount; i++) {
      final y = originY - yStep * i;
      canvas.drawLine(
        Offset(originX - 3, y),
        Offset(originX + 3, y),
        axisPaint..color = muted.withAlpha(100),
      );
    }

    // Single dot at the origin, pulsing outward ring.
    canvas.drawCircle(
      Offset(originX, originY),
      5,
      Paint()..color = accent,
    );
    canvas.drawCircle(
      Offset(originX, originY),
      9,
      Paint()
        ..color = accent.withAlpha(50)
        ..style = PaintingStyle.stroke
        ..strokeWidth = 1.5,
    );
  }

  @override
  bool shouldRepaint(_GraphPainter old) =>
      old.accent != accent || old.muted != muted;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

void _drawDashedLine(
  Canvas canvas,
  Offset start,
  Offset end,
  Paint paint,
  double dashLength,
  double gapLength,
) {
  final dx = end.dx - start.dx;
  final dy = end.dy - start.dy;
  final total = math.sqrt(dx * dx + dy * dy);
  final nx = dx / total;
  final ny = dy / total;

  var drawn = 0.0;
  while (drawn < total) {
    final segEnd = math.min(drawn + dashLength, total);
    canvas.drawLine(
      Offset(start.dx + nx * drawn, start.dy + ny * drawn),
      Offset(start.dx + nx * segEnd, start.dy + ny * segEnd),
      paint,
    );
    drawn += dashLength + gapLength;
  }
}
