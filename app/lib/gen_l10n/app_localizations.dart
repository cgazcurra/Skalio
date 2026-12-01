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
