# Neon Kart Arena — Battle Mode 🏎️💥

Een originele 3D free-for-all kart-battlegame voor in de browser. Geen rondjes, geen finishlijnen: overleef drie minuten, pak mystery boxes en scoor knockouts in de arena.

**Play:** https://yassir030.github.io/100-rekenen/

## Battle arenas

- 🏚️ **Ruined Citadel** — oude stenen muren, ruïnes, schuilplekken en schansen.
- 🏝️ **Palm Brawl Bay** — tropisch eiland met rotsen, palmbomen en ramps.
- 🌆 **Neon Grid** — neonstad met torens, brug en futuristische lichtaccenten.
- ❄️ **Frost Yard** — besneeuwde arena met ijsrotsen en springhellingen.

## Garage

- ⚡ **Comet** — allrounder.
- 🏎️ **Speedster** — snelle lichte kart.
- 🛞 **Rally** — meer grip en health.
- 🚙 **Monster** — grote wielen, extra armor en sterke acceleratie.

De karts zijn opgebouwd uit eigen Three.js-geometry: bodywork, cockpit, helm, bestuurder, spoilers, bumpers, uitlaten, koplampen en draaiende wielen.

## Battle mode

- Free-for-all deathmatch van **3 minuten**.
- Solo battle met **6 AI-tegenstanders** die rondrijden, mystery boxes zoeken, wapens verzamelen en op elkaar schieten.
- **100 HP**-basisgezondheid; bij 0 HP volgt een cartoony explosie en respawn na **3 seconden**.
- Knockouts tellen mee voor je kills en het leaderboard.
- Zwevende mystery boxes respawnen na **5 seconden**.
- Healthbars boven de karts en een third-person chase camera met screen shake.

### Power-ups

| Power-up | In-game effect |
|---|---|
| 🚀 Homing Rocket | Stuurt naar een tegenstander en geeft een explosieve hit. |
| 🔫 Machine Gun | Snelvuur met zichtbare projectielen. |
| 💣 Spiky Mine | Laat een mijn achter die bij een andere kart ontploft. |
| ⭐ Star Shield | Tijdelijk schild, extra snelheid en wat herstel. |
| 🟢 Lobber Grenade | Stuiterende granaat met area-effect. |

Alle effecten zijn cartoony en niet-realistisch.

## Controls

| Actie | Laptop/PC | Mobiel |
|---|---|---|
| Gas | W / ↑ | ▲ |
| Achteruit/rem | S / ↓ | — |
| Sturen | A-D / ← → | ◀ ▶ |
| Power-up gebruiken | Spatie | FIRE |
| Boost | Shift | ⚡ |

## Multiplayer

1. Kies een arena en kart.
2. De host klikt **Online Room** en deelt de roomcode.
3. Vrienden joinen met de code.
4. De host start de battle; de room-host simuleert de AI-tegenstanders.

Multiplayer gebruikt PeerJS/WebRTC peer-to-peer verbindingen. De huidige implementatie is een experimentele browser-multiplayerbasis; synchronisatie, NAT/firewall-compatibiliteit en meerdere gelijktijdige spelers moeten nog uitgebreid in echte browsers worden getest. Er is geen matchmaking of account-/moderatiesysteem.

## Hosting

GitHub Actions publiceert na pushes naar `main`.

GitHub Pages gebruikt **Settings → Pages → Build and deployment → Source → GitHub Actions**.

## Tech

- Single-file `index.html`, zonder buildstap of backend.
- Three.js via jsDelivr.
- PeerJS via unpkg voor online kamers.
- Procedurale 3D arena's, karts, pickups, projectielen en effecten.

Externe CDN's zijn nodig; volledig offline spelen wordt niet ondersteund. GitHub Pages of peer-to-peer verkeer kan op bepaalde school-/werknetwerken worden geblokkeerd. Deze game omzeilt geen netwerkfilters.

## Originaliteit en rechten

Dit is een originele arena-kartgame met eigen code, procedurale voertuigen en eigen arena-indelingen. Het is geen 1-op-1 kopie van Smash Karts en gebruikt geen Smash Karts-code, merkidentiteit, originele modellen, kaarten of andere beschermde game-assets. Three.js en PeerJS blijven onder hun eigen licenties vallen.
