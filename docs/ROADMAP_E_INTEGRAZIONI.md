# Roadmap e Integrazioni — CV Studio ATS

## Stato Attuale (v1.2.0 — Live in locale)
- Editor CV ATS-friendly a colonna singola con 3 matrici fittizie ed editabilità totale a schermo.
- Barra superiore essenziale + **menu laterale hamburger** (`SideMenuDrawer`) con selettori verticali.
- Finestre modali dedicate e separate per **Input Dati** (`.txt`/`.md`), **Prompt & AI** (BYOK demo disabilitata), **Privacy & Trasparenza**, **Stile e Palette Colori** (con avviso e reset), **Guida ATS**, **Condividi sul tuo Cloud** e **Info**.
- Dock fluttuante rapido in basso a destra con **Esporta / Salva (Floppy disc + popover PDF/HTML)**, **Condividi Cloud** e **bollino A4 %** (tooltip dinamico + consigli ATS).
- Drag & Drop foto, modalità Colore / B&N Puro, sezioni personalizzate e pagine A4 aggiuntive con avviso pagina singola.
- Esportazione HTML standalone, stampa PDF A4 pulita (`margin: 0`) e PWA installabile offline.

## Predisposizioni Future (Non attive nella demo)
1. **Integrazione Live BYOK (Bring Your Own Key)**:
   - Collegamento diretto opzionale (solo su richiesta esplicita dell'utente) verso endpoint API AI usando la chiave personale inserita al momento senza salvarla su server.
   - Da mantenere rigorosamente opzionale e con consenso esplicito sul trattamento dei dati.
2. **Importazione Locale PDF e DOCX**:
   - Valutare un parser WebAssembly o worker interamente client-side (senza invio file a server) per estrarre il testo grezzo da PDF/Word direttamente nel browser.
3. **Salvataggio Bozze in `localStorage`**:
   - Opzione futura "Salva bozza locale" con pulsante di esportazione/importazione JSON e pulsante "Svuota dati locali" per ripartire da zero.
4. **Supporto Multilingua (IT / EN)**:
   - Estendere la traduzione automatica delle etichette fisse di sezione (`Profilo`, `Esperienza`, `Formazione`, `Competenze`, `Lingue`) oltre al testo GDPR già selezionabile in IT/EN/OFF.
