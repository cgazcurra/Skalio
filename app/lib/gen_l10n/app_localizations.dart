import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:intl/intl.dart' as intl;

import 'app_localizations_en.dart';
import 'app_localizations_es.dart';

// ignore_for_file: type=lint

/// Callers can lookup localized strings with an instance of AppLocalizations
/// returned by `AppLocalizations.of(context)`.
///
/// Applications need to include `AppLocalizations.delegate()` in their app's
/// `localizationDelegates` list, and the locales they support in the app's
/// `supportedLocales` list. For example:
///
/// ```dart
/// import 'gen_l10n/app_localizations.dart';
///
/// return MaterialApp(
///   localizationsDelegates: AppLocalizations.localizationsDelegates,
///   supportedLocales: AppLocalizations.supportedLocales,
///   home: MyApplicationHome(),
/// );
/// ```
///
/// ## Update pubspec.yaml
///
/// Please make sure to update your pubspec.yaml to include the following
/// packages:
///
/// ```yaml
/// dependencies:
///   # Internationalization support.
///   flutter_localizations:
///     sdk: flutter
///   intl: any # Use the pinned version from flutter_localizations
///
///   # Rest of dependencies
/// ```
///
/// ## iOS Applications
///
/// iOS applications define key application metadata, including supported
/// locales, in an Info.plist file that is built into the application bundle.
/// To configure the locales supported by your app, you’ll need to edit this
/// file.
///
/// First, open your project’s ios/Runner.xcworkspace Xcode workspace file.
/// Then, in the Project Navigator, open the Info.plist file under the Runner
/// project’s Runner folder.
///
/// Next, select the Information Property List item, select Add Item from the
/// Editor menu, then select Localizations from the pop-up menu.
///
/// Select and expand the newly-created Localizations item then, for each
/// locale your application supports, add a new item and select the locale
/// you wish to add from the pop-up menu in the Value field. This list should
/// be consistent with the languages listed in the AppLocalizations.supportedLocales
/// property.
abstract class AppLocalizations {
  AppLocalizations(String locale)
    : localeName = intl.Intl.canonicalizedLocale(locale.toString());

  final String localeName;

  static AppLocalizations? of(BuildContext context) {
    return Localizations.of<AppLocalizations>(context, AppLocalizations);
  }

  static const LocalizationsDelegate<AppLocalizations> delegate =
      _AppLocalizationsDelegate();

  /// A list of this localizations delegate along with the default localizations
  /// delegates.
  ///
  /// Returns a list of localizations delegates containing this delegate along with
  /// GlobalMaterialLocalizations.delegate, GlobalCupertinoLocalizations.delegate,
  /// and GlobalWidgetsLocalizations.delegate.
  ///
  /// Additional delegates can be added by appending to this list in
  /// MaterialApp. This list does not have to be used at all if a custom list
  /// of delegates is preferred or required.
  static const List<LocalizationsDelegate<dynamic>> localizationsDelegates =
      <LocalizationsDelegate<dynamic>>[
        delegate,
        GlobalMaterialLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
      ];

  /// A list of this localizations delegate's supported locales.
  static const List<Locale> supportedLocales = <Locale>[
    Locale('en'),
    Locale('es'),
  ];

  /// Application name
  ///
  /// In en, this message translates to:
  /// **'Skalio'**
  String get appName;

  /// Generic error shown for unknown failures
  ///
  /// In en, this message translates to:
  /// **'Something went wrong. Please try again.'**
  String get errorGeneric;

  /// Shown when the device is offline
  ///
  /// In en, this message translates to:
  /// **'No internet connection. Please check your network.'**
  String get errorNetwork;

  /// Shown when authentication fails
  ///
  /// In en, this message translates to:
  /// **'Sign-in failed. Please try again.'**
  String get errorAuth;

  /// Shown when a Firestore write fails
  ///
  /// In en, this message translates to:
  /// **'Could not save your data. Please try again.'**
  String get errorStorage;

  /// Shown when no internet connection on launch
  ///
  /// In en, this message translates to:
  /// **'You\'re offline. Your data is safe.'**
  String get errorOffline;

