# Pasticceria Morabito · sito web

Sito statico (HTML + CSS + JavaScript, nessuna libreria a pagamento) pronto per GitHub Pages.

## Struttura
- `index.html` – pagina e testi, dati SEO (title, description, Open Graph, schema.org Bakery)
- `css/style.css` – stile e layout responsive
- `js/main.js` – animazioni e contatti (numero WhatsApp/telefono in `CONFIG` in cima al file)
- `favicon.svg`, `robots.txt`, `sitemap.xml`, `.nojekyll`

## Pubblicare su GitHub Pages
1. Crea un repository (es. `morabito`) e carica tutti i file di questa cartella.
2. Settings → Pages → Source: "Deploy from a branch", branch `main`, cartella `/ (root)`.
3. Il sito è pubblicato su https://marcellocerardicrt.github.io/morabito/

## Da verificare / personalizzare
- Numero di telefono/WhatsApp (+39 339 694 0004, preso da fonti pubbliche): cambialo in `js/main.js` e in `index.html`.
- Orari di apertura: aggiungili nella sezione Contatti e nel blocco schema.org.
- La vetrina in apertura (tenda, alzatina, graffa, campana) è disegnata in SVG/CSS dentro `index.html`: nessun file pesante da caricare.
- Video della sezione "storia": gratuito da motionsites.ai; puoi sostituirlo con un video reale della pasticceria (file .mp4 nella cartella, cambia `data-src`).
