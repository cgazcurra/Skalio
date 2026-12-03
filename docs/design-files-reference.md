# Skalio — Design Files Reference

This document maps every design asset to its corresponding screen, Flutter file,
and purpose. Claude Code must consult this before implementing any screen or
component. All files live under `docs/screens/` unless otherwise noted.

---

## How to Use This Document

For each screen you are implementing:
1. Find the screen in the table below
2. Open the corresponding PNG for visual layout reference
3. Open the corresponding HTML (full page) for exact spacing and structure
4. Open the corresponding JSX component for interaction behaviour and animations
5. Cross-reference `docs/edge-cases.md` for business logic
6. Cross-reference `docs/design-system.html` (tokens.css) for all color and
   typography values — never hardcode values that exist there

---

## Design System

| File | Purpose |
|---|---|
| `Skalio Design System.html` | Full design system page — spacing, color palette, typography scale, component library |
| `tokens.css` | CSS design tokens — source of truth for all color, spacing, and typography values. Read this first before any UI implementation. |

---

## Onboarding Flow

| Screen | PNG Reference | HTML Page | JSX Component | Flutter File |
|---|---|---|---|---|
| 1 — Welcome / Emotional hook | `01-Onboarding-1.png` | `Skalio Welcome.html` | `welcome.jsx` | `features/onboarding/presentation/screens/welcome_screen.dart` |
| 2 — Goal + Unit selection | `01-Onboarding-2.png` | `Skalio Goal.html` | `goal.jsx` | `features/onboarding/presentation/screens/goal_unit_screen.dart` |
| 3 — First weight entry | `01-Onboarding-3.png` | `Skalio First Weight.html` | `first-weight.jsx` | `features/onboarding/presentation/screens/first_weight_screen.dart` |
| 4 — Goal weight (optional) | `01-Onboarding-4.png` | `Skalio Goal Weight.html` | `goal-weight.jsx` | `features/onboarding/presentation/screens/goal_weight_screen.dart` |
| 5 — Google Sign-In | `01-Onboarding-5.png` | `Skalio Sign In.html` | `sign-in.jsx` | `features/auth/presentation/screens/sign_in_screen.dart` |
| 6 — Pro awareness / You're ready | `01-Onboarding-6.png` | `Skalio Done.html` | `done.jsx` | `features/onboarding/presentation/screens/pro_awareness_screen.dart` |

---

## Core App Screens

| Screen | PNG Reference | HTML Page | JSX Component | Flutter File |
|---|---|---|---|---|
| Dashboard (dark) | `02-Dashboard-home.png` | `Skalio Home.html` | `dashboard.jsx` | `features/dashboard/presentation/screens/dashboard_screen.dart` |
| Dashboard (light) | `02-Dashboard-home.png` | `Skalio Home Light.html` | `dashboard-light.jsx` | Same file — light theme variant |
| Log weight entry | `03-log-weight.png` | `Skalio Log Weight.html` | `log-weight.jsx` | `features/log_weight/presentation/screens/log_weight_screen.dart` |
| Log confirmation | `04-log-confirmation.png` | `Skalio Log Confirmation.html` | `log-confirm.jsx` | `features/log_weight/presentation/screens/log_confirmation_screen.dart` |
| History / Graph | `05-historyGraph.png` | `Skalio Progress.html` | `progress.jsx` | `features/history/presentation/screens/graph_screen.dart` |
| Logbook | `06-logbook.png` | `Skalio Logbook.html` | `logbook.jsx` | `features/history/presentation/screens/logbook_screen.dart` |
| Edit entry | `07-edit-entry.png` | `Skalio Edit Entry.html` | `edit-entry.jsx` | `features/entry_edit/presentation/screens/edit_entry_screen.dart` |

---

## Settings & Profile Screens

| Screen | PNG Reference | HTML Page | JSX Component | Flutter File |
|---|---|---|---|---|
| Settings | `08-settings.png` | `Skalio Settings.html` | `settings.jsx` | `features/settings/presentation/screens/settings_screen.dart` |
| Data (Health Connect + CSV) | `09-dataimport.png` | `Skalio Data.html` | `data.jsx` | `features/settings/presentation/screens/data_screen.dart` |
| Account | `11-account.png` | `Skalio Account.html` | `account.jsx` | `features/settings/presentation/screens/account_screen.dart` |

---

## Monetization Screens

