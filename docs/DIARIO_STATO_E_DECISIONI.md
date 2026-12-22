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
