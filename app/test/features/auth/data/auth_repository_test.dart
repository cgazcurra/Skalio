import 'package:flutter_test/flutter_test.dart';
import 'package:skalio/features/auth/data/auth_repository.dart';

void main() {
  group('AuthRepository', () {
    late AuthRepository repository;

    setUp(() {
      repository = AuthRepository();
    });

    test('signInWithGoogle is defined', () {
      // TODO(impl): mock Firebase and test sign-in flow
      expect(repository, isNotNull);
    });

    test('signOut is defined', () {
      // TODO(impl): test sign-out clears auth state
      expect(repository, isNotNull);
    });
  });
}
