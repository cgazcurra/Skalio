import 'package:skalio/core/errors/app_exception.dart';

/// Wraps the result of a repository operation that can succeed or fail.
///
/// Use [Success] when the operation completed without error.
/// Use [Failure] when the operation produced an [AppException].
sealed class Result<T> {
  const Result();
}

/// Represents a successful result carrying a value of type [T].
final class Success<T> extends Result<T> {
  /// Creates a [Success] wrapping [value].
  const Success(this.value);

  /// The successful result value.
  final T value;
}

/// Represents a failed result carrying a typed [AppException].
final class Failure<T> extends Result<T> {
  /// Creates a [Failure] wrapping [exception].
  const Failure(this.exception);

  /// The exception that caused the failure.
  final AppException exception;
}
