# Protocollo AI e Incidenti — CV Studio ATS

## Invarianti Operativi
1. **Privacy e anonimizzazione prima di tutto**: mai inserire dati personali reali, riferimenti a profili esterni o nomi di file sorgente privati nel codice, negli asset pubblici o nella documentazione.
2. **Nessuna chiamata di rete AI non autorizzata**: la sezione BYOK deve restare esplicitamente disabilitata fino a un'eventuale decisione progettuale futura e approvata.
3. **Stabilità della stampa A4**: ogni nuovo elemento UI (toolbar, pulsanti di eliminazione, avvisi, pannelli, modali) deve avere classe `no-print` ed essere nascosto da `@media print`.
4. **Nessuna parola spezzata (`hyphens: none`)**: mantenere invariata la regola globale e non introdurre barre di livello o emoji nei contenuti del CV.
5. **Conferma esplicita prima dell'uscita**: ogni azione che apre un dominio esterno (es. Cloud personale dell'utente) deve passare da un `<dialog>` centrato che avvisa l'utente.
6. **Verifica a più risoluzioni**: prima di rilasciare modifiche UI, controllare sempre desktop (`1440×900`) e mobile (`390×844`) oltre all'integrità di test unitari, TypeScript e build.

## Incidenti Noti e Soluzioni Adottate
- **Perdita delle modifiche `contentEditable` al re-render React**: l'uso di `dangerouslySetInnerHTML` su elementi modificabili azzerava il testo ad ogni aggiornamento dello stato (es. calcolo spia A4 `%`). Risolto isolando i blocchi liberi nel componente non controllato `EditableHtmlBlock`.
- **Rischio pubblicazione file privati su GitHub Pages**: eventuali allegati presenti in `public/assets/` verrebbero copiati automaticamente in `dist/`. Risolto ignorando le directory temporanee in `.gitignore` e aggiungendo una pulizia esplicita in `closeBundle` dentro `vite.config.ts`.
- **Errori 404 su GitHub Pages in sottocartella**: risolto impostando `base: './'` in Vite e percorsi relativi `./` in `index.html` e nel manifest PWA.
- **Modali `<dialog>` deformate verticalmente**: risolto fissando `height: fit-content; max-height: calc(100dvh - 2rem); margin: auto;` e pulsanti a pillola espliciti.
- **Spia A4 bloccata al `100%` sul CV base**: `cvSheet.scrollHeight` includeva `min-height: 296mm`. Risolto sommando l'altezza effettiva e i margini dei singoli figli visibili dentro `#cv-sheet`.
- **`B&N Puro` sovrascritto dal colore blu**: le proprietà inline `--accent*` su `<html>` battevano il selettore CSS `html[data-mode="bw"]`. Risolto rimuovendo le proprietà inline quando `colorMode === 'bw'`.
- **Tooltip verticali sovrapposti nel dock fluttuante**: risolto posizionando tutti i tooltip e il popover esportazione **a sinistra** (`right: calc(100% + 12px)`) e attivando i tooltip solo su hover / `:focus-visible`.
- **Flash barra nativa su hover/click e scrollbar `--warm-gray` fuori palette**: i file sorgente originali non contenevano regole `::-webkit-scrollbar`. Risolto sostituendo la traccia grigia `--warm-gray` con una pillola sottile su traccia trasparente legata dinamicamente a `var(--accent)` / `#151925` (`var(--accent-dark)` su pressione), zero frecce e fallback Firefox in `@supports not selector(::-webkit-scrollbar)`.
- **Pulsante `Inizia` tagliato e riga Portfolio poco leggibile su laptop (`1280×680`)**: risolto ancorando intestazione e footer con `.site-dialog-pinned`, riducendo di `4px` il padding verticale di `dialog.site-dialog` e usando `.modal-contact-card` a 2 righe (etichetta in grassetto + link `cd95-folio.github.io` evidenziato).
- **Richieste esterne a Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`)**: rimosse completamente da `index.html`, `vite.config.ts` e dall'HTML autonomo esportato; `Archivo` è ora incorporato in locale tramite `@fontsource/archivo` (precachato dal Service Worker) e verificato tramite test unitario.
