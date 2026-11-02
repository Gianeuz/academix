# ACADEMIX — Learn, Practice &amp; Play

[![Platform](https://img.shields.io/badge/Platform-Web-0dabb9.svg)](https://github.com/Gianeuz/academix)
[![Apps](https://img.shields.io/badge/Interactive_Apps-12_Built--In-30dd8a.svg)](apps/)
[![Tech Stack](https://img.shields.io/badge/Stack-HTML5%20%7C%20Vanilla%20CSS%20%7C%20ES6%2B%20JS-6366f1.svg)](#technology-stack)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Discord](https://img.shields.io/badge/Community-Discord-5865f2.svg)](https://discord.gg/puexthVMmz)

> **ACADEMIX** is a modern, 100% free, all-in-one student e-learning ecosystem featuring **12 interactive study utilities, productivity planners, and cognitive brain games**. Designed with a distraction-free glassmorphic interface, zero advertisements, and instant browser accessibility.

---

## 🌟 Key Highlights & Architecture 

- **Cinematic Intro Splash Animation**: Features and an orbital logo pulse, letter-tracking typography reveal, dynamic progress counter, live status messaging, and keyboard/click skip capabilities.
- **Interactive Apps Showcase Grid**: Immediate access to all 12 apps directly from the landing page with real-time keyword search and category filtering.
- **Modern Glassmorphic Dark UI**: Curated color palette (Cosmic Deep `#0a0f1d`, Emerald `#30dd8a`, Cyan `#0dabb9`, Indigo `#6366f1`) with ambient drifting glowing orbs and smooth CSS transitions.
- **Accessible & Zero Bloat**: Built purely with Vanilla Web Standards (HTML5, CSS3, JavaScript) — no heavy dependencies, no build steps required, and lightning-fast load times.
- **Unified Navigation Shell**: Every sub-application includes a floating glassmorphic `← Home` return link (`assets/css/app-shell.css`) for seamless navigation across tools.

---

## 📱 Application Catalog (12 Apps)

ACADEMIX organizes its tools into three distinct functional pillars:

### 1. 📚 Study &amp; Learning

| Application | Path | Description | Key Features |
| :--- | :--- | :--- | :--- |
| **Quiz Hub** | [`apps/quiz/`](file:///home/gianeuz/Documents/academix/academix/apps/quiz/index.html) | Interactive trivia testing across multiple categories | Custom question limits, score calculation, timed countdown |
| **Study Flashcards** | [`apps/flashcards/`](file:///home/gianeuz/Documents/academix/academix/apps/flashcards/index.html) | Digital flashcards applying active recall principles | Flip animations, custom deck creation, edit & delete controls |
| **Speech to Text** | [`apps/speech-to-text/`](file:///home/gianeuz/Documents/academix/academix/apps/speech-to-text/index.html) | Hands-free real-time lecture voice dictation | Multi-language speech recognition, audio wave visualizer, clipboard export |

### 2. ⚡ Productivity &amp; Utilities

| Application | Path | Description | Key Features |
| :--- | :--- | :--- | :--- |
| **Task &amp; To-Do Manager** | [`apps/todo/`](file:///home/gianeuz/Documents/academix/academix/apps/todo/index.html) | Homework and study milestone checklist manager | Category tags, priority tracking, completed progress bars |
| **Event Calendar** | [`apps/calendar/`](file:///home/gianeuz/Documents/academix/academix/apps/calendar/index.html) | Interactive monthly study calendar & scheduler | Event markers, deadline reminders, year/month rapid jump |
| **Neumorphic Calculator** | [`apps/calculator/`](file:///home/gianeuz/Documents/academix/academix/apps/calculator/index.html) | Clean keypad calculator for daily coursework | Smooth tactile feedback, multi-digit operations, clear & delete |
| **Currency Converter** | [`apps/currency-converter/`](file:///home/gianeuz/Documents/academix/academix/apps/currency-converter/index.html) | Real-time global exchange rate calculator | Currency selection, live unit rates, rapid currency swap |

### 3. 🎮 Cognitive Brain Games

| Application | Path | Description | Key Features |
| :--- | :--- | :--- | :--- |
| **Sudoku** | [`apps/sudoku/`](file:///home/gianeuz/Documents/academix/academix/apps/sudoku/index.html) | Classic 9x9 logic grid deduction puzzle | Error counter, cell highlighting, restart controls, dark UI |
| **Wordle Challenge** | [`apps/wordle/`](file:///home/gianeuz/Documents/academix/academix/apps/wordle/index.html) | 5-letter daily vocabulary guessing challenge | 6 attempts, green/yellow/gray position hints, win screens |
| **Memory Match Cards** | [`apps/memory-cards/`](file:///home/gianeuz/Documents/academix/academix/apps/memory-cards/index.html) | Concentration & visual recall card-flip match | 16-card grid, pair matching mechanics, flip animations |
| **Tic-Tac-Toe** | [`apps/tic-tac-toe/`](file:///home/gianeuz/Documents/academix/academix/apps/tic-tac-toe/index.html) | 2-player strategic grid match for study breaks | Turn indicator, win line calculation, rapid restart |
| **Word Guessing Game** | [`apps/word-guess/`](file:///home/gianeuz/Documents/academix/academix/apps/word-guess/index.html) | Vocabulary puzzle with contextual clues | Hint system, letter picker board, attempt tracker |

---

## 🚀 Getting Started &amp; Local Development

Since ACADEMIX is built entirely on native web standards, you can run it locally with zero build steps or package installation.

### Option 1: Python HTTP Server (Recommended)
```bash
# Clone the repository
git clone https://github.com/Gianeuz/academix.git
cd academix

# Start a local static server
python3 -m http.server 8080
```
Then navigate to `http://localhost:8080/` in your browser.

### Option 2: Node.js (npx serve)
```bash
npx serve . -p 8080
```

### Option 3: VS Code Live Server
1. Open the project folder in VS Code / Antigravity IDE.
2. Right-click on [`index.html`](file:///home/gianeuz/Documents/academix/academix/index.html) and select **Open with Live Server**.

---

## 📁 Repository Directory Structure

```text
academix/
├── assets/
│   ├── css/
│   │   ├── app-shell.css       # Shared navigation shell for sub-apps (floating back button)
│   │   └── style.css           # Master stylesheet: design tokens, intro splash, glassmorphism
│   ├── icons/                  # Favicons, apple touch icons, browserconfig
│   ├── images/
│   │   ├── background.jpg      # Hero cosmic backdrop
│   │   ├── logo.png            # ACADEMIX brand badge (340x340)
│   │   └── preview.png         # OpenGraph social preview card
│   └── js/
│       └── main.js             # Platform controller (intro animation, live search, scrollspy)
├── apps/
│   ├── calculator/             # Arithmetic calculator application
│   ├── calendar/               # Event scheduling calendar
│   ├── currency-converter/     # Global exchange rate calculator
│   ├── flashcards/             # Revision flashcard creator
│   ├── memory-cards/           # Visual memory matching game
│   ├── quiz/                   # Customizable trivia quiz engine
│   ├── speech-to-text/         # Real-time voice dictation with multi-language support
│   ├── sudoku/                 # 9x9 logic puzzle game
│   ├── tic-tac-toe/            # 2-player strategic match
│   ├── todo/                   # Task & homework planner
│   ├── word-guess/             # Hint-based word deduction game
│   └── wordle/                 # 5-letter word puzzle game
├── index.html                  # Central hub & interactive landing page
├── UI_DESIGN_SYSTEM.md         # Comprehensive UI design tokens & animation documentation
└── README.md                   # Project overview & documentation
```

---

## 🎨 Design System & Animation Specifications

For complete specifications regarding color tokens, typography scales, glassmorphic layer elevations, and motion curves, refer to [`UI_DESIGN_SYSTEM.md`](file:///home/gianeuz/Documents/academix/academix/UI_DESIGN_SYSTEM.md).

### Quick Token Overview:
- **Base Background**: `#0a0f1d` (Deep Cosmic Dark)
- **Glass Card Fill**: `rgba(16, 24, 44, 0.72)` with `backdrop-filter: blur(14px)`
- **Primary Brand Gradient**: `linear-gradient(135deg, #0dabb9 0%, #30dd8a 100%)`
- **Secondary Accent**: `#6366f1` (Indigo) & `#8b5cf6` (Violet)
- **Typography**: Poppins (300, 400, 500, 600, 700, 800)

---

## ⌨️ Accessibility &amp; Shortcuts

- **Skip Intro Screen**: Press `Escape` or click the **Skip Intro** button.
- **Replay Intro**: Click **Replay Intro Animation** in the footer at any time.
- **Live Search**: Type into the app directory search box to instantly filter by topic or keyword (e.g. `cards`, `voice`, `math`).
- **Sub-App Navigation**: Click the persistent `← Home` floating badge to return directly to the ACADEMIX hub.

---

## 🤝 Community &amp; Contributions

ACADEMIX is a community-driven initiative built for students worldwide. We welcome contributions for new study tools, accessibility improvements, and game modes!

- **Discord Server**: [Join our Discord community](https://discord.gg/puexthVMmz) to connect with learners, share study tips, and suggest new features.
- **Issues & PRs**: Bug reports, feature suggestions, and pull requests are warmly encouraged.

---

## 📄 License &amp; Terms

ACADEMIX is distributed under the MIT License. Built with love for students seeking a clean, empowering, and judgment-free learning space.
