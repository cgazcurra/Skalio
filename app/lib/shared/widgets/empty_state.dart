import 'package:flutter/material.dart';

/// Reusable empty-state illustration + message widget.
class EmptyState extends StatelessWidget {
  /// Creates an [EmptyState] widget.
  const EmptyState({
    required this.message,
    super.key,
    this.action,
  });

  /// Primary message shown to the user.
  final String message;

  /// Optional call-to-action button.
  final Widget? action;

  @override
  Widget build(BuildContext context) {
    // TODO(impl): implement empty state layout
    return const SizedBox.shrink();
  }
}
