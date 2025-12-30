# CycleWise

CycleWise is a **private menstrual cycle tracker** built with **React Native** and **Expo**. It helps users track periods, predict ovulation, and monitor daily logs—all locally on the device without requiring a login.

---

## Features

- 🔒 Optional 4-digit privacy PIN
- 📅 Cycle overview & calendar view
- 📝 Daily log of mood and symptoms
- ⚠️ Educational insights only; not medical advice
- 🎨 Soft, modern UI with a pink/purple theme
- Offline-first: all data stored locally

---

## Screens

1. Welcome & Onboarding
2. Setup Cycle Information
3. Cycle Overview
4. Calendar View
5. Daily Log
6. Privacy & Settings
7. Logs History

---

## Tech Stack

- **React Native** (Expo managed workflow)
- **Expo Go** for development
- **TailwindCSS (via CDN)** for web styling (if using web preview)
- **Lucide React Native** for icons
- **@react-native-async-storage/async-storage** for local storage

---

## Installation

1. Clone the repo:

```bash
git clone <repo-url>
cd CycleWise
````

2. Install dependencies:

```bash
npm install
```

3. Start the project in Expo Go:

```bash
npx expo start
```

> If running for the first time, make sure you have Node 18 or 20 installed.

---

## Adding Assets

* Place app icon: `assets/icon.png`
* Splash screen configuration is in `app.json`:

```json
"splash": {
  "image": "./assets/icon.png",
  "resizeMode": "contain",
  "backgroundColor": "#FDF2F8"
}
```

---

## Usage

* Open Expo Go and scan the QR code to preview the app.
* Set up your cycle information to unlock calendar and overview features.
* Set a privacy PIN to protect your data.

---

## Contributing

* Clone the repo and open in your preferred editor.
* Follow React Native and Expo best practices.
* Create feature branches and submit pull requests.

---

## License

This project is **MIT licensed**. All data remains on the device; this app does **not collect user data**.

---

## Notes

* The app is for **educational purposes only**.
* Not a substitute for medical advice or contraception guidance.
