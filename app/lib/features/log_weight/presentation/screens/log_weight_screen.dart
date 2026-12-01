import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Weight logging screen with WeightPicker and optional note field.
class LogWeightScreen extends ConsumerWidget {
  /// Creates a [LogWeightScreen].
  const LogWeightScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // TODO(impl): implement log weight UI
    return const Scaffold(
      body: Center(child: Text('Log Weight')),
    );
  }
}
