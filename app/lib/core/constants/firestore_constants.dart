/// Firestore collection names, document IDs, and field name constants.
///
/// Always reference these instead of hardcoding strings in repositories.
abstract class FirestoreConstants {
  // Collections
  /// Top-level users collection.
  static const String usersCollection = 'users';

  /// Top-level measurements collection.
  static const String measurementsCollection = 'measurements';

  /// Preferences subcollection inside a user document.
  static const String preferencesCollection = 'preferences';

  /// Subscription subcollection inside a user document.
  static const String subscriptionCollection = 'subscription';

  // Document IDs
  /// Single preferences document within the preferences subcollection.
  static const String preferencesDoc = 'prefs';

  /// Single subscription document within the subscription subcollection.
  static const String subscriptionDoc = 'sub';

  // Shared fields
  /// Firestore field name for the owner user ID.
  static const String uidField = 'uid';

  /// Firestore field name for the creation timestamp.
  static const String createdAtField = 'createdAt';

  // Measurement fields
  /// Firestore field name for the weight value in kilograms.
  static const String weightKgField = 'weightKg';

  /// Firestore field name for the log timestamp.
  static const String loggedAtField = 'loggedAt';

  /// Firestore field name for the optional note.
  static const String noteField = 'note';

  // User fields
  /// Firestore field name for the user email address.
  static const String emailField = 'email';

  // Preferences fields
  /// Firestore field name for the unit system preference.
  static const String unitSystemField = 'unitSystem';

  /// Firestore field name for the weight goal.
  static const String goalField = 'goal';

  /// Firestore field name for the target weight in kg.
  static const String targetWeightKgField = 'targetWeightKg';

  /// Firestore field name for the notifications enabled flag.
  static const String notificationsEnabledField = 'notificationsEnabled';

  /// Firestore field name for the app theme preference.
  static const String themeField = 'theme';

  // Subscription fields
  /// Firestore field name for the subscription tier.
  static const String tierField = 'tier';

  /// Firestore field name for the subscription source.
  static const String sourceField = 'source';

  /// Firestore field name for the subscription expiry timestamp.
  static const String expiresAtField = 'expiresAt';
}
