# 📖 LexiDict — English Dictionary App

A cross-platform dictionary application built with **Expo SDK 56**, **React Native 0.85**, and **Expo Router**. Search any English word and instantly get phonetic pronunciation, definitions, synonyms, antonyms, and usage examples — on **iOS, Android, and Web** from a single codebase.

---

## 🚀 Features

| Feature | Description |
|---|---|
| 🔍 **Word Search** | Dynamic search with live validation and animated feedback |
| 📚 **Rich Definitions** | Meanings grouped by part of speech with color-coded badges |
| 🔊 **Audio Pronunciation** | Play phonetic audio via HTML5 Audio (Web) or `expo-audio` (Native) |
| 🗂️ **Drawer Navigation** | Collapsible sidebar with full search history management |
| ⏳ **Search History** | Persistent history via AsyncStorage with delete/clear controls |
| ⚠️ **Error Handling** | Word-not-found, network, and generic errors with retry prompts |
| 🎨 **Dark Mode** | Auto light/dark theming via OKLCH design tokens and Tailwind CSS v4 |
| 📱 **Responsive** | Centered max-width layout for tablet and desktop displays |

---

## ✅ Activity Checklist

### Activity 1 — Word Search & API Integration
- [x] Search screen with text input and search button
- [x] Input validation (empty, max 40 chars, letters/spaces/hyphens only)
- [x] Dynamic API URL construction from user input
- [x] HTTP GET → `https://api.dictionaryapi.dev/api/v2/entries/en/{word}`
- [x] Animated skeleton loading indicator while request is in progress
- [x] JSON response parsed and stored for display

### Activity 2 — Display Word Details
- [x] Word displayed prominently at top of the card header
- [x] Phonetic spelling shown in the word header
- [x] Part of speech badges (color-coded: noun=violet, verb=emerald, etc.)
- [x] All definitions listed under their respective parts of speech
- [x] Example sentences displayed when provided
- [x] Layout supports multiple meanings and long definitions
- [x] Consistent spacing and typography using Merriweather & Inter fonts

### Activity 3 — Audio Pronunciation Feature
- [x] Audio URL presence checked before rendering play button
- [x] Speaker icon displayed next to phonetics
- [x] Audio loaded from API-provided URL on demand
- [x] Play/pause toggled when user taps the icon
- [x] Multiple pronunciation variants shown when available
- [x] Play icon hidden / disabled when no audio URL is present
- [x] Errors handled gracefully; button disabled on load failure

### Activity 4 — Drawer Navigation & Search History
- [x] Gesture-driven drawer on Native, collapsible sidebar on Web
- [x] Every successful search recorded to history data structure
- [x] History persisted to `AsyncStorage` across sessions
- [x] History list displayed in drawer with clock icon
- [x] Tapping a history item triggers a new API search
- [x] Result screen refreshed with selected word's data
- [x] Duplicate entries prevented (`buildHistoryList` deduplication)
- [x] Max 30 items enforced, newest items at top

### Activity 5 — Error Handling & User Feedback
- [x] 404 response detected and shown as "Word not found"
- [x] Network failure detected and shown as "No connection"
- [x] Generic fallback error state for unexpected failures
- [x] Loading skeleton hidden when any error occurs
- [x] Retry button rendered on all error states
- [x] App guarded from crashes due to malformed responses
- [x] Empty state shown on initial load with word suggestions

---

## 🏗️ System Architecture

![Architecture Diagram](docs/architecture_diagram.png)

---

## 🔄 Data Flow Diagram

![Data Flow Diagram](docs/data_flow_diagram.png)

---

## 📁 Project Structure

```
lexidict-main/
├── src/
│   ├── app/
│   │   ├── _layout.tsx          # Native root layout (drawer + stack)
│   │   ├── _layout.web.tsx      # Web root layout (sidebar + slot)
│   │   └── index.tsx            # Home/Search screen
│   ├── components/
│   │   ├── dictionary/
│   │   │   ├── audio-button.tsx     # Cross-platform audio playback
│   │   │   ├── definition-card.tsx  # Expandable definition card
│   │   │   ├── empty-state.tsx      # Initial / no-data screen
│   │   │   ├── error-state.tsx      # Error/not-found screens
│   │   │   ├── loading-state.tsx    # Animated skeleton loader
│   │   │   ├── part-of-speech-badge.tsx  # Color-coded POS labels
│   │   │   ├── search-bar.tsx       # Input with validation
│   │   │   └── word-header.tsx      # Word title + phonetics + audio
│   │   ├── drawer-content.tsx   # Drawer header + history list
│   │   ├── drawer-layout.tsx    # Gesture drawer wrapper (Native)
│   │   └── sidebar.web.tsx      # Radix sidebar (Web)
│   ├── constants/
│   │   └── index.ts             # API_BASE_URL, storage keys, limits
│   ├── context/
│   │   └── dictionary-context.tsx  # Global state: history, search ref
│   ├── hooks/
│   │   └── useDictionary.ts     # API call + loading/error/data state
│   ├── types/
│   │   └── dictionary.ts        # TypeScript interfaces for API types
│   ├── utils/
│   │   ├── api.ts               # Axios client + fetchWordDefinition
│   │   ├── audio.ts             # URL normalization + best-audio picker
│   │   └── history.ts           # AsyncStorage CRUD for history
│   └── global.css               # OKLCH design tokens + Tailwind theme
├── docs/
│   ├── architecture.md          # Architecture block diagram
│   ├── data_flow.md             # Sequence data flow diagram
│   ├── api_endpoints.md         # Proposed backend REST endpoints
│   └── pages_and_routes.md      # Planned screens & routes
├── app.json                     # Expo config
└── package.json
```

---

## 🛠️ Getting Started

### Prerequisites
- **Node.js** v18+ with `npm` (or Bun)
- **Expo CLI** (`npx expo`)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/leandre000/Mobile-Ne.git
cd Mobile-Ne

# 2. Copy environment file
cp .env.example .env

# 3. Install dependencies
npm install

# 4. Start the development server
npx.cmd expo start        # Windows (PowerShell)
npx expo start            # macOS / Linux / Git Bash
```

### Platform-specific Launch

```bash
# Web browser
npx.cmd expo start --web --port 8081

# Android emulator (requires Android Studio + emulator running)
npx.cmd expo run:android

# iOS simulator (requires macOS + Xcode)
npx.cmd expo run:ios
```

> **Note**: This app uses a custom development build and **will not run in Expo Go**. For mobile, an emulator or physical device with the dev build installed is required.

---

## 🔌 External API

| Property | Value |
|---|---|
| **Base URL** | `https://api.dictionaryapi.dev/api/v2/entries/en` |
| **Method** | `GET` |
| **Endpoint** | `/{word}` |
| **Success** | `200 OK` — array of `DictionaryEntry` objects |
| **Not Found** | `404` — `{ title, message, resolution }` |
| **Auth** | None required |

---

## 📚 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Expo SDK 56, React Native 0.85, React 19 |
| Navigation | Expo Router (file-based, typed routes) |
| Styling | Tailwind CSS v4 via Uniwind + `tailwind-merge` |
| HTTP Client | Axios (10s timeout, NETWORK_ERROR detection) |
| Audio | HTML5 Audio (Web) · `expo-audio` (Native) |
| Storage | `@react-native-async-storage/async-storage` |
| Fonts | `Inter` (sans) + `Merriweather` (serif) via Google Fonts |
| Animations | `react-native-reanimated`, `react-native-gesture-handler` |

---

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

---

## 📄 License

MIT