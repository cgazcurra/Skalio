import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Onboarding step — user optionally sets a target goal weight.
class GoalWeightScreen extends ConsumerWidget {
  /// Creates a [GoalWeightScreen].
  const GoalWeightScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // TODO(impl): implement goal weight UI
    return const Scaffold(
      body: Center(child: Text('Goal Weight')),
    );
  }
}
