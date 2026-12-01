import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Scrollable list of all weight entries with edit and delete actions.
///
/// Uses SliverList — never ListView — for long scrollable content.
class LogbookScreen extends ConsumerWidget {
  /// Creates a [LogbookScreen].
  const LogbookScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // TODO(impl): implement SliverList logbook
    return const Scaffold(
      body: Center(child: Text('Logbook')),
    );
  }
}
