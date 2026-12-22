<div align="center">
  <img src="./docs/assets/readme-banner.svg" alt="CV Studio ATS — Demo interattiva client-side per creare CV A4 ATS-friendly" width="100%" />
</div>

# CV Studio ATS

Applicazione web statica, autoconclusiva e **100% client-side** (installabile come **PWA** e compatibile con **GitHub Pages**) per creare, personalizzare e stampare in PDF A4 un Curriculum Vitae a colonna singola ottimizzato per i software ATS e la lettura umana.

> **Trasparenza e privacy:** nessun server, nessun database, nessun tracciamento, nessuna chiamata API AI reale. Tutti i testi, i file `.txt`/`.md` e le foto caricati restano nella memoria del browser dell'utente.

---

## Funzionalità Principali

### Editing diretto e layout ATS-friendly
- **Profilo dimostrativo anonimo**: parte con il profilo fittizio *Marco Rossi*, avatar vettoriale SVG inline e **3 matrici di esempio** (`Amministrativa / Back Office`, `Supporto Clienti / Operations`, `Tecnica / Supporto IT`).
- **Modifica diretta a schermo (`Modifica: ON/OFF`)**: tutti i campi del CV (nome, sottotitolo, contatti, link, titoli di sezione, profilo, esperienze, formazione, certificazioni, competenze, lingue, GDPR) e della Cover Letter sono modificabili direttamente sul foglio.
- **Struttura lineare pulita**: colonna singola, `hyphens: none`, zero emoji, zero barre/pallini grafici di livello.
- **Sezioni e pagine personalizzabili**: `+ Sezione` (inserita prima di Lingue/GDPR) e `+ Pagina` (nuovo foglio A4 editabile), ciascuna con pulsante `Elimina` nascosto in stampa.
- **Cover Letter integrata**: disattivata di default, attivabile dal selettore `Lettera` oppure automaticamente appena si scrive nel corpo della lettera.

