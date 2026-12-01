import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Onboarding step — introduces Pro features before entering the app.
class ProAwarenessScreen extends ConsumerWidget {
  /// Creates a [ProAwarenessScreen].
  const ProAwarenessScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // TODO(impl): implement pro awareness UI
    return const Scaffold(
      body: Center(child: Text('Pro Awareness')),
    );
  }
}
