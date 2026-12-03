# Skalio — Complete Build & Release Guide

This document contains every Claude Code prompt and every manual step needed
to build, test, and release the Skalio MVP to the Google Play Store.

Run Claude Code from inside the `app/` directory so CLAUDE.md is always in scope.
Follow phases in order. Do not skip ahead.

---

## HOW TO USE THIS DOCUMENT

**Claude Code prompts** are in code blocks labelled `[CLAUDE CODE]`.
Run one at a time. Review the output before running the next.

**Manual steps** are labelled `[MANUAL]`.
These require you to take action outside of Claude Code.

**Verification steps** are labelled `[VERIFY]`.
Run these after each phase to confirm correctness before moving on.

**Rules for every Claude Code session:**
- Start Claude Code from inside the `app/` folder
- Start a new session for each phase — do not continue a session across phases
- If something goes wrong, start a fresh session and describe the problem
- Never approve code you do not understand

---

## PHASE 1 — Project Foundation

No Firebase needed yet. Pure structure and utilities.

---

### Step 1.1 — Scaffold Project Structure

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Scaffold the complete project structure as defined in CLAUDE.md.
This is structure only — create all folders and empty Dart files with
correct class names. No implementation logic yet.

Create:
- All folders and empty Dart files under lib/ exactly as defined in
  the Project Structure section of CLAUDE.md
- Each file must have the correct class name matching the filename
- Add correct imports to each file (no implementations)
- Do not create pubspec.yaml yet — that is the next step

Do NOT create:
- Any barrel files (index.dart, exports.dart, or any file whose sole
  purpose is re-exporting other files)
- Any files not listed in the Project Structure in CLAUDE.md
- Any folders not listed in the Project Structure in CLAUDE.md

After completing, list every file and folder created.
```

---

### Step 1.2 — pubspec.yaml and Analysis Options

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Create two files:

1. pubspec.yaml with:
   - App name: skalio
   - Package: com.cristian.skalio (adjust if different)
   - All dependencies listed in the Dependencies section of CLAUDE.md
     using latest stable versions (not the word "latest" — look up
     current versions and use real version numbers e.g. ^3.2.1)
   - flutter_localizations and intl configured for l10n
   - Assets folder declared: assets/

2. analysis_options.yaml configured for very_good_analysis

Do NOT:
- Add any packages not listed in the Dependencies section of CLAUDE.md
- Use the word "latest" as a version — use real version numbers
- Add any linting rule overrides to analysis_options.yaml

After creating both files, confirm every dependency from CLAUDE.md
is present with a real version number.
```

---

### Step 1.3 — Core Utilities

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Implement two utility classes with full unit tests.

1. lib/core/utils/ema_calculator.dart
   - Implement EmaCalculator exactly as defined in CLAUDE.md
   - Alpha = 0.1 as default constant in app_constants.dart

2. lib/core/utils/weight_converter.dart
   - Implement WeightConverter exactly as defined in CLAUDE.md

Do NOT:
- Create a shared utils.dart or utils/index.dart barrel file
- Put both classes in the same file
- Import any packages not already in pubspec.yaml

3. test/core/utils/ema_calculator_test.dart
   - 100% coverage required
   - Test: empty list returns empty
   - Test: single entry returns that entry as EMA
   - Test: known sequence produces correct EMA values
   - Test: custom alpha value works correctly

4. test/core/utils/weight_converter_test.dart
   - 100% coverage required
   - Test: kg to lbs and back
   - Test: toDisplayUnit for both UnitSystem values
   - Test: toStorageKg for both UnitSystem values
   - Test: boundary values (30kg, 300kg, 66lbs, 660lbs)

Run flutter test after implementing. All tests must pass.
Report test results.
```

---

### Step 1.4 — Shared Models

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Implement all freezed data models exactly as defined in the
Data Models section of CLAUDE.md.

Files to implement:
- lib/shared/models/weight_entry.dart
- lib/shared/models/preferences.dart
- lib/shared/models/subscription.dart
- lib/shared/models/user_profile.dart

Include all enums in their respective files:
- UnitSystem, WeightGoal, AppTheme in preferences.dart
- SubscriptionTier, SubscriptionSource in subscription.dart

Do NOT:
- Create a separate enums.dart file
- Create a models/index.dart or any barrel/export file
- Put enums in any file other than their designated model file above
- Create any additional files beyond the four listed

After implementing, run:
dart run build_runner build --delete-conflicting-outputs

Confirm all generated files (*.freezed.dart, *.g.dart) were created
without errors. Confirm no enums.dart file exists anywhere.
```

---

### Step 1.5 — Error Handling

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Implement the error handling layer.

1. lib/core/errors/app_exception.dart
   - Sealed AppException class with all subtypes defined in CLAUDE.md

2. lib/core/errors/failure.dart
   - A Result type using freezed:
     @freezed
     class Result<T> with _$Result<T> {
       const factory Result.success(T data) = Success<T>;
       const factory Result.failure(AppException exception) = Failure<T>;
     }

Do NOT:
- Add dartz, fpdart, or any functional programming package
- Create a either.dart or result.dart separate from failure.dart
- Put AppException and Result in the same file
- Create any additional error files beyond the two listed

3. test/core/errors/app_exception_test.dart
   - Test that each AppException subtype can be instantiated
   - Test that sealed class pattern matching works correctly

Run flutter test. All tests must pass.
```

---

### Step 1.6 — Theme System

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Implement the complete theme system.

1. lib/core/theme/app_colors.dart
   Read docs/design-system.html first to extract exact color values.
   Implement AppColors with all tokens:
   - Dark theme: background, surface, surfaceHigh
   - Light theme: background, surface, surfaceHigh
   - Text: primary, secondary, muted (both themes)
   - Accent: accentStart (#818CF8), accentEnd (#A78BFA)
   - Semantic: success (#4ADE80), error (#F87171)
   - Border/divider colors

2. lib/core/theme/app_typography.dart
   Read docs/design-system.html for font specifications.
   Implement AppTypography with:
   - DM Sans for UI text
   - DM Mono for numbers (with FontFeature.tabularFigures())
   - Scales: display, headline, title, body, label, caption

3. lib/core/theme/app_theme.dart
   - darkTheme using AppColors dark tokens
   - lightTheme using AppColors light tokens
   - Both using AppTypography

No tests needed for theme — visual verification only.

Do NOT:
- Hardcode any hex color values outside of app_colors.dart
- Use Theme.of(context).colorScheme — use ColorScheme.of(context) instead
- Use Theme.of(context).textTheme — use AppTypography directly
- Create a theme/index.dart barrel file
- Add google_fonts package — DM Sans and DM Mono must be bundled as
  asset fonts in assets/fonts/ and declared in pubspec.yaml

After implementing, confirm no hardcoded hex values exist anywhere
except in app_colors.dart.
```

---

### Step 1.7 — Constants and Extensions

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Implement constants and extensions.

1. lib/core/constants/app_constants.dart
   - emaAlpha = 0.1
   - weightMinKg = 30.0
   - weightMaxKg = 300.0
   - weightMinLbs = 66.0
   - weightMaxLbs = 660.0
   - emaMinEntriesForDisplay = 5
   - deltaLookbackMaxWeeks = 8
   - gapThresholdDays = 3
   - welcomeBackThresholdDays = 14

2. lib/core/constants/firestore_constants.dart
   - Collection names: users, measurements
   - Document names: prefs, sub
   - All field names as string constants

3. lib/core/extensions/datetime_extensions.dart
   - extension DateTimeExtensions on DateTime
   - toUtcTimestamp() — converts to UTC for Firestore
   - toLocalDisplay() — converts UTC to local for display
   - isSameDayAs(DateTime other) — ignores time component
   - daysSince(DateTime other) — returns int

4. lib/core/extensions/double_extensions.dart
   - extension DoubleExtensions on double
   - toWeightDisplay(UnitSystem unit) — formats with 1dp + unit label
   - roundToOneDecimal() — rounds to 1 decimal place

Write unit tests for all extension methods.
Run flutter test. All tests must pass.

