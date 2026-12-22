import React, { useEffect, useRef, useState } from 'react';
import { Download, Printer, Save, Share2 } from 'lucide-react';

interface FloatingActionButtonsProps {
  onDownloadHtml: () => void;
  onPrint: () => void;
  onOpenShareModal: () => void;
}

export const FloatingActionButtons: React.FC<FloatingActionButtonsProps> = ({
  onDownloadHtml,
  onPrint,
  onOpenShareModal,
}) => {
  const [exportOpen, setExportOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!exportOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setExportOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExportOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [exportOpen]);

  return (
    <>
      <div className="fab-item" ref={wrapRef}>
        <button
          type="button"
          id="fab-export-btn"
          className={`fab-btn fab-export ${exportOpen ? 'is-open' : ''}`}
          aria-label="Esporta o salva CV"
          aria-expanded={exportOpen}
          aria-controls="fab-export-menu"
          onClick={() => setExportOpen((prev) => !prev)}
        >
          <Save size={20} aria-hidden="true" />
        </button>

        {!exportOpen && (
          <div role="tooltip" className="fab-tooltip">
            Esporta / Salva (PDF o HTML)
          </div>
        )}

        {exportOpen && (
          <div
            id="fab-export-menu"
            className="fab-export-menu"
            role="menu"
            aria-label="Opzioni di esportazione"
          >
            <button
              type="button"
              role="menuitem"
              className="fab-menu-item primary"
              onClick={() => {
                setExportOpen(false);
                onPrint();
              }}
            >
              <Printer size={16} aria-hidden="true" />
              <span>Stampa / Salva PDF A4</span>
            </button>
            <button
              type="button"
              role="menuitem"
              className="fab-menu-item"
              onClick={() => {
                setExportOpen(false);
                onDownloadHtml();
              }}
            >
              <Download size={16} aria-hidden="true" />
              <span>Scarica HTML autonomo</span>
            </button>
          </div>
        )}
      </div>

      <div className="fab-item">
        <button
          type="button"
          id="fab-share-btn"
          className="fab-btn fab-share"
          aria-label="Condividi sul tuo Cloud"
          onClick={() => {
            setExportOpen(false);
            onOpenShareModal();
          }}
        >
          <Share2 size={20} aria-hidden="true" />
        </button>
        <div role="tooltip" className="fab-tooltip">
          Condividi sul tuo Cloud
        </div>
      </div>
    </>
  );
};
