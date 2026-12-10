# Neon Kart Arena 🏁

Een originele 3D-kartgame die rechtstreeks in de browser draait. Dit project is zelfstandig ontwikkeld voor deze repository en gebruikt geen Smash Karts-code, modellen of andere gamebestanden.

## Spelen

De game wordt gepubliceerd via GitHub Pages:

**https://yassir030.github.io/100-rekenen/**

Open de link op een laptop of telefoon. Er zijn geen accounts nodig.

### Besturing

| Actie | Laptop | Telefoon/tablet |
|---|---|---|
| Gas geven | W / ↑ | ▲ |
| Remmen / achteruit | S / ↓ | — |
| Links / rechts | A-D / ← → | ◀ ▶ |
| Boost | Shift / spatie | BOOST |

## Multiplayer

1. Eén speler kiest **Kamer maken**.
2. Deel de kamercode met maximaal drie vrienden.
3. De andere spelers vullen die code in bij **Kamer joinen**.
4. De host start de race zodra iedereen klaar is.

Multiplayer gebruikt PeerJS voor de verbinding en WebRTC voor peer-to-peer spelgegevens. De standaard PeerJS Cloud-dienst verzorgt de signalering; de gamegegevens worden daarna rechtstreeks tussen browsers uitgewisseld. Een verbinding kan mislukken door netwerkbeperkingen, NAT-instellingen, browserbeleid of tijdelijke beschikbaarheid van de dienst. Er is geen matchmaking of account-/moderatiesysteem.

## Hosting via GitHub Pages

De workflow in `.github/workflows/deploy.yml` publiceert de site automatisch na een push naar `main`.

Eenmalige instelling:
1. Open **Settings → Pages** in deze repository.
2. Kies bij **Build and deployment → Source** voor **GitHub Actions**.
3. De volgende push naar `main` start de deployment.

## Techniek

- Eén statische `index.html`; geen buildstap, npm-installatie of backend nodig.
- Three.js via jsDelivr voor de 3D-scène.
- PeerJS via unpkg voor multiplayer-signaling.
- GitHub Actions + GitHub Pages voor hosting.

De libraries worden vanaf externe CDN's geladen. Daardoor is een internetverbinding nodig en kan de game niet volledig offline starten.

## Over bereikbaarheid

De pagina is publiek via GitHub Pages. Een school-, werk- of ander netwerk kan GitHub Pages, externe CDN's of peer-to-peer verbindingen alsnog blokkeren. Dit project omzeilt geen netwerkfilters en kan daarom niet garanderen dat het op ieder netwerk beschikbaar is.

## Licentie

De eigen projectcode is beschikbaar onder de MIT-licentie. Externe libraries blijven onder hun eigen licenties vallen.