Do NOT:
- Create a constants/index.dart or extensions/index.dart barrel file
- Put multiple extension types in the same file
- Put constants that belong in app_constants.dart into other files
- Create any additional files beyond the four listed above
```

---

### Step 1.8 — Router Setup

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Implement go_router configuration with stub routes for all screens.

lib/core/router/app_router.dart
   - Define all named routes as constants:
     /welcome, /goal-unit, /first-weight, /goal-weight,
     /sign-in, /pro-awareness, /dashboard, /log-weight,
     /log-confirmation, /graph, /logbook, /edit-entry,
     /settings, /data, /account, /tip-jar, /tip-confirmation
   - Each route points to a placeholder screen widget
     (a simple Scaffold with a Text showing the route name)
   - Initial route: /welcome
   - Add redirect logic placeholder (auth check — always proceed for now)

lib/app.dart
   - MaterialApp.router using the go_router instance
   - darkTheme and lightTheme from AppTheme
   - themeMode: ThemeMode.system
   - localizationsDelegates and supportedLocales configured

lib/main.dart
   - WidgetsFlutterBinding.ensureInitialized()
   - Firebase.initializeApp() — commented out (not set up yet)
   - FirebaseAppCheck.activate() — commented out (not set up yet)
   - runApp(ProviderScope(child: SkAlioApp()))

No tests needed for router at this stage.

Do NOT:
- Use Navigator.push, Navigator.pop, or Navigator.of(context) anywhere
  — all navigation must use go_router (context.go, context.push, context.pop)
- Create GoRouter as a global variable — it must be a Riverpod provider
- Create separate route constants files — all route paths defined in
  app_router.dart only
- Use named routes via Navigator — only go_router named routes

Run flutter run to confirm the app launches and shows the welcome placeholder.
Report what appears on screen.
```

---

`[VERIFY]` After Phase 1:
```bash
flutter analyze    # Must return zero issues
flutter test       # All tests must pass
flutter run        # App must launch and show welcome placeholder
```

---

## PHASE 2 — Shared Widgets

Build reusable widgets before any screens. Screens depend on these.

---

### Step 2.1 — WeightPicker Widget

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.
Read docs/screens/03-log-weight.png and docs/screens/03-log-weight.jsx
for visual reference.

Task: Implement the WeightPicker shared widget.

lib/shared/widgets/weight_picker.dart

This is the most important shared widget — used in onboarding and
daily logging. It must feel satisfying and tactile.

Specifications:
- Uses ListWheelScrollView for the drum/scroll picker feel
- Two columns: whole number | decimal (0-9)
- Unit label displayed inline after the decimal (not a third column)
- Selected row: full brightness, slightly larger font, highlighted
  background using AppColors accent with low opacity
- Adjacent rows: fade in opacity (0.5 one away, 0.2 two away)
- Numbers use AppTypography monospaced font with tabular figures
- Limits enforced by UnitSystem parameter:
  kg: whole number 30-300, decimal 0-9
  lbs: whole number 66-660, decimal 0-9
- Constructor parameters:
  - double initialValue
  - UnitSystem unitSystem
  - ValueChanged<double> onChanged
- Decimal separator follows device locale via NumberFormat from intl
- Widget must be const-constructible where possible

Do NOT:
- Use CupertinoPicker — use ListWheelScrollView
- Use DropdownButton or any Material dropdown widget
- Create separate widget files for each column
- Create a weight_picker_controller.dart — state lives inside the widget
- Use flutter_cupertino_date_picker or any third-party picker package

test/shared/widgets/weight_picker_test.dart
- Test: renders without error for kg
- Test: renders without error for lbs
- Test: onChanged callback fires with correct value
- Test: kg limits enforced (cannot scroll below 30 or above 300)
- Test: lbs limits enforced

Run flutter test. All tests must pass.
```

---

### Step 2.2 — EmptyState Widget

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.
Read docs/screens/00-empty-states.png for visual reference.

Task: Implement the EmptyState shared widget.

lib/shared/widgets/empty_state.dart

Specifications:
- Enum EmptyStateType { dashboard, logbook, graph }
- Constructor: EmptyState({ required EmptyStateType type })
- Each type shows different content:

  dashboard:
    - Abstract illustration: dotted trend line waiting to appear
    - Title: "Your trend starts here" (from l10n)
    - Subtitle: "Log your weight each morning. Your trend appears
      after a few days." (from l10n)
    - CTA button: "Log today's weight" — calls optional onAction callback

  logbook:
    - Illustration: faded placeholder list rows
    - Title: "No entries yet" (from l10n)
    - Subtitle: "Your weight history will appear here." (from l10n)
    - CTA button: "Log weight" — calls optional onAction callback

  graph:
    - Illustration: clean axes with single starting dot
    - Title: "Not enough data yet" (from l10n)
    - Subtitle: "Log at least 3–5 days to see your trend." (from l10n)
    - No CTA button

- Illustrations are simple SVG-style Flutter CustomPaint drawings —
  no external image assets, no third-party packages
- All colors from AppColors tokens
- All strings via l10n keys — add keys to app_en.arb

Do NOT:
- Create separate widget files for each EmptyStateType
  (dashboard_empty_state.dart, logbook_empty_state.dart etc.)
  — all three types live in empty_state.dart only
- Use any image assets or SVG packages for illustrations
- Use lottie or rive for animations in empty states

test/shared/widgets/empty_state_test.dart
- Test: each EmptyStateType renders without error
- Test: CTA button present for dashboard and logbook types
- Test: no CTA button for graph type
- Test: onAction callback fires when CTA tapped

Run flutter test. All tests must pass.
```

---

### Step 2.3 — ProBadge Widget

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Implement the ProBadge shared widget.

lib/shared/widgets/pro_badge.dart

Specifications:
- Small pill-shaped badge displaying "PRO"
- Uses AppColors accent gradient as background
- White text, AppTypography label style
- Two sizes: ProBadgeSize.small (inline), ProBadgeSize.large (standalone)
- const constructible

No tests needed — visual only.
```

---

### Step 2.4 — i18n Setup

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Set up internationalisation infrastructure.

1. Create lib/l10n/app_en.arb with all English strings needed so far:
   - All EmptyState strings (from Step 2.2)
   - Common strings: "Continue", "Save", "Cancel", "Skip for now",
     "Log weight", "Trend weight", "Scale weight", "Goal weight",
     "This week", "vs last week", "vs {n} weeks ago",
     "Welcome back", "Keep logging", "Start tracking"
   - All error messages from the error table in docs/edge-cases.md

2. Create lib/l10n/app_es.arb with Spanish translations for all the
   same keys

3. Update pubspec.yaml to configure flutter_localizations:
   flutter:
     generate: true
   
4. Create l10n.yaml at project root:
   arb-dir: lib/l10n
   template-arb-file: app_en.arb
   output-localization-file: app_localizations.dart

5. Run flutter gen-l10n to generate localizations

Confirm generated files appear in .dart_tool/flutter_gen/
```

---

`[VERIFY]` After Phase 2:
```bash
flutter analyze
flutter test
flutter run   # App should still launch, theme applies correctly
```

---

## PHASE 3 — Onboarding Flow

No Firebase yet. All state is local using Riverpod.

---

### Step 3.1 — Onboarding State

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Implement onboarding state management.

lib/features/onboarding/presentation/providers/onboarding_providers.dart

OnboardingState (freezed):
- currentStep: int (0-5)
- goal: WeightGoal? (null until selected)
- unitSystem: UnitSystem (default metric)
- currentWeightKg: double? (null until entered)
- targetWeightKg: double? (null — optional)

OnboardingNotifier (Riverpod @riverpod Notifier):
- setGoal(WeightGoal goal)
- setUnitSystem(UnitSystem unit)
- setCurrentWeight(double weightKg)
- setTargetWeight(double weightKg)
- nextStep()
- previousStep()
- isStepComplete(int step) → bool
  Step 0: always true
  Step 1: goal != null
  Step 2: currentWeightKg != null
  Step 3: always true (skippable)
  Step 4: always true (sign-in handles its own validation)
  Step 5: always true

Run build_runner after implementing.

Do NOT:
- Use StatefulWidget or setState for onboarding state
- Use InheritedWidget or Provider (non-Riverpod)
- Create the OnboardingState as a plain class without freezed
- Put OnboardingNotifier and OnboardingState in separate files
  — both live in onboarding_providers.dart only
- Use ChangeNotifier — use Riverpod Notifier only

test/features/onboarding/presentation/providers/onboarding_providers_test.dart
- Test: initial state is correct
- Test: setGoal updates goal
- Test: nextStep increments step
- Test: isStepComplete returns correct values per step
- Test: setTargetWeight stores value in kg regardless of unit selection

