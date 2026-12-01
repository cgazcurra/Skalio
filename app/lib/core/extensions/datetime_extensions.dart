/// Extension methods on [DateTime] for common app operations.
extension DateTimeExtensions on DateTime {
  /// Returns true if this date falls on the same calendar day as [other]
  /// after converting both to local time.
  bool isSameDayAs(DateTime other) {
    final local = toLocal();
    final otherLocal = other.toLocal();
    return local.year == otherLocal.year &&
        local.month == otherLocal.month &&
        local.day == otherLocal.day;
  }

  /// Returns a [DateTime] with the time component set to midnight (local).
  DateTime get startOfDay {
    final local = toLocal();
    return DateTime(local.year, local.month, local.day);
  }
}
