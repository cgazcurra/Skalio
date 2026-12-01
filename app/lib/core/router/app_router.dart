import 'package:go_router/go_router.dart';
import 'package:riverpod_annotation/riverpod_annotation.dart';
import 'package:skalio/features/auth/presentation/screens/sign_in_screen.dart';
import 'package:skalio/features/dashboard/presentation/screens/dashboard_screen.dart';
import 'package:skalio/features/entry_edit/presentation/screens/edit_entry_screen.dart';
import 'package:skalio/features/history/presentation/screens/graph_screen.dart';
import 'package:skalio/features/history/presentation/screens/logbook_screen.dart';
import 'package:skalio/features/log_weight/presentation/screens/log_confirmation_screen.dart';
import 'package:skalio/features/log_weight/presentation/screens/log_weight_screen.dart';
import 'package:skalio/features/onboarding/presentation/screens/first_weight_screen.dart';
import 'package:skalio/features/onboarding/presentation/screens/goal_unit_screen.dart';
import 'package:skalio/features/onboarding/presentation/screens/goal_weight_screen.dart';
import 'package:skalio/features/onboarding/presentation/screens/pro_awareness_screen.dart';
import 'package:skalio/features/onboarding/presentation/screens/welcome_screen.dart';
import 'package:skalio/features/settings/presentation/screens/account_screen.dart';
import 'package:skalio/features/settings/presentation/screens/data_screen.dart';
import 'package:skalio/features/settings/presentation/screens/settings_screen.dart';
import 'package:skalio/features/tip_jar/presentation/screens/tip_confirmation_screen.dart';
import 'package:skalio/features/tip_jar/presentation/screens/tip_jar_screen.dart';

part 'app_router.g.dart';

/// Named route paths.
abstract class AppRoutes {
  /// Route path for the sign-in screen.
  static const String signIn = '/sign-in';

  /// Route path for the welcome onboarding screen.
  static const String welcome = '/welcome';

  /// Route path for the goal and unit selection screen.
  static const String goalUnit = '/onboarding/goal-unit';

  /// Route path for the first weight entry screen.
  static const String firstWeight = '/onboarding/first-weight';

  /// Route path for the goal weight screen.
  static const String goalWeight = '/onboarding/goal-weight';

  /// Route path for the pro feature awareness screen.
  static const String proAwareness = '/onboarding/pro-awareness';

  /// Route path for the main dashboard screen.
  static const String dashboard = '/';

  /// Route path for the log weight screen.
  static const String logWeight = '/log-weight';

  /// Route path for the log weight confirmation screen.
  static const String logConfirmation = '/log-weight/confirmation';

  /// Route path for the trend graph screen.
  static const String graph = '/history/graph';

  /// Route path for the logbook list screen.
  static const String logbook = '/history/logbook';

  /// Route path for editing a specific entry by ID.
  static const String editEntry = '/entry/:id/edit';

  /// Route path for the settings screen.
  static const String settings = '/settings';

  /// Route path for the data management settings screen.
  static const String dataSettings = '/settings/data';

  /// Route path for the account settings screen.
  static const String accountSettings = '/settings/account';

  /// Route path for the tip jar screen.
  static const String tipJar = '/tip-jar';

  /// Route path for the tip confirmation screen.
  static const String tipConfirmation = '/tip-jar/confirmation';
}

/// Provides the configured [GoRouter] instance.
@riverpod
GoRouter appRouter(Ref ref) {
  return GoRouter(
    initialLocation: AppRoutes.dashboard,
    routes: [
      GoRoute(
        path: AppRoutes.signIn,
        builder: (context, state) => const SignInScreen(),
      ),
      GoRoute(
        path: AppRoutes.welcome,
        builder: (context, state) => const WelcomeScreen(),
      ),
      GoRoute(
        path: AppRoutes.goalUnit,
        builder: (context, state) => const GoalUnitScreen(),
      ),
      GoRoute(
        path: AppRoutes.firstWeight,
        builder: (context, state) => const FirstWeightScreen(),
      ),
      GoRoute(
        path: AppRoutes.goalWeight,
        builder: (context, state) => const GoalWeightScreen(),
      ),
      GoRoute(
        path: AppRoutes.proAwareness,
        builder: (context, state) => const ProAwarenessScreen(),
      ),
      GoRoute(
        path: AppRoutes.dashboard,
        builder: (context, state) => const DashboardScreen(),
      ),
      GoRoute(
        path: AppRoutes.logWeight,
        builder: (context, state) => const LogWeightScreen(),
      ),
      GoRoute(
        path: AppRoutes.logConfirmation,
        builder: (context, state) => const LogConfirmationScreen(),
      ),
      GoRoute(
        path: AppRoutes.graph,
        builder: (context, state) => const GraphScreen(),
      ),
      GoRoute(
        path: AppRoutes.logbook,
        builder: (context, state) => const LogbookScreen(),
      ),
      GoRoute(
        path: AppRoutes.editEntry,
        builder: (context, state) => EditEntryScreen(
          entryId: state.pathParameters['id']!,
        ),
      ),
      GoRoute(
        path: AppRoutes.settings,
        builder: (context, state) => const SettingsScreen(),
      ),
      GoRoute(
        path: AppRoutes.dataSettings,
        builder: (context, state) => const DataScreen(),
      ),
      GoRoute(
        path: AppRoutes.accountSettings,
        builder: (context, state) => const AccountScreen(),
      ),
      GoRoute(
        path: AppRoutes.tipJar,
        builder: (context, state) => const TipJarScreen(),
      ),
      GoRoute(
        path: AppRoutes.tipConfirmation,
        builder: (context, state) => const TipConfirmationScreen(),
      ),
    ],
  );
}
