// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'dashboard_providers.dart';

// **************************************************************************
// RiverpodGenerator
// **************************************************************************

// GENERATED CODE - DO NOT MODIFY BY HAND
// ignore_for_file: type=lint, type=warning
/// Streams all weight entries for the current user, sorted oldest-first.

@ProviderFor(measurementsStream)
final measurementsStreamProvider = MeasurementsStreamProvider._();

/// Streams all weight entries for the current user, sorted oldest-first.

final class MeasurementsStreamProvider
    extends
        $FunctionalProvider<
          AsyncValue<List<WeightEntry>>,
          List<WeightEntry>,
          Stream<List<WeightEntry>>
        >
    with
        $FutureModifier<List<WeightEntry>>,
        $StreamProvider<List<WeightEntry>> {
  /// Streams all weight entries for the current user, sorted oldest-first.
  MeasurementsStreamProvider._()
    : super(
        from: null,
        argument: null,
        retry: null,
        name: r'measurementsStreamProvider',
        isAutoDispose: true,
        dependencies: null,
        $allTransitiveDependencies: null,
      );

  @override
  String debugGetCreateSourceHash() => _$measurementsStreamHash();

  @$internal
  @override
  $StreamProviderElement<List<WeightEntry>> $createElement(
    $ProviderPointer pointer,
  ) => $StreamProviderElement(pointer);

  @override
  Stream<List<WeightEntry>> create(Ref ref) {
    return measurementsStream(ref);
  }
}

String _$measurementsStreamHash() =>
    r'1873a29ea0fb141e069a62ccdfd55bafb55c2cc5';
