import React, { useEffect, useRef } from 'react';
import { ExternalLink, ShieldCheck, X } from 'lucide-react';
import { AUTHOR_PORTFOLIO_LABEL, AUTHOR_PORTFOLIO_URL } from '../data/cvData';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ open, onClose }) => {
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

  return (
    <dialog
      ref={dialogRef}
      id="privacy-modal"
      className="site-dialog site-dialog-pinned no-print"
      aria-labelledby="privacy-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="site-dialog-head">
        <div className="dialog-title-with-icon">
          <ShieldCheck size={20} className="accent-ico" aria-hidden="true" />
          <h2 id="privacy-modal-title">Privacy &amp; Trasparenza</h2>
        </div>
        <button
          type="button"
          className="site-dialog-x"
          aria-label="Chiudi finestra Privacy"
          onClick={onClose}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="site-dialog-scroll">
        <p className="site-dialog-lead">
          Questa applicazione non usa pubblicità, profilazione, cookie di tracciamento né strumenti
          di analisi. Tutti i dati del CV restano esclusivamente sul tuo dispositivo.
        </p>

        <div className="site-dialog-sections">
          <div className="site-dialog-block">
            <h3>Hosting e infrastruttura (GitHub Pages)</h3>
            <p className="modal-block-text">
              Questa applicazione è ospitata su GitHub Pages. Durante la navigazione GitHub
              registra dati tecnici, compreso l’indirizzo IP, per sicurezza e funzionamento del
              servizio.
            </p>
            <p className="modal-block-text">
              Dettagli:{' '}
              <a
                href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                target="_blank"
                rel="noopener noreferrer"
                className="modal-inline-link"
              >
                <span>Informativa privacy di GitHub (hosting del sito)</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </p>
          </div>

          <div className="site-dialog-block">
            <h3>Dati locali, font incorporati e zero terzi</h3>
            <p className="modal-block-text">
              Testi, foto, file <code>.txt</code>/<code>.md</code> (<code>FileReader</code>) e
              l’unica preferenza in <code>localStorage</code> restano nel browser e non vengono
              inviati a nessuno. Il font <code>Archivo</code> è incorporato in locale (zero Google
              Fonts o CDN esterne).
            </p>
          </div>

          <div className="site-dialog-block">
            <h3>Link esterni e funzioni AI dimostrativa</h3>
            <p className="modal-block-text">
              I link esterni (portfolio o servizi Cloud in “Condividi”, dopo tua conferma) seguono
              le regole dei rispettivi siti. “Prompt &amp; AI” prepara testo locale; la sezione
              BYOK è disabilitata (nessuna chiamata <code>fetch()</code> né raccolta di chiavi).
            </p>
          </div>

          <div className="modal-contact-card">
            <p className="modal-contact-label">Scopri di più o contattami qui:</p>
            <a
              href={AUTHOR_PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-inline-link"
            >
              <span>{AUTHOR_PORTFOLIO_LABEL}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="site-dialog-foot">
        <span className="modal-mini-note">
          Tutti i dati presenti nella demo di partenza sono interamente fittizi.
        </span>
        <button type="button" className="site-pill-btn main" onClick={onClose}>
          Ho capito
        </button>
      </div>
    </dialog>
  );
};
