import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Settings hub — links to data, account, and appearance settings.
class SettingsScreen extends ConsumerWidget {
  /// Creates a [SettingsScreen].
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // TODO(impl): implement settings menu
    return const Scaffold(
      body: Center(child: Text('Settings')),
    );
  }
}
