# OpenRando

## Business Requirements

- An open-source, web-based alternative to Randonautica that generates unique random real-world coordinates for exploration
- The user sets a starting point (via GPS or map click) and a search radius
- The user picks a travel mode via a left/right switch: walking (default, radius 500m to 5km) or driving (radius x10, 5km to 50km). Switching modes keeps the slider position and auto-adjusts the map zoom so the radius circle stays framed
- The user selects an Intention (one of 9 quantum generation strategies) before generating
- The app generates a destination point based on Kernel Density Estimation applied to CSPRNG random points
- Destination coordinates can be opened directly in Google Maps
- Closing the destination card only hides it: the destination marker (and any parking spots) stays on the map, and tapping the marker reopens the card. A map click moves the start point but keeps the destination until the next generation
- The generation panel can be minimized into a "Tap to expand" pill (chevron button in its top-right corner); the destination card stays stacked on top of it
- Immersive mode: an eye toggle in the top-right corner hides every overlay (header, floating buttons, panels) and leaves only the map, its markers and the attribution (CARTO requires the credit to stay visible). In immersive mode a map click does nothing; tapping the destination marker leaves immersive mode and opens the destination card. The info modal opens from the logo, marked by a small info icon at the top-right of its square; it scrolls when it does not fit the screen
- Optional overlay: the 3 closest parking spots to the generated destination (marker display)
- The app runs entirely client-side, no backend, no user accounts, no persistence

## Technical Details

- Built with React 19, TypeScript, Vite 6, Tailwind CSS v4
- Map rendering: `react-leaflet` + Leaflet.js with a CARTO voyager tile layer turned dark and violet by a CSS filter
- Animations: `motion` (Motion for React)
- Icons: `lucide-react`
- Deployed as a static site on GitHub Pages under the custom domain `openrando.pxly.fr` (root `base: '/'`, `CNAME` file)
- App version comes from `package.json`, injected at build time via a Vite `define` (`__APP_VERSION__`) and shown in the info modal
- Client-only, no server. One build-time env var: `VITE_CARTO_KEY` (CARTO basemap key), read through `import.meta.env` in `components/map/MapView.tsx`
- Local dev must be opened on `http://openrando.localhost:3000`, not `localhost:3000`: the CARTO key is restricted by HTTP referrer and `localhost` is not an allowed host (CARTO rejects hostnames without a dot)

## Project Structure

```
src/
  App.tsx               # Root: holds all state and effects, assembles the components
  index.css             # Global styles (minimal, Tailwind entry point)
  main.tsx              # React entry point
  constants/
    intentions.ts       # INTENTIONS metadata (name, icon, color, description)
    mode.ts             # Mode type and MODE_MULTIPLIER
  components/
    icons.tsx           # Custom SVG icons (GitHub, eye, walking)
    Header.tsx          # Logo (opens the info modal)
    ImmersiveToggle.tsx # Eye button toggling immersive mode
    ModeSwitch.tsx      # Walking/driving toggle
    RadiusSlider.tsx    # Base radius slider
    AttractorCard.tsx   # Generated destination card
    ControlPanel.tsx    # Intention capsule, mode, radius, generate button, error
    IntentionModal.tsx  # Intention bottom sheet with description tooltips
    InfoModal.tsx       # About modal
    map/
      MapView.tsx       # MapContainer, tiles, circle and markers
      markers.ts        # Leaflet divIcons (start, attractor, parking)
      MapController.tsx # Recenters on the start point
      MapClickHandler.tsx # Map click to set the start point
      ZoomController.tsx  # Zoom adjustment on travel mode switch
  services/
    quantumService.ts   # CSPRNG random generation + KDE attractor calculation
    mapDataService.ts   # Overpass API calls for parking spots
public/
  manifest.json         # Web app manifest
index.html              # HTML entry point
vite.config.ts          # Vite config (base path, __APP_VERSION__ define, plugins, HMR)
CNAME                   # Custom domain for GitHub Pages (openrando.pxly.fr)
.env.example            # Documents VITE_CARTO_KEY (real key goes in .env.local, gitignored)
src/vite-env.d.ts       # Vite client types for import.meta.env
.github/workflows/deploy.yml   # Build and deploy to GitHub Pages
```

## Core Algorithms

### Attractor Calculation (`quantumService.ts`)
1. Resolve the active `IntentionType` to its `IntentionConfig` (point count + KDE selector)
2. Generate N random GPS points within the radius using the browser's native CSPRNG (`crypto.getRandomValues`), where N varies per intention (256–1024)
3. Convert raw `Uint16Array` integers (0–65535) to polar coordinates (random radius + angle)
4. Apply Silverman bandwidth estimation (KDE) over a 100×100 grid
5. Select the result cell based on the intention's `kdeSelector`: `'max'` (highest density), `'min'` (lowest density), or a percentile fraction (0–1)

