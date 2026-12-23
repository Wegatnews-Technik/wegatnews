# WE G(A)T NEWS

Statische Website der digitalen Schülerzeitung am Gymnasium zum Altenforst in Troisdorf.

**Website:** [wegatnews.de](https://wegatnews.de) · **[Redaktions-Tools](https://wegatnews.de/tools)** · **[RSS](https://wegatnews.de/feed.xml)**

## Technologie

- Next.js (Pages Router), React und JavaScript
- Markdown mit YAML-Frontmatter und WebP-Bilder
- Statischer Export und Hosting über Cloudflare Pages
- ESLint und Playwright für die lokale Qualitätssicherung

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
npm run lint
npm run build
```

Der Produktions-Build wird nach `out/` exportiert.

Für Browser-Tests einmalig `npx playwright install` ausführen und anschließend bei laufendem Entwicklungsserver in einem zweiten Terminal `npm test` starten.

## Artikel und Deployment

Artikel liegen in `posts/`, zugehörige Bilder in `public/article-images/`.
Änderungen werden über Branches und Pull Requests eingereicht. Cloudflare Pages stellt Vorschauen bereit und veröffentlicht Änderungen auf `main`.
Für neue Artikel gilt die interne Arbeitsanleitung „So stelle ich einen Artikel hoch“.

## Dokumentation

- [Architektur](docs/ARCHITECTURE.md) – Systemübersicht und Build-Pipeline
- [Technisches Handbuch](docs/TECHNICAL.md) – Funktionsweise, Entwicklung, Betrieb und Fehlerbehebung

## Lizenz

Der Quellcode steht unter der [MIT-Lizenz](LICENSE). Rechte an redaktionellen Inhalten und Bildern sind gesondert zu beachten.
