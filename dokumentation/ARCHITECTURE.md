# Architektur

[Zurück zur README](../README.md) · [Technisches Handbuch](TECHNICAL.md)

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
| Qualitätssicherung | ESLint, Playwright |
| Versionsverwaltung | GitHub, Branches, Pull Requests |
| Hosting und Statistik | Cloudflare Pages, Umami Cloud |

## Projektstruktur

```text
pages/          Routen, statische Seitengenerierung, Tools
components/     Layout, Artikelübersichten, SEO, Editor
lib/            Artikeldaten, Kategorien, Pagination
posts/          Markdown-Artikel
public/         Artikelbilder, weitere Assets, RSS-Feed
styles/         Globale CSS-Dateien
scripts/        RSS-Generierung
tests/          End-to-End-Tests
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

    Q["Qualitätssicherung<br/>ESLint · Playwright"]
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
| Laufzeit auf dem Hosting | Statische Dateien; keine Next.js-Serverlaufzeit |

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