Run flutter test. All tests must pass.
```

---

### Step 3.2 — Welcome Screen

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.
Read docs/screens/01-Onboarding-1.png and docs/screens/welcome.jsx
for visual reference.

Task: Implement the welcome screen.

lib/features/onboarding/presentation/screens/welcome_screen.dart

Specifications:
- Full screen, dark theme
- Top 55%: Abstract illustration of a jagged daily weight line with
  a smooth moving average line cutting through it. Use CustomPaint.
  Jagged line: small dots in AppColors.textMuted
  Smooth line: gradient stroke from AppColors.accentStart to accentEnd
- Bottom 45%: Text and CTA
- Headline: "The scale lied to you." — AppTypography.headline
- Subheadline: explanation of trend weight — AppTypography.body, muted
- CTA button: "Get started" — full width, rounded, accent gradient fill
  Tapping navigates to /goal-unit via go_router

- No progress dots on this screen
- Bottom safe area respected

Update app_router.dart to wire /welcome to WelcomeScreen.

Do NOT:
- Use Navigator.push to navigate — use context.go('/goal-unit')
- Hardcode any color values — use AppColors tokens
- Hardcode any strings — use l10n keys
- Use any animation packages other than flutter_animate

test/features/onboarding/presentation/screens/welcome_screen_test.dart
- Test: screen renders without error
- Test: "Get started" button is present
- Test: tapping button triggers navigation (mock go_router)

Run flutter test. All tests must pass.
Run flutter run to visually verify the screen.
```

---

### Step 3.3 — Goal and Unit Screen

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.
Read docs/screens/01-Onboarding-2.png and docs/screens/goal.jsx
for visual reference.

Task: Implement the goal and unit selection screen.

lib/features/onboarding/presentation/screens/goal_unit_screen.dart

Specifications:
- Progress dots at top: 6 dots, dot 2 active (indigo filled, others muted)
- Section 1 — "What's your goal?"
  Three tappable cards in a column:
  • Lose weight (downward trend icon using CustomPaint)
  • Gain weight (upward trend icon using CustomPaint)
  • Maintain (flat line icon using CustomPaint)
  Selected state: accent border glow, slightly elevated
  Unselected state: AppColors.surface background, subtle border
  
- Section 2 — "Which unit?"
  Two pill toggle buttons side by side: kg | lbs
  Selected: accent gradient fill, white text
  Unselected: surface background, muted text

- "Continue" button: full width, accent gradient, disabled until
  goal is selected (muted appearance when disabled)

- Reads from and writes to OnboardingNotifier

Update app_router.dart to wire /goal-unit to GoalUnitScreen.

test/features/onboarding/presentation/screens/goal_unit_screen_test.dart
- Test: screen renders without error
- Test: all three goal cards are present
- Test: tapping a goal card selects it (visual state change)
- Test: Continue button disabled until goal selected
- Test: Continue button enabled after goal selected
- Test: tapping Continue navigates to /first-weight

Run flutter test. All tests must pass.
Run flutter run to visually verify.
```

---

### Step 3.4 — First Weight Screen

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.
Read docs/screens/01-Onboarding-3.png and docs/screens/first-weight.jsx
for visual reference.

Task: Implement the first weight entry screen.

lib/features/onboarding/presentation/screens/first_weight_screen.dart

Specifications:
- Progress dots: dot 3 active
- Headline: "What do you weigh today?"
- Subtext: "This is just your starting point. The trend is what matters."
  Muted, smaller than headline
- Center: WeightPicker widget (from shared/widgets/weight_picker.dart)
  Initial value: 75.0 kg or 165.0 lbs depending on selected unit
  UnitSystem from OnboardingNotifier state
  onChanged: calls OnboardingNotifier.setCurrentWeight()
- Confirmation label below picker:
  "STARTING WEIGHT · {value} {unit}" — small caps, muted, accent value
- "Continue" button: full width, accent gradient, always enabled
  (user must have entered a value to see this screen — default is fine)

Tapping Continue:
- Converts value to kg if lbs selected (using WeightConverter)
- Calls onboardingNotifier.setCurrentWeight(weightKg)
- Navigates to /goal-weight

Update app_router.dart.

test/features/onboarding/presentation/screens/first_weight_screen_test.dart
- Test: renders without error
- Test: WeightPicker is present
- Test: confirmation label updates when picker changes
- Test: Continue button navigates to /goal-weight

Run flutter test. All tests must pass.
Run flutter run to visually verify the picker interaction.
```

---

### Step 3.5 — Goal Weight Screen

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.
Read docs/screens/01-Onboarding-4.png and docs/screens/goal-weight.jsx
for visual reference.

Task: Implement the optional goal weight screen.

lib/features/onboarding/presentation/screens/goal_weight_screen.dart

Specifications:
- Progress dots: dot 4 active
- Headline: "Set a goal weight"
- Subtext: "Optional — you can always set this later."
- Info chip: subtle card showing what goal weight unlocks:
  "Used for: goal date predictions, progress tracking, trend colors"
  Soft glowing border using accent color at low opacity
- Center: WeightPicker widget
  Initial value: reasonable default based on unit and goal direction
  If goal is lose: default to currentWeight - 5kg
  If goal is gain: default to currentWeight + 5kg
  If maintain: default to currentWeight
- "Continue" button: saves goal weight and navigates to /sign-in
- "Skip for now" text link below button:
  Does NOT save goal weight (leaves targetWeightKg as null)
  Navigates to /sign-in

Update app_router.dart.

test/features/onboarding/presentation/screens/goal_weight_screen_test.dart
- Test: renders without error
- Test: Skip link is present and navigates to /sign-in
- Test: Continue saves goal weight and navigates to /sign-in
- Test: info chip is present

Run flutter test. All tests must pass.
```

---

### Step 3.6 — Pro Awareness Screen

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.
Read docs/screens/01-Onboarding-6.png and docs/screens/done.jsx
for visual reference.

Task: Implement the pro awareness / you're ready screen.

lib/features/onboarding/presentation/screens/pro_awareness_screen.dart

Specifications:
- Progress dots: all 6 filled (complete)
- Animated checkmark circle at top:
  Circle draws in, then checkmark strokes in using flutter_animate
  Colors: accent gradient border, accent checkmark
- Headline: "You're ready."
- Subheadline: "Skalio will show you your true weight trend from day one."
- "Coming soon with Pro" card:
  Header: "+ COMING SOON WITH PRO" — small caps, muted
  Four feature rows with outlined circle indicators (not filled checkboxes):
  • Goal date predictions — "Forecast when you'll reach your target"
  • Trend color feedback — "Visual cues aligned to your goal"
  • Caloric deficit / surplus — "Estimated from your trend"
  • Full history & extended charts — "Months and years of context"
- Notification toggle row below the card:
  Toggle switch (off by default, accent when on)
  Label: "Notify me when Pro launches"
  Sublabel: "We'll send you one email. No spam." — muted, small
  onChanged: saves notifyOnProLaunch to OnboardingNotifier state
- "Start tracking" button: full width, accent gradient
  Navigates to /dashboard

Update app_router.dart.

test/features/onboarding/presentation/screens/pro_awareness_screen_test.dart
- Test: renders without error
- Test: all four pro feature items are present
- Test: toggle default state is false
- Test: Start tracking navigates to /dashboard

Run flutter test. All tests must pass.
Run flutter run to verify the checkmark animation plays.
```

---

`[VERIFY]` After Phase 3:
```bash
flutter analyze
flutter test
flutter run
```
Manually walk through all 5 onboarding screens on your device.
Verify navigation forward and back works. Verify WeightPicker feels smooth.

---

## PHASE 4 — Firebase Setup

**This is a manual phase. No Claude Code yet.**

---

### Step 4.1 — Create Firebase Project

```
[MANUAL]

1. Go to https://console.firebase.google.com
2. Click "Add project" → name it "skalio"
3. Enable Google Analytics → Default Account → Create project

4. Enable Authentication:
   Build → Authentication → Get started
   Sign-in method → Google → Enable
   Add your email as support email → Save

5. Enable Firestore:
   Build → Firestore Database → Create database
   Select "Start in production mode"
   Location: europe-west2 (London) — CANNOT be changed later
   Click Enable

6. Enable App Check:
   Build → App Check → Get started
   Register Android app → Select "Play Integrity"
   Set to Monitor mode (NOT Enforce yet)
   Add a debug token → name it "Dev Machine" → copy the token
```

---

### Step 4.2 — Configure Flutter

```
[MANUAL]

In your terminal inside the app/ folder:

1. Install Firebase CLI (if not already done):
   npm install -g firebase-tools
   firebase login

2. Install FlutterFire CLI:
   dart pub global activate flutterfire_cli

3. Run FlutterFire configuration:
   flutterfire configure

   When prompted:
   - Select your "skalio" Firebase project
   - Select Android only (iOS later)
   - This generates lib/firebase_options.dart and android/app/google-services.json

4. Add debug App Check token to AndroidManifest.xml:
   Open android/app/src/main/AndroidManifest.xml
   Inside the <application> tag add:
   <meta-data
       android:name="com.google.firebase.appcheck.debug.token"
       android:value="YOUR_DEBUG_TOKEN_HERE" />
   Replace YOUR_DEBUG_TOKEN_HERE with the token from Step 4.1

5. Set up billing alerts:
   Go to https://console.cloud.google.com
   Select skalio project → Billing → Budgets & alerts
   Create alert at $10 and $25 with your email
```

