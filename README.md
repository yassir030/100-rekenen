# Neon Kart Arena — 3D Kart Battle 🏎️

An original browser-based 3D kart arena built with Three.js. Choose a vehicle, enter one of four distinct arenas, collect power-ups and compete in a three-minute free-for-all.

**Play:** https://yassir030.github.io/100-rekenen/

## What's in the game

- Four arenas with different obstacle layouts and visual environments.
- Four unique kart builds with sculpted bodywork, cockpit, driver, tyres, rims, lights, decals, bumpers and model-specific parts.
- Detailed source-derived tyre and alloy wheel geometry with shaped sidewalls, tread grooves, rim faces and spokes.
- Higher-resolution sculpted kart bodywork with smoother bevels and refined curved panels.
- Procedurally instanced arena dressing: hundreds of theme-matched details batched into a small number of draw calls.
- Six AI opponents in solo mode.
- AI steering with target selection, obstacle probing, item collection, power-up use and stuck recovery.
- Five clearly explained power-ups.
- Third-person chase camera, health bars, ramps, collisions, respawns and a leaderboard.
- Keyboard and mobile touch controls.

## Arenas

| Arena | Layout and visual identity |
|---|---|
| 🏚️ **Ruined Citadel** | A broken stone fortress courtyard with a central keep, archways, staggered ruined walls, rubble, tree-lined edges and jump ramps. |
| 🏝️ **Palm Brawl Bay** | A tropical island built around a lagoon, with docks, boardwalks, palm trees, rock formations and beach huts. |
| 🌆 **Neon Grid** | A cyberpunk city arena with tower clusters, an elevated central crossing, neon gates, light strips and ramps. |
| ❄️ **Frost Yard** | A frozen maze with an ice lake, offset ice walls, crystal formations, snow mounds, pine trees and ramps. |

The arenas no longer share one generic set of interior obstacles. Each has its own layout and pickup positions.

## Garage

| Kart | Role | What makes it different |
|---|---|---|
| ⚡ **Comet** | Electric all-rounder | Balanced acceleration and grip, with a futuristic power spine and cyan underglow. |
| 🏎️ **Speedster** | Pure speed | Lowest body, long nose, rear wing and highest top speed; lighter armour. |
| 🛞 **Rally** | Handling specialist | Rally suspension, roof lights, reinforced details and the strongest cornering. |
| 🚙 **Monster** | Heavy bruiser | Oversized wheels, reinforced bumpers and the most armour; slower steering. |

The garage displays the vehicle's role, description and relative speed, handling and armour ratings. Vehicle stats also affect gameplay.

## Power-ups

Collect a floating supply crate. It awards one random power-up. Press **Space** on a keyboard or **POWER** on mobile to activate it.

| Power-up | Effect |
|---|---|
| ⚡ **Turbo Dash** | Adds a temporary speed boost for 3 seconds. |
| 🫧 **Bubble Guard** | Grants a protective shield for 5.5 seconds and restores up to 10 armour. |
| 🔆 **Bounce Pulse** | Pushes nearby opponents away and briefly disrupts their movement. |
| 🟢 **Slime Slick** | Drops a slippery patch behind your kart. |
| 🧲 **Pickup Magnet** | Attracts nearby supply crates for 6.5 seconds. |

The in-game garage also explains every power-up before the match starts, and the HUD describes the one currently held.

## Battle mode

- Three-minute free-for-all.
- Solo mode starts with six AI racers.
- AI racers seek crates, chase opponents, steer around obstacles, activate suitable power-ups and attempt to recover when stuck.
- Kart armour depends on the selected vehicle.
- Knockouts trigger a cartoon burst and respawn after three seconds.
- Supply crates respawn after five seconds.
- Third-person chase camera, ramps, arena collisions, health bars and leaderboard.

## Controls

| Action | Laptop / PC | Phone / tablet |
|---|---|---|
| Accelerate | W / ↑ | ▲ |
| Reverse | S / ↓ | — |
| Steer | A-D / ← → | ◀ ▶ |
| Use power-up | Space | POWER |
| Boost | Shift | ⚡ |

## Multiplayer

1. Choose an arena and kart.
2. The host clicks **Online Room** and shares the room code.
3. Friends join with that code.
4. The host starts the battle.

Online play uses PeerJS/WebRTC. The current browser multiplayer is an experimental peer-to-peer implementation and needs real multi-browser testing; NAT, firewall, browser policy and signaling availability can prevent connections. There is no matchmaking or account/moderation system.

## Hosting and deployment

GitHub Actions deploys the static site to GitHub Pages after pushes to `main`.

GitHub Pages source must be set to **Settings → Pages → Build and deployment → GitHub Actions**. The workflow checks the embedded JavaScript syntax with Node before publishing.

## Technology

- Static `index.html`; no build step or backend required.
- Three.js via jsDelivr, with a separate rendering module in `src/rendering.js`.
- PBR materials for automotive paint, rubber, alloy, glass, ice, water and arena surfaces, with micro-normal and roughness maps plus image-based environment lighting.
- Cinematic post-processing with ACES tone mapping, restrained bloom and a custom color-grading pass for richer neon color, cooler shadows and warm highlights.
- Separate visual UI stylesheet in `src/visual.css`.
- PeerJS via unpkg for online rooms.
- Procedural 3D geometry, materials and textures for karts, arenas, collectibles and effects.

An internet connection is required to load external libraries. GitHub Pages or peer-to-peer traffic may be blocked on some school/work networks; this project does not bypass network restrictions.

## Originality

This is an original kart-arena project with custom procedural code, models and map layouts. It is not a 1:1 Smash Karts clone and does not use Smash Karts source code, branding, maps or protected game assets. External libraries retain their own licenses.