  /// Shown when a Firestore write fails for a weight entry
  ///
  /// In en, this message translates to:
  /// **'Couldn\'t save your entry. Please try again.'**
  String get errorWriteFailed;

  /// Shown when a Firestore read fails
  ///
  /// In en, this message translates to:
  /// **'Couldn\'t load your data. Pull down to refresh.'**
  String get errorReadFailed;

  /// Shown when Health Connect is not available
  ///
  /// In en, this message translates to:
  /// **'Health Connect isn\'t available on this device.'**
  String get errorHealthConnectUnavailable;

  /// Shown when an in-app purchase fails
  ///
  /// In en, this message translates to:
  /// **'Purchase couldn\'t be completed. Please try again.'**
  String get errorIapFailed;

  /// Shown when a CSV import file cannot be parsed
  ///
  /// In en, this message translates to:
  /// **'We couldn\'t read this file. Make sure it\'s a CSV with date and weight columns.'**
  String get errorCsvImportFailed;

  /// Generic continue action button label
  ///
  /// In en, this message translates to:
  /// **'Continue'**
  String get actionContinue;

  /// Generic save action button label
  ///
  /// In en, this message translates to:
  /// **'Save'**
  String get actionSave;

  /// Generic cancel action button label
  ///
  /// In en, this message translates to:
  /// **'Cancel'**
  String get actionCancel;

  /// Generic skip action button label
  ///
  /// In en, this message translates to:
  /// **'Skip for now'**
  String get actionSkip;

  /// Generic retry action button label
  ///
  /// In en, this message translates to:
  /// **'Try again'**
  String get actionRetry;

  /// Label for the raw scale weight value
  ///
  /// In en, this message translates to:
  /// **'Scale weight'**
  String get scaleWeightLabel;

  /// Label for the user's goal weight
  ///
  /// In en, this message translates to:
  /// **'Goal weight'**
  String get goalWeightLabel;

  /// Label for the current 7-day rolling period
  ///
  /// In en, this message translates to:
  /// **'This week'**
  String get thisWeekLabel;

  /// Delta comparison label when previous period is last week
  ///
  /// In en, this message translates to:
  /// **'vs last week'**
  String get deltaVsLastWeek;

  /// Delta comparison label when previous period is n weeks ago
  ///
  /// In en, this message translates to:
  /// **'vs {count} weeks ago'**
  String deltaVsWeeksAgo(int count);

  /// Shown when no prior comparison period exists within 8 weeks
  ///
  /// In en, this message translates to:
  /// **'Not enough history to compare yet'**
  String get deltaNoHistory;

  /// Shown in delta row when no entries exist in the current 7-day period
  ///
  /// In en, this message translates to:
  /// **'Log your weight to see progress'**
  String get deltaNoEntries;

  /// Shown in delta row when fewer than 5 total entries exist
  ///
  /// In en, this message translates to:
  /// **'Weekly comparison coming after a few more days'**
  String get deltaComingSoon;

  /// Short welcome back label
  ///
  /// In en, this message translates to:
  /// **'Welcome back'**
  String get welcomeBack;

  /// Dashboard welcome back banner after 14+ days absence
  ///
  /// In en, this message translates to:
  /// **'Welcome back. Your trend is ready when you are.'**
  String get welcomeBackMessage;

  /// Muted note below trend weight after 30+ days absence
  ///
  /// In en, this message translates to:
  /// **'Trend reflects your last logged data. Log today to continue.'**
  String get welcomeBackLongAbsenceNote;

  /// Short encouragement label to keep logging
  ///
  /// In en, this message translates to:
  /// **'Keep logging'**
  String get keepLogging;

  /// CTA label to start weight tracking
  ///
  /// In en, this message translates to:
  /// **'Start tracking'**
  String get startTracking;

  /// Trend weight label when fewer than 5 entries exist (2–4 entries)
  ///
  /// In en, this message translates to:
  /// **'Early trend'**
  String get dashboardEarlyTrendLabel;

  /// Muted subtext shown below trend weight when fewer than 5 entries
  ///
  /// In en, this message translates to:
  /// **'Keep logging — your trend gets more accurate each day.'**
  String get dashboardEarlyTrendSubtext;

