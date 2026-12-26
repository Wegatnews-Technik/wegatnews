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

`npm run format` formatiert JavaScript, TypeScript und CSS. Die Unit-Tests laufen ohne Browser oder Server.

Nach dem Build startet `npm start` eine lokale Vorschau von `out/` auf [Port 3000](http://127.0.0.1:3000). Beende vorher den Entwicklungsserver. Nach Änderungen musst du die Vorschau neu bauen.

Für Browser-Tests einmalig `npx playwright install` ausführen. Bei laufender Vorschau oder laufendem Entwicklungsserver auf Port 3000 in einem zweiten Terminal `npm test` starten.

## Artikel und Deployment

Artikel liegen in `posts/`, zugehörige Bilder in `public/article-images/`.
Änderungen werden über Branches und Pull Requests eingereicht. Cloudflare Pages stellt Vorschauen bereit und veröffentlicht Änderungen auf `main`.
Für neue Artikel gilt die interne Arbeitsanleitung „So stelle ich einen Artikel hoch“.

## Dokumentation

- [Architektur](dokumentation/ARCHITECTURE.md) – Systemübersicht und Build-Pipeline

## Lizenz

Der Quellcode steht unter der [MIT-Lizenz](LICENSE). Rechte an redaktionellen Inhalten und Bildern sind gesondert zu beachten.
