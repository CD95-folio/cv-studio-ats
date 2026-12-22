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
          Questa applicazione funziona interamente in locale sul tuo dispositivo. Non è collegata ad
          alcun server applicativo, database o servizio di tracciamento.
        </p>

        <div className="site-dialog-sections">
          <div className="site-dialog-block">
            <h3>Elaborazione locale</h3>
            <p className="modal-block-text">
              Testi inseriti a mano, foto caricate o trascinate e file <code>.txt</code> /{' '}
              <code>.md</code> letti tramite <code>FileReader</code> restano nella memoria del tuo
              browser e non vengono mai inviati in rete.
            </p>
          </div>

          <div className="site-dialog-block">
            <h3>Archiviazione e cookie</h3>
            <p className="modal-block-text">
              Zero cookie di profilazione o analytics. L’unico dato salvato in{' '}
              <code>localStorage</code> è la scelta facoltativa della casella “Non mostrare più
              all’avvio” della finestra informativa iniziale.
            </p>
          </div>

          <div className="site-dialog-block">
            <h3>Servizi esterni e font</h3>
            <p className="modal-block-text">
              L’unica risorsa esterna opzionale è il font <code>Archivo</code> (con fallback di
              sistema). I collegamenti ai servizi Cloud in “Condividi” aprono una nuova scheda solo
              dopo tua conferma esplicita, senza caricare file in automatico.
            </p>
          </div>

          <div className="site-dialog-block">
            <h3>Funzioni AI dimostrativa</h3>
            <p className="modal-block-text">
              Il pulsante “Prompt &amp; AI” prepara un testo da copiare manualmente negli appunti. La
              sezione API BYOK è solo una predisposizione grafica disabilitata: nessuna chiamata{' '}
              <code>fetch()</code> e nessuna memorizzazione di chiavi.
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
