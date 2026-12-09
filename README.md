# FireAlert

An interactive academic technology-feasibility prototype exclusively for Nikos, a forest fire protection volunteer operating in Mournies, Chania, Greece. All application text is Greek. There is no resident mode or persona selector.

**This is not a real emergency warning service. All sensor readings, locations, and emergency scenarios are simulated. No connection to 112 or public authorities exists.**

## Installation

Requires Node.js 22+ and Bun (or npm).

```sh
bun install
bun run dev
```

Open the local address printed by Vite. With npm, use `npm install` and `npm run dev` instead.

```sh
bun run test     # simulation and routing checks
bun run build   # production build
bun run preview # preview production build
```

## Prototype

- React 19, TanStack Start, TypeScript, Tailwind CSS v4, and Leaflet.
- OpenStreetMap street map centered on Mournies, Chania, with standard attribution. Map tiles require internet access, but no API key.
- Exactly two markers: Nikos's blue simulated location and the clickable Mournies sensor FA-02. No real GPS permissions are requested.
- Temperature, humidity, smoke status, station location and measurement timestamp.
- Normal: 28°C, humidity 48%, no smoke; green risk indicator.
- Possible wildfire: 39°C, humidity 19%, smoke detected; orange, explicitly unconfirmed sensor alert.
- Fictional official warning: red, explicitly simulated emergency message. Sensor measurements remain at the possible-wildfire values.
- Shared scenario state immediately updates the phone, map markers, measurements and smartwatch.
- Visual watch vibration on alert delivery; acknowledgement is reflected on both devices and resets on each scenario selection.
- Five volunteer-specific protection instructions and a simulated official-warnings screen.
- The fictional official-warning scenario is active initially. Selecting FA-02 reveals shared sensor readings below the map; no measurements appear before selection.
- The amber smartwatch acknowledgement button becomes a non-interactive confirmation indicator and does not dismiss the active warning.
- Side-by-side desktop devices and stacked mobile layout, with reduced-motion support.

No authentication, database, private keys, or external sensor APIs. State lives only in memory and resets on page reload. The measurement time updates when a scenario is selected; the initial time is a fixed simulated value. Safety text is general information, not a substitute for instructions from emergency services.

## Source structure

`src/lib/firealert.ts` contains the scenarios and station data. `src/components/firealert/AreaMap.tsx` imports Leaflet after mounting to keep browser-only code outside SSR. `src/routes/index.tsx` shares simulation state across both devices. Design tokens and device styling live in `src/styles.css`.

---

## Prototype refinement and alignment with Figma

The FireAlert functional prototype was refined to align
with the low-fidelity Figma prototype developed during
the design phase (Part B).

The objective of this refinement was to improve usability,
reduce visual complexity and ensure consistency between
the design phase and the technological feasibility study
(Part C).

### Smartphone interface and navigation

The smartphone interface now consists of five interactive
states:

1. **Home screen:** Displays the current risk level,
   affected area and event confirmation status.
2. **Interactive map:** Displays the simulated user
   location and the three environmental sensor stations.
3. **Sensor measurements:** Selecting FA-02 reveals a compact measurements panel below the map while preserving the current risk banner.
4. **Safety instructions:** Provides five volunteer-specific protective actions.
5. **Official warnings:** Presents simulated warning
   information and clarifies that no live connection
   to the 112 emergency service exists.

Navigation and return buttons follow the interaction
flow defined in the original Figma prototype.

### Interactive map improvements

The map interface was simplified to reduce visual clutter.

- Removed the three sensor location selection buttons.
- Removed the permanently visible measurements panel.
- Increased the available map display area.
- Retained only the Mournies FA-02 sensor and Nikos's simulated location for this volunteer prototype.
- Implemented progressively disclosed sensor measurements below the map.

Selecting a sensor marker displays:

- Sensor location and identifier.
- Temperature.
- Humidity.
- Smoke detection status.
- Latest measurement timestamp.

### Usability improvements

The modifications follow relevant Nielsen usability
heuristics:

- Visibility of system status.
- Match between the system and the real world.
- User control and freedom.
- Consistency and standards.
- Recognition rather than recall.
- Aesthetic and minimalist design.

Progressive disclosure is used to present information
only when it is relevant to the user's current task.

### Functional validation

The following functionality was successfully tested:

- Navigation between all five smartphone states.
- Navigation and return buttons.
- Interactive map and sensor selection.
- Normal environmental conditions scenario.
- Possible wildfire scenario.
- Simulated official warning scenario.
- Screen preservation during scenario changes.
- Smartphone and smartwatch synchronization.
- Notification acknowledgement.
- Sensor measurements for the Mournies FA-02 station.

### Preserved functionality

The refinement preserves the existing technology stack,
simulated environmental data, smartwatch interface,
notification synchronization and scenario control panel.

The application remains an academic functional prototype
and is not intended for operational emergency management.
All sensor readings and emergency scenarios are simulated.
