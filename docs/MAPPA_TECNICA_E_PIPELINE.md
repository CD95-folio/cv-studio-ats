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
1. **Riempimento A4 %**: un elemento calibrazione `#a4-probe` alto esattamente `297mm` fornisce la misura di riferimento in pixel rispetto a `cvSheet.scrollHeight`. Al superamento del `100%` viene mostrato l'avviso pagina singola ATS.
2. **Modifica Palette**: al cambio di colore nella `PaletteBar`, `deriveAccentPalette` calcola le tonalità derivate e le applica come CSS custom properties su `<html>`. Il testo neutro/nero resta invariato.
3. **Caricamento Locale File**:
   - **Foto**: `FileReader.readAsDataURL` (da pulsante `Da PC` o Drag & Drop sul riquadro foto).
   - **Testi `.txt` / `.md`**: `FileReader.readAsText(..., 'UTF-8')` nel pannello `Input Dati, AI & Privacy`.
   - **PDF / Word**: intercettati da `classifyUploadedFile` con avviso dedicato (nessun upload server).
4. **Esportazione HTML Autonoma**: `cleanSheetCloneHtml` clona i fogli correnti rimuovendo `.no-print`, `contenteditable` e `spellcheck`; `generateStandaloneHtml` produce un unico file HTML autoconclusivo completo di CSS e foto Data URI.
5. **Stampa / PDF**: disattiva temporaneamente la modalità modifica, invoca `window.print()` e ripristina lo stato precedente.

## Pubblicazione su GitHub Pages
Il sito compilato in `dist/` è 100% statico e compatibile con GitHub Pages senza backend. I percorsi nel manifest e in `index.html` sono relativi (`./`).
