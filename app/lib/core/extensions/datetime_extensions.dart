/// Extension methods on [DateTime] for common app operations.
extension DateTimeExtensions on DateTime {
  /// Converts this UTC [DateTime] to local time for display.
  DateTime toLocalDisplay() => toLocal();

  /// Returns true if this date falls on the same calendar day as [other]
  /// after converting both to local time.
  bool isSameDayAs(DateTime other) {
    final local = toLocal();
    final otherLocal = other.toLocal();
    return local.year == otherLocal.year &&
        local.month == otherLocal.month &&
        local.day == otherLocal.day;
  }

  /// Returns the number of whole calendar days elapsed since [other],
  /// ignoring the time component. Negative if [other] is in the future.
  int daysSince(DateTime other) {
    final a = DateTime(toLocal().year, toLocal().month, toLocal().day);
    final b = DateTime(
      other.toLocal().year,
      other.toLocal().month,
      other.toLocal().day,
    );
    return a.difference(b).inDays;
  }

  /// Returns a [DateTime] with the time component set to midnight (local).
  DateTime get startOfDay {
    final local = toLocal();
    return DateTime(local.year, local.month, local.day);
  }
}
