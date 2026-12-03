# CLAUDE.md — Skalio

Android-first weight trend tracking app. Shows exponential moving average (EMA)
of weight instead of raw daily values. Firebase only — no custom backend. MVP stage.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Mobile | Flutter (latest stable) |
| Language | Dart (latest stable) |
| Auth | Firebase Auth + Google Sign-In |
| App protection | Firebase App Check + Play Integrity |
| Database | Cloud Firestore |
| State | Riverpod (with code generation) |
| Navigation | go_router |
| Charts | fl_chart |
| IAP | in_app_purchase |
| Health | health (Health Connect) |
| i18n | flutter_localizations + intl |
| Linting | very_good_analysis |
| Data classes | freezed + freezed_annotation |
| Serialization | json_serializable + json_annotation |
| Local prefs | shared_preferences |
| Animations | flutter_animate |

---

## Project Structure

Feature-first. Each feature: data / domain / presentation layers.

```
lib/
├── main.dart
├── app.dart
├── firebase_options.dart
├── core/
│   ├── constants/
│   │   ├── app_constants.dart
│   │   └── firestore_constants.dart
│   ├── errors/
│   │   ├── app_exception.dart
│   │   └── failure.dart
│   ├── extensions/
│   │   ├── datetime_extensions.dart
│   │   └── double_extensions.dart
│   ├── providers/
│   │   └── firebase_providers.dart
│   ├── router/
│   │   └── app_router.dart
│   ├── theme/
│   │   ├── app_theme.dart
│   │   ├── app_colors.dart
│   │   └── app_typography.dart
│   └── utils/
│       ├── ema_calculator.dart
│       └── weight_converter.dart
├── features/
│   ├── auth/
│   │   ├── data/auth_repository.dart
│   │   ├── domain/auth_state.dart
│   │   └── presentation/
│   │       ├── providers/auth_providers.dart
│   │       └── screens/sign_in_screen.dart
│   ├── onboarding/
│   │   └── presentation/
│   │       ├── providers/onboarding_providers.dart
│   │       └── screens/
│   │           ├── welcome_screen.dart
│   │           ├── goal_unit_screen.dart
│   │           ├── first_weight_screen.dart
│   │           ├── goal_weight_screen.dart
│   │           └── pro_awareness_screen.dart
│   ├── dashboard/
│   │   └── presentation/
│   │       ├── providers/dashboard_providers.dart
│   │       └── screens/dashboard_screen.dart
│   ├── log_weight/
│   │   └── presentation/
│   │       └── screens/
│   │           ├── log_weight_screen.dart
│   │           └── log_confirmation_screen.dart
│   ├── history/
│   │   └── presentation/
│   │       └── screens/
│   │           ├── graph_screen.dart
│   │           └── logbook_screen.dart
│   ├── entry_edit/
│   │   └── presentation/screens/edit_entry_screen.dart
│   ├── settings/
│   │   └── presentation/screens/
│   │       ├── settings_screen.dart
│   │       ├── data_screen.dart
│   │       └── account_screen.dart
│   └── tip_jar/
│       └── presentation/screens/
│           ├── tip_jar_screen.dart
│           └── tip_confirmation_screen.dart
└── shared/
    ├── widgets/
    │   ├── weight_picker.dart
    │   ├── trend_chart.dart
    │   ├── pro_badge.dart
    │   └── empty_state.dart
    └── models/
        ├── user_profile.dart
        ├── weight_entry.dart
        ├── subscription.dart
        └── preferences.dart
```

---

## Data Models

Always store weight in kg. Convert for display in UI only. Never store lbs.

