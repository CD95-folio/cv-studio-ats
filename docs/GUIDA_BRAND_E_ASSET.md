# Guida Brand e Asset — CV Studio ATS

## Identità e Voce
- **Nome prodotto**: CV Studio ATS
- **Tono di voce**: Chiaro, sobrio, pratico e onesto. Nessuno slogan promozionale, nessuna promessa di funzioni AI non attive, nessuna emoji nell'interfaccia.
- **Principio guida**: Distinguere sempre con chiarezza tra ciò che funziona subito in locale e ciò che rappresenta una predisposizione futura.

## Asset Statici (`public/`)
- `icon.svg`: Icona vettoriale del foglio A4 stilizzato nei colori di riferimento (`#151925`, `#FFFFFF`, `#3157D5`, `#C3D2EE`, `#E9E7E4`).
- `pwa-192x192.png`: Icona raster standard per installazione browser/Android (`purpose: "any"`).
- `pwa-512x512.png`: Icona raster ad alta risoluzione (`purpose: "any"`).
- `pwa-maskable-512x512.png`: Icona con margine di sicurezza centrale per ritagli adattivi Android (`purpose: "maskable"`).
- `apple-touch-icon.png`: Icona PNG 180×180 per aggiunta alla schermata Home su iOS Safari.

## Asset per Documentazione (`docs/assets/`)
- `readme-banner.svg`: Banner hero del `README.md` realizzato nella palette ufficiale (`#151925`, `#3157D5`, `#C3D2EE`, `#E9E7E4`, `#A69D93`, `#FFFFFF`), senza immagini esterne né emoji.
- `architettura-flussi.svg`: Diagramma vettoriale del flusso 100% client-side (UI → Stato locale → Fogli A4 → Stampa/HTML/PWA).

## Font e Risorse Esterne
- Font `Archivo` incorporato localmente nel bundle tramite `@fontsource/archivo` (file `.woff2` precachati dal Service Worker, zero connessioni a Google Fonts o CDN esterne) con fallback di sistema.
- Nessuna libreria CSS/JS, font né badge di stato caricati da CDN di terze parti.

## Uscite verso Servizi Esterni
- Il pulsante **Condividi** (sia nel menu laterale sia nel dock fluttuante) apre un modale di conferma dedicato (`CloudShareModal`) prima di aprire in nuova scheda servizi cloud esterni (Google Drive, Microsoft OneDrive, Dropbox), chiarendo che nessun file viene trasmesso automaticamente.
- Le finestre **Privacy & Trasparenza** e **Info** includono il collegamento esterno al portfolio dell'autore (`https://cd95-folio.github.io/`, con `target="_blank" rel="noopener noreferrer"`), separato dal profilo fittizio *Marco Rossi* mostrato nel CV demo.
