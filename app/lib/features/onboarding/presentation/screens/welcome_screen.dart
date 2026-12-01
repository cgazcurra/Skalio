import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// First onboarding screen — introduces Skalio's core concept.
class WelcomeScreen extends ConsumerWidget {
  /// Creates a [WelcomeScreen].
  const WelcomeScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // TODO(impl): implement welcome screen UI
    return const Scaffold(
      body: Center(child: Text('Welcome')),
    );
  }
}
