# Changelog — CV Studio ATS

Tutte le modifiche rilevanti allo strumento sono registrate in questo documento.

## [1.2.4] — Font Archivo locale e zero richieste a servizi terzi
### Aggiunto / Modificato
- **Font `Archivo` self-hosted (`@fontsource/archivo`)**: importati localmente i pesi `latin` (`400`, `400-italic`, `500`, `600`, `700`, `800`) in `src/main.tsx`. Rimossi tutti i collegamenti a `fonts.googleapis.com` / `fonts.gstatic.com` da `index.html`, `vite.config.ts` (`runtimeCaching`) e dall'HTML autonomo esportato (`src/utils/cvHelpers.ts`), con test unitario dedicato.
- **Informativa `PrivacyModal` riscritta**: struttura chiara e diretta su hosting **GitHub Pages** (log tecnici e indirizzo IP con link ufficiale all'informativa privacy di GitHub), dati locali, font incorporati, assenza di pubblicità/profilazione/analytics e link esterni.

## [1.2.3] — Sezione Hosting GitHub Pages in Privacy
### Aggiunto
- Aggiunta in `PrivacyModal` la sezione **Hosting e infrastruttura (GitHub Pages)** con nota sui log tecnici di connessione (es. indirizzo IP) e link ufficiale alla **GitHub Privacy Statement**.
- Precisato in `Servizi esterni e font` che il font `Archivo` viene scaricato al primo avvio da Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`) e poi salvato in cache locale dal Service Worker.

## [1.2.2] — Barra di scorrimento minimal e scheda Portfolio leggibile
### Modificato
- **Barre di scorrimento (`src/index.css`)**: rimossa la traccia grigia e il cursore `--warm-gray`; adottata una pillola sottile su traccia trasparente coerente con la palette Cobalto/Notte (`var(--accent)` / `#151925`, `var(--accent-dark)` su pressione), senza frecce né ritorno alla barra nativa su hover/click.
- **Scheda contatti Portfolio in `InfoModal` e `PrivacyModal`**: sostituita la riga piatta inline con `.modal-contact-card` (bordo sinistro d'accento, titolo **`Scopri di più o contattami qui:`** in grassetto su prima riga e link **`cd95-folio.github.io`** su seconda riga), mantenendo `Inizia` sempre visibile senza scorrimento su schermi `1280×680`.

## [1.2.1] — Link Portfolio in Privacy e Info
### Aggiunto
- Inserito il link al portfolio autore (**`https://cd95-folio.github.io/`**, tramite costanti centralizzate `AUTHOR_PORTFOLIO_URL` e `AUTHOR_PORTFOLIO_LABEL` in `src/data/cvData.ts`) nelle finestre **Privacy & Trasparenza** (`PrivacyModal`) e **Info** (`InfoModal`), mantenendo interamente fittizio il profilo CV di esempio (*Marco Rossi*).
- Apertura sicura in nuova scheda (`target="_blank" rel="noopener noreferrer"`) con icona `ExternalLink`.

## [1.2.0] — Dock Fluttuante Esporta/Condividi e Documentazione Visiva
### Aggiunto
- **Pulsanti fluttuanti Esporta e Condividi (`FloatingActionButtons`)**: affiancati in colonna verticale sopra il bollino percentuale A4 (mantenendo le stesse voci anche nel menu laterale **Menu**):
  - **Esporta / Salva (icona Floppy disc)**: apre un popover rapido con **Stampa / Salva PDF A4** e **Scarica HTML autonomo**.
  - **Condividi (icona Condividi)**: apre la finestra di conferma **Condividi sul tuo Cloud**.
- **Grafica SVG dedicata per README e documentazione** (`docs/assets/readme-banner.svg` e `docs/assets/architettura-flussi.svg`).
- **Workflow di auto-deploy GitHub Pages** (`.github/workflows/deploy.yml`) basato su Node.js 22 + `npm` (`npm ci` / `npm install`), typecheck, build PWA e pubblicazione automatica di `dist/`.

### Modificato
- **Dipendenze allineate per CI e `npm install`**: aggiornato `esbuild` a `^0.28.0` per soddisfare il peer opzionale richiesto da Vite 8 (risolvendo il conflitto `ERESOLVE`) e aggiunto `dev-dist/` a `.gitignore`.
- **Tooltip laterali a sinistra** su tutti gli elementi del dock fluttuante (`.floating-dock`) attivati solo su hover e `:focus-visible`, con esclusione completa in fase di stampa (`@media print`).
- **Allineamento simmetrico** delle schede `.ai-dropzone` nella finestra `Input Dati` (pulsante carica file allineato inline e aree di testo della stessa altezza).
- **Aggiornamento completo di `README.md` e di tutta la suite `/docs/`** alla struttura attuale del progetto.

## [1.1.0] — Riorganizzazione UI, Menu Laterale e Finestre Dedicate
### Modificato
- **Barra superiore alleggerita**: mantiene solo i controlli principali (`Matrice`, `Lettera`, `+ Sezione`, `+ Pagina`, `Modifica`), evidenzia `Input Dati` e `Prompt & AI`, e sposta tutte le funzioni secondarie nel nuovo **menu laterale hamburger** (`SideMenuDrawer`) con selettori verticali.
- **Finestre modali completamente separate**:
  - `PrivacyModal` dedicata a **Privacy & Trasparenza** (divisa da Input Dati e AI).
  - `DataInputModal` dedicata a **Input Dati** (CV attuale + annuncio opzionale, Drag & Drop `.txt`/`.md`).
  - `AIModal` dedicata a **Prompt & AI** (generazione/copia prompt + BYOK demo disabilitata).
  - `PaletteModal` dedicata a **Stile e Palette Colori** (non più barra sopra il CV), con avviso preventivo, preset, selettore libero e reset.
- **Bollino fluttuante A4 (`FloatingA4Badge`)**: spostato in basso a destra, mostra solo la percentuale, cambia colore per stato (verde/giallo/rosso), spiega il motivo al passaggio del mouse e apre al clic la finestra **Guida ATS e Impaginazione A4** (`AtsTipsModal`).

## [1.0.0] — Rilascio Iniziale PWA Statico
### Aggiunto
- Trasformazione in **PWA statica e installabile** (Web App Manifest, icone SVG/PNG dedicate, Service Worker tramite `vite-plugin-pwa`, pulsante in-app di installazione e guida iOS Safari, indicatore offline).
- **Profilo interamente fittizio e anonimo** ("Marco Rossi") con 3 matrici di esempio (`Amministrativa / Back Office`, `Supporto Clienti / Operations`, `Tecnica / Supporto IT`) e avatar vettoriale SVG incorporato (Data URI).
- **Editabilità completa a schermo** (`contentEditable` controllato da `Modifica testo: ON/OFF`) su tutti i campi del CV, delle sezioni extra, delle pagine aggiuntive e della Cover Letter, con protezione contro reset involontari tramite componente non controllato `EditableHtmlBlock`.
- **Drag & Drop foto** direttamente sul riquadro del ritratto oltre al caricamento tramite pulsante `Da PC`, mantenendo scelta dimensione (`32/38/42mm`) e forma (`Tonda`/`Arrot.`).
- **Barra Palette Colori dinamica** con avviso preventivo esplicito, 6 preset sobri, selettore libero `<input type="color">` e pulsante `Reset colore` al Cobalto predefinito (`#3157D5`), senza alterare il testo nero/neutro.
- **Funzioni di estensione**: `+ Aggiungi sezione` (prima di Lingue/GDPR, con pulsante `Elimina` nascosto in stampa) e `+ Aggiungi pagina` (nuovo foglio A4 editabile con `Elimina pagina`).
- **Avviso ATS pagina singola** automatico quando il riempimento A4 supera il 100% oppure quando viene aggiunta una pagina extra.
- **Pannello "Input Dati, AI & Privacy"**: due aree testo con Drag & Drop/upload locale per `.txt` e `.md` via `FileReader`, avviso chiaro per file PDF/Word non elaborati lato server, generatore e copia del prompt ATS per AI esterne, sezione BYOK chiaramente disabilitata (`Solo Demo UI — Predisposizione futura`) e nota privacy.
- **Modale informativo di apertura** (riapribile da `Info`) con checkbox `"Non mostrare più all'avvio"` salvata solo in `localStorage`.
- **Modale "Condividi sul tuo Cloud"** con avviso di uscita esterna e scelta del servizio cloud personale (Google Drive, OneDrive, Dropbox) più scorciatoia per scaricare prima l'HTML.
- **Esportazione HTML autonoma** che conserva modifiche manuali, foto Data URI, colore di accento, sezioni personalizzate, pagine extra e stato Cover Letter.
- **Compatibilità GitHub Pages**: configurazione Vite con `base: './'` e percorsi relativi per manifest e icone.
- Suite di **test unitari** (`node:test`) per logica colori, calcolo riempimento A4, classificazione file, costruzione prompt AI, sanificazione nomi file ed export HTML.
