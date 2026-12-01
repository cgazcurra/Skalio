import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Screen for editing or deleting an existing weight entry.
class EditEntryScreen extends ConsumerWidget {
  /// Creates an [EditEntryScreen] for the entry with [entryId].
  const EditEntryScreen({required this.entryId, super.key});

  /// Firestore document ID of the entry to edit.
  final String entryId;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // TODO(impl): implement edit entry UI with WeightPicker
    return const Scaffold(
      body: Center(child: Text('Edit Entry')),
    );
  }
}
