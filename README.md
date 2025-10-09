# 🚀 Sprint 5 - React Atomic Landing Page

Responsive landing page refactored for Sprint 5 of the IT Academy Bootcamp.  
The original Sprint 1 layout now runs on a React + TypeScript + Vite stack that follows the Atomic Design methodology and includes automated testing with Vitest.

---

## ✨ Highlights

- Migrated the static HTML/CSS landing page into reusable React components.
- Applied Atomic Design across atoms, molecules, and organisms with component-scoped styles.
- Added interactive behaviour for tabs, FAQ accordion, email validation, and hero/navigation states.
- Introduced unit tests to protect the most important organisms and user flows.
- Migration boosts component reuse, keeps styles encapsulated, and makes future sections easier to iterate.

---

## 🧱 Project Architecture (Atomic)

```plaintext
Sprint 5/
└── src/
    ├── app.tsx             # Root layout that stitches all organisms together
    ├── assets/             # Icons, images, and static assets
    ├── main.css            # Global resets and shared utilities
    └── components/
        ├── atoms/          # Button, Input and other single-purpose building blocks
        ├── molecules/      # Download cards, tab triggers, FAQ item, newsletter form
        └── organisms/      # Header, Hero, Tabs, Download, FAQs, Footer sections
├── index.html              # Vite HTML entry point
├── package.json            # Project metadata and npm scripts
├── vite.config.ts          # Vite configuration for React + TypeScript
├── tsconfig.json           # Base TypeScript compiler options
```

Highlights:
- Each component keeps its own `.tsx` + `.css` files to avoid collisions while keeping styling simple.
- Props are typed end-to-end thanks to TypeScript.
- Reused atoms (for example `Button`, `Input`) across multiple sections to reduce duplication.

---

## 🎨 UX Improvements vs Sprint 1

- Header and navbar: mobile menu toggles smoothly and closes on outside interactions.
- Hero and CTA: reused button atom for consistent styling and behaviour.
- Feature tabs: switching tabs swaps content instantly without page reloads.
- FAQs: accordion molecules manage their own expanded state with accessible markup.
- Download section: platform cards pull from a single data source to keep copy in sync.
- Footer: newsletter form validates email on blur and surfaces feedback in real time.

---

## 🛠️ Tech Stack

- React 19 + TypeScript 5
- Vite 7 for fast development and builds
- Plain CSS imported per component to keep styles isolated
- Vitest 3 + React Testing Library 16 + jsdom for unit and component testing
- ESLint with a modern TypeScript configuration

---

## ▶️ Getting Started

```bash
git clone https://github.com/KevinLarriega98/S5-ITAcademy.git
cd S5-ITAcademy
npm install
```

- `npm run dev` starts the Vite dev server with hot module replacement.
- `npm run test` (alias `npm test`) runs the Vitest suite in watch mode.

---

## 🧪 Testing Overview

What is covered:
- Header: CTA links render correctly and navigation layout stays intact.
- Tabs: only the active panel displays when users switch between tab buttons.
- FAQs: accordion opens and closes while keeping keyboard focus.
- Footer: newsletter form shows the validation helper states.

Tooling: Vitest, React Testing Library, and jsdom to simulate the DOM environment.  
Command: `npm run test`