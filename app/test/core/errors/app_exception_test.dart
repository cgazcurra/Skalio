import 'package:flutter_test/flutter_test.dart';
import 'package:skalio/core/errors/app_exception.dart';
import 'package:skalio/core/errors/failure.dart';

void main() {
  group('AppException', () {
    test('NetworkException can be instantiated', () {
      const exception = NetworkException();
      expect(exception, isA<AppException>());
      expect(exception, isA<NetworkException>());
    });

    test('AuthException can be instantiated', () {
      const exception = AuthException();
      expect(exception, isA<AppException>());
      expect(exception, isA<AuthException>());
    });

    test('StorageException can be instantiated', () {
      const exception = StorageException();
      expect(exception, isA<AppException>());
      expect(exception, isA<StorageException>());
    });

    test('PermissionException can be instantiated', () {
      const exception = PermissionException();
      expect(exception, isA<AppException>());
      expect(exception, isA<PermissionException>());
    });

    test('UnknownException can be instantiated', () {
      const exception = UnknownException();
      expect(exception, isA<AppException>());
      expect(exception, isA<UnknownException>());
    });

    test('sealed class pattern matching covers all subtypes', () {
      final exceptions = <AppException>[
        const NetworkException(),
        const AuthException(),
        const StorageException(),
        const PermissionException(),
        const UnknownException(),
      ];

      for (final exception in exceptions) {
        final label = switch (exception) {
          NetworkException() => 'network',
          AuthException() => 'auth',
          StorageException() => 'storage',
          PermissionException() => 'permission',
          UnknownException() => 'unknown',
        };
        expect(label, isNotEmpty);
      }
    });

    test('pattern match returns correct label for each subtype', () {
      String label(AppException e) => switch (e) {
            NetworkException() => 'network',
            AuthException() => 'auth',
            StorageException() => 'storage',
            PermissionException() => 'permission',
            UnknownException() => 'unknown',
          };

      expect(label(const NetworkException()), 'network');
      expect(label(const AuthException()), 'auth');
      expect(label(const StorageException()), 'storage');
      expect(label(const PermissionException()), 'permission');
      expect(label(const UnknownException()), 'unknown');
    });
  });

  group('Result', () {
    test('Result.success carries the data value', () {
      const result = Result<int>.success(42);
      expect(result, isA<Success<int>>());
      final success = result as Success<int>;
      expect(success.data, 42);
    });

    test('Result.failure carries the exception', () {
      const result = Result<int>.failure(NetworkException());
      expect(result, isA<Failure<int>>());
      final failure = result as Failure<int>;
      expect(failure.exception, isA<NetworkException>());
    });

    test('Result.success works with String type', () {
      const result = Result<String>.success('hello');
      expect(result, isA<Success<String>>());
      expect((result as Success<String>).data, 'hello');
    });

    test('Result.failure works with any AppException subtype', () {
      const exceptions = <AppException>[
        NetworkException(),
        AuthException(),
        StorageException(),
        PermissionException(),
        UnknownException(),
      ];

      for (final exception in exceptions) {
        final result = Result<void>.failure(exception);
        expect(result, isA<Failure<void>>());
        expect((result as Failure<void>).exception, same(exception));
      }
    });

    test('Result pattern matching distinguishes success from failure', () {
      const success = Result<int>.success(1);
      const failure = Result<int>.failure(UnknownException());

      bool isSuccess(Result<int> r) => switch (r) {
            Success() => true,
            Failure() => false,
            _ => false,
          };

      expect(isSuccess(success), isTrue);
      expect(isSuccess(failure), isFalse);
    });
  });
}