---

### Step 4.3 — Deploy Firestore Rules

```
[MANUAL]

From the repo ROOT (not app/ folder):

1. Create firestore.indexes.json:
   {
     "indexes": [],
     "fieldOverrides": []
   }

2. Verify firebase.json exists at repo root with correct content:
   {
     "firestore": {
       "rules": "firestore.rules",
       "indexes": "firestore.indexes.json"
     }
   }

3. Initialise Firebase project:
   firebase use --add
   Select skalio project → alias: default

4. Deploy rules:
   firebase deploy --only firestore:rules

   Confirm "Deploy complete!" appears.
```

---

### Step 4.4 — Wire Firebase into Flutter

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Wire Firebase into the app now that firebase_options.dart exists.

1. lib/main.dart — implement the full initialisation sequence:
   - WidgetsFlutterBinding.ensureInitialized()
   - Firebase.initializeApp(options: DefaultFirebaseOptions.currentPlatform)
   - FirebaseAppCheck.instance.activate() with kDebugMode ternary
     exactly as specified in CLAUDE.md
   - runApp(ProviderScope(child: SkAlioApp()))

2. lib/core/providers/firebase_providers.dart
   - firebaseAuthProvider — provides FirebaseAuth.instance
   - firestoreProvider — provides FirebaseFirestore.instance

3. Run flutter run to confirm Firebase initialises without errors.
   Report any errors seen in the console.
```

---

## PHASE 5 — Authentication

---

### Step 5.1 — Auth Repository

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Implement the authentication repository.

lib/features/auth/data/auth_repository.dart

AuthRepository class:
- signInWithGoogle() → Future<Result<UserCredential>>
  Uses GoogleSignIn + FirebaseAuth
  Catches all exceptions and returns Result.failure(AuthException())
  
- signOut() → Future<Result<void>>
  Signs out from both GoogleSignIn and FirebaseAuth

- get currentUser → User? (from FirebaseAuth)

- authStateChanges() → Stream<User?>
  Returns FirebaseAuth.instance.authStateChanges()

lib/features/auth/presentation/providers/auth_providers.dart
- authRepositoryProvider
- authStateProvider — StreamProvider watching authStateChanges()
- currentUserProvider — derives from authStateProvider

lib/features/auth/domain/auth_state.dart
@freezed
class AuthState with _$AuthState {
  const factory AuthState.initial() = AuthInitial;
  const factory AuthState.authenticated(User user) = Authenticated;
  const factory AuthState.unauthenticated() = Unauthenticated;
  const factory AuthState.loading() = AuthLoading;
  const factory AuthState.error(String message) = AuthError;
}

Run build_runner after implementing.

test/features/auth/data/auth_repository_test.dart
- Mock FirebaseAuth and GoogleSignIn using mocktail
- Test: signInWithGoogle returns Result.success on happy path
- Test: signInWithGoogle returns Result.failure(AuthException()) on error
- Test: signOut calls both GoogleSignIn.signOut and FirebaseAuth.signOut

Run flutter test. All tests must pass.
```

---

### Step 5.2 — Sign In Screen

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.
Read docs/screens/01-Onboarding-5.png and docs/screens/sign-in.jsx
for visual reference.

Task: Implement the Google Sign-In screen.

lib/features/auth/presentation/screens/sign_in_screen.dart

Specifications:
- Progress dots: dot 5 active
- Shield/lock illustration using CustomPaint (simple, minimal)
- Headline: "Keep your data safe"
- Three benefit rows with small icons:
  • "Automatic cloud backup — never lose your history"
  • "Access from any device"
  • "Your data belongs to you — export anytime"
- Google Sign-In button:
  Official Google button styling (white background, Google logo SVG,
  "Continue with Google" text)
  Full width, prominent
  On tap: calls authRepository.signInWithGoogle()
  Shows loading indicator during sign-in
  On success: creates UserProfile in Firestore, navigates to /pro-awareness
  On error: shows friendly error message (no technical details)
- Privacy note: "We only store your email for account recovery.
  We never sell your data." — muted, small

After successful sign-in, save UserProfile to Firestore:
- uid from Firebase Auth
- email from Google account
- createdAt: FieldValue.serverTimestamp()
- preferences: default Preferences with goal and unitSystem from
  OnboardingNotifier state
- subscription: default Subscription (free tier)
- notifyOnProLaunch: from OnboardingNotifier state

Update app_router.dart:
- Add redirect logic: if user is already authenticated, redirect
  /welcome and all onboarding routes to /dashboard

test/features/auth/presentation/screens/sign_in_screen_test.dart
- Test: renders without error
- Test: Google button is present
- Test: loading state shows during sign-in
- Test: error message shown on auth failure (friendly, no technical details)

Run flutter test. All tests must pass.
```

---

## PHASE 6 — Dashboard and Core Loop

This is the heart of the app. Take extra care reviewing these outputs.

---

### Step 6.1 — Weight Entry Repository

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Implement the weight entry repository and providers.

lib/features/log_weight/data/measurement_repository.dart

MeasurementRepository:
- addEntry(double weightKg, {String? note}) → Future<Result<WeightEntry>>
  Creates measurement in Firestore measurements collection
  Uses FieldValue.serverTimestamp() for loggedAt
  Includes uid from FirebaseAuth.currentUser
  
- getEntries({int limit}) → Stream<List<WeightEntry>>
  Streams measurements where uid == currentUser.uid
  Ordered by loggedAt descending
  
- updateEntry(WeightEntry entry) → Future<Result<void>>
  
- deleteEntry(String id) → Future<Result<void>>

All Firestore field names via FirestoreConstants.
All exceptions caught and returned as Result.failure.
Use withConverter for type-safe reads/writes.

Do NOT:
- Use DateTime.now() for loggedAt — always use FieldValue.serverTimestamp()
- Throw exceptions from repository methods — always return Result
- Call Firestore directly from providers — only through MeasurementRepository
- Create TrendDataPoint as a freezed class in a separate file — define it
  in dashboard_providers.dart alongside the providers that use it
- Create a DeltaResult as a freezed class in a separate file — define it
  in dashboard_providers.dart alongside the providers that use it
- Query measurements without filtering by uid

lib/features/dashboard/presentation/providers/dashboard_providers.dart
- measurementStreamProvider — streams all entries for current user
- trendDataProvider — derives from measurementStreamProvider:
  Computes EMA using EmaCalculator.compute()
  Returns List<TrendDataPoint> where TrendDataPoint has:
    date, actualWeightKg, trendWeightKg
  Sorted chronologically (oldest first)
- currentTrendWeightProvider — latest trendWeightKg
- weeklyDeltaProvider — implements delta logic from docs/edge-cases.md:
  Finds current 7-day average and most recent prior 7-day average
  Returns DeltaResult with: deltaKg, comparisonLabel, hasData

Run build_runner after implementing.

test/features/log_weight/data/measurement_repository_test.dart
- Mock Firestore using mocktail
- Test: addEntry creates document with correct fields
- Test: getEntries filters by uid
- Test: deleteEntry removes correct document

test/features/dashboard/presentation/providers/dashboard_providers_test.dart
- Test: trendDataProvider computes EMA correctly using known data
- Test: weeklyDeltaProvider returns no data when fewer than 5 entries
- Test: weeklyDeltaProvider labels correctly: "vs last week",
  "vs 2 weeks ago" etc per edge-cases.md rules

Run flutter test. All tests must pass.
```

---

### Step 6.2 — TrendChart Widget

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.
Read docs/screens/02-Dashboard-home.png and docs/screens/dashboard.jsx
for visual reference. Also reference weight-chart-preview.jsx in docs/
for the established chart visual language.

Task: Implement the TrendChart shared widget.

lib/shared/widgets/trend_chart.dart

Specifications:
- Takes List<TrendDataPoint> as input
- Moving average line: gradient stroke accentStart → accentEnd, 2.5px
- Daily weigh-in dots: small circles, AppColors.textMuted, 3px radius
- Area fill under trend line: accent gradient at 10% opacity
- Gap handling: if 3+ consecutive days with no entry, break the trend
  line. Show dots but do not connect the EMA line across the gap.
- Touch/scrub interaction:
  Vertical crosshair line follows touch
  Tooltip shows: date, "Trend: X.X kg", "Scale: X.X kg" (if entry exists)
  If no entry for date: show only trend weight
- Y-axis: auto-scales to data range with 2kg padding, never starts at 0
- X-axis: date labels, 4-6 ticks depending on range
- Range selector: 1M / 3M / All tabs
  1M: free, shows
  3M: shows ProBadge overlay, tapping shows upgrade message
  All: shows ProBadge overlay, tapping shows upgrade message
