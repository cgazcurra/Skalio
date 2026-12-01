import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Main dashboard — shows trend weight, mini-chart, delta, and FAB to log.
class DashboardScreen extends ConsumerWidget {
  /// Creates a [DashboardScreen].
  const DashboardScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // TODO(impl): implement dashboard UI
    return const Scaffold(
      body: Center(child: Text('Dashboard')),
    );
  }
}
