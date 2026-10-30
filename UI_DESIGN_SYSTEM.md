# ACADEMIX — UI Design System &amp; Animation Guide

This document outlines the design tokens, visual hierarchy, motion choreographies, and layout standards used across the ACADEMIX platform.

---

## 🎨 1. Color Palette &amp; Tokens

ACADEMIX utilizes a dark-mode first, high-contrast, harmonious color palette tailored for extended study sessions without eye strain.

### Foundation Tokens
| Variable | Hex / RGBA Value | Usage |
| :--- | :--- | :--- |
| `--bg-dark` | `#0a0f1d` | Master page background |
| `--bg-deep` | `#060913` | Scrollbar tracks, footer base |
| `--bg-card` | `rgba(16, 24, 44, 0.72)` | Glassmorphic surface for cards & panels |
| `--bg-card-hover` | `rgba(22, 34, 60, 0.88)` | Card hover elevated state |
| `--bg-input` | `rgba(10, 16, 30, 0.85)` | Search inputs and form fields |
| `--border-subtle`| `rgba(255, 255, 255, 0.08)`| Inactive borders, grid separators |
| `--border-medium`| `rgba(255, 255, 255, 0.16)`| Active cards, button borders |
| `--border-glow`  | `rgba(13, 171, 185, 0.40)`| Highlighted and hovered element borders |

### Accent Tokens
| Accent | Hex Code | Semantic Role |
| :--- | :--- | :--- |
| **Teal** | `#0dabb9` | Primary brand accent, glowing shadows |
| **Emerald / Green** | `#30dd8a` / `#10b981` | Brand gradient end-point, success states |
| **Cyan** | `#06b6d4` | Highlights, badges, status counters |
| **Indigo** | `#6366f1` | Productivity tools, secondary tags |
| **Violet / Purple**| `#8b5cf6` / `#a855f7` | Memory cards, brain games |
| **Amber** | `#f59e0b` | Calculator, warning badges |
| **Rose / Coral** | `#f43f5e` / `#ff6b6b` | Error counters, mistakes, close actions |

---

## ✍️ 2. Typography Hierarchy

The platform relies on **Poppins** from Google Fonts, providing clean geometric proportions and high legibility across screens of all sizes.

| Level | Size (Fluid Clamp) | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Title (H1)** | `clamp(2.3rem, 5.5vw, 4.4rem)` | 800 (ExtraBold) | 1.15 | `-0.02em` |
| **Section Title (H2)** | `clamp(2.0rem, 4.0vw, 2.8rem)` | 800 (ExtraBold) | 1.20 | `-0.01em` |
| **Card Title (H3)** | `1.25rem` (20px) | 700 (Bold) | 1.30 | `0` |
| **Subtitle / Lead** | `clamp(1.0rem, 2.0vw, 1.2rem)` | 400 (Regular) | 1.70 | `0` |
| **Body Paragraph** | `0.92rem` - `1.0rem` | 400 (Regular) | 1.65 | `0` |
| **Badges & Tags** | `0.70rem` - `0.78rem` | 600 - 700 | 1.00 | `+0.05em` |

---

## 🎬 3. Motion &amp; Animation Choreography

Animations in ACADEMIX are crafted to feel responsive, organic, and premium while respecting system performance.

### A. Cinematic Intro Animation Splash (`#intro-splash`)
- **Backdrop Mesh Rotation**:
  `meshRotate 25s linear infinite` provides a slow, cosmic planetary glow.
- **Orbital Particle System**:
  Three glowing particles rotate in reverse (`spinGlow 9s linear infinite reverse`) around the logo core.
- **Logo Breathing Glow**:
  `logoPulse 3s ease-in-out infinite alternate` pulses between cyan and emerald drop-shadows.
- **Letter Stagger Drop**:
  Each letter of `ACADEMIX` executes `letterDrop 0.8s cubic-bezier(0.16, 1, 0.3, 1)` with a staggered `0.05s` delay.
- **Linear Progress Indicator**:
  Eased cubic progress (`1 - (1 - t)^3`) increments the counter from `0%` to `100%` over 2.4s while cycling 5 status stages.
- **Exit Transition**:
  On finish or `Escape` key, `.fade-out` triggers:
  `transform: scale(1.06); opacity: 0; filter: blur(6px); transition: 0.8s cubic-bezier(0.16, 1, 0.3, 1)`.

### B. Dynamic Ambient Floating Orbs
- Three off-screen radial gradients (`.ambient-glow-1`, `.ambient-glow-2`, `.ambient-glow-3`) drift via `@keyframes floatOrb` over 18s - 22s intervals with 100px blur filters to create deep atmospheric lighting.

### C. Micro-Interactions &amp; Hover Elevations
- **App Cards**:
  Hovering executes a smooth `-6px` Y-axis lift, border illumination to `rgba(13, 171, 185, 0.45)`, and an expanded multi-layer shadow.
- **Buttons**:
  Primary buttons feature an animated gradient shimmer and `-2px` lift with glowing shadows.
- **Typewriter**:
  Features a blinking cursor (`animation: cursorBlink 0.8s step-end infinite`) and smooth typing backspace cycles.

---

## 📐 4. Layout Architecture

- **Max Container Width**: `1280px` (`--container-max`) centered with fluid horizontal padding.
- **Sticky Frosted Navigation**: `72px` desktop height, `64px` mobile height, with a `backdrop-filter: blur(16px)` layer.
- **App Directory Grid**: Responsive CSS Grid utilizing `repeat(auto-fill, minmax(285px, 1fr))` ensuring optimal card distribution from 4K displays down to mobile viewports.
- **Mobile Drawer**: Slide-in navigation drawer (`translateX(-100%)` to `translateX(0)`) with backdrop blur and accessible keyboard controls.
- **App Shell Integration**: Persistent floating `← Home` badge positioned at `top: 16px; left: 16px` across all sub-apps under `/apps/`.
