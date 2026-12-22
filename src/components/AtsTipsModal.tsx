import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { FillStatus } from '../utils/cvHelpers';

interface AtsTipsModalProps {
  open: boolean;
  fillStatus: FillStatus;
  extraPagesCount: number;
  clOn: boolean;
  onClose: () => void;
}

export const AtsTipsModal: React.FC<AtsTipsModalProps> = ({
  open,
  fillStatus,
  extraPagesCount,
  clOn,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const statusTone =
    extraPagesCount > 0 || fillStatus.level === 'over'
      ? 'over'
      : fillStatus.level === 'warn'
        ? 'warn'
        : 'ok';

  const statusHeadline =
    extraPagesCount > 0
      ? `Attenzione: ${extraPagesCount + 1} pagine attive (prima pagina al ${fillStatus.pct}%)`
      : fillStatus.level === 'over'
        ? `Oltre il foglio singolo (${fillStatus.pct}%)`
        : fillStatus.level === 'warn'
          ? `Quasi al limite A4 (${fillStatus.pct}%)`
          : `Lunghezza ottimale (${fillStatus.pct}%)`;

  const statusText =
    extraPagesCount > 0
      ? 'I recruiter e i software ATS preferiscono una sola pagina A4 sintetica. Valuta se concentrare gli elementi più rilevanti nel primo foglio.'
      : fillStatus.level === 'over'
        ? 'Il testo supera l’altezza utile di un foglio A4. Riduci le frasi lunghe o limita i punti elenco per evitare che la stampa crei una seconda pagina quasi vuota.'
        : fillStatus.level === 'warn'
          ? 'Hai quasi saturato la pagina A4: controlla l’anteprima di stampa per verificare margini puliti e assenza di tagli.'
          : 'Il contenuto rientra comodamente in un solo foglio A4 con spazio visivo equilibrato.';

  return (
    <dialog
      ref={dialogRef}
      id="ats-tips-modal"
      className="site-dialog no-print"
      aria-labelledby="ats-tips-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="site-dialog-head">
        <h2 id="ats-tips-title">Guida ATS e Impaginazione A4</h2>
        <button
          type="button"
          className="site-dialog-x"
          aria-label="Chiudi consigli ATS"
          onClick={onClose}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className={`ats-status-card ${statusTone}`}>
        <strong>{statusHeadline}</strong>
        <p>{statusText}</p>
      </div>

      <div className="site-dialog-sections">
        <div className="site-dialog-block">
          <h3>Lunghezza e densità</h3>
          <ul>
            <li>Fascia ideale: tra <strong>70% e 95%</strong> della prima pagina A4.</li>
            <li>Profilo professionale: massimo 3–4 righe concrete.</li>
            <li>Esperienze recenti: 2–3 punti brevi; esperienze datate: 1 riga sintetica.</li>
          </ul>
        </div>

        <div className="site-dialog-block">
          <h3>Parole chiave dell’annuncio</h3>
          <ul>
            <li>Riporta competenze e strumenti presenti davvero nel tuo percorso, usando i termini esatti richiesti nell’annuncio.</li>
            <li>Inserisci 8–12 parole chiave essenziali nella sezione Competenze.</li>
            <li>Puoi usare “Input Dati” e “Prompt &amp; AI” per generare una sintesi mirata con la tua AI esterna.</li>
          </ul>
        </div>

        <div className="site-dialog-block">
          <h3>Stile e leggibilità ATS</h3>
          <ul>
            <li>Mantieni la colonna singola lineare, senza tabelle complesse né colonne affiancate per i testi principali.</li>
            <li>Evita barre grafiche, pallini di livello, stelle o emoji: gli ATS non li interpretano correttamente.</li>
            <li>Preferisci titoli di sezione standard (Profilo, Esperienza, Istruzione, Competenze, Lingue).</li>
          </ul>
        </div>

        <div className="site-dialog-block">
          <h3>Numero di pagine e Lettera</h3>
          <ul>
            <li>Pagine CV consigliate: <strong>1 foglio A4</strong> per la maggior parte delle candidature.</li>
            <li>
              Cover Letter ({clOn ? 'attualmente ON' : 'attualmente OFF'}): tienila separata dal CV
              e limitata a 3 paragrafi brevi su misura per l’azienda.
            </li>
          </ul>
        </div>
      </div>

      <div className="site-dialog-foot">
        <span className="modal-mini-note">
          Questo indicatore misura la prima pagina del CV (escludendo Lettera e fogli extra).
        </span>
        <button type="button" className="site-pill-btn main" onClick={onClose}>
          Chiudi
        </button>
      </div>
    </dialog>
  );
};
