import 'package:riverpod_annotation/riverpod_annotation.dart';
import 'package:skalio/features/auth/data/auth_repository.dart';
import 'package:skalio/features/auth/domain/auth_state.dart';

part 'auth_providers.g.dart';

/// Provides the singleton [AuthRepository].
@riverpod
AuthRepository authRepository(Ref ref) => AuthRepository();

/// Streams the current [AuthState].
///
/// Stub: always yields authenticated with a local user id.
@riverpod
Stream<AuthState> authStateStream(Ref ref) async* {
  yield const AuthAuthenticated(uid: 'local-user');
}
