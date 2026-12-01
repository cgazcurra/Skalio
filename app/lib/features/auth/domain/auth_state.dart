/// Represents the possible authentication states of the app.
sealed class AuthState {
  const AuthState();
}

/// The auth state is being determined (app startup).
class AuthLoading extends AuthState {
  /// Creates an [AuthLoading] state.
  const AuthLoading();
}

/// No user is signed in.
class AuthUnauthenticated extends AuthState {
  /// Creates an [AuthUnauthenticated] state.
  const AuthUnauthenticated();
}

/// A user is signed in and their profile is available.
class AuthAuthenticated extends AuthState {
  /// Creates an [AuthAuthenticated] state with the given [uid].
  const AuthAuthenticated({required this.uid});

  /// Firebase Auth user ID.
  final String uid;
}
