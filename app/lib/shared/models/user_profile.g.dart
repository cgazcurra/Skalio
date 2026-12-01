// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'user_profile.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

_UserProfile _$UserProfileFromJson(Map<String, dynamic> json) => _UserProfile(
  uid: json['uid'] as String,
  email: json['email'] as String,
  createdAt: DateTime.parse(json['createdAt'] as String),
  preferences: Preferences.fromJson(
    json['preferences'] as Map<String, dynamic>,
  ),
  subscription: Subscription.fromJson(
    json['subscription'] as Map<String, dynamic>,
  ),
  notifyOnProLaunch: json['notifyOnProLaunch'] as bool? ?? false,
);

Map<String, dynamic> _$UserProfileToJson(_UserProfile instance) =>
    <String, dynamic>{
      'uid': instance.uid,
      'email': instance.email,
      'createdAt': instance.createdAt.toIso8601String(),
      'preferences': instance.preferences,
      'subscription': instance.subscription,
      'notifyOnProLaunch': instance.notifyOnProLaunch,
    };
