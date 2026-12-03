import 'package:freezed_annotation/freezed_annotation.dart';
import 'package:skalio/core/errors/app_exception.dart';

part 'failure.freezed.dart';

/// Wraps the result of a repository operation that can succeed or fail.
///
/// Use [Result.success] when the operation completed without error.
/// Use [Result.failure] when the operation produced an [AppException].
@freezed
class Result<T> with _$Result<T> {
  /// Creates a successful result carrying [data].
  const factory Result.success(T data) = Success<T>;

  /// Creates a failed result carrying a typed [exception].
  const factory Result.failure(AppException exception) = Failure<T>;
}
