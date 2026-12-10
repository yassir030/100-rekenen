# Neon Kart Arena — Free-for-All 🏎️

An original browser-based 3D kart arena. This is an arena brawl, not a lap racer: drive around a closed arena, collect floating mystery boxes, use arcade power-ups and try to top the three-minute leaderboard.

**Play:** https://yassir030.github.io/100-rekenen/

## Arena selection

- 🏚️ **Ruined Citadel** — stone ruins, cover and ramps.
- 🏝️ **Palm Brawl Bay** — tropical island, rocks and palm trees.
- 🌆 **Neon Grid** — neon skyline, platforms, bridges and ramps.
- ❄️ **Frost Yard** — ice rocks, snowy trees and jump ramps.

## Garage

- ⚡ **Comet** — balanced kart.
- 🏎️ **Speedster** — fast and agile.
- 🛞 **Rally** — responsive steering.
- 🚙 **Monster** — larger body and wheels.

The vehicles are procedurally modelled with Three.js geometry: chassis, cockpit, helmeted driver, spoilers, bumpers, exhausts, lights and rotating wheels.

## Battle mode

- Free-for-all match lasting **3 minutes**.
- Solo mode with **six AI opponents** that drive around and seek mystery boxes.
- Each kart has **100 HP** with a health bar above it.
- A knockout triggers a cartoon burst and a respawn after **3 seconds**.
- Mystery boxes respawn after **5 seconds**.
- Third-person chase camera, ramps, arena collisions and impact screen shake.

### Arcade power-ups

Mystery boxes award one random non-weapon power-up:

| Power-up | Effect |
|---|---|
| ⚡ Turbo Dash | Temporary speed boost. |
| 🫧 Bubble Guard | Temporary protective shield and a little HP recovery. |
| 🔆 Bounce Pulse | Pushes nearby karts away. |
| 🟢 Slime Slick | Leaves a slippery patch on the arena floor. |
| 🧲 Pickup Magnet | Temporarily pulls nearby mystery boxes closer. |

## Controls

| Action | Laptop/PC | Phone/tablet |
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

GitHub Pages source must be set to **Settings → Pages → Build and deployment → GitHub Actions**. The deployment workflow checks the embedded JavaScript syntax with Node before publishing.

## Technology

- Static `index.html`; no build step or backend required.
- Three.js via jsDelivr.
- PeerJS via unpkg for online rooms.
- Procedural 3D arena geometry, vehicles, collectibles and effects.

An internet connection is required to load external libraries. GitHub Pages or peer-to-peer traffic may be blocked on some school/work networks; this project does not bypass network restrictions.

## Originality

This is an original kart-arena project with custom procedural code, models and map layouts. It is not a 1:1 Smash Karts clone and does not use Smash Karts source code, branding, maps or protected game assets. External libraries retain their own licenses.
