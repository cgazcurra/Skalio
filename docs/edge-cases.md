# Skalio — Edge Cases & Business Logic Rules

This document defines how the app behaves in non-standard situations.
Claude Code must follow these rules exactly. When in doubt, refer here before
implementing any dashboard, chart, or delta calculation logic.

---

## 1. Weight Entry Limits

Weight values are always stored in kg internally. Limits apply at the input
layer and must be enforced in the WeightPicker widget.

| Unit | Minimum | Maximum |
|---|---|---|
| kg | 30.0 | 300.0 |
| lbs | 66.0 | 660.0 |

The picker range must adapt based on the user's selected unit system from
preferences. Never show the same numeric range for both units.

Decimal places: one decimal place for both units (e.g. 75.2 kg, 165.4 lbs).

The decimal separator must follow device locale using `NumberFormat` from
the `intl` package. Never hardcode `.` or `,` as a decimal separator.

---

## 2. EMA (Trend Weight) Calculation Rules

The moving average is an Exponential Moving Average (EMA) with alpha = 0.1.
All EMA logic lives exclusively in `core/utils/ema_calculator.dart`.

### Minimum entries to display trend weight

| Entries logged | Trend weight display |
|---|---|
| 0 | Do not show. Show empty state. |
| 1 | Show onboarding entry as "Starting weight". Label trend as pending. |
| 2–4 | Show EMA value but label it "Early trend — keep logging" |
| 5+ | Show EMA value as "Trend weight" with no qualifier |

### EMA and gaps in data

The EMA calculator processes entries in chronological order regardless of
calendar gaps. If a user logs week 1, skips week 2, and logs week 3, the
EMA resumes from the last known value at the start of week 3.

This is mathematically correct behaviour. Do not interpolate missing days.
Do not invent data points for days with no entry.

### Chart line behaviour during gaps

If there are 3 or more consecutive calendar days with no entry, break the
trend line visually in the chart. Do not connect the line across the gap.

A gap indicator (subtle vertical dashed line or gap in the path) should
appear at the point where logging resumes. This makes the gap honest and
visible rather than hiding it with a connected line.

Do not interpolate. Do not fill gaps with estimated values.

---

## 3. Delta Calculation Rules

The delta shows the change between the current period's average trend weight
and the most recent prior period that has entries.

### Definition of "current period"

Rolling 7 calendar days ending today. Not Monday-to-Sunday calendar weeks.

### Definition of "comparison period"

The most recent prior 7-day window that contains at least one logged entry.
This window is found by searching backwards from 8 days ago in 7-day
increments until a window with entries is found.

This means:
- If the user logged last week → compare against last week → label "vs last week"
- If the user skipped last week but logged the week before → compare against
  that week → label "vs 2 weeks ago"
- If the user skipped 2 weeks → label "vs 3 weeks ago"
- And so on up to a maximum lookback of 8 weeks

### Delta display rules by scenario

| Scenario | Delta behaviour | Label |
|---|---|---|
| Current 7 days have entries, previous 7 days have entries | Show delta | "vs last week" |
| Current 7 days have entries, previous 7 days empty, older data found | Show delta against last period with data | "vs X weeks ago" |
| Current 7 days have entries, no prior period found within 8 weeks | Hide delta | Show "Not enough history to compare yet" in muted text |
| Current 7 days have no entries | Hide delta entirely | Show "Log your weight to see progress" |
| Fewer than 5 total entries ever | Hide delta | Show "Weekly comparison coming after a few more days" |

### Delta colour

Delta colour is ONLY shown for Pro users who have set a goal.

For free users or users without a goal: show delta in neutral white/muted
colour regardless of direction. No red or green.

For Pro users with a goal:
- Trending toward goal → green
- Trending away from goal → red
- No change → neutral

Losing weight is NOT inherently green. Gaining weight is NOT inherently red.
The colour is relative to the user's stated goal direction only.

---

## 4. Dashboard Empty States

### No entries at all (only onboarding weight or truly nothing)

Show the dashboard layout but replace the trend weight and delta with:
- Trend weight area: "Your trend starts here"
- Subtext: "Log your weight each morning. Your trend appears after a few days."
- CTA button: "Log today's weight"
- Chart area: Empty state illustration (jagged line waiting to appear)

