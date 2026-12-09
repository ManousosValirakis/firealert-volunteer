# FireAlert – Volunteer Prototype

## 1. Project Overview

FireAlert Volunteer is an interactive academic prototype
developed as part of a postgraduate group assignment
on technological feasibility, climate change and
forest fire protection.

The prototype is designed exclusively for Nikos,
a forest fire protection volunteer operating in
Mournies, Chania, Greece.

The application interface is entirely in Greek.
There is no resident mode or persona selector.

> IMPORTANT: This is an academic simulation, not a real
> emergency warning service. All sensor readings,
> locations and emergency scenarios are simulated.
> No connection to 112 or public authorities exists.

## 2. Live Demonstration

- [Interactive Prototype – GitHub Pages](https://manousosvalirakis.github.io/firealert-volunteer/)
- [Source Code](https://github.com/ManousosValirakis/firealert-volunteer)
- [Deployment Branch](https://github.com/ManousosValirakis/firealert-volunteer/tree/github-pages)
- [GitHub Actions](https://github.com/ManousosValirakis/firealert-volunteer/actions)

## 3. Prototype Objectives

The main objectives of the prototype are:

- To investigate the technological feasibility of
  an interactive forest fire protection application.
- To simulate environmental sensor monitoring.
- To demonstrate synchronized notifications between
  a smartphone and a smartwatch.
- To provide volunteer-specific safety information.
- To evaluate AI-assisted software development.
- To investigate free static hosting alternatives.

## 4. Technology Stack

| Technology | Purpose |
|---|---|
| Lovable | AI-assisted prototype development |
| React 19 | User interface development |
| TanStack Start | Application framework |
| TanStack Router | Application routing |
| TypeScript | Type-safe application development |
| Tailwind CSS v4 | Interface styling |
| Leaflet | Interactive map |
| OpenStreetMap | Geographical map tiles |
| Vite | Application build system |
| Bun | Dependency management |
| GitHub | Source code and version control |
| GitHub Actions | Automated build and deployment |
| GitHub Pages | Static application hosting |
| Gitleaks | Automated secret scanning |

## 5. Prototype Functionality

### Smartphone Interface

The smartphone interface consists of five interactive
states:

1. **Home screen:** Displays the current risk level,
   volunteer role, patrol area and event confirmation
   status.

2. **Interactive map:** Displays Nikos's simulated
   location and the Mournies environmental sensor FA-02.

3. **Sensor measurements:** Selecting FA-02 reveals
   a measurements panel below the map.

4. **Safety instructions:** Provides five
   volunteer-specific protective actions.

5. **Official warnings:** Presents simulated warning
   information and clarifies that no live connection
   to the 112 emergency service exists.

### Smartwatch Interface

The smartwatch simulator provides:

- Synchronized emergency notifications.
- Visual vibration simulation.
- Notification acknowledgement.
- Confirmation of notification receipt.
- Automatic acknowledgement reset when a new
  scenario is selected.

Acknowledging a notification does not dismiss
the active emergency warning.

### Interactive Map

The map is centered on Mournies, Chania, Greece.

It contains exactly two markers:

- Nikos's simulated location.
- Environmental sensor station FA-02.

Selecting the sensor marker reveals:

- Sensor location and identifier.
- Temperature.
- Humidity.
- Smoke detection status.
- Measurement timestamp.

Measurements remain hidden until the sensor
is selected.

OpenStreetMap tiles require internet access,
but no API key is required.

No real GPS permissions are requested.

## 6. Environmental Simulation Scenarios

| Scenario | Temperature | Humidity | Smoke | Risk |
|---|---:|---:|---|---|
| Normal conditions | 28°C | 48% | No | Low |
| Possible wildfire | 39°C | 19% | Yes | Increased |
| Fictional official warning | 39°C | 19% | Yes | High |

The fictional official-warning scenario is
active initially.

The possible-wildfire scenario represents an
unconfirmed sensor indication.

The official-warning scenario represents a
fictional confirmed emergency event.

All scenarios are simulated.

Shared application state immediately updates
the smartphone, smartwatch, map markers
and sensor measurements.

## 7. Alignment with the Figma Prototype

The functional prototype was refined to align
with the low-fidelity Figma prototype developed
during the design phase (Part B).

The refinement supports consistency between
the design phase and the technological
feasibility study (Part C).

The main improvements include:

- Simplified smartphone navigation.
- Reduced visual complexity.
- Increased available map display area.
- Removal of unnecessary sensor selection buttons.
- Progressive disclosure of sensor measurements.
- Volunteer-specific safety instructions.
- Synchronized smartphone and smartwatch alerts.
- Clear distinction between unconfirmed sensor
  indications and fictional official warnings.

The design follows relevant Nielsen usability
heuristics:

- Visibility of system status.
- Match between the system and the real world.
- User control and freedom.
- Consistency and standards.
- Recognition rather than recall.
- Aesthetic and minimalist design.

The interface supports side-by-side desktop
devices, a stacked mobile layout and
reduced-motion preferences.

## 8. Source Code Structure

The main application files include:

- `src/lib/firealert.ts`
  - Simulation scenarios and environmental sensor data.

- `src/components/firealert/AreaMap.tsx`
  - Interactive Leaflet map.
  - Browser-side map initialization.

- `src/routes/index.tsx`
  - Main application interface.
  - Shared simulation state.
  - Smartphone and smartwatch synchronization.

- `src/routes/__root.tsx`
  - Root application layout.

- `src/router.tsx`
  - Application routing configuration.

- `src/styles.css`
  - Design tokens and interface styling.

- `vite.config.ts`
  - Application build configuration.

## 9. Local Installation

Requires Node.js 22+ and Bun.

```sh
bun install
bun run dev
```

Open the local address printed by Vite.

Alternatively, npm can be used:

```sh
npm install
npm run dev
```

Additional development commands:

```sh
bun run test
bun run build
bun run preview
```

## 10. Repository Branch Strategy

The repository contains two independent branches.

| Branch | Purpose |
|---|---|
| main | Original Lovable source code and synchronization |
| github-pages | Static hosting configuration and automated deployment |

The original Lovable application configuration
is preserved in the main branch.

The github-pages branch contains the additional
configuration required for static hosting.

Changes to the main branch are not automatically
included in the deployment branch.

## 11. GitHub Pages Deployment

The free Lovable publishing limitation motivated
the investigation of an alternative hosting solution.

We adapted the application for static hosting
through the following steps:

1. Created a separate github-pages branch.
2. Enabled TanStack Start SPA mode.
3. Configured the Vite base path.
4. Configured the TanStack Router base path.
5. Updated absolute asset and navigation paths.
6. Created an automated GitHub Actions workflow.
7. Generated the production build.
8. Converted the generated SPA shell into index.html.
9. Prepared and uploaded the GitHub Pages artifact.
10. Configured deployment environment permissions.
11. Published the application through GitHub Pages.

The deployment workflow is located at:

`.github/workflows/build-pages.yml`

The generated static website is located at:

`.output/public/`

The application is hosted without requiring
a dedicated application server or a paid
Lovable publishing subscription.

## 12. Automated Build and Deployment

The deployment pipeline follows this sequence:

```text
Push to github-pages branch
           |
           v
Install dependencies
           |
           v
Build application
           |
           v
Prepare static website
           |
           v
Upload GitHub Pages artifact
           |
           v
Deploy to GitHub Pages
```

The deployment environment is configured
to allow publication from the github-pages branch.

## 13. Security Validation

Before making the repository public,
we performed the following preventive checks:

- Reviewed the .gitignore configuration.
- Inspected Lovable project metadata.
- Checked the repository for visible
  environment configuration files.
- Performed automated secret scanning
  with Gitleaks.

The Gitleaks workflow completed successfully
without reporting detected secrets.

The security workflow is located at:

`.github/workflows/secret-scan.yml`

Automated secret scanning does not guarantee
the absence of every possible sensitive value.

## 14. Functional Validation

The published GitHub Pages application
was manually tested.

| Test | Result |
|---|---|
| Smartphone home screen | PASS |
| Smartwatch interface | PASS |
| Notification acknowledgement | PASS |
| OpenStreetMap loading | PASS |
| Sensor selection and measurements | PASS |
| Safety instructions | PASS |
| Official warnings screen | PASS |
| Switching between three scenarios | PASS |
| Smartphone and smartwatch synchronization | PASS |
| Browser refresh without errors | PASS |

**Total successful tests: 10/10**

**Functional test success rate: 100%**

These results refer exclusively to the
manual functional tests performed on
the published prototype.

They do not represent a formal usability
evaluation involving external participants.

## 15. Technological Feasibility Conclusions

The implementation demonstrates that
AI-assisted development tools can support
the rapid construction of interactive
academic prototypes.

The successful adaptation of the application
for GitHub Pages also demonstrates the
feasibility of alternative static hosting
without dependence on the commercial
publishing service of Lovable.

The functional validation supports the
technological feasibility of the proposed
solution at prototype level.

Further development and evaluation would
be required before operational deployment.

## 16. Limitations

- All environmental sensor readings are simulated.
- All emergency scenarios are fictional.
- The user location is simulated.
- No real GPS tracking is performed.
- No real smartwatch hardware is connected.
- No connection to 112 or public authorities exists.
- No authentication or database is implemented.
- No external environmental sensor API is used.
- Application state is stored in memory.
- Application state resets on page reload.
- Measurement timestamps update when scenarios
  are selected.
- OpenStreetMap tiles require internet access.
- No formal external-user usability study
  has been conducted.

The prototype is intended exclusively for
academic research and technological
feasibility evaluation.

It must not be used for operational
emergency management.
