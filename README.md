# HealthifyMe

![HealthifyMe banner](assets/banner.png)

**Your Health. Your Goals. Your Transformation.**

HealthifyMe is a responsive, local-first wellness application built with HTML, CSS and vanilla JavaScript. It brings workout planning, nutrition, hydration, daily check-ins, habit tracking and progress views together in one place.

## Included features

### Entry and profile
- Landing page entry; the app never opens directly into a saved session.
- Continue with an email address and optional display name, or continue as Guest without providing either.
- Guided onboarding with body metrics, goals and lifestyle information.
- Local profile only: email is not verified and this is not secure authentication.

### Wellness dashboard
- Daily overview cards for calories, hydration, sleep and steps.
- Check-ins for sleep, steps, weight, mood, energy and notes.
- Seven-day movement trend and weekly wellness recap.
- Weight history view using only manually recorded values.
- Five daily habit checkboxes with daily completion count.

### Nutrition and hydration
- Meal diary with calories, protein, carbohydrates and fats.
- Water log with 250 ml and 500 ml quick-add actions, undo and progress bar.
- Daily macro and calorie progress based on the profile targets.

### Workouts and wellness guide
- Rule-based weekly workout planning and suggested sessions.
- Exercise library, workout session flow and workout history.
- Offline wellness guidance for exercise, nutrition, sleep, hydration and stress.

### App features
- Light, dark and system appearance modes.
- Daily reminder time preference and test notification.
- Installable PWA support and service-worker caching for the app shell.
- JSON export and delete-local-data controls.
- Responsive layout and keyboard focus styling.

## Run locally

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in a modern browser. For PWA installation and offline caching, use localhost or an HTTPS host; service workers do not work from a plain `file://` URL.

## GitHub Pages

1. Create a repository and upload the complete folder contents to its root.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and `/(root)`, then save.
4. Open the published GitHub Pages URL over HTTPS.

## Project structure

```text
HealthifyMe/
├── index.html
├── manifest.webmanifest
├── service-worker.js
├── README.md
├── .nojekyll
└── assets/
    ├── banner.png
    ├── banner.svg
    └── icon.svg
```

## Privacy, authentication and reminders

- User information and logs are stored in this browser's `localStorage`; data is not encrypted and does not sync between devices.
- Email entry is a local profile identifier only. There is no password, email verification, OAuth or cloud account.
- Guest mode does not request a name or email.
- Reminder preferences are saved locally. Browser notifications require permission and are available only while the app is open; this static app cannot send background or guaranteed scheduled push notifications.
- Export your data before clearing browser storage. Avoid shared devices for personal information.
- Health metrics are manually entered and wellness guidance is general education, not diagnosis or treatment.

## Suggested production upgrades

For a public, multi-user launch, add a secure backend, verified authentication, encrypted storage, account recovery, consent/privacy controls, data retention policy, accessibility audit and automated end-to-end testing. Connect wearable and food databases only with clear user consent.

## License

No license has been selected. Add a license before permitting reuse.

## Version 3.0 update notes

- Added a returning-user action so saved local profiles resume only after an explicit click.
- Added a manually recorded weight trend and daily habit checklist with streak count.
- Added light/dark/system theme preferences.
- Added a daily reminder time preference and test notification. Reminder delivery is limited to an open app tab in this static build.
- Added PWA manifest, app icon and offline app-shell cache.
- Sign-out and delete-data actions now clear app preferences and reminder markers as well as profile and tracking records.
