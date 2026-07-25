import type { CoreModule } from '../types/game';

export const CORE_MODULES: CoreModule[] = [
  {
    id: 1,
    title: "Module 1: Fundamentals & Component Architecture",
    subtitle: "Rebuilding Facility UI Infrastructure",
    description: "Master JSX, Functional Components, immutable Props, and Component Composition to restore power and barricade the main control room.",
    icon: "Layout",
    topics: [
      {
        id: "m1-jsx",
        title: "1.1 Declarative JSX",
        concept: "Writing declarative XML-like syntax inside JavaScript files to describe the user interface structure.",
        description: "JSX allows us to write HTML-like markup inside JavaScript. Remember that JSX elements must return a single parent element (or Fragment `<>...</>`), class names use `className`, and JavaScript expressions are wrapped in curly braces `{}`.",
        horrorContext: "The facility security terminal is rendering corrupted raw strings. You must convert the legacy emergency alarm output into valid JSX to restore visual threat telemetry!",
        initialCode: `// Fix the JSX return syntax to restore the Emergency Security Panel
function SecurityPanel() {
  const threatLevel = "CRITICAL";
  const doorsLocked = true;

  return (
    // WARNING: JSX must return a single root element and use className!
    <div class="panel">
      <h1>FACILITY ALARM: {threatLevel}</h1>
      <p>Blast Doors Status: {doorsLocked ? "SEALED" : "BREACHED"}</p>
    </div>
  );
}`,
        solutionCode: `function SecurityPanel() {
  const threatLevel = "CRITICAL";
  const doorsLocked = true;

  return (
    <div className="panel">
      <h1>FACILITY ALARM: {threatLevel}</h1>
      <p>Blast Doors Status: {doorsLocked ? "SEALED" : "BREACHED"}</p>
    </div>
  );
}`,
        hint: "Replace `class=` with `className=` inside your JSX element.",
        explanation: "In JSX, HTML attributes become camelCase properties because JSX transpiles into `React.createElement()` calls. Therefore `class` becomes `className`.",
        antiPatternWarning: "Using `class=` in JSX triggers React DOM property warnings and breaks visual styling, allowing zombies to breach unnoticed!",
        testFunction: (code: string) => {
          if (code.includes('class="') || code.includes("class='")) {
            return {
              success: false,
              message: "JSX ANTI-PATTERN DETECTED: You used standard HTML attribute 'class' instead of React's 'className'. The terminal rejected the syntax!",
              jumpScareType: 'mild'
            };
          }
          if (!code.includes('className=')) {
            return {
              success: false,
              message: "MISSING CLASSNAME: Make sure to include className in your JSX element.",
              jumpScareType: 'mild'
            };
          }
          if (!code.includes('{threatLevel}') || !code.includes('{doorsLocked')) {
            return {
              success: false,
              message: "EXPRESSION ERROR: Ensure you embed JavaScript variables using curly braces {}.",
              jumpScareType: 'mild'
            };
          }
          return { success: true, message: "JSX SYNTAX VALIDATED: Security Panel Online!" };
        }
      },
      {
        id: "m1-components",
        title: "1.2 Functional Components",
        concept: "Building encapsulated UI building blocks using Functional Components instead of legacy Class Components.",
        description: "Modern React relies on pure JavaScript functions that return JSX. Functional components are simpler, easier to compose, and support Hooks.",
        horrorContext: "Legacy C++ class structures controlling the Turret Defenses have failed due to memory leaks. Convert the defense mechanism into a modern Functional Component!",
        initialCode: `// Convert this broken component into a modern React Functional Component
function TurretDefense() {
  return (
    <div className="turret-box bg-red-950 p-4 border border-red-600 rounded">
      <h3 className="font-mono text-red-400 font-bold">AUTOMATED TURRET #01</h3>
      <p className="text-zinc-300">Targeting: Undead Horde</p>
    </div>
  );
}`,
        solutionCode: `function TurretDefense() {
  return (
    <div className="turret-box bg-red-950 p-4 border border-red-600 rounded">
      <h3 className="font-mono text-red-400 font-bold">AUTOMATED TURRET #01</h3>
      <p className="text-zinc-300">Targeting: Undead Horde</p>
    </div>
  );
}`,
        hint: "Define a JS function starting with a capital letter that returns JSX.",
        explanation: "Functional components must begin with a capital letter so React distinguishes them from standard HTML tags during parsing.",
        antiPatternWarning: "Naming components with a lowercase letter makes React render them as HTML tags, throwing runtime failures!",
        testFunction: (code: string) => {
          if (code.includes('function turretDefense') || code.includes('const turretDefense')) {
            return {
              success: false,
              message: "COMPONENT NAMING ERROR: Component names MUST start with a capital letter (e.g. TurretDefense), or React treats them as standard HTML tags!",
              jumpScareType: 'severe'
            };
          }
          if (!code.includes('return') || !code.includes('TurretDefense')) {
            return {
              success: false,
              message: "INVALID FUNCTIONAL COMPONENT: Must return JSX from a capitalized function.",
              jumpScareType: 'mild'
            };
          }
          return { success: true, message: "FUNCTIONAL COMPONENT ONLINE: Automated Turrets Operational!" };
        }
      },
      {
        id: "m1-props",
        title: "1.3 Immutable Props",
        concept: "Passing immutable data and configuration down from parent components to child components.",
        description: "Props are read-only inputs passed to components. Child components must NEVER attempt to mutate their own props directly.",
        horrorContext: "The Blast Door component is trying to modify its received `securityLevel` prop directly! Direct prop mutations corrupt component rendering context!",
        initialCode: `// Fix prop handling in BlastDoor component. Props MUST be read-only!
function BlastDoor(props) {
  // ANTI-PATTERN: DO NOT DO THIS -> props.securityLevel = "MAXIMUM";
  
  return (
    <div className="p-3 border border-amber-600 bg-amber-950/40 rounded">
      <h4>Door ID: {props.doorId}</h4>
      <p>Security Level: {props.securityLevel}</p>
    </div>
  );
}`,
        solutionCode: `function BlastDoor(props) {
  return (
    <div className="p-3 border border-amber-600 bg-amber-950/40 rounded">
      <h4>Door ID: {props.doorId}</h4>
      <p>Security Level: {props.securityLevel}</p>
    </div>
  );
}`,
        hint: "Remove any attempt to reassign `props.securityLevel`.",
        explanation: "Props are immutable data snapshots. Reassigning `props` breaks the top-down unidirectional data flow in React.",
        antiPatternWarning: "Mutating props causes unpredictable parent-child state synchronization bugs!",
        testFunction: (code: string) => {
          if (code.includes('props.securityLevel =') || code.includes('props.doorId =')) {
            return {
              success: false,
              message: "MUTATION SCARE: NEVER reassign props directly! Props are strictly immutable read-only snapshots passed from parent components.",
              jumpScareType: 'catastrophic'
            };
          }
          if (!code.includes('props.doorId') || !code.includes('props.securityLevel')) {
            return {
              success: false,
              message: "MISSING PROP ACCESS: Access incoming properties via props object.",
              jumpScareType: 'mild'
            };
          }
          return { success: true, message: "IMMUTABLE PROPS VERIFIED: Blast Door Lock System Intact!" };
        }
      },
      {
        id: "m1-composition",
        title: "1.4 Component Composition",
        concept: "Nesting components and using children to build complex layouts without deep inheritance chains.",
        description: "React favors composition over class inheritance. Use the special `children` prop to pass arbitrary visual layout sub-tree elements into wrapper components.",
        horrorContext: "The Survival Shelter container needs to wrap arbitrary emergency UI components using the `children` prop.",
        initialCode: `// Use props.children to allow the ContainmentVault to wrap inner components
function ContainmentVault(props) {
  return (
    <div className="vault-container p-6 bg-zinc-950 border-2 border-emerald-500 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.3)]">
      <h2 className="text-emerald-400 font-bold mb-4">SAFE HAVEN VAULT</h2>
      {/* Render children prop here */}
      {props.children}
    </div>
  );
}`,
        solutionCode: `function ContainmentVault(props) {
  return (
    <div className="vault-container p-6 bg-zinc-950 border-2 border-emerald-500 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.3)]">
      <h2 className="text-emerald-400 font-bold mb-4">SAFE HAVEN VAULT</h2>
      {props.children}
    </div>
  );
}`,
        hint: "Include `{props.children}` inside the JSX body of `ContainmentVault`.",
        explanation: "The `children` prop lets wrapper components stay agnostic of their exact contents, promoting reusable component layout slots.",
        antiPatternWarning: "Hardcoding inner layouts inside wrappers destroys reusability and creates brittle component trees!",
        testFunction: (code: string) => {
          if (!code.includes('props.children') && !code.includes('{children}')) {
            return {
              success: false,
              message: "COMPOSITION FAILURE: Missing {props.children}! Nested UI elements inside <ContainmentVault> cannot render without props.children.",
              jumpScareType: 'severe'
            };
          }
          return { success: true, message: "COMPONENT COMPOSITION COMPLETE: Safe Haven Vault Online!" };
        }
      }
    ]
  },
  {
    id: 2,
    title: "Module 2: State & Dynamic UI",
    subtitle: "Managing Reactive Survival Systems",
    description: "Master useState, strict array/object immutability, lifting state up to shared parents, and calculating derived values on render.",
    icon: "Database",
    topics: [
      {
        id: "m2-useState",
        title: "2.1 Local State (useState)",
        concept: "Managing mutable component data that triggers re-renders using the useState hook.",
        description: "State allows components to 'remember' information between renders. Calling a state setter function notifies React to schedule a component re-render.",
        horrorContext: "The Flashlight Battery module needs local state to track charge level. Initialize `useState` at 100% and implement a charging function!",
        initialCode: `import React, { useState } from 'react';

function Flashlight() {
  // Initialize state variable 'battery' with default 100
  const [battery, setBattery] = useState(100);

  const recharge = () => {
    // Update battery state safely using setBattery
    setBattery(100);
  };

  return (
    <div className="p-4 bg-zinc-900 border border-amber-500 rounded">
      <h3 className="text-amber-400 font-bold">BATTERY: {battery}%</h3>
      <button onClick={recharge} className="px-3 py-1 bg-amber-600 text-black font-bold rounded mt-2">
        RECHARGE BATTERY
      </button>
    </div>
  );
}`,
        solutionCode: `import React, { useState } from 'react';

function Flashlight() {
  const [battery, setBattery] = useState(100);

  const recharge = () => {
    setBattery(100);
  };

  return (
    <div className="p-4 bg-zinc-900 border border-amber-500 rounded">
      <h3 className="text-amber-400 font-bold">BATTERY: {battery}%</h3>
      <button onClick={recharge} className="px-3 py-1 bg-amber-600 text-black font-bold rounded mt-2">
        RECHARGE BATTERY
      </button>
    </div>
  );
}`,
        hint: "Use `const [battery, setBattery] = useState(100);`",
        explanation: "`useState` returns an array tuple with 2 items: the current state value and a setter function to schedule re-renders.",
        antiPatternWarning: "Modifying state variables without calling the setter function will NOT trigger re-renders, leaving you in total darkness!",
        testFunction: (code: string) => {
          if (code.includes('battery = 100') || code.includes('battery++')) {
            return {
              success: false,
              message: "STATE MUTATION ERROR: Never mutate local state variable 'battery' directly! Always call setBattery(...).",
              jumpScareType: 'catastrophic'
            };
          }
          if (!code.includes('useState(100)') || !code.includes('setBattery')) {
            return {
              success: false,
              message: "INVALID USESTATE HOOK: Ensure you destructure [battery, setBattery] from useState(100).",
              jumpScareType: 'mild'
            };
          }
          return { success: true, message: "LOCAL STATE INITIALIZED: Flashlight Operational!" };
        }
      },
      {
        id: "m2-immutability",
        title: "2.2 State Immutability",
        concept: "Treating state as read-only and creating new objects or arrays to update it safely.",
        description: "React compares object references (Shallow Comparison `Object.is`) to decide if a component re-renders. Mutating an existing array or object keeps the exact same memory reference, so React ignores the change!",
        horrorContext: "A survivor tried to add ammo to the weapon inventory by mutating the array directly with `.push()`. React did NOT re-render, leaving ammo count at ZERO during a zombie attack!",
        initialCode: `import React, { useState } from 'react';

function WeaponInventory() {
  const [ammoList, setAmmoList] = useState(['9mm', 'Shotgun Shell']);

  const addGrenade = () => {
    // ANTI-PATTERN TRIGGER: ammoList.push('EMP Grenade'); setAmmoList(ammoList);
    // Fix this to create a NEW array reference using the spread operator [...ammoList]!
    setAmmoList([...ammoList, 'EMP Grenade']);
  };

  return (
    <div className="p-4 bg-zinc-900 border border-emerald-500 rounded">
      <h3 className="text-emerald-400 font-bold">INVENTORY: {ammoList.join(', ')}</h3>
      <button onClick={addGrenade} className="px-3 py-1 bg-emerald-600 text-black font-bold rounded mt-2">
        ADD EMP GRENADE
      </button>
    </div>
  );
}`,
        solutionCode: `import React, { useState } from 'react';

function WeaponInventory() {
  const [ammoList, setAmmoList] = useState(['9mm', 'Shotgun Shell']);

  const addGrenade = () => {
    setAmmoList([...ammoList, 'EMP Grenade']);
  };

  return (
    <div className="p-4 bg-zinc-900 border border-emerald-500 rounded">
      <h3 className="text-emerald-400 font-bold">INVENTORY: {ammoList.join(', ')}</h3>
      <button onClick={addGrenade} className="px-3 py-1 bg-emerald-600 text-black font-bold rounded mt-2">
        ADD EMP GRENADE
      </button>
    </div>
  );
}`,
        hint: "Use the spread operator `[...ammoList, 'EMP Grenade']` inside `setAmmoList()`.",
        explanation: "Using `[...oldArray, newItem]` returns a brand new array reference in memory, allowing React's shallow reference equality check to recognize the update.",
        antiPatternWarning: "Using `.push()` or mutating objects directly keeps the old object reference, skipping re-renders while monsters attack!",
        testFunction: (code: string) => {
          if (code.includes('.push(') || code.includes('.splice(')) {
            return {
              success: false,
              message: "CATASTROPHIC MUTATION DETECTED: Array mutation methods like .push() or .splice() modify the array in place! React shallow diffing misses the change!",
              jumpScareType: 'catastrophic'
            };
          }
          if (!code.includes('[...ammoList')) {
            return {
              success: false,
              message: "IMMUTABILITY ERROR: Use the spread operator [...ammoList, 'EMP Grenade'] to construct a new array reference.",
              jumpScareType: 'severe'
            };
          }
          return { success: true, message: "IMMUTABLE ARRAY UPDATE VERIFIED: Grenades Added to Holster!" };
        }
      },
      {
        id: "m2-lifting-state",
        title: "2.3 Lifting State Up",
        concept: "Sharing data between sibling components by moving the state to their closest common parent.",
        description: "When two or more components need access to the same changing state, lift that state up to their nearest shared parent component and pass it down via props.",
        horrorContext: "The Motion Radar and Emergency Siren are sibling components. Move the `alarmActive` state up to `SecurityStation` so both siblings receive it!",
        initialCode: `import React, { useState } from 'react';

// Parent Component
function SecurityStation() {
  // LIFT STATE UP: Define alarmActive state here in the parent!
  const [alarmActive, setAlarmActive] = useState(false);

  return (
    <div className="p-4 bg-zinc-950 border border-red-600 rounded">
      <MotionRadar alarmActive={alarmActive} />
      <EmergencySiren alarmActive={alarmActive} triggerAlarm={() => setAlarmActive(true)} />
    </div>
  );
}

function MotionRadar({ alarmActive }) {
  return <div className="text-red-400">Radar: {alarmActive ? "TARGET DETECTED" : "CLEAR"}</div>;
}

function EmergencySiren({ alarmActive, triggerAlarm }) {
  return (
    <button onClick={triggerAlarm} className="px-3 py-1 bg-red-600 text-white font-bold rounded mt-2">
      TRIGGER SIREN
    </button>
  );
}`,
        solutionCode: `import React, { useState } from 'react';

function SecurityStation() {
  const [alarmActive, setAlarmActive] = useState(false);

  return (
    <div className="p-4 bg-zinc-950 border border-red-600 rounded">
      <MotionRadar alarmActive={alarmActive} />
      <EmergencySiren alarmActive={alarmActive} triggerAlarm={() => setAlarmActive(true)} />
    </div>
  );
}

function MotionRadar({ alarmActive }) {
  return <div className="text-red-400">Radar: {alarmActive ? "TARGET DETECTED" : "CLEAR"}</div>;
}

function EmergencySiren({ alarmActive, triggerAlarm }) {
  return (
    <button onClick={triggerAlarm} className="px-3 py-1 bg-red-600 text-white font-bold rounded mt-2">
      TRIGGER SIREN
    </button>
  );
}`,
        hint: "Maintain `const [alarmActive, setAlarmActive] = useState(false);` in `SecurityStation`.",
        explanation: "Lifting state up establishes a single source of truth for sibling components.",
        antiPatternWarning: "Duplicating state in sibling components leads to out-of-sync states where radar shows clear while siren blares!",
        testFunction: (code: string) => {
          if (!code.includes('const [alarmActive, setAlarmActive] = useState')) {
            return {
              success: false,
              message: "LIFTING STATE FAILURE: Declare the shared alarmActive state in the parent SecurityStation component!",
              jumpScareType: 'severe'
            };
          }
          return { success: true, message: "STATE LIFTED SUCCESSFULLY: Security Station Syncing Sibling Devices!" };
        }
      },
      {
        id: "m2-derived-state",
        title: "2.4 Derived State",
        concept: "Calculating values on the fly during render instead of storing redundant data in state variables.",
        description: "Avoid storing data in state if it can be easily computed during render from existing props or state. Storing redundant derived state causes sync bugs.",
        horrorContext: "The Zombie Threat Meter is redundantly saving `threatLevel` in state when it could be computed directly from `zombieCount` on render!",
        initialCode: `import React, { useState } from 'react';

function ThreatMeter({ zombieCount }) {
  // REDUNDANT STATE ANTI-PATTERN: Do NOT store threatLevel in useState!
  // Compute derived state directly: const threatLevel = zombieCount > 10 ? "EXTREME" : "MODERATE";

  const threatLevel = zombieCount > 10 ? "EXTREME" : "MODERATE";

  return (
    <div className="p-4 bg-zinc-900 border border-red-500 rounded">
      <h3 className="text-red-400 font-bold">THREAT LEVEL: {threatLevel}</h3>
      <p className="text-zinc-400">Zombies in Sector: {zombieCount}</p>
    </div>
  );
}`,
        solutionCode: `import React, { useState } from 'react';

function ThreatMeter({ zombieCount }) {
  const threatLevel = zombieCount > 10 ? "EXTREME" : "MODERATE";

  return (
    <div className="p-4 bg-zinc-900 border border-red-500 rounded">
      <h3 className="text-red-400 font-bold">THREAT LEVEL: {threatLevel}</h3>
      <p className="text-zinc-400">Zombies in Sector: {zombieCount}</p>
    </div>
  );
}`,
        hint: "Remove any redundant `const [threatLevel, setThreatLevel] = useState(...)`.",
        explanation: "Computing values on the fly during render guarantees that derived values are always 100% in sync with primary state.",
        antiPatternWarning: "Storing derived state leads to stale data bugs where threat level displays safe while zombies smash through!",
        testFunction: (code: string) => {
          if (code.includes('useState(zombieCount') || code.includes('useState("EXTREME"')) {
            return {
              success: false,
              message: "REDUNDANT STATE SCARE: Do not put threatLevel into useState! Compute it as a plain variable during render derived from props.",
              jumpScareType: 'mild'
            };
          }
          return { success: true, message: "DERIVED STATE COMPUTED: Threat Meter Accurately Calibrated!" };
        }
      }
    ]
  },
  {
    id: 3,
    title: "Module 3: Lifecycle & Side Effects",
    subtitle: "Syncing External Horror Sensors",
    description: "Master render loops, Virtual DOM fiber diffing, side-effects with useEffect, and mandatory cleanup functions to avoid fatal memory leaks.",
    icon: "Activity",
    topics: [
      {
        id: "m3-render-loop",
        title: "3.1 The Render Loop",
        concept: "Understanding the distinct phases of triggering, rendering, and committing updates to the screen.",
        description: "The React lifecycle consists of 3 phases: 1) Triggering a render (initial mount or state change), 2) Rendering (calling components & VDOM diffing), 3) Committing (updating the real DOM).",
        horrorContext: "Understanding when renders trigger is essential. Fix this radar heartbeat component so it doesn't trigger infinite render loops!",
        initialCode: `import React, { useState } from 'react';

function RadarPulse() {
  const [pulseCount, setPulseCount] = useState(0);

  // DANGER: Calling setPulseCount directly in the function body creates an INFINITE RENDER LOOP!
  // Move side effects into useEffect or event handlers!

  return (
    <div className="p-4 bg-zinc-900 border border-emerald-500 rounded">
      <h3 className="text-emerald-400 font-bold">RADAR PULSES: {pulseCount}</h3>
    </div>
  );
}`,
        solutionCode: `import React, { useState } from 'react';

function RadarPulse() {
  const [pulseCount, setPulseCount] = useState(0);

  return (
    <div className="p-4 bg-zinc-900 border border-emerald-500 rounded">
      <h3 className="text-emerald-400 font-bold">RADAR PULSES: {pulseCount}</h3>
    </div>
  );
}`,
        hint: "Do not call state setters unconditionally in the body of a component function.",
        explanation: "Calling a state setter during render immediately triggers another render before commit, resulting in an infinite loop crash (`Too many re-renders`).",
        antiPatternWarning: "Infinite render loops freeze the browser UI, rendering survival systems useless while zombies break through!",
        testFunction: (code: string) => {
          if (code.includes('setPulseCount(') && !code.includes('useEffect') && !code.includes('onClick')) {
            return {
              success: false,
              message: "INFINITE RENDER LOOP DETECTED: Calling setPulseCount directly in component body causes infinite re-renders! The system crashed!",
              jumpScareType: 'catastrophic'
            };
          }
          return { success: true, message: "RENDER LOOP SAFEGUARDED: Radar Pulse Stabilized!" };
        }
      },
      {
        id: "m3-vdom",
        title: "3.2 Virtual DOM & Reconciliation",
        concept: "Syncing UI updates efficiently using React's internal diffing algorithm and fiber architecture.",
        description: "React creates a lightweight in-memory Virtual DOM tree and diffs it against the previous tree (reconciliation) before applying minimal real DOM changes.",
        horrorContext: "Power reserves are critical. Minimize unnecessary DOM updates by leveraging React's Virtual DOM diffing.",
        initialCode: `import React from 'react';

function SectorStatus({ sectorName, clear }) {
  return (
    <div className="p-3 bg-zinc-900 border border-zinc-700 rounded">
      <span className="text-zinc-300 font-bold">{sectorName}: </span>
      <span className={clear ? "text-emerald-400" : "text-red-500 font-bold animate-pulse"}>
        {clear ? "SECURE" : "INFESTED"}
      </span>
    </div>
  );
}`,
        solutionCode: `import React from 'react';

function SectorStatus({ sectorName, clear }) {
  return (
    <div className="p-3 bg-zinc-900 border border-zinc-700 rounded">
      <span className="text-zinc-300 font-bold">{sectorName}: </span>
      <span className={clear ? "text-emerald-400" : "text-red-500 font-bold animate-pulse"}>
        {clear ? "SECURE" : "INFESTED"}
      </span>
    </div>
  );
}`,
        hint: "Ensure standard JSX rendering.",
        explanation: "React VDOM compares element types and attributes to only mutate changed attributes in the actual browser DOM.",
        antiPatternWarning: "Bypassing React to manipulate real DOM nodes manually with `document.getElementById` breaks VDOM reconciliation!",
        testFunction: (code: string) => {
          if (code.includes('document.getElementById') || code.includes('querySelector')) {
            return {
              success: false,
              message: "MANUAL DOM MUTATION DETECTED: Bypassing React to mutate document.getElementById breaks Virtual DOM fiber reconciliation!",
              jumpScareType: 'severe'
            };
          }
          return { success: true, message: "VDOM RECONCILIATION VERIFIED: Sector Telemetry Active!" };
        }
      },
      {
        id: "m3-useeffect",
        title: "3.3 Side Effects (useEffect)",
        concept: "Syncing components with external systems, APIs, or manual DOM adjustments via the useEffect hook.",
        description: "Use `useEffect` for asynchronous tasks, fetching data, setting up timers, or listening to external events. Always specify a dependency array `[]` to control when the effect runs.",
        horrorContext: "The Facility Motion Detector needs to start a timer effect on mount. Ensure you pass an empty dependency array `[]` so it only runs once on mount!",
        initialCode: `import React, { useState, useEffect } from 'react';

function MotionDetector() {
  const [detected, setDetected] = useState(false);

  useEffect(() => {
    // Sync with external motion sensor API
    const timer = setTimeout(() => {
      setDetected(true);
    }, 2000);
  }, []); // PASS EMPTY DEPENDENCY ARRAY [] HERE!

  return (
    <div className="p-4 bg-zinc-900 border border-amber-600 rounded">
      <h3 className="text-amber-400 font-bold">
        MOTION DETECTOR: {detected ? "UNDEAD BREACH!" : "SCANNING..."}
      </h3>
    </div>
  );
}`,
        solutionCode: `import React, { useState, useEffect } from 'react';

function MotionDetector() {
  const [detected, setDetected] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDetected(true);
    }, 2000);
  }, []);

  return (
    <div className="p-4 bg-zinc-900 border border-amber-600 rounded">
      <h3 className="text-amber-400 font-bold">
        MOTION DETECTOR: {detected ? "UNDEAD BREACH!" : "SCANNING..."}
      </h3>
    </div>
  );
}`,
        hint: "Pass `[]` as the second argument to `useEffect`.",
        explanation: "Without a dependency array, `useEffect` runs after EVERY single render, causing runaway network/timer requests.",
        antiPatternWarning: "Omitting the dependency array causes effects to fire on every render cycle, exhausting facility power!",
        testFunction: (code: string) => {
          if (!code.includes('useEffect(')) {
            return {
              success: false,
              message: "MISSING USEEFFECT: Wrap side effects inside useEffect hook.",
              jumpScareType: 'mild'
            };
          }
          if (code.includes('useEffect(() => {') && !code.includes('}, []') && !code.includes('},[')) {
            return {
              success: false,
              message: "MISSING DEPENDENCY ARRAY: useEffect without [] runs after every render cycle, overloading sensors!",
              jumpScareType: 'severe'
            };
          }
          return { success: true, message: "SIDE EFFECT CONFIGURED: Motion Detector Active!" };
        }
      },
      {
        id: "m3-cleanup",
        title: "3.4 Effect Cleanup Functions",
        concept: "Preventing memory leaks by resetting timers, subscriptions, and event listeners inside effects.",
        description: "If an effect sets up a timer (`setInterval`), event listener, or WebSocket, it MUST return a cleanup function `() => clearInterval(id)` to prevent memory leaks when unmounted.",
        horrorContext: "A leaking interval timer on the Geiger Counter is consuming facility memory! Implement the cleanup return function inside `useEffect`!",
        initialCode: `import React, { useState, useEffect } from 'react';

function GeigerCounter() {
  const [radLevel, setRadLevel] = useState(15);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setRadLevel(prev => prev + 1);
    }, 1000);

    // CLEANUP FUNCTION: Return a function that clears the interval!
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="p-4 bg-zinc-900 border border-yellow-500 rounded">
      <h3 className="text-yellow-400 font-bold">RADIATION: {radLevel} mR/h</h3>
    </div>
  );
}`,
        solutionCode: `import React, { useState, useEffect } from 'react';

function GeigerCounter() {
  const [radLevel, setRadLevel] = useState(15);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setRadLevel(prev => prev + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="p-4 bg-zinc-900 border border-yellow-500 rounded">
      <h3 className="text-yellow-400 font-bold">RADIATION: {radLevel} mR/h</h3>
    </div>
  );
}`,
        hint: "Add `return () => clearInterval(intervalId);` inside `useEffect`.",
        explanation: "When a component unmounts or re-renders, React executes the returned cleanup function to prevent ghost subscriptions and memory leaks.",
        antiPatternWarning: "Forgetting effect cleanups causes ghost intervals to accumulate in background memory until the system crashes!",
        testFunction: (code: string) => {
          if (!code.includes('return () =>') && !code.includes('return function')) {
            return {
              success: false,
              message: "FATAL MEMORY LEAK: Missing cleanup function return! Unmounted components leave orphaned timers running forever in memory!",
              jumpScareType: 'catastrophic'
            };
          }
          if (!code.includes('clearInterval')) {
            return {
              success: false,
              message: "CLEANUP ERROR: Call clearInterval(intervalId) inside your cleanup function return.",
              jumpScareType: 'severe'
            };
          }
          return { success: true, message: "CLEANUP VERIFIED: Memory Leak Neutralized!" };
        }
      }
    ]
  },
  {
    id: 4,
    title: "Module 4: Advanced State & Performance",
    subtitle: "Scaling Facility Defense Infrastructure",
    description: "Master global Context, predictable useReducer state machines, performance memoization (useMemo/useCallback), and stable dynamic list Keys.",
    icon: "Cpu",
    topics: [
      {
        id: "m4-context",
        title: "4.1 Global Context (useContext)",
        concept: "Avoiding deep prop drilling by sharing universal data across components via the useContext hook.",
        description: "Context provides a way to pass data through the component tree without manually passing props down through every level (prop drilling).",
        horrorContext: "Facility Power state needs to be accessible by deeply nested room components. Consume `PowerContext` using `useContext(PowerContext)`!",
        initialCode: `import React, { createContext, useContext } from 'react';

const PowerContext = createContext({ isPowerOn: true });

function SubLevelRoom() {
  // Consume global context using useContext hook!
  const { isPowerOn } = useContext(PowerContext);

  return (
    <div className="p-4 bg-zinc-900 border border-cyan-500 rounded">
      <h3 className="text-cyan-400 font-bold">
        SUB-LEVEL LIGHTS: {isPowerOn ? "ONLINE" : "BLACKOUT!"}
      </h3>
    </div>
  );
}`,
        solutionCode: `import React, { createContext, useContext } from 'react';

const PowerContext = createContext({ isPowerOn: true });

function SubLevelRoom() {
  const { isPowerOn } = useContext(PowerContext);

  return (
    <div className="p-4 bg-zinc-900 border border-cyan-500 rounded">
      <h3 className="text-cyan-400 font-bold">
        SUB-LEVEL LIGHTS: {isPowerOn ? "ONLINE" : "BLACKOUT!"}
      </h3>
    </div>
  );
}`,
        hint: "Use `const { isPowerOn } = useContext(PowerContext);`",
        explanation: "`useContext` subscribes the component to the nearest matching `<Context.Provider>` value above it in the tree.",
        antiPatternWarning: "Prop drilling values 10 levels deep creates fragile, tightly coupled component maintenance nightmares!",
        testFunction: (code: string) => {
          if (!code.includes('useContext(PowerContext)')) {
            return {
              success: false,
              message: "CONTEXT CONSUMPTION ERROR: Consume global context using useContext(PowerContext).",
              jumpScareType: 'mild'
            };
          }
          return { success: true, message: "GLOBAL CONTEXT CONNECTED: Sub-level Grid Powered!" };
        }
      },
      {
        id: "m4-useReducer",
        title: "4.2 Complex State Logic (useReducer)",
        concept: "Migrating chaotic state into predictable state machines using the useReducer hook.",
        description: "When state logic becomes complex with multiple sub-values or next states depending on previous ones, `useReducer` provides predictable state transformations via dispatched actions.",
        horrorContext: "The Automated Defense Vault state machine handles LOCK, UNLOCK, and EMERGENCY actions. Complete the reducer function!",
        initialCode: `import React, { useReducer } from 'react';

const initialState = { status: 'LOCKED', alarm: false };

function vaultReducer(state, action) {
  switch (action.type) {
    case 'LOCK':
      return { ...state, status: 'LOCKED' };
    case 'UNLOCK':
      return { ...state, status: 'UNLOCKED' };
    case 'EMERGENCY':
      return { status: 'LOCKDOWN', alarm: true };
    default:
      return state;
  }
}

function VaultControl() {
  const [state, dispatch] = useReducer(vaultReducer, initialState);

  return (
    <div className="p-4 bg-zinc-900 border border-purple-500 rounded">
      <h3 className="text-purple-400 font-bold">VAULT STATUS: {state.status}</h3>
      <button onClick={() => dispatch({ type: 'UNLOCK' })} className="px-3 py-1 bg-purple-600 font-bold rounded mt-2">
        UNLOCK VAULT
      </button>
    </div>
  );
}`,
        solutionCode: `import React, { useReducer } from 'react';

const initialState = { status: 'LOCKED', alarm: false };

function vaultReducer(state, action) {
  switch (action.type) {
    case 'LOCK':
      return { ...state, status: 'LOCKED' };
    case 'UNLOCK':
      return { ...state, status: 'UNLOCKED' };
    case 'EMERGENCY':
      return { status: 'LOCKDOWN', alarm: true };
    default:
      return state;
  }
}

function VaultControl() {
  const [state, dispatch] = useReducer(vaultReducer, initialState);

  return (
    <div className="p-4 bg-zinc-900 border border-purple-500 rounded">
      <h3 className="text-purple-400 font-bold">VAULT STATUS: {state.status}</h3>
      <button onClick={() => dispatch({ type: 'UNLOCK' })} className="px-3 py-1 bg-purple-600 font-bold rounded mt-2">
        UNLOCK VAULT
      </button>
    </div>
  );
}`,
        hint: "Ensure reducer returns new state objects based on `action.type`.",
        explanation: "Reducers are pure functions `(state, action) => newState` that centralize state mutation rules into predictable actions.",
        antiPatternWarning: "Spreading chaotic `useState` updates across dozens of handler functions creates hard-to-debug state corruptions!",
        testFunction: (code: string) => {
          if (!code.includes('useReducer(') || !code.includes('dispatch(')) {
            return {
              success: false,
              message: "USEREDUCER ERROR: Ensure you use useReducer(vaultReducer, initialState) and dispatch actions.",
              jumpScareType: 'mild'
            };
          }
          return { success: true, message: "STATE MACHINE VALIDATED: Vault Defense Controlled!" };
        }
      },
      {
        id: "m4-memoization",
        title: "4.3 Memoization (useMemo)",
        concept: "Caching heavy calculations or avoiding unnecessary child re-renders using useMemo and useCallback.",
        description: "`useMemo` caches the result of an expensive calculation between renders, recomputing it only when specified dependencies change.",
        horrorContext: "Calculating Zombie Threat Trajectory requires processing 100,000 radar data points. Wrap the calculation in `useMemo` to keep frame rates smooth during horde attacks!",
        initialCode: `import React, { useMemo } from 'react';

function RadarTrajectory({ radarPoints }) {
  // Wrap expensive processing calculation in useMemo!
  const threatVector = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < 10000; i++) {
      sum += i * radarPoints;
    }
    return sum;
  }, [radarPoints]);

  return (
    <div className="p-4 bg-zinc-900 border border-blue-500 rounded">
      <h3 className="text-blue-400 font-bold">VECTOR THREAT: {threatVector}</h3>
    </div>
  );
}`,
        solutionCode: `import React, { useMemo } from 'react';

function RadarTrajectory({ radarPoints }) {
  const threatVector = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < 10000; i++) {
      sum += i * radarPoints;
    }
    return sum;
  }, [radarPoints]);

  return (
    <div className="p-4 bg-zinc-900 border border-blue-500 rounded">
      <h3 className="text-blue-400 font-bold">VECTOR THREAT: {threatVector}</h3>
    </div>
  );
}`,
        hint: "Wrap the heavy calculation inside `useMemo(() => { ... }, [radarPoints])`.",
        explanation: "`useMemo` recalculates only when items in the dependency array change, preventing lag during re-renders.",
        antiPatternWarning: "Running expensive CPU-heavy loops on every render drops frame rates to single digits while monsters charge!",
        testFunction: (code: string) => {
          if (!code.includes('useMemo(')) {
            return {
              success: false,
              message: "FRAME DROP WARNING: Missing useMemo! Running heavy loops on every render drops terminal frames during critical defense operations!",
              jumpScareType: 'severe'
            };
          }
          return { success: true, message: "MEMOIZATION OPTIMIZED: Terminal FPS Stabilized!" };
        }
      },
      {
        id: "m4-keys",
        title: "4.4 Dynamic List Keys",
        concept: "Providing stable, unique string attributes to dynamic list items so React tracks their identity across renders.",
        description: "Keys help React identify which items have changed, been added, or been removed. Never use array index (`key={index}`) as key if items can be re-ordered or filtered!",
        horrorContext: "A guard used array index `key={index}` for dynamic zombie horde tracking. Re-ordering list items swapped health meters between different zombies, causing targets to glitch!",
        initialCode: `import React from 'react';

function HordeRadar({ zombies }) {
  return (
    <ul className="space-y-2">
      {zombies.map((zombie, index) => (
        // ANTI-PATTERN: DO NOT USE key={index}! Use unique stable ID: key={zombie.id}
        <li key={zombie.id} className="p-2 bg-zinc-900 border border-red-800 text-red-400 rounded">
          {zombie.name} - Distance: {zombie.distance}m
        </li>
      ))}
    </ul>
  );
}`,
        solutionCode: `import React from 'react';

function HordeRadar({ zombies }) {
  return (
    <ul className="space-y-2">
      {zombies.map((zombie) => (
        <li key={zombie.id} className="p-2 bg-zinc-900 border border-red-800 text-red-400 rounded">
          {zombie.name} - Distance: {zombie.distance}m
        </li>
      ))}
    </ul>
  );
}`,
        hint: "Use `key={zombie.id}` instead of `key={index}`.",
        explanation: "Array indices change when items are inserted or removed, causing React to misassign local state and DOM elements across re-renders.",
        antiPatternWarning: "Using array index as key creates identity confusion bugs where damage is applied to the wrong undead monster!",
        testFunction: (code: string) => {
          if (code.includes('key={index}') || code.includes('key={idx}')) {
            return {
              success: false,
              message: "KEY IDENTIFIER SCARE: Never use array index (key={index}) as key for dynamic list items! Use stable unique IDs like key={zombie.id}.",
              jumpScareType: 'catastrophic'
            };
          }
          if (!code.includes('key={')) {
            return {
              success: false,
              message: "MISSING KEY PROP: Every item in a mapped list must have a unique key prop.",
              jumpScareType: 'mild'
            };
          }
          return { success: true, message: "STABLE KEYS VERIFIED: Horde Identity Tracked!" };
        }
      }
    ]
  },
  {
    id: 5,
    title: "Module 5: Modern Framework Ecosystem",
    subtitle: "Advanced Next.js & Server React",
    description: "Master Custom Hooks, Server Components vs Client Components, Suspense streaming fallbacks, and native Form Actions.",
    icon: "Zap",
    topics: [
      {
        id: "m5-custom-hooks",
        title: "5.1 Custom Hooks",
        concept: "Extracting and sharing reusable stateful logic into isolated JavaScript functions.",
        description: "Custom Hooks are JavaScript functions whose names start with `use`. They let you extract component logic into reusable functions.",
        horrorContext: "Create a reusable `useZombieRadar` hook that encapsulates state and polling logic for facility radar systems!",
        initialCode: `import React, { useState, useEffect } from 'react';

// Extract custom hook starting with "use"
function useZombieRadar() {
  const [distance, setDistance] = useState(40);

  useEffect(() => {
    const timer = setInterval(() => {
      setDistance(prev => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return distance;
}

function RadarHUD() {
  const distance = useZombieRadar();

  return (
    <div className="p-4 bg-zinc-900 border border-emerald-500 rounded">
      <h3 className="text-emerald-400 font-bold">RADAR PROXIMITY: {distance}m</h3>
    </div>
  );
}`,
        solutionCode: `import React, { useState, useEffect } from 'react';

function useZombieRadar() {
  const [distance, setDistance] = useState(40);

  useEffect(() => {
    const timer = setInterval(() => {
      setDistance(prev => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return distance;
}

function RadarHUD() {
  const distance = useZombieRadar();

  return (
    <div className="p-4 bg-zinc-900 border border-emerald-500 rounded">
      <h3 className="text-emerald-400 font-bold">RADAR PROXIMITY: {distance}m</h3>
    </div>
  );
}`,
        hint: "Define a function named `useZombieRadar` that invokes React hooks and returns data.",
        explanation: "Custom hooks start with `use` so React linters can enforce the Rules of Hooks within them.",
        antiPatternWarning: "Failing to prefix custom hooks with `use` prevents React from tracking hook call orders correctly!",
        testFunction: (code: string) => {
          if (!code.includes('function useZombieRadar') && !code.includes('const useZombieRadar')) {
            return {
              success: false,
              message: "CUSTOM HOOK ERROR: Custom hooks must begin with the 'use' prefix (e.g. useZombieRadar).",
              jumpScareType: 'severe'
            };
          }
          return { success: true, message: "CUSTOM HOOK CREATED: useZombieRadar Encapsulated!" };
        }
      },
      {
        id: "m5-server-components",
        title: "5.2 React Server Components (RSC)",
        concept: "Rendering layout HTML directly on the server to improve application loading speed.",
        description: "Server Components run exclusively on the server, sending zero JavaScript bundle overhead to the client. Interactivity requires the `'use client'` directive.",
        horrorContext: "The Main Security Gateway is a Server Component, but an intern added interactive `useState` without specifying `'use client'`!",
        initialCode: `// Add the directive 'use client' at the top of the file for client interactivity!
'use client';

import React, { useState } from 'react';

function InteractiveGateControl() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-4 bg-zinc-900 border border-red-600 rounded">
      <button onClick={() => setOpen(!open)} className="px-3 py-1 bg-red-600 font-bold rounded">
        TOGGLE GATE: {open ? "OPEN" : "CLOSED"}
      </button>
    </div>
  );
}`,
        solutionCode: `'use client';

import React, { useState } from 'react';

function InteractiveGateControl() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-4 bg-zinc-900 border border-red-600 rounded">
      <button onClick={() => setOpen(!open)} className="px-3 py-1 bg-red-600 font-bold rounded">
        TOGGLE GATE: {open ? "OPEN" : "CLOSED"}
      </button>
    </div>
  );
}`,
        hint: "Include `'use client';` at the top of the component file.",
        explanation: "Server Components cannot use client hooks like `useState` or `useEffect` unless explicitly marked with `'use client'`.",
        antiPatternWarning: "Using client hooks inside pure Server Components causes build-time compilation crashes!",
        testFunction: (code: string) => {
          if (!code.includes("'use client'") && !code.includes('"use client"')) {
            return {
              success: false,
              message: "RSC DIRECTIVE ERROR: Using client state (useState) in a Server Component without 'use client' directive at the top crashes bundle compilation!",
              jumpScareType: 'severe'
            };
          }
          return { success: true, message: "SERVER/CLIENT BOUNDARY VALIDATED: Gate Interactive!" };
        }
      },
      {
        id: "m5-suspense",
        title: "5.3 Suspense & Streaming",
        concept: "Displaying targeted fallback loading indicators while application data or code blocks load asynchronously.",
        description: "`<Suspense>` lets you display a fallback UI (like a loading spinner or skeletal UI) until its children have finished loading data or code.",
        horrorContext: "Wrap the async Security Scanner component in `<Suspense fallback={<ScannerSkeleton />}>` while telemetry streams in!",
        initialCode: `import React, { Suspense } from 'react';

function SecurityTerminal() {
  return (
    <div className="p-4 bg-zinc-950 border border-cyan-600 rounded">
      {/* Wrap children in Suspense with fallback UI */}
      <Suspense fallback={<div className="text-amber-400 font-mono">LOADING TELEMETRY STREAM...</div>}>
        <AsyncDataFeed />
      </Suspense>
    </div>
  );
}

function AsyncDataFeed() {
  return <div className="text-emerald-400">TELEMETRY STREAM CONNECTED</div>;
}`,
        solutionCode: `import React, { Suspense } from 'react';

function SecurityTerminal() {
  return (
    <div className="p-4 bg-zinc-950 border border-cyan-600 rounded">
      <Suspense fallback={<div className="text-amber-400 font-mono">LOADING TELEMETRY STREAM...</div>}>
        <AsyncDataFeed />
      </Suspense>
    </div>
  );
}

function AsyncDataFeed() {
  return <div className="text-emerald-400">TELEMETRY STREAM CONNECTED</div>;
}`,
        hint: "Use `<Suspense fallback={...}>` to wrap asynchronous child components.",
        explanation: "Suspense allows React to render a fallback immediately while streaming chunked HTML responses as data resolves.",
        antiPatternWarning: "Uncaught pending promises without Suspense fallbacks trigger blank white screens of death!",
        testFunction: (code: string) => {
          if (!code.includes('<Suspense') || !code.includes('fallback=')) {
            return {
              success: false,
              message: "SUSPENSE ERROR: Wrap asynchronous data feeds inside <Suspense fallback={...}>.",
              jumpScareType: 'mild'
            };
          }
          return { success: true, message: "SUSPENSE FALLBACK CONFIGURED: Telemetry Stream Ready!" };
        }
      },
      {
        id: "m5-form-actions",
        title: "5.4 Form Actions",
        concept: "Handling form submissions directly inside server or client environments using native element integration.",
        description: "React 19 / Next.js allows passing functions directly to the HTML `<form action={handleSubmit}>` prop for seamless form handling with progressive enhancement.",
        horrorContext: "Implement the emergency overrides form using native React `action` handlers!",
        initialCode: `import React from 'react';

function EmergencyOverrideForm() {
  async function handleOverride(formData) {
    const code = formData.get('overrideCode');
    console.log("Submitted override code:", code);
  }

  return (
    <form action={handleOverride} className="p-4 bg-zinc-900 border border-red-700 rounded space-y-3">
      <input 
        type="text" 
        name="overrideCode" 
        placeholder="Enter 4-digit code"
        className="px-3 py-1.5 bg-black border border-zinc-700 text-white rounded font-mono"
      />
      <button type="submit" className="px-4 py-1.5 bg-red-600 text-white font-bold rounded block">
        EXECUTE OVERRIDE
      </button>
    </form>
  );
}`,
        solutionCode: `import React from 'react';

function EmergencyOverrideForm() {
  async function handleOverride(formData) {
    const code = formData.get('overrideCode');
    console.log("Submitted override code:", code);
  }

  return (
    <form action={handleOverride} className="p-4 bg-zinc-900 border border-red-700 rounded space-y-3">
      <input 
        type="text" 
        name="overrideCode" 
        placeholder="Enter 4-digit code"
        className="px-3 py-1.5 bg-black border border-zinc-700 text-white rounded font-mono"
      />
      <button type="submit" className="px-4 py-1.5 bg-red-600 text-white font-bold rounded block">
        EXECUTE OVERRIDE
      </button>
    </form>
  );
}`,
        hint: "Use `<form action={handleOverride}>`.",
        explanation: "Form actions handle submission natively without needing manual `e.preventDefault()` handlers.",
        antiPatternWarning: "Using outdated imperative form submission hacks causes full page reloads, resetting survival state!",
        testFunction: (code: string) => {
          if (!code.includes('action={') || !code.includes('formData')) {
            return {
              success: false,
              message: "FORM ACTION ERROR: Pass your async submission handler directly to <form action={handleOverride}>.",
              jumpScareType: 'mild'
            };
          }
          return { success: true, message: "FORM ACTIONS INTEGRATED: Override Form Functional!" };
        }
      }
    ]
  }
];
