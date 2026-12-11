# Scharinger Tech: webbplats

Organisationssajten för GitHub-organisationen `scharinger-tech`, publicerad på
https://scharinger-tech.github.io/. Astro, statisk output, ingen backend, inga cookies och ingen spårning.

## Köra lokalt

Kräver Node 24 och pnpm.

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # bygger till dist/
pnpm preview   # visar dist/
pnpm check     # Biome (lint och format)
```

## Driftsätta

Pusha till `main`. Workflowet `.github/workflows/deploy.yml` bygger och publicerar på GitHub Pages
(Settings → Pages → Source: GitHub Actions).

## Vägar

| Väg | Källa |
|---|---|
| `/` | `src/pages/index.astro` |
| `/appar/<slug>/` | `src/pages/appar/[slug].astro`, en sida per post i `src/apps.ts` |
| `/kontakt/` | `src/pages/kontakt.astro` |
| `/downforce-scorer/` (och `/en/`) | Integritetspolicy, Markdown i `src/pages/downforce-scorer/` |
| `/boklan/`, `/boklan/villkor` | **Inte här.** Repot `scharinger-tech/boklan` äger vägen. Policyn genereras från `boklan-app` (`pnpm run privacy:publish`). |

En projektsajt (ett annat repo i organisationen med Pages påslaget) äger alltid sin egen väg, så
lägg ingen sida här på en väg som heter som ett sådant repo.

## Lägga till en app

1. Lägg appens ikon i `public/` (t.ex. `public/<slug>-icon.png`, 192×192).
2. Lägg till en post i `src/apps.ts`. Då får appen ett kort på startsidan och en sida på `/appar/<slug>/`.
3. Integritetspolicy: skapa `src/pages/<slug>/index.md` med `layout: ../../layouts/Policy.astro`
   (se `src/pages/downforce-scorer/` som mall), och sätt `privacyUrl: '/<slug>/'` i posten.
   Engelsk version: `src/pages/<slug>/en/index.md` och `alternate` i frontmatter.
4. Ange `https://scharinger-tech.github.io/<slug>/` som integritetspolicy i Play Console.

Gemensamma uppgifter (supportmejl, företagsnamn, ort) finns i `src/site.ts`.

## Egen domän (inte gjort än)

1. Registrera domänen, t.ex. `scharingertech.se`.
2. Lägg `public/CNAME` med domännamnet, sätt `site` i `astro.config.ts`, och peka DNS mot GitHub Pages.
   Projektsajter som `boklan` följer med automatiskt (`<domän>/boklan/`), och github.io-adresserna omdirigeras.
3. Mejlvidarebefordran från `support@<domän>` till Gmail, byt sedan `EMAIL` i `src/site.ts`.
4. Play Console: uppdatera webbplats och policy-URL:er.
