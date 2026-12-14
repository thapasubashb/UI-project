# Nightwatch - Friendly Neighborhood Story

An original, cinematic React website that tells a rooftop hero story across five responsive visual slides. The experience is organized into three chapters: The Beginning, The City Pulse, and The Promise.

## Project Overview

Nightwatch is a frontend-only storytelling experience built with React and Vite. It uses custom SVG artwork, CSS glass effects, layered gradients, responsive layouts, and small interactions to create a complete superhero-themed landing page without external UI libraries or image-heavy assets.

The project demonstrates:

- Component-based React architecture
- Accessible navigation and interactive controls
- Responsive desktop, tablet, and mobile layouts
- Reduced-motion support
- CSS-only artwork and visual effects
- Interactive district signals and story controls
- Three-chapter navigation with active-section tracking

## Three-Part Architecture

### 1. The Beginning

The opening chapter establishes the hero, setting, and visual identity.

- `Section1.jsx` introduces Nightwatch and contains the neighborhood-signal toggle.
- `Section2.jsx` presents the origin-story scene and suit-up interaction.
- The navigation jumps directly to `#top` and `#nightfall`.

### 2. The City Pulse

The second chapter makes the story interactive.

- `Section3.jsx` contains the live city grid.
- District buttons update the neighborhood intelligence card.
- The chapter is linked to `#city-signals`.

### 3. The Promise

The final chapter closes the story and reinforces the hero's mission.

- `Section4.jsx` shows the hero taking the leap.
- `Section5.jsx` presents the final dawn scene and signal status.
- The chapter is linked to `#the-promise`.

## Folder Structure

```text
src/
├── App.jsx                      # Page composition
├── index.css                    # Global styles and root theme
├── main.jsx                     # React entry point
└── components/
    ├── navigation/
    │   ├── StoryNavigation.jsx  # Three-chapter navigation and active state
    │   └── StoryNavigation.css
    ├── section1/               # Opening scene
    ├── section2/               # Origin scene
    ├── section3/               # Interactive city-pulse scene
    ├── section4/               # Leap scene
    └── section5/               # Closing dawn scene
```

## Component Flow

```text
main.jsx
  └── App.jsx
      ├── StoryNavigation
      ├── Section1
      ├── Section2
      ├── Section3
      ├── Section4
      └── Section5
```

Each section owns its visual markup and local interaction state. Shared page behavior is kept in `App.jsx` and `StoryNavigation.jsx`, keeping the sections independent and reusable.

## Technologies

- React 19
- Vite 8
- JavaScript ES modules
- CSS3
- Inline SVG
- Intersection Observer API
- ESLint

## Running Locally

Requirements:

- Node.js 20 or newer
- npm 10 or newer

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check JavaScript and React files with ESLint |

## Responsive and Accessibility Behavior

- Layout changes automatically for desktop, tablet, and mobile widths.
- Navigation moves to the bottom of the screen on small devices.
- Buttons expose `aria-pressed`, descriptive labels, and keyboard focus styles.
- Live region updates announce district information changes.
- Decorative SVG and visual layers use `aria-hidden`.
- Scene artwork includes descriptive text for assistive technology where appropriate.
- `prefers-reduced-motion` disables or reduces animations and transitions.

## Build and Production

Create the optimized bundle:

```bash
npm run build
npm run preview
```

Deploy the contents of `dist/` to any static host, such as GitHub Pages, Netlify, or Vercel.
