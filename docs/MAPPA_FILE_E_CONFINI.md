# Mappa File e Confini — CV Studio ATS

## Struttura del Repository
```text
/
├── .github/
│   └── workflows/deploy.yml          # Auto-deploy GitHub Pages (lint, test, build PWA)
├── README.md                         # Presentazione, architettura, avvio e guida estensione
├── index.html                        # Entry point HTML, meta PWA, font Archivo con fallback
├── metadata.json                     # Nome e descrizione dell'applicazione
├── package.json                      # Dipendenze e script npm (dev, build, lint)
├── tsconfig.json                     # Configurazione TypeScript (+ vite-plugin-pwa/client)
├── vite.config.ts                    # Build Vite (base: './'), VitePWA, pulizia dist
├── public/
│   ├── icon.svg                      # Icona vettoriale brand
│   ├── apple-touch-icon.png          # Icona PNG 180×180 per iOS Safari
│   ├── pwa-192x192.png               # Icona PNG 192×192 (any)
│   ├── pwa-512x512.png               # Icona PNG 512×512 (any)
│   └── pwa-maskable-512x512.png      # Icona PNG 512×512 con safe-zone (maskable)
├── src/
│   ├── main.tsx                      # Montaggio React
│   ├── index.css                     # Design system, toolbar, drawer, dock fluttuante, modali e @media print
│   ├── App.tsx                       # Stato principale, fogli A4 CV/extra/Cover Letter, export
│   ├── data/
│   │   └── cvData.ts                 # Profilo fittizio, 3 matrici, avatar SVG Data URI, preset colori
│   ├── hooks/
│   │   └── usePWAInstall.ts          # Hook installazione PWA e stato connettività offline
│   ├── utils/
│   │   ├── cvHelpers.ts              # Logica pura (palette, riempimento A4, file, prompt AI, export)
│   │   └── cvHelpers.test.ts         # Test unitari node:test
│   └── components/
│       ├── Toolbar.tsx               # Barra comandi superiore essenziale + hamburger Menu
│       ├── SideMenuDrawer.tsx        # Menu laterale con selettori verticali secondari
│       ├── FloatingActionButtons.tsx # Pulsanti fluttuanti Esporta (Floppy + popover) e Condividi
│       ├── FloatingA4Badge.tsx       # Bollino fluttuante percentuale A4 con tooltip
│       ├── AtsTipsModal.tsx          # Modale consigli ATS (lunghezza, keyword, stile, pagine)
│       ├── PaletteModal.tsx          # Modale colori con avviso preventivo e reset
│       ├── DataInputModal.tsx        # Modale dedicata Input Dati (.txt/.md locale)
│       ├── AIModal.tsx               # Modale dedicata Prompt & AI + BYOK demo
│       ├── PrivacyModal.tsx          # Modale separata Privacy & Trasparenza
│       ├── InfoModal.tsx             # Modale informativo iniziale / Info
│       ├── CloudShareModal.tsx       # Modale di conferma apertura Cloud esterno
│       ├── PWAInstallButton.tsx      # Pulsante installazione PWA, guida iOS, banner offline
│       └── EditableHtmlBlock.tsx     # Contenitore contentEditable non controllato
└── docs/
    ├── assets/
    │   ├── readme-banner.svg         # Banner grafico hero per README
    │   └── architettura-flussi.svg   # Diagramma architetturale 100% client-side
    └── *.md                          # Documentazione tecnica e operativa del progetto
```

## Confini di Responsabilità
- **`src/data/`**: contiene solo dati dimostrativi fittizi e costanti statiche. Nessun dato reale.
- **`src/utils/cvHelpers.ts`**: funzioni pure prive di dipendenze React/DOM (testabili in Node).
- **`src/components/`**: componenti UI focalizzati e privi di chiamate di rete esterne.
- **`src/index.css`**: unica sorgente per token cromatici, responsive layout e regole di stampa A4.
- **`public/`**: contiene solo asset pubblici generici e sicuri per GitHub Pages.
