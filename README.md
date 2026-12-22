# CV Studio ATS

Demo interattiva statica, autoconclusiva e **100% client-side** per creare, modificare e stampare in PDF A4 un Curriculum Vitae lineare compatibile con i sistemi ATS.

## Caratteristiche principali
- **Zero server, zero database, zero tracciamento**: tutto gira localmente nel browser.
- **Profilo dimostrativo anonimo**: 3 matrici fittizie (`Amministrativa / Back Office`, `Supporto Clienti / Operations`, `Tecnica / Supporto IT`) con avatar vettoriale SVG inline.
- **Editabilità diretta completa**: modifica a schermo tutti i campi del CV, delle sezioni extra, delle pagine aggiuntive e della Cover Letter.
- **Personalizzazione rapida**: Colore / B&N Puro, barra colori con avviso preventivo e reset al Cobalto (`#3157D5`), Foto ON/OFF (`32/38/42mm`, `Tonda`/`Arrot.`, upload o Drag & Drop), GDPR `IT`/`EN`/`OFF`.
- **Nuove sezioni e pagine**: `+ Aggiungi sezione`, `+ Aggiungi pagina` e avviso ATS pagina singola automatico.
- **Input Dati, AI & Privacy**: lettura locale `.txt`/`.md`, generatore prompt per AI esterne, sezione BYOK disabilitata a scopo dimostrativo.
- **Condivisione sicura**: modale di conferma esplicito prima di aprire servizi Cloud esterni.
- **Esportazione & Stampa**: download HTML autonomo e stampa PDF A4 pulita (`margin: 0`, controlli nascosti).
- **PWA installabile**: pronta per offline e installazione su desktop/mobile, compatibile con **GitHub Pages** (`base: './'`).

## Comandi locali
```bash
npm install
npm run dev
npx --yes tsx --test src/utils/cvHelpers.test.ts
npm run lint
npm run build
```

La documentazione tecnica e di stile è raccolta nella cartella [`docs/`](./docs/).
