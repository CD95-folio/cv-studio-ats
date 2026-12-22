# Diario Stato e Decisioni — CV Studio ATS

## Decisioni Architetturali Principali

### 1. Approccio 100% Client-Side e Zero Server
- **Decisione**: Nessun backend, nessun database, nessuna chiamata API AI reale.
- **Motivazione**: Massima tutela della privacy dell'utente finale, semplicità di pubblicazione su GitHub Pages e trasparenza totale sulle funzionalità attive rispetto ai concept futuri (BYOK e parsing PDF).

### 2. Anonimizzazione Totale dei Dati di Esempio
- **Decisione**: Tutti i contenuti precaricati rappresentano un profilo completamente fittizio ("Marco Rossi", aziende e istituti dimostrativi) e l'avatar predefinito è un SVG vettoriale inline (Data URI).
- **Motivazione**: Garantire la pubblicazione pubblica del repository in totale sicurezza senza dati reali né collegamenti remoti a immagini di terzi.

### 3. Gestione Editabilità Diretta (`contentEditable`) in React
- **Decisione**: Introduzione del componente `EditableHtmlBlock` (uncontrolled) e uso di ref per le 6 aree dinamiche legate alle matrici.
- **Motivazione**: Evitare che i re-render React (causati ad esempio dall'aggiornamento in tempo reale della spia A4 `%` o dal toggle di `Modifica testo`) azzerino le modifiche manuali o spostino il cursore dell'utente durante la digitazione.

### 4. Personalizzazione Colore Controllata
- **Decisione**: Una singola variabile base `--accent` genera automaticamente tramite `deriveAccentPalette` le tonalità complementari (`--accent-dark`, `--accent-soft`, `--accent-tint`, `--accent-focus-bg`), lasciando inalterati i token neutri del testo (`--night`, `--ink-muted`, `--ink-subtle`).
- **Motivazione**: Consentire la personalizzazione estetica dell'intero strumento e del CV senza mai compromettere la leggibilità dei testi neri/scuri o la resa ATS.

### 5. Percorsi Relativi per GitHub Pages
- **Decisione**: Configurazione `base: './'` in `vite.config.ts` e riferimenti `./` nel Web App Manifest e in `index.html`.
- **Motivazione**: Prevenire errori 404 di icone, service worker e script quando il progetto viene ospitato in una sottocartella (`https://utente.github.io/nome-repo/`).

### 6. Separazione delle Funzioni in Modali Dedicate e Menu Laterale
- **Decisione**: Mantenere nella barra superiore solo i controlli di lavoro frequente (`Matrice`, `Lettera`, `Sezione`, `Pagina`, `Modifica`), evidenziare `Input Dati` e `Prompt & AI`, spostare le impostazioni secondarie nel `SideMenuDrawer` con `<select>` verticali e isolare `PrivacyModal`, `DataInputModal`, `AIModal` e `PaletteModal`.
- **Motivazione**: Ridurre l'affollamento visivo sopra il foglio A4 e tenere la nota privacy chiaramente distinta dagli strumenti di inserimento dati e generazione prompt.

### 7. Dock Fluttuante Esporta, Condividi e A4 %
- **Decisione**: Raggruppare in basso a destra **Esporta / Salva** (Floppy disc con popover rapido PDF/HTML), **Condividi Cloud** e il bollino **A4 %** (mantenendo le voci di esportazione/condivisione anche nel menu laterale), con tooltip laterali a sinistra.
- **Motivazione**: Rendere immediate le azioni finali senza appesantire la barra superiore ed evitare che i tooltip verticali si sovrappongano ai pulsanti adiacenti.

### 8. Misura Reale Contenuto A4 e Reset Token in `B&N Puro`
- **Decisione**: Misurare l'altezza effettiva dei figli visibili del foglio CV (invece di `scrollHeight`, falsato da `min-height: 296mm`) e rimuovere le CSS custom properties inline `--accent*` quando `colorMode === 'bw'`.
- **Motivazione**: Garantire una percentuale A4 fedele alla densità reale del testo (es. ~`76%` sul profilo base) e un nero puro `#000000` effettivo senza override inline.

### 9. Scrollbar Minimal Cobalto/Notte e Modali Ancorate
- **Decisione**: Definire scrollbar globali sottili (`10px` con `border: 2px solid transparent`, traccia trasparente, nessuna freccia) basate sui token attivi `var(--accent)` / `#151925`, e usare `.site-dialog-pinned` + `.modal-contact-card` a 2 righe (`Scopri di più o contattami qui:` in grassetto + link portfolio) in `InfoModal` e `PrivacyModal`.
- **Motivazione**: Evitare il flash della barra nativa su hover/click senza introdurre tracce grigie o tonalità `--warm-gray`, e mantenere sempre leggibile il contatto autore con i pulsanti `Inizia` e `Ho capito` interamente visibili su `1280×680`.

### 10. Zero Servizi Terzi e Font `Archivo` Self-Hosted
- **Decisione**: Incorporare `Archivo` localmente tramite `@fontsource/archivo` (subset `latin`), rimuovere ogni riferimento a Google Fonts da `index.html`, `vite.config.ts` e dall'HTML esportato (`cvHelpers.ts`), e documentare esplicitamente l'hosting **GitHub Pages** in `PrivacyModal`.
- **Motivazione**: Evitare qualsiasi trasmissione automatica dell'indirizzo IP verso terze parti (inclusi CDN dei font) al caricamento della pagina, riducendo l'infrastruttura di rete al solo hosting statico GitHub Pages.
