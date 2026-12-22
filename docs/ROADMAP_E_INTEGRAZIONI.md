# Roadmap e Integrazioni — CV Studio ATS

## Stato Attuale (v1.0.0 — Live in locale)
- Editor CV ATS-friendly a colonna singola con 3 matrici fittizie.
- Editabilità totale a schermo, Drag & Drop foto, modalità Colore / B&N Puro e barra colori personalizzabile con reset.
- Sezioni personalizzate e pagine A4 aggiuntive con avviso automatico pagina singola.
- Pannello `Input Dati, AI & Privacy` con lettura locale `.txt`/`.md`, generatore prompt per AI esterne e nota privacy.
- Modale informativo iniziale (`localStorage` opt-out) e modale di conferma apertura Cloud esterno.
- Esportazione HTML standalone, stampa PDF A4 pulita e PWA installabile offline.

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
