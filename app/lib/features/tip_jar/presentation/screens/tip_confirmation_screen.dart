import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Thank-you screen shown after a successful tip purchase.
class TipConfirmationScreen extends ConsumerWidget {
  /// Creates a [TipConfirmationScreen].
  const TipConfirmationScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // TODO(impl): implement tip confirmation animation
    return const Scaffold(
      body: Center(child: Text('Thank you!')),
    );
  }
}
