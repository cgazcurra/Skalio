import 'package:freezed_annotation/freezed_annotation.dart';
import 'package:skalio/shared/models/preferences.dart';
import 'package:skalio/shared/models/subscription.dart';

part 'user_profile.freezed.dart';
part 'user_profile.g.dart';

/// Complete user profile combining auth info, preferences, and subscription.
@freezed
abstract class UserProfile with _$UserProfile {
  /// Creates a [UserProfile].
  const factory UserProfile({
    required String uid,
    required String email,
    required DateTime createdAt,
    required Preferences preferences,
    required Subscription subscription,
    @Default(false) bool notifyOnProLaunch,
  }) = _UserProfile;

  /// Deserializes a [UserProfile] from a Firestore JSON map.
  factory UserProfile.fromJson(Map<String, dynamic> json) =>
      _$UserProfileFromJson(json);
}
