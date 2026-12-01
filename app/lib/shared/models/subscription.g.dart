// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'subscription.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

_Subscription _$SubscriptionFromJson(Map<String, dynamic> json) =>
    _Subscription(
      tier:
          $enumDecodeNullable(_$SubscriptionTierEnumMap, json['tier']) ??
          SubscriptionTier.free,
      source:
          $enumDecodeNullable(_$SubscriptionSourceEnumMap, json['source']) ??
          SubscriptionSource.none,
      expiresAt: json['expiresAt'] == null
          ? null
          : DateTime.parse(json['expiresAt'] as String),
    );

Map<String, dynamic> _$SubscriptionToJson(_Subscription instance) =>
    <String, dynamic>{
      'tier': _$SubscriptionTierEnumMap[instance.tier]!,
      'source': _$SubscriptionSourceEnumMap[instance.source]!,
      'expiresAt': instance.expiresAt?.toIso8601String(),
    };

const _$SubscriptionTierEnumMap = {
  SubscriptionTier.free: 'free',
  SubscriptionTier.pro: 'pro',
};

const _$SubscriptionSourceEnumMap = {
  SubscriptionSource.none: 'none',
  SubscriptionSource.iap: 'iap',
  SubscriptionSource.tipjar: 'tipjar',
};
