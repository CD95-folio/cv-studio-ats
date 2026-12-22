import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { AUTHOR_PORTFOLIO_LABEL, AUTHOR_PORTFOLIO_URL } from '../data/cvData';

interface InfoModalProps {
  open: boolean;
  dontShowAgainInitial: boolean;
  onClose: (dontShowAgain: boolean) => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({
  open,
  dontShowAgainInitial,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [dontShowAgain, setDontShowAgain] = useState(dontShowAgainInitial);

  useEffect(() => {
    setDontShowAgain(dontShowAgainInitial);
  }, [dontShowAgainInitial, open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      id="info-modal"
      className="site-dialog no-print"
      aria-labelledby="info-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose(dontShowAgain);
      }}
    >
      <div className="site-dialog-head">
        <h2 id="info-modal-title">Benvenuto in CV Studio ATS</h2>
        <button
          type="button"
          className="site-dialog-x"
          aria-label="Chiudi finestra informativa"
          onClick={() => onClose(dontShowAgain)}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <p className="site-dialog-lead">
        Una demo interattiva statica e client-side per creare e stampare CV lineari compatibili
        con i sistemi ATS, con profilo interamente fittizio di esempio.
      </p>

      <div className="site-dialog-sections">
        <div className="site-dialog-block">
          <h3>Cosa puoi fare subito</h3>
          <ul>
            <li>Compilare e modificare a schermo ogni testo del CV e della Cover Letter.</li>
            <li>Caricare o trascinare una foto locale dal PC e regolarne forma e dimensioni.</li>
            <li>Aggiungere sezioni personalizzate o nuove pagine A4 con avviso ATS.</li>
            <li>Alternare Colore e B&amp;N Puro oppure personalizzare l’accento cromatico.</li>
            <li>Generare un prompt pronto all’uso per la tua AI preferita.</li>
            <li>Scaricare l’HTML aggiornato o stampare un PDF A4 pulito senza toolbar.</li>
          </ul>
        </div>

        <div className="site-dialog-block">
          <h3>Predisposto come concept futuro</h3>
          <ul>
            <li>Integrazione live BYOK (Bring Your Own Key) verso API AI esterne.</li>
            <li>Importazione diretta e parsing strutturato di file PDF e Word lato client.</li>
          </ul>
        </div>

        <div className="site-dialog-block">
          <h3>Contatti e Portfolio</h3>
          <p className="modal-block-text">
            Hai domande, feedback o vuoi vedere altri progetti? Visita il mio portfolio e
            contattami da qui:{' '}
            <a
              href={AUTHOR_PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-inline-link"
            >
              <span>{AUTHOR_PORTFOLIO_LABEL}</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>

      <div className="site-dialog-foot">
        <label className="site-dialog-check">
          <input
            type="checkbox"
            checked={dontShowAgain}
            onChange={(e) => setDontShowAgain(e.target.checked)}
          />
          <span>Non mostrare più all’avvio</span>
        </label>
        <button
          type="button"
          className="site-pill-btn main"
          onClick={() => onClose(dontShowAgain)}
        >
          Inizia
        </button>
      </div>
    </dialog>
  );
};