### Fewer than 5 entries

Show the EMA value labelled as "Early trend" with a muted subtext:
"Keep logging — your trend gets more accurate each day."
Hide the delta row entirely.

### 5 or more entries, no prior comparison period

Show trend weight normally.
Hide delta row.
Show muted text: "Weekly comparison coming soon."

### 5 or more entries, comparison period exists

Full dashboard. Show everything.

---

## 5. Welcome Back Behaviour

If the user has not logged any weight for 14 or more consecutive calendar
days and then opens the app:

- Show a subtle welcome back message on the dashboard:
  "Welcome back. Your trend is ready when you are."
- Do not show this message more than once per return session
- Do not make the message dismissible — it auto-disappears after the user
  logs their next weight entry

If the user has not logged for 30 or more days:
- Show the same welcome back message
- Additionally show a muted note below the trend weight:
  "Trend reflects your last logged data. Log today to continue."
- The EMA resumes from the last known value — do not reset it

---

## 6. Chart Behaviour Rules

### Range selector

| Range | Free tier | Pro tier |
|---|---|---|
| 1M (30 days) | Available | Available |
| 3M (90 days) | Locked — show pro badge, tappable to upgrade prompt | Available |
| All | Locked — show pro badge, tappable to upgrade prompt | Available |

Locked ranges are visible but dimmed with a pro lock indicator. They are
not hidden. Tapping a locked range shows a non-aggressive upgrade prompt,
not a hard paywall.

### Chart data points

- Moving average line: continuous, broken only at gaps of 3+ days
- Daily weigh-in dots: shown for all entries regardless of gaps
- Gap indicator: subtle visual break in the trend line at gaps of 3+ days

### Tooltip on touch/scrub

When user touches or scrubs the chart:
- Show vertical crosshair line at touch position
- Show tooltip with:
  - Date (formatted to device locale)
  - Trend weight: "Trend: X kg"
  - Scale weight if entry exists for that date: "Scale: X kg"
  - If no entry for that date: show only trend weight, omit scale weight row

### Y-axis range

Auto-scale to fit the data with padding of 2kg / 4lbs above and below the
min/max values in the visible range. Never start Y-axis at zero — this would
make small weight changes invisible.

---

## 7. Notification Rules

Daily reminder notification behaviour:

- Only fires if user has enabled notifications in settings
- Fires at the user's chosen time
- Does NOT fire if the user has already logged weight that calendar day
- If app is force-closed, notification may not fire — this is a known Android
  limitation, document it in settings with: "Notifications may not work if
  the app is force-closed."
- Notification text: "Time to weigh in. Your trend is waiting." — no weight
  numbers in the notification for privacy reasons

---

## 8. Data Import Rules (CSV)

### Accepted format

```
date,weight
2024-01-01,75.2
2024-01-02,75.8
```

- Date format: ISO 8601 (YYYY-MM-DD)
- Weight: decimal number
- Header row is optional — detect automatically
- Separator: comma or semicolon (detect automatically — semicolons are common
  in European CSV exports)

### Weight unit detection on import

- If values are above 150, assume lbs and convert to kg before storing
- If values are below 150, assume kg and store directly
- Show the user a confirmation before importing:
  "We detected these values as [kg/lbs]. Is that correct?"
- Allow the user to override the detection before confirming

### Duplicate handling

If an imported entry has the same date as an existing entry:
- Do not overwrite silently
- Show a summary: "3 entries already exist for these dates. Keep existing or replace?"
- User chooses. Apply to all duplicates, not one by one.

### Import limits

- Maximum 3,650 entries per import (10 years of daily logging)
- If exceeded, reject with a friendly message and ask user to split the file

### Import errors

If the file cannot be parsed:
- Show a friendly error: "We couldn't read this file. Make sure it's a CSV
  with date and weight columns."
- Never show a technical error or stack trace
- Offer a link to a sample CSV format

---

## 9. Health Connect Sync Rules

- Read weight measurements from Health Connect on app open (background sync)
- Only read entries newer than the last synced timestamp — do not re-import
  all entries on every open
- If a Health Connect entry has the same timestamp as an existing Skalio
  entry, skip it silently (do not duplicate)