  /// Shown when 5+ entries exist but no prior comparison period found
  ///
  /// In en, this message translates to:
  /// **'Weekly comparison coming soon.'**
  String get dashboardNoComparisonYet;

  /// Label for the first logged weight entry when only 1 entry exists
  ///
  /// In en, this message translates to:
  /// **'Starting weight'**
  String get startingWeightLabel;

  /// Label for trend weight when only 1 entry exists
  ///
  /// In en, this message translates to:
  /// **'Trend pending'**
  String get trendPendingLabel;

  /// Google sign-in button label
  ///
  /// In en, this message translates to:
  /// **'Continue with Google'**
  String get signInWithGoogle;

  /// Welcome screen headline
  ///
  /// In en, this message translates to:
  /// **'Meet your trend weight'**
  String get onboardingWelcomeTitle;

  /// Welcome screen body copy
  ///
  /// In en, this message translates to:
  /// **'Daily weigh-ins are noisy. Skalio shows you the real signal — your smoothed trend weight.'**
  String get onboardingWelcomeBody;

  /// Goal selection label
  ///
  /// In en, this message translates to:
  /// **'My goal is to'**
  String get onboardingGoalLabel;

  /// Goal option: losing weight
  ///
  /// In en, this message translates to:
  /// **'Lose weight'**
  String get goalLose;

  /// Goal option: gaining weight
  ///
  /// In en, this message translates to:
  /// **'Gain weight'**
  String get goalGain;

  /// Goal option: maintaining weight
  ///
  /// In en, this message translates to:
  /// **'Maintain weight'**
  String get goalMaintain;

  /// Metric unit label
  ///
  /// In en, this message translates to:
  /// **'kg'**
  String get unitMetric;

  /// Imperial unit label
  ///
  /// In en, this message translates to:
  /// **'lbs'**
  String get unitImperial;

  /// Dashboard trend weight section label
  ///
  /// In en, this message translates to:
  /// **'Trend weight'**
  String get dashboardTrendLabel;

  /// Dashboard raw weight section label
  ///
  /// In en, this message translates to:
  /// **'Today'**
  String get dashboardRawLabel;

  /// FAB label on dashboard
  ///
  /// In en, this message translates to:
  /// **'Log weight'**
  String get logWeightButton;

  /// Log confirmation headline
  ///
  /// In en, this message translates to:
  /// **'Logged!'**
  String get logConfirmationTitle;

  /// Settings screen title
  ///
  /// In en, this message translates to:
  /// **'Settings'**
  String get settingsTitle;

  /// Account settings section header
  ///
  /// In en, this message translates to:
  /// **'Account'**
  String get settingsAccountSection;

  /// Data settings section header
  ///
  /// In en, this message translates to:
  /// **'Data'**
  String get settingsDataSection;

  /// Sign out button label
  ///
  /// In en, this message translates to:
  /// **'Sign out'**
  String get signOut;

  /// Tip jar screen title
  ///
  /// In en, this message translates to:
  /// **'Support Skalio'**
  String get tipJarTitle;

  /// Tip confirmation headline
  ///
  /// In en, this message translates to:
  /// **'Thank you!'**
  String get tipConfirmationTitle;

  /// Pro badge label
  ///
  /// In en, this message translates to:
  /// **'Pro'**
  String get proLabel;

  /// Dashboard empty state title
  ///
  /// In en, this message translates to:
  /// **'Your trend starts here'**
  String get emptyStateDashboardTitle;

  /// Dashboard empty state subtitle
  ///
  /// In en, this message translates to:
  /// **'Log your weight each morning. Your trend appears after a few days.'**
  String get emptyStateDashboardSubtitle;

  /// Dashboard empty state CTA button label
  ///
  /// In en, this message translates to:
  /// **'Log today\'s weight'**
  String get emptyStateDashboardAction;

  /// Logbook empty state title
  ///
  /// In en, this message translates to:
  /// **'No entries yet'**
  String get emptyStateLogbookTitle;

  /// Logbook empty state subtitle
  ///
  /// In en, this message translates to:
  /// **'Your weight history will appear here.'**
  String get emptyStateLogbookSubtitle;