```dart
@freezed
class WeightEntry with _$WeightEntry {
  const factory WeightEntry({
    required String id,
    required double weightKg,
    required DateTime loggedAt,  // UTC always
    String? note,
  }) = _WeightEntry;
}

@freezed
class UserProfile with _$UserProfile {
  const factory UserProfile({
    required String uid,
    required String email,
    required DateTime createdAt,
    required Preferences preferences,
    required Subscription subscription,
    required bool notifyOnProLaunch,
  }) = _UserProfile;
}

@freezed
class Preferences with _$Preferences {
  const factory Preferences({
    @Default(UnitSystem.metric) UnitSystem unitSystem,
    @Default(WeightGoal.lose) WeightGoal goal,
    double? targetWeightKg,
    @Default(true) bool notificationsEnabled,
    @Default(AppTheme.system) AppTheme theme,
  }) = _Preferences;
}

@freezed
class Subscription with _$Subscription {
  const factory Subscription({
    @Default(SubscriptionTier.free) SubscriptionTier tier,
    @Default(SubscriptionSource.none) SubscriptionSource source,
    DateTime? expiresAt,
  }) = _Subscription;
}

enum UnitSystem { metric, imperial }
enum WeightGoal { lose, gain, maintain }
enum AppTheme { light, dark, system }
enum SubscriptionTier { free, pro }
enum SubscriptionSource { none, iap, tipjar }
```

---

## Firestore Structure

```
users/{uid}/
  email: string
  createdAt: timestamp
  preferences/ (subcollection, doc: "prefs")
    unitSystem, goal, targetWeightKg, notificationsEnabled, theme, notifyOnProLaunch
  subscription/ (subcollection, doc: "sub")
    tier, source, expiresAt

measurements/{measurementId}/
  weightKg: number
  loggedAt: timestamp
  note: string | null
  uid: string
```

- All collection/field names via `FirestoreConstants` — never hardcoded strings
- Always use `FieldValue.serverTimestamp()` — never `DateTime.now()` for writes
- Always use `withConverter` for type-safe reads/writes
- Never read Firestore without a `uid` filter

---

## Core Business Logic

### EMA Calculator
All EMA logic in `core/utils/ema_calculator.dart` — pure functions only.

```dart
abstract class EmaCalculator {
  static const double defaultAlpha = 0.1;

  static List<double> compute(
    List<double> weights, {
    double alpha = defaultAlpha,
  }) {
    if (weights.isEmpty) return [];
    final result = <double>[];
    var ema = weights.first;
    for (final weight in weights) {
      ema = alpha * weight + (1 - alpha) * ema;
      result.add(ema);
    }
    return result;
  }
}
```

### Weight Converter
All conversion in `core/utils/weight_converter.dart` — pure functions only.

```dart
abstract class WeightConverter {
  static const double kgToLbsFactor = 2.20462;
  static double kgToLbs(double kg) => kg * kgToLbsFactor;
  static double lbsToKg(double lbs) => lbs / kgToLbsFactor;
  static double toDisplayUnit(double kg, UnitSystem unit) =>
      unit == UnitSystem.imperial ? kgToLbs(kg) : kg;
  static double toStorageKg(double value, UnitSystem unit) =>
      unit == UnitSystem.imperial ? lbsToKg(value) : value;
}
```

---

## Error Handling

Never expose technical errors to users. All errors map to friendly strings in ARB files.

```dart
sealed class AppException { const AppException(); }
class NetworkException extends AppException { const NetworkException(); }
class AuthException extends AppException { const AuthException(); }
class StorageException extends AppException { const StorageException(); }
class PermissionException extends AppException { const PermissionException(); }
class UnknownException extends AppException { const UnknownException(); }
```

- Repositories catch all exceptions and re-throw as typed `AppException`
- `AsyncValue.error` states must map to user-friendly strings before rendering
- Never show exception class names, error codes, or stack traces to users

---

## Initialisation Order

App Check must activate before any Firebase service:

```dart
void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp(options: DefaultFirebaseOptions.currentPlatform);
  await FirebaseAppCheck.instance.activate(
    androidProvider: kDebugMode
        ? AndroidProvider.debug
        : AndroidProvider.playIntegrity,
  );
  runApp(const ProviderScope(child: SkAlioApp()));
}
```

---

## Security

- Firestore rules in `/firestore.rules` at repo root
- Deploy with: `firebase deploy --only firestore:rules`
- Rules require both `request.auth != null` AND `request.app != null`
- Never log weight or email in production — use `kDebugMode` guards
- Never store auth tokens manually — Firebase Auth handles this
- `firebase_options.dart` is safe to commit — not a secret key
- Never ship `AndroidProvider.debug` — `kDebugMode` ternary handles this

