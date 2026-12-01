// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'preferences.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

_Preferences _$PreferencesFromJson(Map<String, dynamic> json) => _Preferences(
  unitSystem:
      $enumDecodeNullable(_$UnitSystemEnumMap, json['unitSystem']) ??
      UnitSystem.metric,
  goal:
      $enumDecodeNullable(_$WeightGoalEnumMap, json['goal']) ?? WeightGoal.lose,
  targetWeightKg: (json['targetWeightKg'] as num?)?.toDouble(),
  notificationsEnabled: json['notificationsEnabled'] as bool? ?? true,
  theme:
      $enumDecodeNullable(_$AppThemeEnumMap, json['theme']) ?? AppTheme.system,
);

Map<String, dynamic> _$PreferencesToJson(_Preferences instance) =>
    <String, dynamic>{
      'unitSystem': _$UnitSystemEnumMap[instance.unitSystem]!,
      'goal': _$WeightGoalEnumMap[instance.goal]!,
      'targetWeightKg': instance.targetWeightKg,
      'notificationsEnabled': instance.notificationsEnabled,
      'theme': _$AppThemeEnumMap[instance.theme]!,
    };

const _$UnitSystemEnumMap = {
  UnitSystem.metric: 'metric',
  UnitSystem.imperial: 'imperial',
};

const _$WeightGoalEnumMap = {
  WeightGoal.lose: 'lose',
  WeightGoal.gain: 'gain',
  WeightGoal.maintain: 'maintain',
};

const _$AppThemeEnumMap = {
  AppTheme.light: 'light',
  AppTheme.dark: 'dark',
  AppTheme.system: 'system',
};
