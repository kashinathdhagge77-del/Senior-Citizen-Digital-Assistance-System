# Senior Citizen Digital Assistance System

A mobile-first, accessible web prototype designed for older adults and users with limited digital experience. It helps with four everyday needs using plain language, large tap targets, high-contrast colors, and device-only browser storage.

## Features

1. **Quick Help and SOS**
   - Add, edit, call, and remove trusted contacts (saved locally in `localStorage`).
   - Prominent SOS Help button that opens a confirmation screen with a large **Cancel** option to avoid accidental taps.
   - Optional one-time browser location check (`navigator.geolocation`) with explicit user permission and an opt-in checkbox before including coordinates in a prepared message.
   - Opens the device's own phone (`tel:`) or messaging (`sms:`) app and clearly notes that it depends on device/network availability and does not replace official emergency services.

2. **Medicine Reminders**
   - Add, edit, and delete medicine reminders with name, time, optional simple instructions, and optional repeat weekdays.
   - Clear daily schedule with large **Taken** and **Skip** buttons and visible text status.
   - In-app reminder banner while the website is open, plus opt-in browser notifications (requested only when the user clicks to turn them on) with an honest notice about closed-tab and offline limits.
   - Clear notice that the app does not recommend medicines, change doses, or give medical advice.

3. **Voice-Guided Phone Help**
   - Step-by-step guides for common phone tasks (making a video call, sending a text message, increasing text size, answering/silencing calls, connecting to Wi-Fi).
   - Displays one step at a time with large **Speak**, **Repeat**, **Stop Voice**, **Back**, and **Next** controls.
   - Uses the browser's `speechSynthesis` API when available, with readable text always shown and a clear fallback notice when speech is unavailable.

4. **Appointments and Visits**
   - Add, edit, complete, and delete doctor appointments, community events, and family visits in chronological order.
   - Optional contact name and direct-call phone number.
   - In-app reminders and opt-in browser notifications with the same device/browser limit disclosures.

5. **Bilingual English and Kannada (ಕನ್ನಡ) Support**
   - Visible language selector in the header, Home screen, and Data & Privacy screen.
   - Translates all navigation, buttons, form labels, errors, reminders, sample preview items, and voice-guided instructions, using `Noto Sans Kannada` for crisp readability.
   - Persists the chosen language in `localStorage` across screens and browser reloads, and uses Kannada speech synthesis (`kn-IN`) when supported by the user's browser.

6. **Data and Privacy**
   - All data is stored locally on the user's device via `localStorage`—no login, no backend server, and no external tracking.
   - Includes a **Text Size** toggle (Standard 18px / Larger 21px), a **Restore Sample Preview Data** option, and a **Clear All Data on This Device** action with confirmation.

## Setup and Run Instructions

### Prerequisites

- Node.js (v18 or newer recommended)
- npm

### Install Dependencies

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

The application runs on port `3000` (for example `http://localhost:3000`).

### Type-Check and Build for Production

```bash
npm run lint
npm run build
```

## Notes on Sample Data and Privacy

- On first load, fictional sample contacts, medicines, and appointments are populated so the prototype can be explored right away.
- You can edit, delete, restore sample data, or wipe all stored data anytime from **Data & Privacy**.
- No real personal data, medical advice, API keys, or secrets are stored in this repository.
