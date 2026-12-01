import 'package:riverpod_annotation/riverpod_annotation.dart';
import 'package:skalio/shared/models/weight_entry.dart';

part 'dashboard_providers.g.dart';

/// Streams all weight entries for the current user, sorted oldest-first.
@riverpod
Stream<List<WeightEntry>> measurementsStream(Ref ref) async* {
  // TODO(impl): listen to Firestore measurements collection for current uid
  yield [];
}