### Interfaccia ordinata e finestre dedicate
- **Barra superiore essenziale**: ospita su una sola riga desktop i controlli principali (`Matrice`, `Lettera`, `Sezione`, `Pagina`, `Modifica`), i pulsanti in evidenza **`Input Dati`** e **`Prompt & AI`**, e l'accesso al menu **`Menu`**.
- **Menu laterale hamburger (`SideMenuDrawer`)**: raccoglie con selettori verticali ordinati tutte le impostazioni secondarie (`Resa cromatica Colore / B&N Puro`, accesso alla palette, `Foto Profilo`, `Clausola GDPR IT/EN/OFF`, esportazione, condivisione, `Privacy`, `Info`, installazione PWA).
- **Finestre modali separate** (nessuna barra invasiva sopra il CV):
  - **Input Dati**: campi per CV attuale e annuncio target opzionale, con caricamento/Drag & Drop locale di file `.txt` e `.md` via `FileReader` (con messaggio chiaro per file PDF/Word non letti lato server).
  - **Prompt & AI**: riepilogo automatico dei testi inseriti, anteprima e copia del prompt ATS pronto per AI esterne (ChatGPT, Claude, Gemini), più predisposizione grafica **BYOK** chiaramente disabilitata (`Solo Demo UI`).
  - **Privacy & Trasparenza**: pagina/finestra indipendente che illustra elaborazione locale, assenza di cookie e unico dato salvato in `localStorage` (opt-out del messaggio iniziale).
  - **Stile e Palette Colori**: avviso preventivo, 6 preset sobri, selettore colore libero e `Reset colore` al Cobalto `#3157D5`, senza alterare la leggibilità dei testi neri/neutri.
  - **Guida ATS e Impaginazione A4**: consigli pratici su lunghezza, parole chiave, stile ATS e gestione delle pagine.
  - **Condividi sul tuo Cloud**: conferma esplicita prima di aprire Google Drive, OneDrive o Dropbox in nuova scheda (con scorciatoia per scaricare prima l'HTML).
  - **Info**: panoramica trasparente delle funzioni attive oggi rispetto ai concept futuri.

### Dock fluttuante rapido (nascosto in stampa)
Nell'angolo in basso a destra sono sempre raggiungibili 3 pulsanti circolari con tooltip laterali a sinistra:
1. **Esporta / Salva (icona Floppy disc)**: apre un menu rapido con **Stampa / Salva PDF A4** e **Scarica HTML autonomo**.
2. **Condividi (icona Condividi)**: apre la finestra di conferma **Condividi sul tuo Cloud**.
3. **Bollino riempimento A4 (`%`)**: mostra solo la percentuale reale del contenuto sul foglio A4, cambia colore (`verde` ottimale, `giallo` quasi pieno, `rosso` oltre 1 pagina o multipagina), spiega il motivo al passaggio del mouse e apre al clic la **Guida ATS**.

### Stampa, esportazione e PWA
- **Stampa / Salva PDF A4**: regole `@page { size: A4 portrait; margin: 0; }` con rimozione automatica di toolbar, menu laterale, dock fluttuante, modali, bordi di modifica e avvisi.
- **Esportazione HTML autonoma**: genera un unico file `.html` pronto da aprire o archiviare, comprensivo di modifiche manuali, colore scelto, foto Data URI, sezioni extra, pagine aggiuntive e stato Cover Letter.
- **PWA offline & installabile**: Web App Manifest, icone dedicate (`192`, `512`, `maskable`, `apple-touch-icon`), Service Worker con precaching tramite `vite-plugin-pwa`, indicatore offline e installazione da desktop/mobile (inclusa guida per iOS Safari).

---

## Architettura

<div align="center">
  <img src="./docs/assets/architettura-flussi.svg" alt="Schema architetturale 100% client-side di CV Studio ATS" width="100%" />
</div>

### Struttura essenziale del progetto
```text
/
├── index.html                        # Entry point HTML e meta PWA (zero link esterni)
├── vite.config.ts                    # Vite (base: './'), VitePWA e pulizia dist
├── public/                           # Icone PWA e icona vettoriale del brand
├── src/
│   ├── App.tsx                       # Stato principale, fogli A4, modali ed export
│   ├── index.css                     # Design system, dock fluttuante e @media print
│   ├── data/cvData.ts                # Profilo fittizio, 3 matrici, avatar SVG, preset
│   ├── hooks/usePWAInstall.ts        # Stato installazione PWA e connettività offline
│   ├── utils/
│   │   ├── cvHelpers.ts              # Logica pura (palette, A4 %, file, prompt, HTML)
│   │   └── cvHelpers.test.ts         # Test unitari (node:test)
│   └── components/                   # Toolbar, SideMenuDrawer, dock e modali dedicate
└── docs/                             # Documentazione tecnica e asset SVG
```

---

## Avvio Locale e Verifica

Requisiti: **Node.js 20+** e **npm**.

```bash
# 1. Installa le dipendenze
npm install

# 2. Avvia il server di sviluppo (http://localhost:3000)
npm run dev

# 3. Esegui i test unitari sulla logica pura
npx --yes tsx --test src/utils/cvHelpers.test.ts

# 4. Controllo statico TypeScript
npm run lint

# 5. Build di produzione (cartella dist/)
npm run build

# 6. Anteprima locale della build
npm run preview
```

---

## Pubblicazione su GitHub Pages

Il progetto include il workflow automatico [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) ed è configurato con `base: './'` in [`vite.config.ts`](./vite.config.ts) e percorsi relativi (`./`) nel manifest e in [`index.html`](./index.html), quindi funziona sia su dominio radice sia in una sottocartella (`https://utente.github.io/nome-repo/`).

1. Carica il repository su GitHub (branch `main` o `master`).
2. In **Settings → Pages → Build and deployment → Source**, seleziona **GitHub Actions**.
3. Ad ogni push (o avvio manuale dalla scheda **Actions**), la pipeline esegue installazione dipendenze (`npm ci` o `npm install`), typecheck (`npm run lint`), build PWA (`npm run build`) e pubblicazione automatica di `dist/`.
4. Nessuna variabile d'ambiente o chiave API è richiesta.

---

## Replicare e Ampliare il Progetto

| Cosa vuoi estendere | File da modificare | Nota operativa |
| --- | --- | --- |
| Aggiungere o modificare le matrici CV | `src/data/cvData.ts` | Estendi il tipo `MatrixKey` e l'oggetto `MATRICES` con dati fittizi o di test |
| Aggiungere nuovi preset colore | `src/data/cvData.ts` | Aggiungi una voce a `PALETTE_PRESETS`; le tinte derivate vengono calcolate da `deriveAccentPalette` |
| Aggiungere destinazioni Cloud | `src/data/cvData.ts` | Aggiorna `CLOUD_TARGETS` mantenendo il passaggio dalla conferma esplicita in `CloudShareModal` |
| Modificare regole del prompt ATS | `src/utils/cvHelpers.ts` | Aggiorna `buildAiPrompt` e i relativi test in `src/utils/cvHelpers.test.ts` |
| Aggiungere un nuovo controllo UI | `src/components/` + `src/index.css` | Applica sempre la classe `no-print` e verifica la stampa PDF A4 |
| Adattare il calcolo A4 % o le soglie | `src/utils/cvHelpers.ts` | Aggiorna `computeFillStatus` / `getFillReasonTooltip` e lancia i test unitari |

---

## Documentazione Completa (`docs/`)

- [`BLUEPRINT_STILE_E_UI.md`](./docs/BLUEPRINT_STILE_E_UI.md) — Token cromatici, tipografia, toolbar, menu laterale, dock fluttuante, modali e regole di stampa A4.
- [`MAPPA_FILE_E_CONFINI.md`](./docs/MAPPA_FILE_E_CONFINI.md) — Albero completo dei file e responsabilità di ciascun modulo.
- [`MAPPA_TECNICA_E_PIPELINE.md`](./docs/MAPPA_TECNICA_E_PIPELINE.md) — Stack, script, flussi tecnici, API helper interne e guida all'estensione.
- [`DIARIO_STATO_E_DECISIONI.md`](./docs/DIARIO_STATO_E_DECISIONI.md) — Decisioni architetturali chiave e motivazioni progettuali.
- [`GUIDA_BRAND_E_ASSET.md`](./docs/GUIDA_BRAND_E_ASSET.md) — Voce di prodotto, icone PWA, grafica SVG della documentazione e gestione risorse esterne.
- [`PROTOCOLLO_AI_E_INCIDENTI.md`](./docs/PROTOCOLLO_AI_E_INCIDENTI.md) — Invarianti di sicurezza/privacy/stampa e storico bug risolti.
- [`CHECKLIST_QUALITA_E_RILASCIO.md`](./docs/CHECKLIST_QUALITA_E_RILASCIO.md) — Checklist completa pre-rilascio (privacy, UI, stampa, PWA, test).
- [`ROADMAP_E_INTEGRAZIONI.md`](./docs/ROADMAP_E_INTEGRAZIONI.md) — Stato attuale e predisposizioni future non ancora attive.
- [`CHANGELOG.md`](./docs/CHANGELOG.md) — Cronologia delle versioni rilasciate.

---

## Licenza, Contatti e Dati Dimostrativi

Tutti i nominativi, indirizzi, contatti, aziende e certificazioni presenti nel CV di esempio sono interamente fittizi e pensati a scopo dimostrativo.

Per segnalazioni, feedback o contatti: [cd95-folio.github.io](https://cd95-folio.github.io/) (link disponibile anche nelle finestre **Privacy & Trasparenza** e **Info** dentro l'app).