- Empty state: if List is empty, show EmptyState(type: graph)
- Uses AppColors tokens for all colors
- Uses AppTypography for all text

Do NOT:
- Use syncfusion_flutter_charts, charts_flutter, or any chart package
  other than fl_chart
- Draw a connected line across data gaps — break the line at gaps of 3+
  consecutive days with no entry
- Hardcode any color values — use AppColors tokens
- Create TrendDataPoint in this file — it is defined in dashboard_providers.dart
- Use a separate file for chart configuration — all chart logic in trend_chart.dart

test/shared/widgets/trend_chart_test.dart
- Test: renders without error with empty data (shows empty state)
- Test: renders without error with 30 days of data
- Test: 3M tab shows ProBadge
- Test: gap in data does not draw line across gap

Run flutter test. All tests must pass.
Run flutter run to visually verify chart renders correctly.
```

---

### Step 6.3 — Dashboard Screen

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.
Read docs/screens/02-Dashboard-home.png and docs/screens/dashboard.jsx
for visual reference.

Task: Implement the dashboard screen.

lib/features/dashboard/presentation/screens/dashboard_screen.dart

Specifications (top to bottom):
- Top bar: "Skalio" text left (AppTypography.title), settings icon right
  Settings icon navigates to /settings

- Hero section:
  Label: "TREND WEIGHT" — small caps, AppColors.textMuted
  Large number: currentTrendWeightProvider value, AppTypography.display
  Formatted with 1 decimal place using WeightConverter + NumberFormat
  Unit label: smaller, muted, inline

  Delta row (from weeklyDeltaProvider):
  - If hasData == false: show muted text per edge-cases.md rules
  - If hasData == true: show arrow + amount + comparison label
  - Color: NEUTRAL (white/muted) for free users — NO red/green
  - No color until goal-aware Pro coloring is implemented

  Last logged row: "Last logged: {value} · {time ago}" — muted, small

- Chart section:
  TrendChart widget with data from trendDataProvider
  Fills available horizontal space

- FAB: floating action button, accent color, "+" icon
  Bottom right, navigates to /log-weight

- Bottom navigation bar (4 items):
  Home (active) | History | Logbook | Settings
  Active: accent color. Inactive: muted.

Empty states:
- 0 entries: show EmptyState(type: dashboard) instead of hero + chart
- 1-4 entries: show hero with "Early trend — keep logging" instead of
  "Trend weight" label. Hide delta row.
- 5+ entries, no prior period: hide delta row, show muted text
- 5+ entries, prior period exists: show full dashboard

All empty state rules from docs/edge-cases.md must be implemented.

Do NOT:
- Show red or green color on the delta for free tier users under any
  circumstances — delta color is ALWAYS neutral white/muted for free users
- Use StatefulWidget for dashboard state — use ConsumerWidget with Riverpod
- Hardcode any color values — use AppColors tokens
- Implement a separate bottom navigation bar widget in this file —
  the bottom bar is implemented in Phase 10 as a shared widget
  (for now stub it as a placeholder at the bottom)

test/features/dashboard/presentation/screens/dashboard_screen_test.dart
- Test: renders without error with no data (shows empty state)
- Test: renders without error with 30 days of mocked data
- Test: FAB is present and tapping navigates to /log-weight
- Test: delta row hidden when fewer than 5 entries
- Test: bottom navigation bar has 4 items

Run flutter test. All tests must pass.
Run flutter run. Manually verify empty state, then log a few weights
and verify the chart appears and updates.
```

---

### Step 6.4 — Log Weight Screen

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.
Read docs/screens/03-log-weight.png and docs/screens/log-weight.jsx
for visual reference.

Task: Implement the log weight screen.

lib/features/log_weight/presentation/screens/log_weight_screen.dart

Specifications:
- Top bar: back arrow left, "Log weight" center, today's date right (muted)
- Reference row: "Yesterday: {value}" — small, muted, helpful context
  Hidden if no previous entry exists
- Center: WeightPicker widget
  Initial value: last logged weight or 75.0kg default
  UnitSystem from user preferences
  onChanged: updates local state
- Note field: collapsed "Add note" chip
  Tapping expands a single-line text field
  Placeholder: "Add context: salty food, travel..."
- "Log weight" button: full width, accent gradient
  On tap: calls measurementRepository.addEntry()
  Shows loading state during save
  On success: navigates to /log-confirmation passing new weight and
    updated trend weight as route parameters
  On error: shows friendly error, stays on screen

test/features/log_weight/presentation/screens/log_weight_screen_test.dart
- Test: renders without error
- Test: WeightPicker is present
- Test: note field is collapsed by default
- Test: note field expands on tap
- Test: Log weight button triggers repository call
- Test: error state shows friendly message

Run flutter test. All tests must pass.
```

---

### Step 6.5 — Log Confirmation Screen

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.
Read docs/screens/04-log-confirmation.png and docs/screens/log-confirm.jsx
for visual reference.

Task: Implement the log confirmation screen.

lib/features/log_weight/presentation/screens/log_confirmation_screen.dart

Specifications:
- Receives: loggedWeightKg, updatedTrendWeightKg as route parameters
- Animated checkmark: strokes in using flutter_animate, 400ms
- "Logged" label — small, muted
- Logged weight: "{value} {unit}" — medium size
- Arrow pointing down (subtle)
- Trend weight: "Trend weight: {value} {unit}" — larger, accent color
  Number animates counting up from previous value to new value
  using flutter_animate NumberTween, 600ms, easeOutCubic
- Contextual message (one line, muted, non-preachy):
  Select from these based on streak:
  • "Trend is moving steadily. Keep it up."
  • "Great consistency this week."
  • "On track."
  • "Every entry makes the trend more accurate."
- Auto-dismiss after 2500ms navigating back to /dashboard
  OR "Done" text button for manual dismiss

test/features/log_weight/presentation/screens/log_confirmation_screen_test.dart
- Test: renders without error with valid parameters
- Test: logged weight and trend weight displayed
- Test: Done button navigates to /dashboard

Run flutter test. All tests must pass.
Run flutter run. Log a weight and verify the animation plays.
```

---

`[VERIFY]` After Phase 6:
```bash
flutter analyze
flutter test
flutter run
```
Manually test the full core loop:
1. Log a weight → see confirmation animation → return to dashboard
2. Log 5+ weights → verify trend line appears in chart
3. Verify delta row appears correctly after 7+ days of data

---

## PHASE 7 — History Screens

---

### Step 7.1 — Graph Screen

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.
Read docs/screens/05-historyGraph.png and docs/screens/progress.jsx
for visual reference.

Task: Implement the graph/history screen.

lib/features/history/presentation/screens/graph_screen.dart

Specifications:
- Top bar: back arrow, "Progress" title
- Full TrendChart widget (tall, ~55% of screen)
  Range tabs: 1M (free) | 3M (Pro lock) | All (Pro lock)
  Locked ranges visible but dimmed with ProBadge — not hidden
  Tapping locked range shows a non-blocking bottom sheet:
  "Unlock full history with Pro — coming soon"
  With "Got it" dismiss button
- Stats row below chart (3 columns):
  Start: first entry value
  Change: total delta from first to current trend (neutral color)
  7-day avg: rolling 7-day average
- Empty state: if no data, EmptyState(type: graph)

test/features/history/presentation/screens/graph_screen_test.dart
- Test: renders without error with no data
- Test: renders without error with mocked data
- Test: 3M tab shows ProBadge
- Test: tapping locked tab shows bottom sheet

Run flutter test. All tests must pass.
```

---

### Step 7.2 — Logbook Screen

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.
Read docs/screens/06-logbook.png and docs/screens/logbook.jsx
for visual reference.

Task: Implement the logbook screen.

lib/features/history/presentation/screens/logbook_screen.dart

Specifications:
- Top bar: back arrow, "Logbook" title, entry count muted right
- SliverList (NOT ListView) with sticky month headers
  Month header: "May 2026" — small caps, muted, sticky
  Entry row:
    Left: date "Mon 6 May" — medium weight
    Center: scale weight "{value} {unit}" — primary
    Right: trend weight "{value}" with small trend arrow (↑/↓) — muted
    Subtle divider between rows
  Tabular figures for all weight numbers (column alignment)
- Swipe left on row: reveals red Delete action
  On confirm: calls measurementRepository.deleteEntry()
  Shows undo snackbar: "Entry deleted. Undo" — 4 second timeout
- Long press on row: navigates to /edit-entry passing entry as parameter
- Empty state: EmptyState(type: logbook)

Do NOT:
- Use ListView or ListView.builder — use SliverList inside CustomScrollView
- Use Dismissible without a confirmation step
- Navigate to edit entry using Navigator.push — use context.push('/edit-entry')
- Create a separate EntryRow widget file — define it as a private widget
  inside logbook_screen.dart

test/features/history/presentation/screens/logbook_screen_test.dart
- Test: renders without error with no data (shows empty state)
- Test: renders without error with mocked entries
- Test: month headers present for entries spanning multiple months
- Test: swipe delete calls repository

Run flutter test. All tests must pass.
```

