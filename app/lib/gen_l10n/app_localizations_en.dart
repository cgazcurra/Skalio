// ignore: unused_import
import 'package:intl/intl.dart' as intl;
import 'app_localizations.dart';

// ignore_for_file: type=lint

/// The translations for English (`en`).
class AppLocalizationsEn extends AppLocalizations {
  AppLocalizationsEn([String locale = 'en']) : super(locale);

  @override
  String get appName => 'Skalio';

  @override
  String get errorGeneric => 'Something went wrong. Please try again.';

  @override
  String get errorNetwork =>
      'No internet connection. Please check your network.';

  @override
  String get errorAuth => 'Sign-in failed. Please try again.';

  @override
  String get errorStorage => 'Could not save your data. Please try again.';

  @override
  String get errorOffline => 'You\'re offline. Your data is safe.';

  @override
  String get errorWriteFailed => 'Couldn\'t save your entry. Please try again.';

  @override
  String get errorReadFailed =>
      'Couldn\'t load your data. Pull down to refresh.';

  @override
  String get errorHealthConnectUnavailable =>
      'Health Connect isn\'t available on this device.';

  @override
  String get errorIapFailed =>
      'Purchase couldn\'t be completed. Please try again.';

  @override
  String get errorCsvImportFailed =>
      'We couldn\'t read this file. Make sure it\'s a CSV with date and weight columns.';

  @override
  String get actionContinue => 'Continue';

  @override
  String get actionSave => 'Save';

  @override
  String get actionCancel => 'Cancel';

  @override
  String get actionSkip => 'Skip for now';

  @override
  String get actionRetry => 'Try again';

  @override
  String get scaleWeightLabel => 'Scale weight';

  @override
  String get goalWeightLabel => 'Goal weight';

  @override
  String get thisWeekLabel => 'This week';

  @override
  String get deltaVsLastWeek => 'vs last week';

  @override
  String deltaVsWeeksAgo(int count) {
    return 'vs $count weeks ago';
  }

  @override
  String get deltaNoHistory => 'Not enough history to compare yet';

  @override
  String get deltaNoEntries => 'Log your weight to see progress';

  @override
  String get deltaComingSoon =>
      'Weekly comparison coming after a few more days';

  @override
  String get welcomeBack => 'Welcome back';

  @override
  String get welcomeBackMessage =>
      'Welcome back. Your trend is ready when you are.';

  @override
  String get welcomeBackLongAbsenceNote =>
      'Trend reflects your last logged data. Log today to continue.';

  @override
  String get keepLogging => 'Keep logging';

  @override
  String get startTracking => 'Start tracking';

  @override
  String get dashboardEarlyTrendLabel => 'Early trend';

  @override
  String get dashboardEarlyTrendSubtext =>
      'Keep logging — your trend gets more accurate each day.';

  @override
  String get dashboardNoComparisonYet => 'Weekly comparison coming soon.';

  @override
  String get startingWeightLabel => 'Starting weight';

  @override
  String get trendPendingLabel => 'Trend pending';

  @override
  String get signInWithGoogle => 'Continue with Google';

  @override
  String get onboardingWelcomeTitle => 'Meet your trend weight';

  @override
  String get onboardingWelcomeBody =>
      'Daily weigh-ins are noisy. Skalio shows you the real signal — your smoothed trend weight.';

  @override
  String get onboardingGoalLabel => 'My goal is to';

  @override
  String get goalLose => 'Lose weight';

  @override
  String get goalGain => 'Gain weight';

  @override
  String get goalMaintain => 'Maintain weight';

  @override
  String get unitMetric => 'kg';

  @override
  String get unitImperial => 'lbs';

  @override
  String get dashboardTrendLabel => 'Trend weight';

  @override
  String get dashboardRawLabel => 'Today';

  @override
  String get logWeightButton => 'Log weight';

  @override
  String get logConfirmationTitle => 'Logged!';

  @override
  String get settingsTitle => 'Settings';

  @override
  String get settingsAccountSection => 'Account';

  @override
  String get settingsDataSection => 'Data';

  @override
  String get signOut => 'Sign out';

  @override
  String get tipJarTitle => 'Support Skalio';

  @override
  String get tipConfirmationTitle => 'Thank you!';

  @override
  String get proLabel => 'Pro';

  @override
  String get emptyStateDashboardTitle => 'Your trend starts here';

  @override
  String get emptyStateDashboardSubtitle =>
      'Log your weight each morning. Your trend appears after a few days.';

  @override
  String get emptyStateDashboardAction => 'Log today\'s weight';

  @override
  String get emptyStateLogbookTitle => 'No entries yet';

  @override
  String get emptyStateLogbookSubtitle =>
      'Your weight history will appear here.';

  @override
  String get emptyStateLogbookAction => 'Log weight';

  @override
  String get emptyStateGraphTitle => 'Not enough data yet';

  @override
  String get emptyStateGraphSubtitle =>
      'Log at least 3–5 days to see your trend.';

  @override
  String chartTooltipTrend(String weight) {
    return 'Trend: $weight';
  }

  @override
  String chartTooltipScale(String weight) {
    return 'Scale: $weight';
  }

  @override
  String get chartRange1M => '1M';

  @override
  String get chartRange3M => '3M';

  @override
  String get chartRangeAll => 'All';

  @override
  String get notificationReminderBody =>
      'Time to weigh in. Your trend is waiting.';

  @override
  String get notificationsForceCloseWarning =>
      'Notifications may not work if the app is force-closed.';

  @override
  String get healthConnectDisconnectedBanner =>
      'Health Connect disconnected. Tap to reconnect.';

  @override
  String get deleteAccountTitle => 'Delete account?';

  @override
  String deleteAccountConfirmBody(int count) {
    return 'This permanently deletes your account and all $count weight entries. This cannot be undone.';
  }

  @override
  String get deleteAccountExportFirst => 'Export your data first';

  @override
  String get deleteAccountTypeToConfirm => 'DELETE';

  @override
  String importDetectedUnit(String unit) {
    return 'We detected these values as $unit. Is that correct?';
  }

  @override
  String importDuplicatesFound(int count) {
    return '$count entries already exist for these dates. Keep existing or replace?';
  }

  @override
  String get importLimitExceeded =>
      'This file has too many entries. Please split it into files of 3,650 entries or fewer.';
}