| Screen | PNG Reference | HTML Page | JSX Component | Flutter File |
|---|---|---|---|---|
| Tip jar | `10-tip-jar.png` | `Skalio Support.html` | `tip-jar.jsx` | `features/tip_jar/presentation/screens/tip_jar_screen.dart` |
| Tip confirmation | `11-tip-jar-thanks.png` | *(no separate HTML — use tip jar HTML)* | `tip-confirm.jsx` | `features/tip_jar/presentation/screens/tip_confirmation_screen.dart` |

---

## Empty States

| Screen | PNG Reference | HTML Page | JSX Component | Flutter File |
|---|---|---|---|---|
| All empty states | `00-empty-states.png` | `Skalio Empty States.html` | `empty-states.jsx` | `shared/widgets/empty_state.dart` |

Note: Empty states are implemented as a single reusable widget with a type
parameter. See `shared/widgets/empty_state.dart`. Types: `dashboard`,
`logbook`, `graph`. Each type renders different copy and illustration per
the design reference.

---

## Shared Components

These JSX files are reusable components referenced across multiple screens.
They map to shared widgets in Flutter, not individual screens.

| JSX Component | Purpose | Flutter File |
|---|---|---|
| `android-frame.jsx` | Device frame wrapper used in designs — ignore in Flutter implementation |  N/A |
| `app.jsx` | Top-level app shell — reference for navigation structure | `app.dart` |
| `app-icon.jsx` | App icon design | N/A — used for Play Store assets only |
| `design-canvas.jsx` | Design tool canvas wrapper — ignore in Flutter implementation | N/A |
| `freemium-panel.jsx` | Pro upgrade prompt panel — reusable across screens | `shared/widgets/pro_badge.dart` + upgrade bottom sheet |
| `settings-app.jsx` | Settings screen app shell | `features/settings/presentation/screens/settings_screen.dart` |
| `settings.jsx` | Settings component | Same as above |
| `logbook-app.jsx` | Logbook screen app shell | `features/history/presentation/screens/logbook_screen.dart` |
| `logbook.jsx` | Logbook component | Same as above |
| `edit-entry-app.jsx` | Edit entry app shell | `features/entry_edit/presentation/screens/edit_entry_screen.dart` |
| `edit-entry.jsx` | Edit entry component | Same as above |
| `data-app.jsx` | Data screen app shell | `features/settings/presentation/screens/data_screen.dart` |
| `data.jsx` | Data component | Same as above |
| `account-app.jsx` | Account screen app shell | `features/settings/presentation/screens/account_screen.dart` |
| `account.jsx` | Account component | Same as above |
| `tip-jar.jsx` | Tip jar component | `features/tip_jar/presentation/screens/tip_jar_screen.dart` |
| `tip-confirm.jsx` | Tip confirmation component | `features/tip_jar/presentation/screens/tip_confirmation_screen.dart` |
| `progress.jsx` | History/graph component | `features/history/presentation/screens/graph_screen.dart` |
| `empty-states.jsx` | Empty states component | `shared/widgets/empty_state.dart` |
| `empty-states-app.jsx` | Empty states app shell | Same as above |

---

## Notes for Claude Code

**On `-app.jsx` vs `.jsx` files:**
Claude Design generated pairs of files for most screens — an `-app.jsx` shell
(which includes the Android device frame and navigation chrome) and a `.jsx`
component (the screen content only). For Flutter implementation, reference the
component file (`.jsx`) not the app shell. The Android chrome is handled by
Flutter natively.

**On light vs dark variants:**
The dashboard has both `Skalio Home.html` (dark) and `Skalio Home Light.html`
(light). Implement a single `dashboard_screen.dart` that responds to the
current theme via `Theme.of(context).brightness`. Do not create two separate
screen files.

**On missing HTML pages:**
Some JSX components do not have a corresponding HTML page (e.g. tip
confirmation). In those cases use the parent screen's HTML as layout reference
and the JSX component for interaction detail.

**On the app icon:**
`app-icon.jsx` and `app.jsx` are for visual/branding reference only. Do not
attempt to implement these as Flutter widgets.

**On the Android frame:**
`android-frame.jsx` is a design tool component used to preview screens inside
a device frame. It has no Flutter equivalent — Flutter runs inside the real
device frame natively.

**Always read tokens.css first:**
Every color, spacing value, border radius, and font size used across all
designs originates from `tokens.css`. Reading this file before any UI
implementation prevents hardcoded values from appearing in widget code.
