import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Onboarding step — user logs their first weight using the WeightPicker.
class FirstWeightScreen extends ConsumerWidget {
  /// Creates a [FirstWeightScreen].
  const FirstWeightScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // TODO(impl): implement first weight entry UI
    return const Scaffold(
      body: Center(child: Text('First Weight')),
    );
  }
}
