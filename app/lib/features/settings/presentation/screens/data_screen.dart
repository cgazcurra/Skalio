import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Data settings — export, import, and delete all data.
class DataScreen extends ConsumerWidget {
  /// Creates a [DataScreen].
  const DataScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // TODO(impl): implement data management UI
    return const Scaffold(
      body: Center(child: Text('Data')),
    );
  }
}
