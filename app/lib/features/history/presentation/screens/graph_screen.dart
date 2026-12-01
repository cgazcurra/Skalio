import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Full-screen trend chart with time-range selector (Pro feature).
class GraphScreen extends ConsumerWidget {
  /// Creates a [GraphScreen].
  const GraphScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // TODO(impl): implement full graph screen with TrendChart widget
    return const Scaffold(
      body: Center(child: Text('Graph')),
    );
  }
}
