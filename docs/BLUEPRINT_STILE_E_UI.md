# Blueprint Stile e UI — CV Studio ATS

## Token Cromatici
- **Notte (`--night`)**: `#151925` — barra superiore, footer informativo, testo principale sul foglio bianco.
- **Cobalto (`--accent`, default)**: `#3157D5` — titoli di sezione, sottotitolo professionale, bordi principali, link e azioni primarie. Personalizzabile tramite la finestra modale `Stile e Palette Colori` (senza alterare il testo nero/neutro).
- **Azzurro (`--accent-soft`, default)**: `#C3D2EE` — filetti orizzontali sottili e bordi foto.
- **Grigio fondale (`--warm-gray`)**: `#A69D93` — riferimento neutro (avatar vettoriale SVG predefinito).
- **Grigio luce (`--bg-canvas`)**: `#E9E7E4` — sfondo del piano di lavoro e delle finestre modali.
- **Carta pura (`--paper`)**: `#FFFFFF` — sfondo costante dei fogli A4 per stampa sicura.

Modalità **B&N Puro** (`data-mode="bw"`): imposta `--night` e `--accent` a `#000000`, lasciando a colori naturali eventuali foto caricate dall'utente.

## Tipografia
- Famiglia principale: `Archivo` incorporato localmente (`@fontsource/archivo`, subset `latin`, zero richieste a Google Fonts, con fallback di sistema).
- Numeri tabulari (`font-variant-numeric: tabular-nums`) su date e percentuale A4.
- Regola vincolante: `hyphens: none`, zero emoji, zero barre/pallini grafici di livello.

## Architettura dei Componenti
- **Barra superiore ordinata (`.toolbar`)**: una sola riga pulita su desktop con i soli comandi essenziali (`Matrice`, `Lettera`, `+ Sezione`, `+ Pagina`, `Modifica`), i due pulsanti messi in evidenza (`Input Dati`, `Prompt & AI`) e il pulsante hamburger `Menu`.
- **Menu laterale hamburger (`.side-drawer`)**: pannello laterale a destra con selettori verticali ordinati per tutte le funzioni secondarie (`Stile e Colori`, `Foto Profilo`, `Clausola GDPR`, `Stampa / PDF`, `Scarica HTML`, `Condividi Cloud`, `Privacy & Trasparenza`, `Info`, `Installa App`).
- **Dock fluttuante rapido (`.floating-dock`)**: colonna verticale fissata in basso a destra (nascosta in stampa) con tooltip orientati **a sinistra** per evitare sovrapposizioni tra pulsanti (attivi su hover o `:focus-visible`, mai bloccati dopo clic su mobile/modali):
  - **Esporta / Salva (`#fab-export-btn`, icona Floppy disc)**: apre un popover laterale rapido con `Stampa / Salva PDF A4` e `Scarica HTML autonomo` (chiudibile con clic esterno o `Escape`).
  - **Condividi (`#fab-share-btn`, icona Condividi)**: apre la finestra di conferma `Condividi sul tuo Cloud`.
  - **Bollino riempimento A4 (`#floating-a4-badge`)**: mostra solo la percentuale reale di riempimento e cambia colore (`verde` OK, `giallo` quasi pieno, `rosso` oltre 1 pagina o multipagina). Al passaggio del mouse spiega il perché del colore; al clic apre la finestra `Guida ATS e Impaginazione A4`.
- **Finestre modali dedicate (`<dialog class="site-dialog">`)**: ogni funzione ha una propria finestra centrata, senza barre intrusive sopra il CV:
  - `Input Dati` (testo CV + annuncio opzionale con Drag & Drop `.txt`/`.md`).
  - `Prompt & AI` (generazione/copia prompt ATS + predisposizione BYOK disabilitata).
  - `Privacy & Trasparenza` (pagina/finestra completamente separata dai dati e dall'AI).
  - `Stile e Palette Colori` (avviso preventivo, preset, colore libero, reset al Cobalto).
  - `Guida ATS e Impaginazione A4` (lunghezza, parole chiave, stile ATS, numero pagine).
  - `Condividi sul tuo Cloud` (avviso di uscita esterna).
  - `Info` (funzioni attive ora vs concept futuri, opt-out in `localStorage`).
- **Scheda contatti nelle modali (`.modal-contact-card`)**: presente in `Info` e `Privacy & Trasparenza` con bordo sinistro in `var(--accent)`, dicitura in grassetto su prima riga (`Scopri di più o contattami qui:`) e link diretto `cd95-folio.github.io` evidenziato sulla seconda riga; intestazione e footer (`Inizia` / `Ho capito`) restano ancorati tramite `.site-dialog-pinned`.
- **Barre di scorrimento**: pillola sottile (`10px` con `border: 2px solid transparent`, traccia trasparente, nessuna freccia) basata dinamicamente su `var(--accent)` / `#151925` (`scrollbar-width: thin` come fallback su browser non WebKit) così da evitare ritorni alla barra nativa su hover/click.

## Stampa A4 (`@media print`)
- Regola `@page { size: A4 portrait; margin: 0; }`.
- Toolbar, drawer laterale, dock fluttuante (Floppy, Condividi, bollino A4), popover esportazione, modali, banner, toast e pulsanti `Elimina` sono completamente nascosti in stampa.