---

### Step 7.3 — Edit Entry Screen

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.
Read docs/screens/07-edit-entry.png and docs/screens/edit-entry.jsx
for visual reference.

Task: Implement the edit entry screen.

lib/features/entry_edit/presentation/screens/edit_entry_screen.dart

Specifications:
- Receives: WeightEntry as route parameter
- Top bar: "Cancel" left text, "Edit entry" center, "Save" right text
- Date row: "Date" label + current date, tapping opens Material 3
  date picker, cannot select future dates
- WeightPicker pre-populated with entry's weightKg
  (converted to display unit)
- Note text field: pre-populated if note exists
- "Delete this entry" — muted red TEXT LINK at bottom
  (not a button — prevents accidental taps)
  Tapping shows confirmation dialog before deleting
- Save: updates entry via measurementRepository.updateEntry()
  Converts display value back to kg before saving
  On success: navigates back
  On error: shows friendly error

test/features/entry_edit/presentation/screens/edit_entry_screen_test.dart
- Test: renders without error with a valid entry
- Test: WeightPicker shows correct pre-populated value
- Test: Save calls updateEntry with correct kg value
- Test: Delete link triggers confirmation dialog
- Test: Cancel navigates back without saving

Run flutter test. All tests must pass.
```

---

## PHASE 8 — Settings Screens

---

### Step 8.1 — User Profile Repository

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Implement the user profile repository.

lib/features/settings/data/user_profile_repository.dart

UserProfileRepository:
- getUserProfile() → Stream<UserProfile?>
  Streams users/{uid}/document merged with preferences and subscription
  subcollections

- updatePreferences(Preferences preferences) → Future<Result<void>>
  Updates users/{uid}/preferences/prefs

- updateNotifyOnProLaunch(bool value) → Future<Result<void>>

- deleteAccount() → Future<Result<void>>
  Deletes all measurements where uid == currentUser.uid
  Deletes users/{uid} document and all subcollections
  Signs out from Firebase Auth and GoogleSignIn
  Clears SharedPreferences
  If any step fails, returns Result.failure and does NOT sign out

Do NOT:
- Throw exceptions — always return Result
- Sign out before confirming Firestore deletion succeeded
- Create a separate user_profile_provider.dart file — providers live
  in the same file as the repository or in settings_screen.dart
- Use DateTime.now() anywhere — use FieldValue.serverTimestamp() for writes

test/features/settings/data/user_profile_repository_test.dart
- Mock Firestore and Auth
- Test: updatePreferences writes to correct path
- Test: deleteAccount deletes measurements and user document
- Test: deleteAccount does not sign out if Firestore deletion fails

Run flutter test. All tests must pass.
```

---

### Step 8.2 — Settings Screen

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.
Read docs/screens/08-settings.png and docs/screens/settings.jsx
for visual reference.

Task: Implement the settings screen.

lib/features/settings/presentation/screens/settings_screen.dart

Specifications (grouped list with section headers):

PROFILE
• Goal — current value, tapping opens bottom sheet with 3 options
• Target weight — current value or "Not set", tapping opens WeightPicker
  bottom sheet
• Unit system — "Metric (kg)" or "Imperial (lbs)", tapping toggles
• App theme — "System / Light / Dark", tapping cycles through options

DATA
• Health Connect — status indicator + tapping navigates to /data
• Import CSV — tapping navigates to /data

NOTIFICATIONS
• Daily reminder — toggle switch
• Reminder time — shows only when toggle is on, tapping opens time picker

ACCOUNT
• Email — muted, not tappable
• Log out — tapping shows confirmation dialog, then signs out
• Delete account — muted red text, tapping navigates to /account

SUPPORT
• Support Skalio ☕ — tapping navigates to /tip-jar
• Privacy policy — tapping opens URL launcher
• Version — muted, not tappable, shows app version from package_info_plus

All changes save immediately via UserProfileRepository.
Changes to unit system trigger re-render of all weight displays.

Do NOT:
- Use Navigator to navigate to sub-screens — use context.go() or context.push()
- Use StatefulWidget — use ConsumerWidget with Riverpod
- Add package_info_plus without first adding it to pubspec.yaml
- Hardcode the version string — read it from package_info_plus

test/features/settings/presentation/screens/settings_screen_test.dart
- Test: renders without error with mocked user profile
- Test: goal change saves via repository
- Test: unit system toggle saves via repository
- Test: notification toggle saves via repository

Run flutter test. All tests must pass.
```

---

### Step 8.3 — Account Screen

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.
Read docs/screens/11-account.png and docs/screens/account.jsx
for visual reference.

Task: Implement the account screen.

lib/features/settings/presentation/screens/account_screen.dart

Specifications:
- Google profile avatar (circular) + name + email
- "Signed in with Google" — muted label
- Log out row — standard list item
  Tapping shows confirmation dialog: "Log out of Skalio?"
  Confirm: signs out, navigates to /welcome
- Danger zone section (subtle red tint border):
  "Delete account" — red text list item
  Tapping opens bottom sheet with:
    Warning: "This permanently deletes your account and all {n}
    weight entries. This cannot be undone."
    "Export your data first" link (disabled — export is Pro, coming soon)
    Text input: user must type "DELETE" to confirm
    "Delete permanently" red button — disabled until "DELETE" typed
    "Cancel" outlined button

On successful deletion:
- Navigates to /welcome
- Clears all local state

test/features/settings/presentation/screens/account_screen_test.dart
- Test: renders without error
- Test: logout shows confirmation dialog
- Test: delete button disabled until "DELETE" typed
- Test: delete calls repository.deleteAccount()

Run flutter test. All tests must pass.
```

---

### Step 8.4 — Data Screen

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.
Read docs/screens/09-dataimport.png and docs/screens/data.jsx
for visual reference.

Task: Implement the data screen.

lib/features/settings/presentation/screens/data_screen.dart

HEALTH CONNECT section:
- Health Connect logo + status (connected/not connected)
- What is read: "Weight measurements only. Nothing else."
- Connect/Disconnect button
- On connect: requests Health Connect permissions using health package
- On connected: syncs weight entries from Health Connect on open
  Sync logic:
  - Read entries newer than last sync timestamp
  - Skip duplicates (same timestamp already exists)
  - Add to Firestore measurements collection with source tag
  - Update last sync timestamp in SharedPreferences

CSV IMPORT section:
- "Import from CSV" outlined button
  Opens file picker (file_picker package — add to pubspec.yaml)
  Parses CSV per rules in docs/edge-cases.md:
    Detects comma or semicolon separator
    Detects kg vs lbs based on value ranges
    Shows confirmation: "We detected {n} entries in {unit}. Is that correct?"
    Handles duplicates: shows "3 entries already exist. Keep existing or replace?"
  Import progress indicator
  Success: "Successfully imported {n} entries"
  Error: friendly message, no technical details

Do NOT:
- Use csv package for parsing — implement simple CSV parsing manually,
  it is trivial for this format and avoids an extra dependency
- Add file_picker to pubspec.yaml without also adding it to the
  Dependencies section — remind user to add it manually
- Show file system paths or technical file details to the user
- Skip the unit detection confirmation step

test/features/settings/presentation/screens/data_screen_test.dart
- Test: renders without error
- Test: Health Connect section shows correct status
- Test: CSV import shows confirmation before importing

Run flutter test. All tests must pass.
```

---

## PHASE 9 — Tip Jar

---

### Step 9.1 — Tip Jar Screen

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.
Read docs/screens/10-tip-jar.png and docs/screens/tip-jar.jsx
for visual reference.

Task: Implement the tip jar screens.

lib/features/tip_jar/presentation/screens/tip_jar_screen.dart

Specifications:
- Developer message card (warm, personal):
  Simple avatar illustration (CustomPaint circle + initials)
  Message: "Hi — I built Skalio because I was frustrated with apps
  that made me anxious about the scale. If it's helped you, a coffee
  means a lot. No pressure — the app is fully free either way."
- Three tip option cards in a row:
  ☕ Coffee — £1.99
  🍕 Pizza — £4.99
  🎉 Celebrate — £9.99
  Selected state: soft accent glow border
  Unselected: surface background
- "Support Skalio" button (activates after card selection):
  Accent gradient, full width
  On tap: triggers Google Play IAP via in_app_purchase package
  Shows loading state during purchase
- "No features are locked behind tips. This is purely optional."
  Muted small text below button
- On successful purchase: navigates to /tip-confirmation

lib/features/tip_jar/presentation/screens/tip_confirmation_screen.dart
- Animated heart using flutter_animate (gentle pulse, not explosion)
- "Thank you" headline
- "This genuinely helps keep Skalio growing. I really appreciate it."
- Tip amount chip: "You tipped £{amount} ☕" — soft accent background
- "Back to Skalio" outlined button

Note: IAP product IDs must be defined in app_constants.dart:
  tipCoffeeProductId = 'tip_coffee_199'
  tipPizzaProductId = 'tip_pizza_499'
  tipCelebrateProductId = 'tip_celebrate_999'

These product IDs must be created in Google Play Console later.

test/features/tip_jar/presentation/screens/tip_jar_screen_test.dart
- Test: renders without error
- Test: support button disabled until tip selected
- Test: support button enabled after tip selected
- Test: confirmation screen renders with correct amount

Run flutter test. All tests must pass.
```

