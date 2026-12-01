import 'package:riverpod_annotation/riverpod_annotation.dart';
import 'package:skalio/shared/models/preferences.dart';

part 'onboarding_providers.g.dart';

/// Transient onboarding state collected across the flow screens.
class OnboardingState {
  /// Creates an [OnboardingState].
  const OnboardingState({
    this.goal = WeightGoal.lose,
    this.unitSystem = UnitSystem.metric,
    this.firstWeightKg,
    this.targetWeightKg,
  });

  /// The user's selected weight goal.
  final WeightGoal goal;

  /// The user's selected unit system.
  final UnitSystem unitSystem;

  /// The user's first logged weight in kg.
  final double? firstWeightKg;

  /// The user's target weight in kg.
  final double? targetWeightKg;

  /// Returns a copy of this state with the given fields replaced.
  OnboardingState copyWith({
    WeightGoal? goal,
    UnitSystem? unitSystem,
    double? firstWeightKg,
    double? targetWeightKg,
  }) =>
      OnboardingState(
        goal: goal ?? this.goal,
        unitSystem: unitSystem ?? this.unitSystem,
        firstWeightKg: firstWeightKg ?? this.firstWeightKg,
        targetWeightKg: targetWeightKg ?? this.targetWeightKg,
      );
}

/// Manages mutable state collected during the onboarding flow.
@riverpod
class OnboardingNotifier extends _$OnboardingNotifier {
  @override
  OnboardingState build() => const OnboardingState();

  /// Updates the selected goal.
  void setGoal(WeightGoal goal) => state = state.copyWith(goal: goal);

  /// Updates the selected unit system.
  void setUnitSystem(UnitSystem unit) =>
      state = state.copyWith(unitSystem: unit);

  /// Sets the user's first logged weight in kg.
  void setFirstWeight(double kg) => state = state.copyWith(firstWeightKg: kg);

  /// Sets the target weight in kg.
  void setTargetWeight(double kg) =>
      state = state.copyWith(targetWeightKg: kg);
}
