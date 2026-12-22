import React, { useEffect, useRef } from 'react';
import { AlertTriangle, RotateCcw, X } from 'lucide-react';
import { ColorMode, DEFAULT_ACCENT_HEX, PALETTE_PRESETS } from '../data/cvData';

interface PaletteModalProps {
  open: boolean;
  accentHex: string;
  colorMode: ColorMode;
  onColorModeChange: (mode: ColorMode) => void;
  onChangeColor: (hex: string) => void;
  onResetColor: () => void;
  onClose: () => void;
}

export const PaletteModal: React.FC<PaletteModalProps> = ({
  open,
  accentHex,
  colorMode,
  onColorModeChange,
  onChangeColor,
  onResetColor,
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

  const isDefault =
    accentHex.toUpperCase() === DEFAULT_ACCENT_HEX.toUpperCase() && colorMode === 'color';

  return (
    <dialog
      ref={dialogRef}
      id="palette-modal"
      className="site-dialog no-print"
      aria-labelledby="palette-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="site-dialog-head">
        <h2 id="palette-modal-title">Stile e Palette Colori</h2>
        <button
          type="button"
          className="site-dialog-x"
          aria-label="Chiudi finestra colori"
          onClick={onClose}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="modal-warning-box" role="note">
        <AlertTriangle className="tb-ico palette-warn-ico" aria-hidden="true" />
        <span>
          <strong>Avviso: stai per modificare i colori.</strong> La scelta aggiorna l’accento
          grafico dell’intero strumento e del CV (titoli, filetti, link, pulsanti), lasciando
          invariato il testo nero/neutro per garantire leggibilità e compatibilità ATS.
        </span>
      </div>

      <div className="drawer-field">
        <label htmlFor="palette-mode-select" className="modal-field-label">
          Modalità di resa cromatica
        </label>
        <select
          id="palette-mode-select"
          className="drawer-select"
          value={colorMode}
          onChange={(e) => onColorModeChange(e.target.value as ColorMode)}
        >
          <option value="color">Colore (accento personalizzabile)</option>
          <option value="bw">B&amp;N Puro (stampa economica; foto naturale)</option>
        </select>
      </div>

      <div className="palette-modal-section">
        <span className="modal-field-label">Palette predefinite</span>
        <div className="palette-swatches" role="group" aria-label="Palette predefinite">
          {PALETTE_PRESETS.map((preset) => {
            const active =
              colorMode === 'color' && accentHex.toUpperCase() === preset.hex.toUpperCase();
            return (
              <button
                key={preset.id}
                type="button"
                className={`palette-swatch-btn ${active ? 'active' : ''}`}
                aria-pressed={active}
                onClick={() => onChangeColor(preset.hex)}
              >
                <span
                  className="palette-dot"
                  style={{ backgroundColor: preset.hex }}
                  aria-hidden="true"
                />
                <span>{preset.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="palette-custom-card">
        <label htmlFor="accent-color-picker" className="modal-field-label">
          Colore libero
        </label>
        <div className="palette-custom-row">
          <input
            id="accent-color-picker"
            type="color"
            value={accentHex}
            onChange={(e) => onChangeColor(e.target.value.toUpperCase())}
            className="palette-color-input"
            aria-label="Scegli un colore personalizzato"
          />
          <span className="palette-hex-readout">{accentHex.toUpperCase()}</span>
          <button
            type="button"
            className="site-pill-btn outline compact"
            onClick={onResetColor}
            disabled={isDefault}
            title="Ripristina il colore Cobalto predefinito (#3157D5)"
          >
            <RotateCcw className="tb-ico" aria-hidden="true" />
            <span>Reset colore</span>
          </button>
        </div>
      </div>

      <div className="site-dialog-foot">
        <span className="modal-mini-note">
          Le eventuali foto caricate restano sempre a colori naturali.
        </span>
        <button type="button" className="site-pill-btn main" onClick={onClose}>
          Fatto
        </button>
      </div>
    </dialog>
  );
};
