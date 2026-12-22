# Checklist Qualità e Rilascio — CV Studio ATS

## 1. Anonimizzazione e Privacy
- [ ] Nessun dato personale reale presente nel codice sorgente, negli asset statici, nei metadati HTML o nella documentazione.
- [ ] Avatar predefinito servito come Data URI SVG locale (zero immagini esterne).
- [ ] Nessuna chiamata di rete `fetch()` verso server o API AI esterne.
- [ ] Nessun cookie di tracciamento, analytics o salvataggio di chiavi API.
- [ ] Cartelle temporanee di input escluse da `.gitignore` e rimosse da `dist/` in fase di build.

## 2. Funzionalità Chiave
- [ ] Switch tra le 3 matrici fittizie (`Amministrativa`, `Supporto Clienti`, `Tecnica`).
- [ ] Alternanza `Colore` / `B&N Puro` nel menu laterale `Menu` e in `PaletteModal` (la foto caricata resta a colori naturali e gli accenti `--accent*` vengono ripuliti in B&N).
- [ ] `PaletteModal` apribile con avviso preventivo, modifica globale degli accenti e `Reset colore`.
- [ ] Foto `ON/OFF`, dimensione (`32/38/42mm`), forma (`Tonda`/`Arrot.`), upload dal PC e Drag & Drop funzionanti.
- [ ] GDPR `IT` / `EN` / `OFF`.
- [ ] Cover Letter `OFF` di default e auto-`ON` alla digitazione nel corpo lettera.
- [ ] `+ Sezione` inserita prima di Lingue/GDPR con pulsante `Elimina` nascosto in stampa.
- [ ] `+ Pagina` aggiunge un foglio A4 editabile con `Elimina pagina` nascosto in stampa.
- [ ] Avviso pagina singola ATS visibile quando A4 > 100% o si aggiunge una pagina.
- [ ] `DataInputModal`: lettura `.txt`/`.md`, avviso chiaro per `.pdf`/`.doc`/`.docx`, passaggio diretto del testo a `AIModal`.
- [ ] `AIModal`: anteprima e copia prompt funzionanti, controlli BYOK disabilitati (`Solo Demo UI`).
- [ ] `PrivacyModal`: finestra completamente separata da Input Dati e AI, con sezione **Hosting e infrastruttura (GitHub Pages)** + link all'informativa ufficiale di GitHub, nota sui dati locali/font incorporati, assenza di analytics/profilazione/pubblicità e scheda contatti a 2 righe (`cd95-folio.github.io`).
- [ ] Zero richieste di rete a Google Fonts o CDN esterne (font `Archivo` incorporato localmente via `@fontsource/archivo`, verificato anche nell'HTML esportato).
- [ ] `SideMenuDrawer`: apertura/chiusura hamburger con `Escape`, clic esterno e selettori verticali.
- [ ] Dock fluttuante (`FloatingActionButtons` + `FloatingA4Badge`): Floppy disc apre popover `PDF A4` / `HTML autonomo`, Condividi apre `CloudShareModal`, bollino A4 mostra solo `%` reale con tooltip e apre `AtsTipsModal`.
- [ ] Modale `Info` all'avvio con checkbox `"Non mostrare più all'avvio"` salvata in `localStorage`, scheda contatti a 2 righe in grassetto (`cd95-folio.github.io`) e pulsante `Inizia` completamente visibile senza scroll su `1280×680`.
- [ ] Barre di scorrimento coerenti con la palette Cobalto/Notte (`var(--accent)` / `#151925` su traccia trasparente, zero frecce e nessun ritorno alla barra nativa su hover/click).
- [ ] Modale `Condividi` avvisa chiaramente prima di aprire un dominio cloud esterno.
- [ ] `Scarica HTML` genera un file standalone completo delle modifiche correnti.
- [ ] `Stampa / PDF` rimuove toolbar, drawer, dock fluttuante, modali, bordi di editing e avvisi mantenendo margini A4 a zero.

## 3. Qualità Tecnica e PWA
- [ ] Test unitari (`npx --yes tsx --test src/utils/cvHelpers.test.ts`) superati.
- [ ] Typecheck (`npm run lint`) senza errori.
- [ ] Build di produzione (`npm run build`) riuscita senza warning bloccanti.
- [ ] `vite.config.ts` usa `base: './'` per compatibilità GitHub Pages.
- [ ] Manifest PWA valido con icone `192x192`, `512x512`, `maskable` e `apple-touch-icon.png`.
- [ ] Controllo visivo eseguito su desktop (`1440×900`) e mobile (`390×844`).
- [ ] Zero errori in console browser.