#### Intention Configs

| Intention | Point Count | KDE Selector |
|---|---|---|
| `explore` | 512 | 50th percentile |
| `routine` | 256 | 75th percentile |
| `synchronicity` | 1024 | max |
| `anomaly` | 512 | 85th percentile |
| `attractor` | 1024 | max |
| `repeller` | 512 | min |
| `planeshifting` | 256 | 25th percentile |
| `trial` | 512 | 90th percentile |
| `quest` | 768 | 60th percentile |

### Map Data (`mapDataService.ts`)
- Queries 3 Overpass instances (one per operator) in parallel for `amenity=parking` nodes/ways; the first successful response wins and the others are aborted (30 s overall timeout)
- Throws `OverpassUnavailableError` when every instance fails; the UI then shows a "temporarily unavailable" message
- `fetchMapData(lat, lon, radius, signal?)` returns `ParkingPoint[]`
- Parking spots: fetched around the attractor (1km radius) when toggled, top 3 closest shown

## Color Scheme and UI

- Dark theme throughout (`bg-zinc-900`, `bg-black`)
- Accent purple `#8b5cf6` (purple-500): attractor marker, radius circle, KDE score badge, active travel-mode icon
- Blue `#3b82f6` (blue-500): parking spots markers and toggle button
- Map tile: CARTO voyager, with a CSS `filter` on `.leaflet-tile-pane` in `index.css` (invert + violet hue) to get a violet-tinted dark map; only the tile pane is filtered so markers and the radius circle keep their colors
- Travel-mode switch: a left/right toggle in the control panel, walking icon (custom SVG) on the left and car icon (`lucide` `Car`) on the right; the active mode's icon turns purple, the inactive one stays white. The parking FAB button uses a "P" square (`SquareParking`), matching its map marker
- Immersive toggle: a 48px round button in the top-right corner with a filled eye icon (custom SVG); inactive it matches the floating buttons (translucent white), active it gets a purple `border-purple-500` ring

### Intention Colors
Each intention has its own accent color used in the capsule button and modal:

| Intention | Color |
|---|---|
| Explore the Unknown | `#6366f1` (indigo) |
| Break the Routine | `#f97316` (orange) |
| Synchronicity | `#a855f7` (purple) |
| The Anomaly | `#14b8a6` (teal) |
| Attractor | `#8b5cf6` (violet) |
| Repeller | `#ef4444` (red) |
| Planeshifting | `#22d3ee` (cyan) |
| The Trial | `#f59e0b` (amber) |
| The Quest | `#84cc16` (lime) |

The intention selector is a compact capsule button in the control panel. Clicking it opens a bottom-sheet modal with a list of intentions, each with an icon, name, and an info button that shows a floating viewport-aware tooltip.

## Coding Standards

1. Use latest idiomatic React (hooks, `memo` for pure components, `useRef` for non-reactive state)
2. Keep it simple — no over-engineering, no unnecessary abstraction
3. `App.tsx` owns the state; components in `components/` are presentational and receive state and callbacks as props (local UI-only state such as the intention tooltip may stay in the component)
4. All coordinates in `[lat, lon]` order (Leaflet convention)
5. No emojis in code or comments
6. TypeScript strict mode, run `npm run lint` (`tsc --noEmit`) to type-check

## Build and Deployment

```bash
npm run dev       # Dev server, open http://openrando.localhost:3000
npm run lint      # TypeScript type-check
npm run build     # Production build to dist/
npm run preview   # Preview the production build locally
```

The app is deployed to GitHub Pages via the `.github/` workflow, served on the custom domain `openrando.pxly.fr` (see `CNAME`). The `base` in `vite.config.ts` is `/`.

`VITE_CARTO_KEY` is injected into the build step from the `CARTO_KEY` GitHub Actions repository secret. It is a public value once built (static site); the referrer restriction on the key, not secrecy, is what protects it.

## External Services

- **CARTO basemaps**: raster tiles from `basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=...`. Requires an API key (free tier: 5M tile requests per calendar month) restricted by referrer to `openrando.pxly.fr` and `openrando.localhost`. With no key at all the tiles load but carry an "API Key Required" watermark; with a key used from an unauthorized host the request returns HTTP 403 and no tiles render.
- **Overpass API**: used for map data (parking). No API key required. Free, keyless, worldwide instances only (`overpass-api.de`, `overpass.private.coffee`, `maps.mail.ru`), queried in parallel. Regional instances are excluded (an empty result outside their area would win the race). Public instances are often overloaded (502/504).
- **Google Maps**: attractor and parking popups link to `https://www.google.com/maps/search/?api=1&query=lat,lon`
- No other external APIs or analytics.
