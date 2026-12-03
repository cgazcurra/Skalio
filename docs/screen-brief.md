# Skalio — Screen Design Brief
> MVP Screen List with Descriptions and Claude Design Prompts

---

## Design System Reference

Before prompting individual screens, establish these constants in every prompt:

**App:** Skalio — Android weight trend tracker. Moving average replaces daily weigh-ins.  
**Audience:** Adults actively managing their weight (losing, gaining, or maintaining). Daily use, morning routine, half-asleep.  
**Tone:** Calm, honest, non-judgmental. Not a diet app. A clarity app.  
**Theme:** Support both dark and light. Default follows system. Dark theme reference: deep dark backgrounds (#0f0f13 family), indigo/violet gradient accent line, muted surfaces.  
**Typography:** Clean, modern sans-serif. Numbers should feel precise and satisfying.  
**Platform:** Android native feel. Material 3 design language. Respect safe areas, bottom navigation bar, gesture indicators.  
**Key principle:** Every screen should feel like it belongs to the same calm, trustworthy system. No loud colors. No aggressive CTAs. The data is the hero.

---

## Onboarding Flow

---

### Screen 1 — Emotional Hook

**Description:**  
The very first screen a new user sees after install. No login yet. Pure emotional connection. The goal is to make the user feel understood before asking anything of them. Should communicate: "the scale number you saw this morning doesn't tell the whole story — we do."

**Key elements:**  
- Full screen, immersive  
- A single powerful headline  
- A brief subheadline that names the pain  
- A subtle visual — perhaps an abstract weight trend line going up and down with a smooth average line cutting through it  
- A single CTA button: "Get started"  
- No logo dominance — brand should feel subtle here  

**Claude Design Prompt:**  
```
Design the onboarding welcome screen for Skalio, an Android weight trend tracking app.

Visual style: Dark theme. Deep background (#0f0f13). Sophisticated, calm, modern. 
NOT a diet app — this is a clarity and insight app.

Layout:
- Full screen immersive design
- Top 60%: A beautiful abstract data visualization — a jagged daily weight line 
  (dots or small marks) with a smooth glowing moving average trend line cutting 
  through it cleanly. The trend line should be a subtle indigo-to-violet gradient. 
  This is the core metaphor of the app.
- Bottom 40%: Text and CTA

Copy (use exactly):
- Headline: "The scale lied to you."
- Subheadline: "Your weight jumps around every day. That doesn't mean your progress 
  isn't real. Skalio shows you what's actually happening."
- CTA button: "Get started"

Typography: Bold, high contrast headline. Clean subheadline in muted tone.
Button: Full width, rounded corners, indigo/violet gradient fill.
Feel: Like opening a premium health app for the first time. Calm confidence.
Platform: Android. Respect bottom gesture bar safe area.
```

---

### Screen 2 — Goal + Unit Preference

**Description:**  
A single screen combining two quick questions: what is the user's goal (lose / gain / maintain) and what unit system do they prefer (kg / lbs). These are big tappable card choices — not dropdowns. Should feel like a personality quiz, not a form.

**Key elements:**  
- Goal selection: 3 large cards — Lose weight / Gain weight / Maintain  
- Unit selection: 2 toggle options — kg / lbs  
- Progress indicator (step 1 of 5 or similar dots)  
- "Continue" CTA  
- Each goal card could have a subtle icon or illustration  

**Claude Design Prompt:**  
```
Design the goal and unit selection onboarding screen for Skalio (Android weight 
trend tracker).

This is step 2 of 6 in onboarding. The user is choosing their goal and preferred 
weight unit. Make it feel like a quick personality quiz, not a form.

Layout:
- Top: Small progress dots (step 2 of 6 active)
- Section 1 — "What's your goal?" 
  Three large tappable cards in a column or 2+1 grid:
  • Lose weight (subtle downward trend icon)
  • Gain weight (subtle upward trend icon)  
  • Maintain (subtle flat/stable icon)
  Selected state: card gets a soft indigo border glow and slightly elevated appearance
  
- Section 2 — "Which unit?" 
  Two pill-style toggle buttons side by side: kg | lbs
  Selected state: filled indigo background

- Bottom: "Continue" full-width rounded button (disabled until goal selected)

Style: Dark theme. Generous spacing. Cards should feel solid and satisfying to tap.
No aggressive fitness imagery. Clean, modern, neutral.
Platform: Android Material 3. Respect safe areas.
```

---

### Screen 3 — First Weight Entry

**Description:**  
The user enters their current weight for the first time. This happens during onboarding — before they even reach the dashboard — so they arrive with data already in the app. The entry mechanism is a large, satisfying scroll wheel (drum roll picker), not a keyboard. The number should feel important and precise.

**Key elements:**  
- Large scroll wheel / drum picker for weight  
- Unit displayed clearly next to the number (kg or lbs based on previous selection)  
- A reassuring subtext: "This is just your starting point. The trend matters, not today's number."  
- Progress indicator  
- "Continue" CTA  

**Claude Design Prompt:**  
```
Design the first weight entry screen for Skalio (Android weight trend tracker).
This is step 3 of 6 in onboarding.

The user is logging their weight for the first time. The input method is a large 
scroll wheel / drum picker — NOT a keyboard input. Think iOS-style number picker 
but for Android Material 3.

Layout:
- Top: Progress dots (step 3 of 6 active)
- Headline: "What do you weigh today?"
- Subtext (muted, smaller): "This is just your starting point. The trend is what matters."
- Center: Large scroll wheel picker
  • Three columns: whole number | decimal | unit (kg or lbs, selected from the previous step, so it only shows one or the other)
  • The selected row should be visually highlighted — slightly larger, brighter
  • Adjacent rows fade in opacity above and below
  • The picker should look satisfying and tactile
- Bottom: "Continue" full-width rounded button

Style: Dark theme. The weight number in the picker should feel precise and important — 
use a monospaced or tabular number font for the selected value.
The overall feel: calm and non-judgmental. Not a moment of shame, a moment of starting.
Platform: Android. Material 3.
```

---

### Screen 4 — Goal Weight (Optional)

**Description:**  
Optionally, the user sets a target weight. This is skippable — make the skip option clearly visible and non-shameful. Uses the same scroll wheel as Screen 3 but with a goal weight value. Also shows a brief "why this matters" tooltip.

**Key elements:**  
- Same scroll wheel as Screen 3  
- "Skip for now" text link clearly visible  
- Brief tooltip or subtext explaining what goal weight unlocks  
- Progress indicator  

**Claude Design Prompt:**  
```
Design the optional goal weight screen for Skalio (Android weight trend tracker).
This is step 4 of 6 in onboarding. It is OPTIONAL — the user can skip it.

Layout:
- Top: Progress dots (step 4 of 6 active)
- Headline: "Set a goal weight" 
- Subtext: "Optional — you can always set this later. Used for predictions and 
  progress tracking."
- A small informational card or callout showing what this unlocks:
  "Unlock: goal date predictions, progress percentage, trend colors"
  Style this as a soft glowing info chip or card — not a hard sell
- Center: Same scroll wheel / drum picker as previous screen
- Bottom: 
  • "Continue" primary full-width button
  • "Skip for now" text link below button, clearly visible but not dominant

Style: Dark theme. The skip option should not feel like giving up — use neutral 
language and muted styling. The info card should feel like a helpful hint, not a paywall teaser.
Platform: Android. Material 3.
```

---

### Screen 5 — Google Sign-In

**Description:**  
Account creation via Google Sign-In. The user has already entered their weight, so they have something to "save" now — conversion will be higher. This screen explains why an account matters (data safety, cross-device) and presents Google Sign-In as the single action.

**Key elements:**  
- Brief value prop for signing in: "Your data, safe and synced"  
- 3 brief benefit bullets (cloud backup, cross-device, data ownership)  
- Google Sign-In button (official styling required)  
- Progress indicator  

**Claude Design Prompt:**  
```
Design the Google Sign-In screen for Skalio (Android weight trend tracker).
This is step 5 of 6 in onboarding.

The user has already entered their starting weight. Now we ask them to create an 
account to save it. Frame this as data protection, not a gate.

Layout:
- Top: Progress dots (step 5 of 6 active)
- A simple icon or illustration representing cloud/sync safety (not generic cloud clipart — 
  something minimal and elegant)
- Headline: "Keep your data safe"
- 3 benefit rows with small icons:
  • "Automatic cloud backup — never lose your history"
  • "Access from any device"
  • "Your data belongs to you — export anytime"
- Google Sign-In button: Use official Google button styling 
  (white background, Google logo, "Continue with Google" text)
  Full width, prominent placement
- Below button: Small privacy note in muted text: 
  "We only store your email for account recovery. We never sell your data."

Style: Dark theme. The illustration/icon should feel trustworthy and calm — 
think shield or gentle lock, not a scary security warning. 
The Google button should stand out clearly against the dark background.
Platform: Android. Material 3.
```

---

### Screen 6 — Pro Awareness (Coming Soon)

**Description:**  
The final onboarding screen before the dashboard. A brief, non-aggressive preview of what pro features are coming. Sets expectations, builds anticipation, and plants the upgrade seed without feeling like a paywall. Then drops the user into the free dashboard.

**Key elements:**  
- "You're all set" confirmation feeling  
- 3–4 pro features previewed with icons (goal date prediction, trend colors, caloric estimate, extended history)  
- "Free for the first 3 months" or similar launch message if applicable  
- CTA: "Start tracking" (takes to dashboard)  

**Claude Design Prompt:**  
```
Design the pro awareness / "you're all set" final onboarding screen for Skalio 
(Android weight trend tracker). This is step 6 of 6.

The user has completed onboarding. This screen celebrates that, gives a brief 
non-aggressive preview of upcoming pro features, then sends them to the app.

Layout:
- Top: A subtle completion indicator — step 6/6 all filled, or a small checkmark animation
- Headline: "You're ready."
- Subheadline: "Skalio will show you your true weight trend from day one."
- A "Coming soon with Pro" section — styled as a soft glowing card or feature list:
  • Goal date predictions
  • Trend color feedback (green/red based on your goal)
  • Estimated caloric deficit/surplus
  • Full history and extended charts
  Prefix with: "Unlock when you're ready:" — not pushy
- Bottom: Large primary CTA "Start tracking" (indigo/violet gradient)

Style: Dark theme. This should feel like a warm sendoff, not a paywall screen. 
The pro features should feel exciting and optional, not blocked or pressured.
Celebratory but calm. The CTA should be the most prominent element.
Platform: Android. Material 3.
```

---

## Core App Screens

---

### Screen 7 — Dashboard

**Description:**  
The most important screen in the app. Seen every morning. Shows the moving average (trend weight), the delta vs last week, a 30-day trend chart, and a quick-log button. This is where the app lives or dies. Should feel calm, clear, and satisfying to open.

**Key elements:**  
- Current trend weight (large, prominent number)  
- Delta vs last week (number + directional indicator, neutral color — no goal-aware color in free tier)  
- 30-day trend chart (moving average line + daily dots)  
- Last logged weight + date  
- Floating action button or prominent "Log today's weight" CTA  
- Bottom navigation bar  

**Claude Design Prompt:**  
```
Design the main dashboard screen for Skalio (Android weight trend tracker).

This is the screen users open every morning. It must feel calm, clear, and 
satisfying. The moving average trend weight is the hero — not the daily scale number.

Layout (top to bottom):
- Top bar: App name "Skalio" left-aligned, settings icon right
- Hero section:
  • Label: "Trend weight" (small, muted, uppercase)
  • Large number: e.g. "84.3 kg" — this should be the biggest element on screen
  • Below: Delta row showing change vs last week: 
    "↓ 0.8 kg this week" — use neutral white/muted color (NOT red/green — free tier)
  • Below delta: "Last logged: 85.1 kg · this morning" in muted small text
- Chart section:
  • 30-day trend chart — moving average line (indigo/violet gradient) 
    with scattered daily weigh-in dots (muted)
  • Range selector: 1M / 3M / All tabs
  • Chart should feel interactive (hint at tap/hover)
- Bottom: "Log weight" prominent button or FAB 
  (floating action button, indigo, bottom right)
- Bottom navigation: 4 items — Home (active), History, Stats, Settings

Style: Dark theme. Generous white space. The trend weight number should feel 
important and precise — monospaced or tabular figures.
The chart is secondary to the number — don't let it dominate.
No aggressive CTAs. No ads. No clutter.
Platform: Android Material 3. Respect safe areas and gesture navigation bar.
```

---

### Screen 8 — Weight Log Entry

**Description:**  
The daily weight logging screen. Accessed by tapping the FAB on the dashboard. Should be fast, frictionless, and satisfying. The scroll wheel input is the core interaction. This screen is used every single morning — it must be effortless.

**Key elements:**  
- Large scroll wheel picker (same as onboarding Screen 3)  
- Current date displayed  
- Yesterday's weight shown as reference  
- Optional note field (small, collapsible — for future use)  
- "Log weight" confirmation button  

**Claude Design Prompt:**  
```
Design the daily weight log entry screen for Skalio (Android weight trend tracker).

This screen opens when the user taps "Log weight". It should be ultra-fast and 
satisfying. The user is half-asleep, just stepped off the scale. Minimum friction.

Layout:
- Top: Back arrow left, "Log weight" title center, today's date right (muted)
- Reference row: "Yesterday: 85.4 kg" — small, muted, helpful context
- Center: Large scroll wheel / drum picker (same style as onboarding)
  • Columns: whole number | . | decimal | unit
  • Selected row highlighted, adjacent rows fade
  • Should feel tactile and satisfying
- Optional note: A small "Add note" collapsed chip below the picker 
  (e.g. "Add context: salty food, travel, time of month...")
  Tapping expands a minimal text field
- Bottom: "Log weight" full-width primary button (indigo gradient)

Style: Dark theme. The picker should dominate the screen — this is the entire 
purpose of this screen. Everything else is secondary.
The note field should be subtle — don't make it feel required.
Micro-interaction hint: when the user confirms, the number should animate into 
place satisfyingly.
Platform: Android Material 3.
```

---

### Screen 9 — Log Confirmation

**Description:**  
The brief feedback screen or animation shown immediately after logging. A satisfying moment. Shows the new trend weight, the update to the moving average, and a brief contextual message. This is where the dopamine hit happens.

**Key elements:**  
- The new trend weight displayed prominently  
- A small animation showing the trend line updating  
- A brief contextual one-liner (e.g. "Trend is moving in the right direction" or "Great consistency this week")  
- Auto-dismiss after 2–3 seconds or tap to dismiss  

**Claude Design Prompt:**  
```
Design the weight log confirmation screen for Skalio (Android weight trend tracker).

This appears immediately after the user logs their weight. It should feel like a 
satisfying payoff — calm, positive, not over-the-top. Think: a gentle reward, 
not confetti explosion (that comes later for milestones).

Layout:
- Center of screen (modal overlay or full screen):
  • A subtle animated checkmark or pulse at the top
  • "Logged" in small muted label
  • The weight they just entered: e.g. "85.1 kg" — medium size
  • Arrow pointing down to:
  • "Trend weight: 84.3 kg" — slightly larger, more prominent (this is the real number)
  • A small contextual message below:
    e.g. "Trend is moving steadily. Keep it up." — muted, short, non-preachy
- Bottom: "Done" text button or auto-dismiss indicator (small dot timer)

Style: Dark theme. Calm and satisfying. The transition from logged weight → trend 
weight should feel meaningful — it's the core concept of the app made visible.
No bright celebrations. Subtle animation: the trend number could count up/settle.
Platform: Android Material 3.
```

---

### Screen 10 — Graph / History View

**Description:**  
Full-screen expanded chart view. Allows the user to explore their trend over time. Free tier shows last 30 days. Range selectors (1M / 3M / All — with 3M and All prompting an upgrade). Interactive chart with touch scrubbing.

**Key elements:**  
- Full-screen chart (moving average line + daily dots)  
- Range selector tabs: 1M (active/free) / 3M (pro lock) / All (pro lock)  
- Stats below chart: start weight, current trend, total change  
- Touch-scrubbing tooltip showing date + trend weight on finger position  
- Smooth, interactive feel  

**Claude Design Prompt:**  
```
Design the graph / history screen for Skalio (Android weight trend tracker).

This is the expanded chart view. The free tier shows 30 days. The 3M and All 
ranges are pro-locked but visible.

Layout:
- Top: Back arrow, "Progress" title
- Range tabs: "1M" (active, free) | "3M" (pro lock icon) | "All" (pro lock icon)
  Pro-locked tabs are visible but dimmed with a small lock icon — not hidden
- Full-width chart (tall, takes up ~55% of screen):
  • Moving average line: indigo-to-violet gradient, 2.5px stroke
  • Daily weigh-in dots: small, muted grey
  • Touch/scrub interaction: vertical line follows finger, 
    tooltip shows date + "Trend: X kg / Scale: X kg"
  • X-axis: date labels, Y-axis: weight labels (clean, minimal)
  • Subtle area fill under trend line
- Stats row below chart (3 columns):
  • Start: [weight]
  • Change: [+/- amount] 
  • 7-day avg: [weight]
- Below stats: A pro upsell card (soft, non-aggressive):
  "See your full history — unlock with Pro"
  Small, muted, with a chevron

Style: Dark theme. The chart is the entire purpose of this screen — let it breathe.
Generous padding. The pro lock on the tabs should feel like a natural affordance, 
not a hard wall.
Platform: Android Material 3. Respect safe areas.
```

---

### Screen 11 — Logbook

**Description:**  
A chronological list of all weight entries. Shows date, scale weight, and trend weight for each entry. Allows edit and delete via long press or swipe. Free version shows all historical entries (data access should never be paywalled).

**Key elements:**  
- List of entries, most recent first  
- Each row: date, scale weight, trend weight, delta indicator  
- Swipe to delete / long press for options  
- Search or filter (future — not MVP)  
- Empty state for first-time users  

**Claude Design Prompt:**  
```
Design the logbook screen for Skalio (Android weight trend tracker).

This is a scrollable list of all weight entries. Clean, data-focused, easy to 
scan. Most recent entry at top.

Layout:
- Top: Back arrow, "Logbook" title, entry count in muted text (e.g. "47 entries")
- List of entries (most recent first). Each row:
  • Left: Date — "Mon 6 May" — medium weight
  • Center: Scale weight — "85.1 kg" — primary
  • Right: Trend weight — "84.3 kg" with small trend arrow (↓ or ↑) — muted label "trend"
  • Subtle separator between rows
  • Rows grouped by month with sticky month headers: "May 2026", "April 2026" etc.
- Swipe left on a row: reveals Delete action (red)
- Long press: shows Edit / Delete options

Empty state (no entries yet):
  • Centered illustration (simple, abstract scale or trend line)
  • "No entries yet"
  • "Log your first weight to get started" 
  • CTA button linking to log entry screen

Style: Dark theme. Dense but readable list. Use tabular/monospaced figures for 
the weight numbers so columns align cleanly. 
Month headers should be clearly distinguished from rows.
Platform: Android Material 3. Swipe gestures follow Material conventions.
```

---

### Screen 12 — Single Entry Edit

**Description:**  
Edit a specific weight entry. Accessed by swiping or long-pressing a logbook entry. Same scroll wheel as the log entry screen but pre-populated with the existing value. Also allows changing the date.

**Key elements:**  
- Pre-populated scroll wheel with existing weight  
- Date selector (date picker)  
- Optional note field  
- Save / Cancel actions  

**Claude Design Prompt:**  
```
Design the edit entry screen for Skalio (Android weight trend tracker).

The user is editing an existing weight log entry. Pre-populated with current values.

Layout:
- Top: "Cancel" text button left, "Edit entry" title center, "Save" text button right
- Date row: 
  • Label "Date" with current date displayed
  • Tapping opens a standard Material 3 date picker
- Weight section:
  • Same large scroll wheel / drum picker as log entry screen
  • Pre-populated with the existing logged weight
- Note section:
  • Small "Note" label
  • Text field (single line, expandable) — pre-populated if note exists, empty otherwise
- Destructive action: "Delete this entry" text in muted red at the bottom
  (not a button — a text link to avoid accidental taps)

Style: Dark theme. Should feel consistent with the log entry screen (Screen 8).
The delete option should be accessible but not accidentally tappable.
Platform: Android Material 3.
```

---

## Settings & Profile Screens

---

### Screen 13 — Main Settings / Profile

**Description:**  
The central settings screen. Contains profile preferences, data settings, notification configuration, and account options. Clean list layout with clear sections.

**Key elements:**  
- Profile section: goal, target weight, unit, theme  
- Data section: Health Connect, CSV import (links to their own screens)  
- Notifications section: daily reminder toggle + time picker  
- Account section: email, logout, delete account  
- Tip jar link  

**Claude Design Prompt:**  
```
Design the main settings screen for Skalio (Android weight trend tracker).

Standard settings layout — clean, readable, well-sectioned. No clutter.

Layout (grouped list with section headers):

PROFILE
• Goal — "Lose weight" (tappable, opens selector with options "Lose weight", "Maintain", "Gain weight")
• Target weight — "75 kg" (tappable, opens picker)
• Unit system — "Metric (kg)" (tappable, toggles between "Metric (kg)" and "Imperial (lbs)")
• App theme — "System default" (tappable: Light / Dark / System)

DATA
• Health Connect — "Connected" or "Not connected" with status indicator (tappable)
• Import CSV — (tappable, navigates to import screen)
• Export data — (tappable)

ACCOUNT
• Account email — "user@gmail.com" (muted, not tappable)
• Log out — (tappable)
• Delete account — (tappable, muted red text)

SUPPORT
• Support Skalio ☕ — (tip jar, tappable)
• Privacy policy — (tappable)
• Version — "1.0.0" (muted, not tappable)

Style: Dark theme. Standard Material 3 settings list pattern. 
Section headers clearly distinguish groups. 
Destructive actions (delete account) should be visually de-emphasized 
but accessible. Pro badge on locked items should be subtle.
Platform: Android Material 3.
```

---

### Screen 14 — Data Screen (Health Connect + CSV Import)

**Description:**  
The data management screen, nested under settings. Shows Health Connect connection status and allows CSV import. Two distinct sections — sync and import. Clean, functional, no unnecessary decoration.

**Key elements:**  
- Health Connect section: connection status, connect/disconnect button, what data is read  
- CSV import section: import button, format instructions, last import info  
- Export section (future / pro)  

**Claude Design Prompt:**  
```
Design the data management screen for Skalio (Android weight trend tracker).
Accessed from Settings. Handles Health Connect sync and CSV import.

Layout:
- Top: Back arrow, "Data" title

HEALTH CONNECT section:
• Header: "Health Connect" with the Health Connect logo/icon
• Status row: 
  - If connected: green dot + "Connected — reading weight data"
  - If not: grey dot + "Not connected"
• What we read: small muted text: "Weight measurements only. Nothing else."
• Button: "Connect Health Connect" or "Disconnect" depending on state
• Brief explanation: "Weight logged in other apps will automatically appear in Skalio"

IMPORT section:
• Header: "Import from CSV"
• Description: "Import your history from Libra, WeightFit, or any app that exports CSV"
• Button: "Import CSV file" (outlined, secondary style)
• Small format note: "Format: date, weight (kg or lbs). One entry per row."
• Last import info if applicable: "Last import: 47 entries · 3 May 2026"

EXPORT section (pro-locked):
• Header: "Export data"  
• "Export your full history as CSV" — greyed out with pro badge
• "Upgrade to Pro to export"

Style: Dark theme. Functional and clear. No unnecessary decoration.
Health Connect section should use official Health Connect branding if possible.
Platform: Android Material 3.
```

---

### Screen 15 — Account Screen

**Description:**  
Account management. Shows the signed-in Google account, provides logout, and the account deletion flow. Deletion should have a confirmation step to prevent accidents.

**Key elements:**  
- Google account info (avatar, email)  
- Log out button  
- Delete account (with warning and confirmation)  
- Data export reminder before deletion  

**Claude Design Prompt:**  
```
Design the account screen for Skalio (Android weight trend tracker).
Accessed from Settings.

Layout:
- Top: Back arrow, "Account" title
- Account card:
  • Google profile photo (circular avatar)
  • Name + email
  • "Signed in with Google" muted label
- Log out: 
  • Standard list item "Log out" with exit icon
- Danger zone section (clearly separated, perhaps with a subtle red tint border):
  • Section header: "Danger zone"
  • "Delete account" — red text, list item
  • Tapping opens a confirmation bottom sheet or dialog:
    - "Are you sure?"
    - Warning: "This permanently deletes your account and all weight history. 
      This cannot be undone."
    - "Export your data first" link (reminds them to export before deleting)
    - "Delete permanently" red button
    - "Cancel" secondary button

Style: Dark theme. The danger zone should feel clearly separated and serious 
without being alarming for normal use. The confirmation dialog should be 
unambiguous about permanence.
Platform: Android Material 3. Use bottom sheet for confirmation.
```

---

## Monetization Screens

---

### Screen 16 — Tip Jar

**Description:**  
The tip jar screen. Accessed from Settings. This is where the user can voluntarily support development. The tone is personal and warm — written from a solo developer perspective, not corporate. Three tip amounts. No pressure, no locked features.

**Key elements:**  
- A personal, human message from the developer  
- Three tip amounts (e.g. ☕ $1.99 / 🍕 $4.99 / 🎉 $9.99)  
- Clear messaging: "no features locked — this is purely optional support"  
- Thank you state after purchase  

**Claude Design Prompt:**  
```
Design the tip jar / support screen for Skalio (Android weight trend tracker).
Accessed from Settings. Solo developer, personal tone.

This screen should feel warm, human, and completely pressure-free. 
NOT a paywall. A voluntary way to say thank you.

Layout:
- Top: Back arrow, "Support Skalio" title
- Developer message card (warm, personal tone):
  Photo placeholder (or simple avatar illustration) of developer
  Message: "Hi — I'm [name], the solo developer behind Skalio. I built this 
  because I was frustrated with apps that made me anxious about the scale. 
  If Skalio has helped you, a coffee means a lot. No pressure — 
  the app is fully free either way."
- Three tip options as cards in a row:
  • ☕ Coffee — $1.99
  • 🍕 Pizza — $4.99  
  • 🎉 Celebrate — $9.99
  Each card: emoji large, label below, price below that
  Selected state: soft glow border
- "Tip" button (activates after selection): full width, indigo gradient
- Below button: "No features are locked behind tips. This is purely optional."
  Muted small text.

Thank you state (after purchase):
  • Animated heart or warm confirmation
  • "Thank you so much. It genuinely helps." 
  • Back button

Style: Dark theme but warmer than the rest of the app — maybe slightly warmer 
surface color on the message card. Human, not corporate. 
Emoji should be the dominant visual — they make it feel playful and low-pressure.
Platform: Android Material 3.
```

---

### Screen 17 — Tip Confirmation

**Description:**  
The post-purchase thank you shown after a successful tip. Brief, warm, genuine. Auto-dismisses or has a simple close button.

**Key elements:**  
- Warm confirmation message  
- Small animation (heart, stars, or similar — subtle not explosive)  
- Genuine thank you copy  
- Close / Back to app button  

**Claude Design Prompt:**  
```
Design the tip confirmation / thank you screen for Skalio (Android weight trend tracker).
Shown immediately after a successful tip purchase.

This should feel genuinely warm and human — not a generic "purchase successful" screen.

Layout:
- Center of screen (full screen or modal):
  • A gentle animation at top: animated heart or rising stars — subtle, not fireworks
  • Large "Thank you" headline
  • Personal message: "This genuinely helps keep Skalio growing. 
    I really appreciate it."
  • The tip amount they chose: "You tipped $4.99 ☕" — in a soft chip/badge
- Bottom: "Back to Skalio" button (secondary/outlined style — not too prominent, 
  the thank you is the focus)

Style: Dark theme, but this one moment can be slightly warmer/lighter in tone.
The animation should feel like a gentle celebration — not an explosion.
Copy must feel like it was written by a real person, not a corporation.
Platform: Android Material 3.
```

---

## System States

---

### Screen 18 — Empty States

**Description:**  
Empty states for the main screens that users will see on day one. Dashboard empty state (no entries yet), Graph empty state, Logbook empty state. These are the first impressions for new users — they should motivate action, not feel like errors.

**Key elements:**  
- Relevant illustration or abstract visual for each context  
- Clear, friendly message  
- Action CTA where appropriate  
- Should feel consistent with the overall design language  

**Claude Design Prompt:**  
```
Design the empty state screens for Skalio (Android weight trend tracker).
Design three variants: Dashboard, Graph, and Logbook.

These are seen by brand new users. They should feel encouraging and clear — 
not like error states. The user just signed up and hasn't logged enough data yet.

DASHBOARD EMPTY STATE:
• Abstract illustration: a blank chart area with dotted lines suggesting 
  where a trend line will appear — anticipation, not emptiness
• Headline: "Your trend starts here"
• Subtext: "Log your weight each morning and watch your true trend emerge. 
  The first few days build the picture."
• CTA: "Log your first weight" button (primary, indigo)

GRAPH EMPTY STATE:
• Simple illustration: a clean axis with just the starting point dot
• Headline: "Not enough data yet"  
• Subtext: "Log at least 3–5 days to see your trend line appear."
• No CTA needed — just informational

LOGBOOK EMPTY STATE:
• Clean list illustration with faded placeholder rows
• Headline: "No entries yet"
• Subtext: "Your weight history will appear here."
• CTA: "Log weight" button (secondary/outlined)

Style: All three dark theme. Illustrations should be abstract and minimal — 
not cartoon characters or stock photo people. 
The dot-trend-line motif from the onboarding should be echoed here.
Platform: Android Material 3.

Design all three on the same canvas for reference comparison.
```

---

## Notes for Design Sessions

**Always include in every prompt:**
- "Dark theme, Material 3, Android"
- "Respect safe areas and bottom gesture navigation bar"
- "Indigo/violet accent (#818cf8 to #a78bfa gradient range)"
- "No aggressive CTAs, no diet culture language, calm tone"

**Things to decide in design session:**
- Final typography pairing (suggest: DM Sans for UI + DM Mono for numbers)
- Exact color tokens (background, surface, text primary, text secondary, accent, success, muted)
- Bottom navigation icons and labels
- App icon concept

**Reference chart:** See `weight-chart-preview.jsx` for the established chart visual language.
```
