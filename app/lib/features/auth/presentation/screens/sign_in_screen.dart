import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Sign-in screen with Google Sign-In button.
class SignInScreen extends ConsumerWidget {
  /// Creates a [SignInScreen].
  const SignInScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // TODO(impl): implement sign-in UI
    return const Scaffold(
      body: Center(child: CircularProgressIndicator()),
    );
  }
}