- Health Connect entries appear in the logbook with a subtle sync icon to
  distinguish them from manually logged entries
- Users cannot edit Health Connect entries from within Skalio — they must
  edit them in the source app
- If Health Connect permission is revoked, show a non-blocking banner on
  the data settings screen: "Health Connect disconnected. Tap to reconnect."
  Do not show this banner on every screen.

---

## 10. Pro Feature Access Rules

### How pro status is determined

Check `subscription.tier` in Firestore. If `pro` → unlock pro features.
Check happens on app start and after any IAP transaction.

### What happens when pro expires (future subscriptions)

At MVP, pro is granted via tip jar or promo code with no expiry — lifetime
access. Subscription expiry logic is deferred to a future version.

When expiry is implemented:
- Do not remove data — never delete entries when pro expires
- Lock pro UI features gracefully — show them dimmed with upgrade prompts
- Show a one-time "Your pro access has ended" screen on next open after expiry
- Offer a discount at that moment

### Pro locked UI pattern

- Show the feature dimmed/muted
- Overlay a small pro badge (defined in `shared/widgets/pro_badge.dart`)
- Tapping the locked feature opens a non-aggressive upgrade bottom sheet
- Never use a hard full-screen paywall that blocks navigation
- Never hide pro features entirely — always show them as something to unlock

---

## 11. Account Deletion Rules

When a user deletes their account:

1. Show confirmation bottom sheet with explicit warning:
   "This permanently deletes your account and all X weight entries.
   This cannot be undone."
2. Show "Export your data first" link in the confirmation
3. Require the user to type "DELETE" to confirm (prevents accidental deletion)
4. On confirmation:
   - Delete all measurements from Firestore
   - Delete user document and subcollections from Firestore
   - Sign out from Firebase Auth
   - Clear all local SharedPreferences
   - Navigate to sign in screen
5. If deletion fails (network error):
   - Show friendly error: "Something went wrong. Please try again."
   - Do not partially delete — if Firestore deletion fails, do not sign out
6. Google account is NOT deleted — only the Skalio account and data

---

## 12. Onboarding Skip Rules

| Step | Skippable? | Consequence of skipping |
|---|---|---|
| Goal selection | No | Required for app logic |
| Unit preference | No | Required for app logic |
| First weight entry | No | App cannot function without at least one entry |
| Goal weight | Yes | Delta colour and predictions unavailable until set. Promptable later from settings. |
| Google Sign-In | No | Account required for cloud sync and pro access |
| Pro awareness | No | It's informational only, no input required, auto-advances |

If a user force-quits during onboarding before completing required steps,
resume onboarding at the last incomplete step on next open. Do not drop them
into a broken dashboard.

---

## 13. Locale and Internationalisation Rules

- Decimal separator follows device locale via `NumberFormat` from `intl`
- Date formats follow device locale via `DateFormat` from `intl`
- Weight display always uses 1 decimal place regardless of locale
- All user-facing strings are in ARB files — never hardcoded in widgets
- App language follows device language. If device language is Spanish,
  show Spanish. If unsupported language, fall back to English.
- Supported languages at launch: English, Spanish
- Currency in tip jar uses Google Play's regional pricing — no manual
  currency formatting needed in app

---

## 14. Error State Rules

All errors shown to users must be:
- In plain language with no technical details
- Actionable where possible ("Try again", "Check your connection")
- Non-blocking where possible — prefer inline error messages over
  full-screen error states

| Error type | User message | Action offered |
|---|---|---|
| No internet on launch | "You're offline. Your data is safe." | Retry button |
| Firestore write failed | "Couldn't save your entry. Please try again." | Retry button |
| Firestore read failed | "Couldn't load your data. Pull down to refresh." | Pull to refresh |
| Auth failed | "Sign in failed. Please try again." | Retry button |
| Health Connect unavailable | "Health Connect isn't available on this device." | Dismiss |
| IAP failed | "Purchase couldn't be completed. Please try again." | Retry + contact support link |
| CSV import failed | "We couldn't read this file. Make sure it's a CSV with date and weight columns." | Dismiss + sample format link |
| Unknown error | "Something went wrong. Please try again." | Retry button |

Never show exception class names, Firestore error codes, HTTP status codes,
or stack traces to the user under any circumstances.
