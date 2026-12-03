# Pasticceria Morabito · sito web

Sito statico (HTML + CSS + JavaScript, nessuna libreria a pagamento) pronto per GitHub Pages.

## Struttura
- `index.html` – pagina e testi, dati SEO (title, description, Open Graph, schema.org Bakery)
- `css/style.css` – stile e layout responsive
- `js/main.js` – animazioni e contatti (numero WhatsApp/telefono in `CONFIG` in cima al file)
- `images/` – foto della pasticceria in WebP, in più misure (`-480`, `-960`, `-1200`, `-1600`, `-2400`): il browser scarica solo quella adatta allo schermo (`srcset`). Più l'immagine di anteprima per i social (`og-morabito.jpg`)
- `images/4k/` – le foto in 4K (ingrandite con Real-ESRGAN, open source): si aprono solo quando il cliente tocca una foto
- `favicon.svg`, `robots.txt`, `sitemap.xml`, `.nojekyll`

## Pubblicare su GitHub Pages
1. Crea un repository (es. `morabito`) e carica tutti i file di questa cartella.
2. Settings → Pages → Source: "Deploy from a branch", branch `main`, cartella `/ (root)`.
3. Il sito è pubblicato su https://marcellocerardicrt.github.io/morabito/

## Da verificare / personalizzare
- Numero di telefono/WhatsApp (+39 339 694 0004, preso da fonti pubbliche): cambialo in `js/main.js` e in `index.html`.
- Orari di apertura: aggiungili nella sezione Contatti e nel blocco schema.org.
- La vetrina in apertura (tenda, alzatina, graffa, campana) è disegnata in SVG/CSS dentro `index.html`: nessun file pesante da caricare.
- Recensioni: per aggiungerne altre, nella sezione RECENSIONI di `index.html` c'è un modello da copiare.
