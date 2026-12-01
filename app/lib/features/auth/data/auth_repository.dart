/// Stub auth repository — no remote auth while Firebase is not configured.
class AuthRepository {
  /// Signs in — stub, does nothing.
  Future<void> signIn() async {}

  /// Signs out — stub, does nothing.
  Future<void> signOut() async {}
}
