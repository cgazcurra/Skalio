import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Account settings — displays signed-in account info and sign-out option.
class AccountScreen extends ConsumerWidget {
  /// Creates an [AccountScreen].
  const AccountScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // TODO(impl): implement account info UI
    return const Scaffold(
      body: Center(child: Text('Account')),
    );
  }
}
