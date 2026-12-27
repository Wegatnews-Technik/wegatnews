# Architektur

[Zurück zur README](../README.md) · [Tests und Build](../README.md#tests-und-build)

## Systemübersicht

| Ebene | Technologie / Komponenten |
| --- | --- |
| Laufzeit für Entwicklung und Build | Node.js 24, npm |
| Frontend | Next.js Pages Router, React, JavaScript, globale CSS-Dateien |
| Inhalte | Markdown, YAML-Frontmatter, WebP |
| Content-Verarbeitung | `gray-matter`, `remark`, `remark-html`, `lib/posts.js` |
| Kategorien und Pagination | `lib/categories.js`, `lib/pagination.js`, `react-paginate` |
| Suche | Clientseitige Suche über Artikelmetadaten |
| Redaktions-Tools | CKEditor 5, Markdown-Export, Canvas/WebP-Konvertierung |
| SEO und Feeds | `next/head`, Open Graph, `next-sitemap`, `feed` |
| Qualitätssicherung | Prettier, ESLint, Node.js-Tests, Playwright |
| Versionsverwaltung | GitHub, Branches, Pull Requests |
| Hosting und Statistik | Cloudflare Pages, Umami Cloud |

## Projektstruktur

```text
pages/          Routen, statische Seitengenerierung, Tools
components/     Layout, Artikelübersichten, SEO, Editor
lib/            Artikeldaten, Kategorien, Pagination, Slugs, Markdown-Export, Bildmaße
posts/          Markdown-Artikel
public/         Artikelbilder, weitere Assets, RSS-Feed
styles/         Globale CSS-Dateien
scripts/        Artikelprüfung und RSS-Generierung
tests/          Tests für die Artikellogik (*.test.js) und Browser-Tests (*.spec.ts)
```

## Systemarchitektur

```mermaid
flowchart TD
    G["GitHub<br/>Quellcode · Artikel · Pull Requests"]
    C["Cloudflare Pages<br/>Build · Deployment · Hosting"]

    subgraph APP["Anwendungsarchitektur"]
        N["Next.js<br/>Node.js · npm"]

        F["Frontend<br/>React · CSS · React Paginate"]
        M["Content<br/>Markdown · gray-matter · Remark"]
        T["Redaktions-Tools<br/>CKEditor 5 · Canvas API"]
        S["SEO & RSS<br/>next-sitemap · Feed"]

        N -->|Rendert| F
        N -->|Verarbeitet| M
        N -->|Integriert| T
        N -->|Generiert über npm-Skripte| S
    end

    Q["Qualitätssicherung<br/>Prettier · ESLint · Node.js-Tests · Playwright"]
    W["wegatnews.de"]
    U["Umami Analytics"]

    G -->|Liefert Repository| C
    C -->|Startet Build| N
    Q -.->|Prüft Code und Website| N
    N -->|Liefert statischen Export| C
    C -->|Veröffentlicht Website| W
    W -->|Sendet Nutzungsdaten| U
```

## Build-Konfiguration

| Konfiguration | Wert |
| --- | --- |
| Build-Befehl | `npm run build` |
| Next.js-Ausgabe | `output: "export"` |
| Ausgabeverzeichnis | `out/` |
| React Compiler / Strict Mode | Aktiviert |
| Next.js-Bildoptimierung | Deaktiviert (`unoptimized: true`) |
| Produktionsbranch | `main` |
| Laufzeit auf dem Hosting | Cloudflare Pages liefert statische Dateien aus. |

`npm run build` führt drei Schritte aus, die in [package.json](../package.json) definiert sind.

1. `prebuild` [prüft alle Artikel](../lib/validate-posts.js). Wenn die Prüfung erfolgreich ist, erzeugt [generate-rss.js](../scripts/generate-rss.js) den Feed in `public/feed.xml`.
2. `build` erzeugt mit `next build` die statischen Seiten und kopiert die Dateien aus `public/` nach `out/`.
3. `postbuild` schreibt mit `next-sitemap` die Sitemaps und `robots.txt` direkt nach `out/`.

`npm start` stellt den fertigen Export mit `serve` lokal bereit. `npm run dev` startet den Next.js-Entwicklungsserver und überspringt die Build-Schritte.

## Datenfluss und Routen

`posts/*.md` → `lib/posts.js` → `getStaticPaths` / `getStaticProps` → React-Komponenten → statische HTML-Seiten und Seitendaten.

| Route | Funktion |
| --- | --- |
| `/`, `/seite/[page]` | Artikelübersicht, 12 Artikel pro Seite |
| `/[category]`, `/[category]/seite/[page]` | Kategorieübersichten |
| `/blog/[slug]` | Einzelartikel |
| `/suche?q=...` | Suche im Browser |
| `/tools`, `/tools/editor`, `/tools/converter` | Redaktionswerkzeuge |
| `/feed.xml`, `/sitemap.xml`, `/robots.txt` | Feed und Suchmaschinen-Dateien |

Veröffentlichung: Artikelbranch → Pull Request → Cloudflare-Preview → Freigabe → Merge nach `main` → Production Deployment.
