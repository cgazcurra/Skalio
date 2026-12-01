/// Sealed class representing all typed app errors.
///
/// Repositories catch raw exceptions and re-throw as one of these subtypes.
/// The UI layer maps these to user-friendly strings via ARB keys.
sealed class AppException {
  /// Creates an [AppException].
  const AppException();
}

/// Thrown when a network request fails or the device is offline.
class NetworkException extends AppException {
  /// Creates a [NetworkException].
  const NetworkException();
}

/// Thrown when an authentication operation fails.
class AuthException extends AppException {
  /// Creates an [AuthException].
  const AuthException();
}

/// Thrown when a Firestore read or write fails.
class StorageException extends AppException {
  /// Creates a [StorageException].
  const StorageException();
}

/// Thrown when a required device permission has been denied.
class PermissionException extends AppException {
  /// Creates a [PermissionException].
  const PermissionException();
}

/// Thrown for any error that does not map to a known type.
class UnknownException extends AppException {
  /// Creates an [UnknownException].
  const UnknownException();
}
