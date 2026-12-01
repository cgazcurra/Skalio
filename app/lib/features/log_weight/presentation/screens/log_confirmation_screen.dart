import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Confirmation screen shown after a weight entry is saved successfully.
class LogConfirmationScreen extends ConsumerWidget {
  /// Creates a [LogConfirmationScreen].
  const LogConfirmationScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // TODO(impl): implement confirmation animation + delta display
    return const Scaffold(
      body: Center(child: Text('Logged!')),
    );
  }
}