  /// Logbook empty state CTA button label
  ///
  /// In en, this message translates to:
  /// **'Log weight'**
  String get emptyStateLogbookAction;

  /// Graph empty state title
  ///
  /// In en, this message translates to:
  /// **'Not enough data yet'**
  String get emptyStateGraphTitle;

  /// Graph empty state subtitle
  ///
  /// In en, this message translates to:
  /// **'Log at least 3–5 days to see your trend.'**
  String get emptyStateGraphSubtitle;

  /// Chart tooltip trend weight line
  ///
  /// In en, this message translates to:
  /// **'Trend: {weight}'**
  String chartTooltipTrend(String weight);

  /// Chart tooltip scale weight line (shown only when an entry exists for that date)
  ///
  /// In en, this message translates to:
  /// **'Scale: {weight}'**
  String chartTooltipScale(String weight);

  /// Chart range selector: 30 days
  ///
  /// In en, this message translates to:
  /// **'1M'**
  String get chartRange1M;

  /// Chart range selector: 90 days (Pro)
  ///
  /// In en, this message translates to:
  /// **'3M'**
  String get chartRange3M;

  /// Chart range selector: all data (Pro)
  ///
  /// In en, this message translates to:
  /// **'All'**
  String get chartRangeAll;

  /// Daily reminder notification body text
  ///
  /// In en, this message translates to:
  /// **'Time to weigh in. Your trend is waiting.'**
  String get notificationReminderBody;

  /// Warning shown in notification settings about force-close behaviour
  ///
  /// In en, this message translates to:
  /// **'Notifications may not work if the app is force-closed.'**
  String get notificationsForceCloseWarning;

  /// Non-blocking banner on data settings when Health Connect permission is revoked
  ///
  /// In en, this message translates to:
  /// **'Health Connect disconnected. Tap to reconnect.'**
  String get healthConnectDisconnectedBanner;

  /// Account deletion confirmation bottom sheet title
  ///
  /// In en, this message translates to:
  /// **'Delete account?'**
  String get deleteAccountTitle;

  /// Account deletion confirmation body text with entry count
  ///
  /// In en, this message translates to:
  /// **'This permanently deletes your account and all {count} weight entries. This cannot be undone.'**
  String deleteAccountConfirmBody(int count);

  /// Link in account deletion confirmation to export data
  ///
  /// In en, this message translates to:
  /// **'Export your data first'**
  String get deleteAccountExportFirst;

  /// The word the user must type to confirm account deletion
  ///
  /// In en, this message translates to:
  /// **'DELETE'**
  String get deleteAccountTypeToConfirm;

  /// CSV import unit detection confirmation
  ///
  /// In en, this message translates to:
  /// **'We detected these values as {unit}. Is that correct?'**
  String importDetectedUnit(String unit);

  /// CSV import duplicate entries prompt
  ///
  /// In en, this message translates to:
  /// **'{count} entries already exist for these dates. Keep existing or replace?'**
  String importDuplicatesFound(int count);

  /// Shown when a CSV import file exceeds the 3,650-entry limit
  ///
  /// In en, this message translates to:
  /// **'This file has too many entries. Please split it into files of 3,650 entries or fewer.'**
  String get importLimitExceeded;
}

class _AppLocalizationsDelegate
    extends LocalizationsDelegate<AppLocalizations> {
  const _AppLocalizationsDelegate();

  @override
  Future<AppLocalizations> load(Locale locale) {
    return SynchronousFuture<AppLocalizations>(lookupAppLocalizations(locale));
  }

  @override
  bool isSupported(Locale locale) =>
      <String>['en', 'es'].contains(locale.languageCode);

  @override
  bool shouldReload(_AppLocalizationsDelegate old) => false;
}

AppLocalizations lookupAppLocalizations(Locale locale) {
  // Lookup logic when only language code is specified.
  switch (locale.languageCode) {
    case 'en':
      return AppLocalizationsEn();
    case 'es':
      return AppLocalizationsEs();
  }

  throw FlutterError(
    'AppLocalizations.delegate failed to load unsupported locale "$locale". This is likely '
    'an issue with the localizations generation tool. Please file an issue '
    'on GitHub with a reproducible sample app and the gen-l10n configuration '
    'that was used.',
  );
}