---

## PHASE 10 — Navigation and Bottom Bar

---

### Step 10.1 — Bottom Navigation

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Implement persistent bottom navigation bar.

Update lib/core/router/app_router.dart:
- Use ShellRoute for bottom navigation screens:
  /dashboard, /graph, /logbook, /settings

lib/shared/widgets/bottom_nav_bar.dart
- 4 items using Material Symbols icons:
  Home (dashboard): Icons.home_rounded
  History (graph): Icons.show_chart_rounded
  Logbook: Icons.list_alt_rounded
  Settings: Icons.settings_rounded
- Active: accent color fill
- Inactive: AppColors.textMuted
- No labels — icons only (clean aesthetic)
- Navigates using go_router context.go()

The bottom bar must persist across its 4 child screens.
It must NOT appear on onboarding, auth, log weight, or settings sub-screens.

Do NOT:
- Use IndexedStack for tab navigation — use ShellRoute with go_router
- Use BottomNavigationBar — use NavigationBar (Material 3)
- Add labels to the navigation items — icons only
- Create the bottom nav bar as a stateful widget with its own selected
  index state — active state is derived from go_router current route

test/shared/widgets/bottom_nav_bar_test.dart
- Test: 4 items present
- Test: tapping each item triggers navigation

Run flutter test. All tests must pass.
Run flutter run to verify navigation works correctly.
```

---

## PHASE 11 — Notifications

---

### Step 11.1 — Daily Reminder Notifications

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Implement daily reminder notifications.

Add flutter_local_notifications to pubspec.yaml.

lib/core/utils/notification_service.dart

NotificationService:
- initialize() → Future<void>
  Initialises flutter_local_notifications
  Requests permission on Android 13+

- scheduleDailyReminder(TimeOfDay time) → Future<void>
  Schedules daily notification at specified time
  Notification text: "Time to weigh in. Your trend is waiting."
  No weight numbers in notification (privacy)
  Cancels existing scheduled notification before scheduling new one

- cancelReminder() → Future<void>

- hasLoggedToday() → bool
  Checks if a measurement exists for today's date in Firestore
  If true: notification should not fire (handled via scheduled check)

Notification rules from docs/edge-cases.md must be followed:
- Does not fire if user already logged today
- Show settings warning: "Notifications may not work if app is force-closed"

Do NOT:
- Use firebase_messaging for local notifications — use flutter_local_notifications
- Store notification content with weight numbers — privacy requirement
- Create a separate notification_repository.dart — all notification logic
  in notification_service.dart only
- Schedule notifications without first cancelling existing ones

Wire notification scheduling into settings screen:
- When daily reminder toggle is turned on: call scheduleDailyReminder()
- When time is changed: call scheduleDailyReminder() with new time
- When toggle is turned off: call cancelReminder()

test/core/utils/notification_service_test.dart
- Test: scheduleDailyReminder calls correct plugin methods
- Test: cancelReminder cancels the notification

Run flutter test. All tests must pass.
```

---

## PHASE 12 — Final Polish

---

### Step 12.1 — Router Auth Guards

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Implement complete router auth redirect logic.

Update lib/core/router/app_router.dart:

Redirect rules:
- If user is NOT authenticated:
  Redirect any non-onboarding route to /welcome
  Allow: /welcome, /goal-unit, /first-weight, /goal-weight,
         /sign-in, /pro-awareness
  
- If user IS authenticated:
  Redirect /welcome and all onboarding routes to /dashboard
  
- If onboarding is incomplete (user force-quit mid-onboarding):
  Store onboarding progress in SharedPreferences
  On relaunch, resume at last incomplete step

Onboarding completion check:
- Onboarding is complete if UserProfile exists in Firestore for current uid
- If profile does not exist: user is in onboarding

test/core/router/app_router_test.dart
- Test: unauthenticated user redirected to /welcome from /dashboard
- Test: authenticated user redirected to /dashboard from /welcome
- Test: authenticated user with no profile redirected to correct
  onboarding step

Run flutter test. All tests must pass.
Run flutter run. Test both auth states manually.
```

---

### Step 12.2 — Welcome Back Detection

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Implement welcome back behaviour per docs/edge-cases.md.

In dashboard_providers.dart, add:
- lastEntryDateProvider — date of most recent measurement
- daysSinceLastEntryProvider — derives from lastEntryDateProvider
- showWelcomeBackProvider — true if daysSince >= 14, and has been
  shown false (stored in SharedPreferences per session)

In dashboard_screen.dart:
- If showWelcomeBackProvider is true, show banner at top:
  "Welcome back. Your trend is ready when you are."
  Auto-dismisses when user logs next weight entry
  
- If daysSince >= 30, show additional muted note below trend weight:
  "Trend reflects your last logged data. Log today to continue."

test: add to dashboard providers tests
- Test: showWelcomeBackProvider true when daysSince >= 14
- Test: showWelcomeBackProvider false after first show in session

Run flutter test. All tests must pass.
```

---

### Step 12.3 — Final Lint and Test Pass

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Final cleanup pass.

1. Run flutter analyze and fix ALL issues — zero warnings allowed
2. Run flutter test — all tests must pass
3. Check every widget file:
   - No hardcoded colors (must use AppColors)
   - No hardcoded strings (must use l10n keys)
   - No hardcoded decimal separators
   - No magic numbers (must use AppConstants)
4. Check every file that handles weight values:
   - All storage in kg
   - All display using WeightConverter + NumberFormat
5. Verify all error states show user-friendly messages only
6. Add any missing l10n keys to app_en.arb and app_es.arb

Report: total test count, any remaining warnings, any missing l10n keys.
```

---

`[VERIFY]` After Phase 12:
```bash
flutter analyze    # Must return zero issues
flutter test       # All tests must pass
```
Manually walk through the complete app:
1. Fresh install → onboarding → sign in → dashboard
2. Log weight for 7+ days → verify trend chart and delta
3. Logbook → edit entry → delete entry
4. Settings → change units → verify all screens update
5. Settings → account → verify delete confirmation requires "DELETE"

---

## PHASE 13 — Release Preparation

**All manual steps. No Claude Code.**

---

### Step 13.1 — Google Play Developer Account

```
[MANUAL]

1. Go to https://play.google.com/console
2. Click "Get started"
3. Sign in with your Google account
4. Pay the one-time $25 registration fee
5. Complete identity verification (can take 24-48 hours)
6. Accept the Developer Distribution Agreement

Note: You cannot submit apps until identity verification is complete.
Start this process early — do not leave it until the last minute.
```

---

### Step 13.2 — App Signing

```
[MANUAL]

Android requires a signing key for release builds. Google Play
recommends letting Google manage signing (Play App Signing).

1. Generate an upload key (this is different from the app signing key):
   
   In your terminal inside app/:
   keytool -genkey -v -keystore upload-key.jks -keyalg RSA \
   -keysize 2048 -validity 10000 -alias upload

   Save the keystore file and remember the passwords.
   Store securely — losing this key means you cannot update your app.

2. Create app/android/key.properties:
   storePassword=YOUR_STORE_PASSWORD
   keyPassword=YOUR_KEY_PASSWORD
   keyAlias=upload
   storeFile=../upload-key.jks

3. Add key.properties to .gitignore — NEVER commit this file.

4. Update app/android/app/build.gradle to use the signing config:
   (Claude Code can help with this — see Step 13.3)
```

---

### Step 13.3 — Configure Release Build

```
[CLAUDE CODE]

Read CLAUDE.md fully before doing anything.

Task: Configure Android release build signing.

Update android/app/build.gradle to:
1. Read signing config from android/key.properties
2. Apply signingConfig to the release build type

The standard Flutter signing configuration pattern:
def keystoreProperties = new Properties()
def keystorePropertiesFile = rootProject.file('key.properties')
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
}

