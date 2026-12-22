# Mappa Tecnica e Pipeline — CV Studio ATS

## Stack Tecnologico
- **React 19** + **TypeScript**
- **Vite 8** (`base: './'` per pubblicazione su GitHub Pages)
- **Tailwind CSS v4** (`@import "tailwindcss";`) affiancato da CSS semantico dedicato alla stampa A4
- **lucide-react** per icone funzionali minimali
- **vite-plugin-pwa** (Workbox) per Service Worker, precaching offline e Web App Manifest

## Comandi Principali
- `npm run dev` — Avvia il server di sviluppo locale sulla porta 3000.
- `npx --yes tsx --test src/utils/cvHelpers.test.ts` — Esegue i test unitari sulla logica pura.
- `npm run lint` — Controllo statico TypeScript (`tsc --noEmit`).
- `npm run build` — Genera il bundle statico in `dist/` pronto per GitHub Pages.
- `npm run preview` — Verifica in locale la build di produzione.

## Flussi Tecnici Principali
1. **Riempimento A4 %**: un elemento calibrazione `#a4-probe` alto esattamente `297mm` fornisce la misura di riferimento in pixel rispetto alla **somma reale** delle altezze e dei margini dei figli visibili dentro `#cv-sheet` (evitando l'errore di `scrollHeight`, che sarebbe falsato da `min-height: 296mm`). Al superamento del `100%` (o se esistono pagine extra) il bollino diventa rosso e viene mostrato l'avviso pagina singola ATS.
2. **Modifica Palette e `B&N Puro`**: al cambio di colore nella `PaletteModal`, `deriveAccentPalette` calcola le tonalità derivate e le applica come CSS custom properties inline su `<html>`, lasciando invariati i testi neutri/neri. Quando `colorMode === 'bw'`, le proprietà inline `--accent*` vengono rimosse così che prevalga `html[data-mode="bw"]` (`#000000`).
3. **Caricamento Locale File**:
   - **Foto**: `FileReader.readAsDataURL` (dal menu laterale o Drag & Drop sul riquadro foto).
   - **Testi `.txt` / `.md`**: `FileReader.readAsText(..., 'UTF-8')` nella finestra dedicata `DataInputModal`; lo stato è condiviso in memoria con `AIModal`.
   - **PDF / Word**: intercettati da `classifyUploadedFile` con messaggio dedicato (nessun upload server).
4. **Esportazione HTML Autonoma**: `cleanSheetCloneHtml` clona i fogli correnti rimuovendo `.no-print`, `contenteditable` e `spellcheck`; `generateStandaloneHtml` produce un unico file HTML autoconclusivo completo di CSS e foto Data URI (attivabile sia dal dock fluttuante **Floppy disc** sia dal `SideMenuDrawer`).
5. **Stampa / PDF**: disattiva temporaneamente la modalità modifica, invoca `window.print()` e ripristina lo stato precedente.

## API Interna Riutilizzabile (`src/utils/cvHelpers.ts` & `src/data/cvData.ts`)
- `deriveAccentPalette(hex)` — calcola `--accent`, `--accent-dark`, `--accent-soft`, `--accent-tint`, `--accent-focus-bg`.
- `computeFillStatus(sheetHeightPx, a4HeightPx)` & `getFillReasonTooltip(fill, extraPagesCount)` — classificazione soglie A4 e testo spiegazione tooltip.
- `classifyUploadedFile(fileName)` — distingue `.txt`/`.md` leggibili localmente da PDF/Word/altri formati.
- `buildAiPrompt(cvText, jobText)` — genera il prompt ATS-friendly pronto per AI esterne.
- `sanitizeFilename(raw, fallback)` & `generateStandaloneHtml(input)` — export HTML pulito e autoconclusivo.
- `MATRICES`, `PALETTE_PRESETS`, `CLOUD_TARGETS`, `GDPR_TEXTS`, `AUTHOR_PORTFOLIO_URL`, `AUTHOR_PORTFOLIO_LABEL`, `INITIAL_IDENTITY`, `INITIAL_COVER_LETTER` — costanti tipizzate in `src/data/cvData.ts`.

## Come Ampliare il Progetto in Sicurezza
1. **Nuova matrice CV**: estendere il tipo `MatrixKey` e l'oggetto `MATRICES` in `src/data/cvData.ts`.
2. **Nuovo preset colore**: aggiungere un oggetto `{ label, hex }` a `PALETTE_PRESETS`.
3. **Nuova destinazione Cloud**: aggiungere un elemento a `CLOUD_TARGETS` (passa automaticamente da `CloudShareModal`).
4. **Nuova finestra modale o controllo**: riutilizzare `<dialog class="site-dialog no-print">`, aggiungere eventuale voce in `SideMenuDrawer` o nel dock `.floating-dock` e aggiornare i test unitari in `src/utils/cvHelpers.test.ts`.

## Pubblicazione su GitHub Pages
Il sito compilato in `dist/` è 100% statico e compatibile con GitHub Pages senza backend. I percorsi nel manifest e in `index.html` sono relativi (`./`).