---

## State Management

Use `@riverpod` code generation. No manual `Provider()` declarations.

- Repository providers: `authRepositoryProvider`
- Stream providers: `measurementsStreamProvider`
- Future providers: `userProfileProvider`
- Notifier providers: `onboardingNotifierProvider`
- Providers never contain UI logic
- Widgets never contain business logic
- Repositories never import Flutter widgets

---

## Rules

**Dart/Flutter:**
- No `dynamic`. No ambiguous `var`.
- `const` constructors everywhere possible
- All public APIs have `///` dartdoc comments
- All `async` functions handle errors — no unhandled futures
- All `Stream` subscriptions cancelled on dispose
- No widget file exceeds 300 lines — extract widgets
- Every screen is `ConsumerWidget` or `ConsumerStatefulWidget`
- No business logic in `build()` methods
- Extract to `shared/widgets/` when used in 2+ places
- Use `SliverList` for logbook — never `ListView` for long lists
- Always check `mounted` before using `BuildContext` after `await`
- Never call `setState` after `dispose`
- Never use `print()` — use `debugPrint()` with `kDebugMode` guard
- Do not commit `*.g.dart` or `*.freezed.dart` — generated files

**Weight/Data:**
- Never inline EMA — always use `EmaCalculator`
- Never inline weight conversion — always use `WeightConverter`
- Always `toUtc()` before storage, `toLocal()` for display
- Decimal separator: always `NumberFormat` from `intl` — never hardcode `.` or `,`
- Weight picker limits: kg 30–300, lbs 66–660

**Architecture:**
- Never call Firestore directly from providers — go through repositories
- Never hardcode colors — use `AppColors` tokens
- Never hardcode strings in widgets — use l10n ARB keys
- `WeightPicker` is shared — never reimplement inline
- All edge case behaviour defined in `docs/edge-cases.md` — consult before
  implementing dashboard, chart, delta, or data handling logic

---

## Animations

- Scroll picker: `ListWheelScrollView` with custom physics
- Number count-up: `flutter_animate` with custom tween
- Page transitions: `SlideTransition`, 300ms, easeInOut
- Confirmation screen: `flutter_animate`
- Never use raw `AnimationController` if `flutter_animate` can do it

---

## i18n

- All strings in `lib/l10n/app_en.arb` and `lib/l10n/app_es.arb`
- Never hardcode user-facing strings in widgets
- Dates: `DateFormat` from `intl`
- Numbers: `NumberFormat` from `intl`
- Supported: English, Spanish. Fallback: English.

---

## Testing

- `EmaCalculator` and `WeightConverter`: 100% coverage required
- Repository tests: mocked Firestore — never real Firebase
- Widget tests: `ProviderScope` overrides — never real providers
- Use `mocktail` for mocking
- Test file mirrors source path exactly

---

## Design References

- Color/typography/spacing tokens: `docs/design-system.html` — read before any UI
- Screen designs: `docs/screens/` — PNG for layout, JSX/HTML for values
- Screen-to-file mapping: `docs/design-files-reference.md`
- UX and animation behaviour: `docs/screen-brief.md`
- Edge cases and business logic: `docs/edge-cases.md`

---

## Dependencies

```yaml
dependencies:
  flutter:
    sdk: flutter
  flutter_localizations:
    sdk: flutter
  firebase_core: latest
  firebase_auth: latest
  firebase_app_check: latest
  cloud_firestore: latest
  google_sign_in: latest
  flutter_riverpod: latest
  riverpod_annotation: latest
  go_router: latest
  fl_chart: latest
  in_app_purchase: latest
  health: latest
  freezed_annotation: latest
  json_annotation: latest
  shared_preferences: latest
  intl: latest
  flutter_animate: latest

dev_dependencies:
  flutter_test:
    sdk: flutter
  build_runner: latest
  freezed: latest
  json_serializable: latest
  riverpod_generator: latest
  very_good_analysis: latest
  mocktail: latest
```
