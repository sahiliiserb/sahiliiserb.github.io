# sahiliiserb.github.io

Sahil’s academic website: https://sahiliiserb.github.io/

Published from the `main` branch by GitHub Pages. The website belongs to the `sahiliiserb` organization; the personal GitHub account remains `sahil02235`.

Edit `index.html` for content and `style.css` for layout. Original paper figures and attribution are in `assets/`. Keep the canonical URL, `robots.txt`, and `sitemap.xml` aligned with the public website address.

Search metadata is in the HTML head: a canonical URL, description, Search Console ownership tag, linked `WebSite` and `ProfilePage` structured data, and social previews. Keep the ownership tag when updating the page. The favicon is served from the stable `/favicon.svg` URL so search crawlers can fetch it.

Update the sitemap's `lastmod` only when the page content materially changes. This is a single-page site: section anchors are not separate sitemap entries. Google Search Console is configured for `https://sahiliiserb.github.io/`; check URL Inspection and the Sitemaps report after publishing. Repeated indexing requests do not accelerate Google's crawl queue.

The research portfolio uses a buildless HTML/CSS/JavaScript layout. `research.js` progressively adds area filters and a metric selector; the comparison chart reads its values from the Qure-VL HTML table. Keep this table as the single source of benchmark data. With JavaScript disabled, all papers and native expandable evidence sections remain accessible. Preview locally with `python3 -m http.server 8765 --bind 127.0.0.1`.
