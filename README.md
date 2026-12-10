# Neon Kart Arena 🏁

Een originele browser-kartgame met 3D-circuits, vier voertuigen, boost-pickups en online multiplayer. De game is eigen projectcode en gebruikt geen Smash Karts-code of game-assets.

## Spelen

**https://yassir030.github.io/100-rekenen/**

Open de site op desktop of mobiel. Kies vóór de race een circuit en kart.

### Circuits

- 🌲 **Pine Valley** — groene heuvels en dennenbossen.
- 🌵 **Dusty Dunes** — warme woestijn met cactussen en rotsen.
- ❄️ **Frostbite Ridge** — besneeuwde sparren en ijsblauwe omgeving.
- 🌆 **Neon Downtown** — nachtelijke skyline en neonverlichting.

### Garage

- **Comet** — gebalanceerde allrounder.
- **Speedster** — hoogste topsnelheid.
- **Rally** — sterke besturing en grip.
- **Monster** — grote wielen en krachtige acceleratie.

### Besturing

| Actie | Laptop | Telefoon/tablet |
|---|---|---|
| Gas geven | W / ↑ | ▲ |
| Remmen / achteruit | S / ↓ | — |
| Links / rechts | A-D / ← → | ◀ ▶ |
| Boost gebruiken | Shift / spatie | BOOST |

Verzamel de gouden boost-orbs op het circuit om je boostvoorraad aan te vullen. Je start met drie boosts.

## Solo tegen bots

In de solo-modus race je tegen drie computertegenstanders: Nova, Rex en Mika. De bots rijden hun eigen rondes en tellen mee voor je eindpositie. Pak de gouden boost-orbs op het circuit om je boostvoorraad aan te vullen.

## Multiplayer

1. Eén speler kiest **Kamer maken**.
2. Deel de kamercode met maximaal drie vrienden.
3. Andere spelers kiezen hun kart en vullen de code in bij **Kamer joinen**.
4. De host start de race. De gekozen baan wordt voor iedereen geladen.

Multiplayer gebruikt PeerJS voor signalering en WebRTC voor peer-to-peer spelgegevens. Netwerkbeleid, NAT, browserinstellingen of de beschikbaarheid van signaleringsservers kunnen een verbinding verhinderen. Er is geen matchmaking- of moderatiesysteem.

## Hosting

De workflow in `.github/workflows/deploy.yml` publiceert na een push naar `main`.

Eenmalig instellen via **Settings → Pages → Build and deployment → Source → GitHub Actions**.

## Techniek

- Statische `index.html`, zonder buildstap of backend.
- Three.js via jsDelivr voor 3D-rendering.
- PeerJS via unpkg voor multiplayer.
- GitHub Actions en GitHub Pages voor hosting.

Externe CDN's zijn nodig; volledig offline spelen wordt niet ondersteund. Een school- of werknetwerk kan GitHub Pages of externe multiplayerverbindingen blokkeren. Deze game omzeilt geen netwerkfilters.

## Licentie

Eigen projectcode onder MIT. Externe libraries blijven onder hun eigen licenties vallen.
