import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Tip jar screen — shows tip options and triggers in-app purchase flow.
class TipJarScreen extends ConsumerWidget {
  /// Creates a [TipJarScreen].
  const TipJarScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // TODO(impl): implement tip jar UI with IAP products
    return const Scaffold(
      body: Center(child: Text('Tip Jar')),
    );
  }
}