android {
    signingConfigs {
        release {
            keyAlias keystoreProperties['keyAlias']
            keyPassword keystoreProperties['keyPassword']
            storeFile keystoreProperties['storeFile'] ?
                file(keystoreProperties['storeFile']) : null
            storePassword keystoreProperties['storePassword']
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
        }
    }
}

Also update:
- applicationId to com.cristian.skalio (or your chosen package name)
- versionCode: 1
- versionName: "1.0.0"
- minSdkVersion: 21 (required for Firebase)
- targetSdkVersion: latest stable

After updating, build a release APK to verify signing works:
flutter build apk --release

Report whether the build succeeds and the APK location.
```

---

### Step 13.4 — Privacy Policy

```
[MANUAL]

Google Play requires a privacy policy for apps that handle personal data.
Weight data counts as personal data.

1. Create a simple privacy policy. It must cover:
   - What data you collect (email, weight entries)
   - How data is stored (Firebase Firestore)
   - How users can delete their data (account deletion in app)
   - That you do not sell data
   - Contact email for privacy questions

2. Host it somewhere accessible:
   Option A: Create a free page on https://www.privacypolicies.com
   Option B: Create a simple HTML page on your averageweightcalculator.com
             domain (you already own it)
   Option C: GitHub Pages (free)

3. Keep the URL — you will need it for the Play Store listing.

A minimal privacy policy template for Skalio:
- We collect your email address (via Google Sign-In) and weight entries
- Data is stored securely in Google Firebase (Firestore)
- We do not sell or share your data with third parties
- You can delete all your data at any time via Settings → Account →
  Delete account
- Contact: [your email]
```

---

### Step 13.5 — Create App in Play Console

```
[MANUAL]

1. Go to https://play.google.com/console
2. Click "Create app"
3. App name: Skalio
4. Default language: English (United Kingdom)
5. App or game: App
6. Free or paid: Free
7. Declarations: check both boxes (content guidelines + US export laws)
8. Click "Create app"

You will now be taken to the app dashboard. You will see a checklist
of items to complete before you can publish. Work through them in order.
```

---

### Step 13.6 — Play Console Setup

```
[MANUAL]

Work through the Play Console dashboard checklist:

APP CONTENT SECTION:
- Privacy policy: paste your privacy policy URL from Step 13.4
- App access: "All functionality is accessible without special access"
- Ads: "No, my app does not contain ads"
- Content rating: Complete the questionnaire
  (Health & Fitness, no violence, no adult content)
- Target audience: 18+ (weight tracking, not for children)
- News app: No
- Data safety form (important — complete carefully):
  Data collected: Email address (account management)
                  Health and fitness data (weight entries, app functionality)
  Data shared: None
  Data encrypted in transit: Yes
  Users can request deletion: Yes (via in-app account deletion)

STORE LISTING SECTION:
- Short description (80 chars):
  "Track your real weight trend, not daily noise."
- Full description (4000 chars):
  Write a description explaining the moving average concept, why daily
  scale weight is misleading, and how Skalio shows your true progress.
- App icon: 512x512 PNG (export from your app-icon.jsx design)
- Feature graphic: 1024x500 PNG (create a simple branded banner)
- Screenshots: minimum 2, recommended 4-8
  Take screenshots on a real Android device or emulator
  Required sizes: phone screenshots (any 16:9 or 9:16 ratio)
```

---

### Step 13.7 — Create IAP Products

```
[MANUAL]

Before the tip jar works, you must create the IAP products in Play Console.

1. In Play Console → your app → Monetise → In-app products
2. Click "Create product" for each tip:

Product 1:
- Product ID: tip_coffee_199 (must match app_constants.dart)
- Name: Coffee tip
- Description: Support Skalio development
- Price: £1.99 (Play Console auto-converts to other currencies)
- Status: Active

Product 2:
- Product ID: tip_pizza_499
- Name: Pizza tip
- Description: Support Skalio development
- Price: £4.99
- Status: Active

Product 3:
- Product ID: tip_celebrate_999
- Name: Celebration tip
- Description: Support Skalio development
- Price: £9.99
- Status: Active

Note: IAP products can only be tested after you have an internal
testing track set up (Step 13.8). Until then the tip jar will not work.
```

---

### Step 13.8 — Internal Testing Track

```
[MANUAL]

Before releasing publicly, test on the internal track.
Internal testing allows up to 100 testers and has no review process.

1. In Play Console → Testing → Internal testing
2. Click "Create new release"
3. Under "App bundles" click "Upload":
   
   Build the release bundle first:
   flutter build appbundle --release
   
   The bundle is at: app/build/app/outputs/bundle/release/app-release.aab
   Upload this file.

4. Release name: "0.1.0 Internal"
5. Release notes: "First internal test build"
6. Click "Save" then "Review release" then "Start rollout"

7. Go to Testers tab:
   Create a list called "Internal Testers"
   Add your own email
   Add emails of any friends/family you want to test

8. Share the opt-in URL with testers
   They must opt in before they can install via Play Store

Note: After uploading your first bundle, Play Console will ask you
to enrol in Play App Signing — accept this. It is the recommended
approach and protects you if you ever lose your upload key.
```

---

### Step 13.9 — Firebase App Check — Switch to Enforce

```
[MANUAL]

Once your app is live on the internal testing track and you have
confirmed it works correctly with App Check in Monitor mode:

1. Go to Firebase Console → App Check
2. Click on your Android app
3. Switch from "Monitor" to "Enforce"

WARNING: Only do this after confirming your production build generates
valid Play Integrity tokens. If you enforce before this, all users
(including you) will be locked out of the app.

To verify before enforcing:
- Install via Play Store internal track
- Open Firebase Console → App Check → Metrics
- Confirm you see requests with valid tokens
- Then switch to Enforce
```

---

### Step 13.10 — Production Release

```
[MANUAL]

After successful internal testing:

1. In Play Console → Testing → Open testing (optional beta)
   OR
   Production → Releases → Create new release

2. Upload a new App Bundle:
   Increment versionCode and versionName in build.gradle first:
   versionCode: 2 (or higher)
   versionName: "1.0.0"
   
   flutter build appbundle --release
   Upload the new .aab file

3. Complete the release:
   - Release notes (what's new): write in English and Spanish
   - Review and rollout

4. Production releases go through Google review — typically
   takes 3-7 days for the first submission. Subsequent updates
   are usually 1-3 days.

5. Once approved, your app will be live on the Play Store.
```

---

### Step 13.11 — Post-Launch Checklist

```
[MANUAL]

After going live:

□ Monitor Firebase Console → Firestore → Usage tab daily for
  the first week. Unexpected spikes = investigate immediately.

□ Check Google Cloud Console → Billing alerts are active ($10/$25).

□ Monitor Play Console → Android vitals for crash reports.

□ Read early reviews and respond to every one — especially in
  the first month. This signals to Google that the app is maintained.

□ Check Firebase App Check metrics — confirm all production requests
  have valid tokens.

□ Set up Firebase Crashlytics (optional but recommended):
  Add firebase_crashlytics to pubspec.yaml
  It will automatically catch and report unhandled Flutter errors

□ Share on Reddit (r/loseit, r/androidapps, r/fitness) with a
  transparent "I built this" post — not spam, genuine sharing.
  These communities appreciate solo developers.

□ Submit to averageweightcalculator.com — add a simple landing page
  explaining the app with a Play Store download link.
  This is your first SEO/organic install channel.
```

---

## QUICK REFERENCE

### Phase Order
1. Foundation (structure, utilities, models, theme, router)
2. Shared Widgets (WeightPicker, EmptyState, ProBadge, i18n)
3. Onboarding (screens 1-5 + state)
4. Firebase Setup (manual)
5. Authentication (repository + sign-in screen)
6. Core Loop (measurements, dashboard, log weight, confirmation)
7. History (graph, logbook, edit entry)
8. Settings (settings, account, data screens)
9. Tip Jar
10. Navigation (bottom bar, auth guards)
11. Notifications
12. Final Polish
13. Release (manual)

### Key Files to Never Touch Manually
- `lib/firebase_options.dart` — generated by FlutterFire CLI
- `android/app/google-services.json` — generated by FlutterFire CLI
- `*.g.dart` and `*.freezed.dart` — generated by build_runner

### Before Every Claude Code Session
- Run from inside `app/` folder
- Start a fresh session per phase
- Run `flutter analyze` and `flutter test` before starting
- Have the relevant PNG design file open for reference

### When Something Goes Wrong
- Do not try to fix in the same session
- Start fresh session, describe the problem clearly
- Reference the specific file and what was expected vs actual
- Paste the error message — never describe it vaguely
