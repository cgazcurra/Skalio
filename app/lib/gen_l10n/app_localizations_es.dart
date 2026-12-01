// ignore: unused_import
import 'package:intl/intl.dart' as intl;
import 'app_localizations.dart';

// ignore_for_file: type=lint

/// The translations for Spanish Castilian (`es`).
class AppLocalizationsEs extends AppLocalizations {
  AppLocalizationsEs([String locale = 'es']) : super(locale);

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
}
