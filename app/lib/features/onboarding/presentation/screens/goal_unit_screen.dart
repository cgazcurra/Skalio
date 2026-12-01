import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Onboarding step — user selects their weight goal and unit system.
class GoalUnitScreen extends ConsumerWidget {
  /// Creates a [GoalUnitScreen].
  const GoalUnitScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // TODO(impl): implement goal + unit selection UI
    return const Scaffold(
      body: Center(child: Text('Goal & Units')),
    );
  }
}
