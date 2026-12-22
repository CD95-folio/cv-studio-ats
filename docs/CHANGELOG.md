# Changelog — CV Studio ATS

Tutte le modifiche rilevanti allo strumento sono registrate in questo documento.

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
