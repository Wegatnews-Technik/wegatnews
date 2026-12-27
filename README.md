# WE G(A)T NEWS

Statische Website der digitalen Schülerzeitung am Gymnasium zum Altenforst in Troisdorf.

**Website:** [wegatnews.de](https://wegatnews.de) · **[Redaktions-Tools](https://wegatnews.de/tools)** · **[RSS](https://wegatnews.de/feed.xml)**

## Technologie

- Next.js (Pages Router), React und JavaScript
- Markdown mit YAML-Frontmatter und WebP-Bildern
- Statischer Export und Hosting über Cloudflare Pages
- Prettier, ESLint, Node.js-Tests und Playwright

Die Website benötigt kein klassisches CMS und keine Artikeldatenbank.

## Lokale Entwicklung

Voraussetzungen: Node.js 24, npm und Git.

```bash
git clone https://github.com/Wegatnews-Technik/wegatnews.git
cd wegatnews
npm ci
npm run dev
```

Die Website ist unter [localhost:3000](http://localhost:3000) erreichbar.

## Tests und Build

```bash
npm run format:check
npm run lint
npm run test:unit
npm run build
```

`npm run format` formatiert JavaScript, TypeScript und CSS. Die Prettier-Einstellungen stehen in `package.json`.

Alle Tests liegen in `tests/`. Mit `npm run test:unit` prüfst du die Artikellogik (`*.test.js`) ohne Browser oder Server.

Nach dem Build startet `npm start` eine lokale Vorschau von `out/` auf [Port 3000](http://127.0.0.1:3000). Beende vorher den Entwicklungsserver. Nach Änderungen musst du die Vorschau neu bauen.

Der Build erzeugt RSS-Feed und Sitemaps automatisch. Git ignoriert diese Dateien. Für einen aktuellen Feed auf dem Entwicklungsserver führe `npm run generate-rss` aus.

Für die Browser-Tests (`*.spec.ts`) einmalig `npx playwright install` ausführen. Bei laufender Vorschau oder laufendem Entwicklungsserver auf Port 3000 in einem zweiten Terminal `npm test` starten.

## Artikel und Deployment

Artikel und Titelbild haben dieselbe Nummer, zum Beispiel `posts/62.md` und `public/article-images/62.webp`.
`npm run validate-posts` prüft Dateinamen, Artikelnummern, Slugs, Pflichtfelder, Datum, Bildpfade und Tags. Die Prüfung läuft auch vor jedem Build. Bei Fehlern nennt sie die betroffenen Dateien und stoppt den Build. Eigene Tags ohne Kategorieseite erzeugen nur eine Warnung und erscheinen als Text.

Änderungen werden über Branches und Pull Requests eingereicht. Cloudflare Pages stellt Vorschauen bereit und veröffentlicht Änderungen auf `main`.
Für neue Artikel gilt die interne Arbeitsanleitung „So stelle ich einen Artikel hoch“.

## Dokumentation

- [Architektur](dokumentation/ARCHITECTURE.md) – Systemübersicht und Build-Pipeline

## Lizenz

Der Quellcode steht unter der [MIT-Lizenz](LICENSE). Rechte an redaktionellen Inhalten und Bildern sind gesondert zu beachten.
