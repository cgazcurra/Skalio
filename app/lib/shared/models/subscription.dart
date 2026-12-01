import 'package:freezed_annotation/freezed_annotation.dart';

part 'subscription.freezed.dart';
part 'subscription.g.dart';

/// Subscription tier.
enum SubscriptionTier {
  /// Free tier — core features only.
  free,

  /// Pro tier — all features unlocked.
  pro,
}

/// How the pro subscription was obtained.
enum SubscriptionSource {
  /// No active subscription.
  none,

  /// Purchased via in-app purchase.
  iap,

  /// Unlocked via tip jar.
  tipjar,
}

/// User subscription status stored in Firestore.
@freezed
abstract class Subscription with _$Subscription {
  /// Creates a [Subscription].
  const factory Subscription({
    @Default(SubscriptionTier.free) SubscriptionTier tier,
    @Default(SubscriptionSource.none) SubscriptionSource source,

    /// Expiry timestamp in UTC. Null for lifetime or free tier.
    DateTime? expiresAt,
  }) = _Subscription;

  /// Deserializes a [Subscription] from a Firestore JSON map.
  factory Subscription.fromJson(Map<String, dynamic> json) =>
      _$SubscriptionFromJson(json);
}
