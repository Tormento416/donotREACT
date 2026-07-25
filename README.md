# 🧟‍♂️ DO NOT REACT — Zombie Horror React Survival Game

[![React 18](https://img.shields.io/badge/React-18-cyan.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-purple.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-emerald.svg)](https://tailwindcss.com/)
[![Web Audio API](https://img.shields.io/badge/Web%20Audio-Procedural%20Horror-red.svg)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)

> **"If your state mutates, the horde breaches."**

**DO NOT REACT** is an interactive, gamified survival horror educational web application designed to teach modern React 18 concepts. Set inside an abandoned underground research facility overrun by reactivated undead biological specimens ("The Reactivated"), players must fix broken React components, balance state, debug leaky side effects, and optimize Virtual DOM diffing to keep facility defenses active and hold back zombie waves.

Writing code anti-patterns—such as mutating state directly, using array indices as list keys, omitting `useEffect` dependency arrays, or leaving unhandled memory leaks—triggers **terrifying procedural jump scares** featuring Web Audio synthesized screeches, sub-bass thuds, CRT glitch shaders, camera shake, and blood splatters!

---

## 🎮 Narrative & Gameplay Mechanics

You are the Lead Systems Engineer trapped in Sub-Level 7 of the Containment Facility. Every defense system—from blast doors and motion sensors to automated turrets and flashlight power—is controlled by React functional components.

### 🩸 Survival Metrics (HUD)
- **🧠 Sanity Meter (0-100%)**: Drops when anti-patterns trigger jump scares or when zombies get too close.
- **🔋 Flashlight Battery (0-100%)**: Recharged by correctly compiling and executing React code fixes.
- **📡 Undead Horde Proximity (Meters)**: Live radar tracking zombie distance. Writing buggy code brings zombies closer!
- **💉 Vaccine Health & 🔫 Ammo**: Earn ammo and health rewards by clearing educational modules.

---

## 📚 5 Core Educational Modules

### 1. Fundamentals & Component Architecture
- **JSX**: Writing declarative XML-like syntax inside JavaScript to construct HUDs and security panels.
- **Functional Components**: Transforming legacy imperative horror code into modern encapsulated functional components.
- **Immutable Props**: Passing read-only configuration and state snapshots down parent-child hierarchies.
- **Component Composition**: Using `{props.children}` to build flexible layout slots without deep class inheritance.

### 2. State & Dynamic UI
- **Local State (`useState`)**: Managing dynamic component data that triggers re-renders.
- **State Immutability**: Safely creating new object/array references (`[...array]`) to ensure React detects state updates. *(Mutating state directly with `.push()` causes catastrophic jump scares!)*
- **Lifting State Up**: Sharing state between sibling components by moving state to their nearest common parent.
- **Derived State**: Calculating values on the fly during render to prevent state duplication bugs.

### 3. Lifecycle & Side Effects
- **The Render Loop**: Understanding trigger, render, and commit phases while avoiding infinite render loops.
- **Virtual DOM & Fiber Reconciliation**: Leveraging React's internal diffing algorithm to save power reserves.
- **Side Effects (`useEffect`)**: Connecting components to external sensors with proper dependency arrays `[]`.
- **Cleanup Functions**: Returning cleanup callbacks (`() => clearInterval(id)`) to prevent memory leaks.

### 4. Advanced State & Performance
- **Global Context (`useContext`)**: Eliminating deep prop drilling by sharing facility-wide power and alarm state.
- **Complex State Machines (`useReducer`)**: Managing multi-stage vault controls with predictable action dispatchers.
- **Performance Memoization (`useMemo` & `useCallback`)**: Preventing frame drops during heavy radar calculations.
- **Dynamic List Keys**: Using stable unique IDs (`key={zombie.id}`) to track dynamic list items across renders.

### 5. Modern Framework Ecosystem
- **Custom Hooks**: Extracting reusable stateful logic into isolated functions like `useZombieRadar`.
- **Server Components (RSC)**: Understanding server HTML rendering vs client-side interactivity (`'use client'`).
- **Suspense & Streaming**: Displaying targeted fallback UI while asynchronous telemetry streams load.
- **Form Actions**: Handling containment door unlock forms with native element integration.

---

## 🔊 Web Audio API Procedural Horror Sound Engine

The audio engine (`src/services/audioEngine.ts`) uses pure browser **Web Audio API synthesis**—no external audio files required!

- **Synthesized Jump Scare Audio**:
  - **FM Screech Stinger**: Sawtooth oscillator frequency sweeping rapidly downwards with square-wave modulation.
  - **Sub-Bass Thud**: Low-frequency sine wave dropping from 180Hz to 25Hz with gain distortion.
  - **Noise Blast**: Bandpass-filtered white noise simulating an undead scream.
  - **Metallic Clang**: Resonant triangle wave stinger simulating metal doors buckling.
- **Atmospheric Effects**: Dual-pulse heartbeat, Geiger counter radiation clicks, zombie growls, flashlight flickers, success chimes, and klaxon buzzers.

---

## 🔬 Interactive Visualizer Suite

The application includes live interactive visualizers to peek under the hood of React's engine:
1. **Virtual DOM & Fiber Inspector**: Visual breakdown of WorkLoop phases, diffing algorithms, and Fiber node trees.
2. **State & Immutability Monitor**: Real-time snapshot of state allocations and direct mutation warning flags.
3. **Component Tree Hierarchy**: Interactive node diagram illustrating parent-child prop passing and composition.

---

## 📁 Project Architecture

```
donotREACT/
├── src/
│   ├── components/
│   │   ├── CodeEditor/
│   │   │   └── CodeSandbox.tsx        # Live code editor & anti-pattern evaluator
│   │   ├── Visualizers/
│   │   │   ├── VDomVisualizer.tsx     # Virtual DOM & Fiber tree visualizer
│   │   │   ├── StateInspector.tsx     # State allocation & immutability monitor
│   │   │   └── ComponentTreeVisualizer.tsx # Component composition tree
│   │   ├── GameHUD.tsx                # Survival stats HUD (Sanity, Battery, Radar)
│   │   ├── JumpScareOverlay.tsx       # Terrifying jump scare modal with audio
│   │   └── Navbar.tsx                 # Header with Return Home & sound controls
│   ├── data/
│   │   └── modules.ts                 # 5 Core modules & 20 interactive exercises
│   ├── services/
│   │   └── audioEngine.ts             # Web Audio API procedural sound synthesizer
│   ├── types/
│   │   └── game.ts                    # TypeScript definitions for modules & game state
│   ├── App.tsx                        # Main application container & game loop
│   ├── index.css                      # Horror visual styles & CRT scanlines
│   └── main.tsx font-mono             # React application root
├── index.html                         # HTML entry point
├── package.json                       # Dependencies & build scripts
├── vite.config.ts                     # Vite + React + Tailwind CSS configuration
└── README.md                          # Project documentation
```

---

## 🚀 Getting Started & Local Setup

### Prerequisites
- **Node.js** v18.0.0 or higher
- **npm** v9.0.0 or higher

### Installation & Execution

1. Clone the repository and navigate to the directory:
   ```bash
   git clone https://github.com/Tormento416/donotREACT.git
   cd donotREACT
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch the development server:
   ```bash
   npm run dev
   ```

4. Open your browser at `http://localhost:5173`.

### Production Build & Typecheck

To verify TypeScript types and build the production bundle:
```bash
npm run build
```

---

## 🔗 Links & Navigation

- **Main Arcade Hub**: [< Return Home to Tormento Learning Games](https://tormento-learning-games.vercel.app/)
- **Repository**: [GitHub Tormento416/donotREACT](https://github.com/Tormento416/donotREACT)

---

*Survival Tip: Always treat state as immutable, pass key props to mapped lists, and return cleanup functions from useEffect. The undead are listening.* 🧟‍♂️
