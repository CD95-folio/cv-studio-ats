import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Download, X } from 'lucide-react';
import { CLOUD_TARGETS, CloudTarget } from '../data/cvData';

interface CloudShareModalProps {
  open: boolean;
  onClose: () => void;
  onDownloadFirst: () => void;
}

export const CloudShareModal: React.FC<CloudShareModalProps> = ({
  open,
  onClose,
  onDownloadFirst,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<CloudTarget>(CLOUD_TARGETS[0]);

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
      id="cloud-share-modal"
      className="site-dialog no-print"
      aria-labelledby="cloud-share-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="site-dialog-head">
        <h2 id="cloud-share-title">Condividi sul tuo Cloud</h2>
        <button
          type="button"
          className="site-dialog-x"
          aria-label="Chiudi finestra condivisione"
          onClick={onClose}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <p className="site-dialog-lead">
        <strong>Avviso di uscita esterna:</strong> stai per aprire il tuo servizio Cloud personale
        in una nuova scheda del browser. Questo strumento lavora solo in locale e{' '}
        <strong>non invia né carica alcun file in automatico</strong>.
      </p>

      <div className="cloud-options" role="radiogroup" aria-label="Scegli servizio Cloud">
        {CLOUD_TARGETS.map((target) => {
          const active = selected.id === target.id;
          return (
            <button
              key={target.id}
              type="button"
              role="radio"
              aria-checked={active}
              className={`cloud-option-btn ${active ? 'active' : ''}`}
              onClick={() => setSelected(target)}
            >
              <strong>{target.name}</strong>
              <span>{target.description}</span>
            </button>
          );
        })}
      </div>

      <div className="site-dialog-foot cloud-foot">
        <button
          type="button"
          className="site-pill-btn outline"
          onClick={onDownloadFirst}
        >
          <Download className="tb-ico" aria-hidden="true" />
          <span>Scarica prima HTML</span>
        </button>
        <div className="cloud-foot-right">
          <button type="button" className="site-pill-btn outline" onClick={onClose}>
            Annulla
          </button>
          <a
            href={selected.url}
            target="_blank"
            rel="noopener noreferrer"
            className="site-pill-btn main"
            onClick={onClose}
          >
            <span>Apri {selected.name}</span>
            <ExternalLink className="tb-ico" aria-hidden="true" />
          </a>
        </div>
      </div>
    </dialog>
  );
};
