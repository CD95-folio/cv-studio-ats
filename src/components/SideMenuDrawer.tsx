import React, { useEffect } from 'react';
import {
  Download,
  Info,
  Palette,
  Printer,
  Share2,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import {
  ColorMode,
  GdprMode,
  PhotoShape,
  PhotoSize,
} from '../data/cvData';
import { PWAInstallButton } from './PWAInstallButton';

interface SideMenuDrawerProps {
  open: boolean;
  onClose: () => void;
  colorMode: ColorMode;
  onColorModeChange: (mode: ColorMode) => void;
  onOpenPaletteModal: () => void;
  photoOn: boolean;
  onPhotoOnChange: (on: boolean) => void;
  photoSize: PhotoSize;
  onPhotoSizeChange: (size: PhotoSize) => void;
  photoShape: PhotoShape;
  onPhotoShapeChange: (shape: PhotoShape) => void;
  onTriggerPhotoUpload: () => void;
  gdpr: GdprMode;
  onGdprChange: (mode: GdprMode) => void;
  onDownloadHtml: () => void;
  onPrint: () => void;
  onOpenShareModal: () => void;
  onOpenPrivacyModal: () => void;
  onOpenInfoModal: () => void;
}

export const SideMenuDrawer: React.FC<SideMenuDrawerProps> = ({
  open,
  onClose,
  colorMode,
  onColorModeChange,
  onOpenPaletteModal,
  photoOn,
  onPhotoOnChange,
  photoSize,
  onPhotoSizeChange,
  photoShape,
  onPhotoShapeChange,
  onTriggerPhotoUpload,
  gdpr,
  onGdprChange,
  onDownloadHtml,
  onPrint,
  onOpenShareModal,
  onOpenPrivacyModal,
  onOpenInfoModal,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="drawer-backdrop no-print" onClick={onClose} role="presentation">
      <aside
        id="side-menu-drawer"
        className="side-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu impostazioni e strumenti secondari"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="side-drawer-head">
          <h2>Impostazioni e Strumenti</h2>
          <button
            type="button"
            className="site-dialog-x"
            onClick={onClose}
            aria-label="Chiudi menu laterale"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="side-drawer-body">
          {/* STILE & COLORI */}
          <section className="drawer-section">
            <h3>Aspetto e Colori</h3>
            <div className="drawer-field">
              <label htmlFor="drawer-color-mode">Resa cromatica</label>
              <select
                id="drawer-color-mode"
                className="drawer-select"
                value={colorMode}
                onChange={(e) => onColorModeChange(e.target.value as ColorMode)}
              >
                <option value="color">Colore (accento grafico attivo)</option>
                <option value="bw">B&amp;N Puro (foto naturale)</option>
              </select>
            </div>
            <button
              type="button"
              className="drawer-action-btn"
              onClick={() => {
                onClose();
                onOpenPaletteModal();
              }}
            >
              <Palette className="tb-ico" aria-hidden="true" />
              <span>Personalizza Palette Colori…</span>
            </button>
          </section>

          {/* FOTO */}
          <section className="drawer-section">
            <h3>Foto Profilo</h3>
            <div className="drawer-field">
              <label htmlFor="drawer-photo-vis">Visibilità</label>
              <select
                id="drawer-photo-vis"
                className="drawer-select"
                value={photoOn ? 'on' : 'off'}
                onChange={(e) => onPhotoOnChange(e.target.value === 'on')}
              >
                <option value="on">Mostra foto (ON)</option>
                <option value="off">Nascondi foto (OFF)</option>
              </select>
            </div>
            <div className="drawer-field">
              <label htmlFor="drawer-photo-size">Dimensione</label>
              <select
                id="drawer-photo-size"
                className="drawer-select"
                value={photoSize}
                onChange={(e) => onPhotoSizeChange(e.target.value as PhotoSize)}
              >
                <option value="32">Compatta (32 mm)</option>
                <option value="38">Standard (38 mm)</option>
                <option value="42">Ampia (42 mm)</option>
              </select>
            </div>
            <div className="drawer-field">
              <label htmlFor="drawer-photo-shape">Forma</label>
              <select
                id="drawer-photo-shape"
                className="drawer-select"
                value={photoShape}
                onChange={(e) => onPhotoShapeChange(e.target.value as PhotoShape)}
              >
                <option value="round">Tonda (cerchio)</option>
                <option value="rounded">Arrotondata (riquadro morbido)</option>
              </select>
            </div>
            <button
              type="button"
              className="drawer-action-btn"
              onClick={() => {
                onClose();
                onTriggerPhotoUpload();
              }}
            >
              <Upload className="tb-ico" aria-hidden="true" />
              <span>Carica foto dal PC…</span>
            </button>
            <p className="drawer-hint">Puoi anche trascinare un’immagine direttamente sul riquadro foto.</p>
          </section>

          {/* GDPR */}
          <section className="drawer-section">
            <h3>Clausola GDPR</h3>
            <div className="drawer-field">
              <label htmlFor="drawer-gdpr">Lingua informativa</label>
              <select
                id="drawer-gdpr"
                className="drawer-select"
                value={gdpr}
                onChange={(e) => onGdprChange(e.target.value as GdprMode)}
              >
                <option value="it">Italiano (IT)</option>
                <option value="en">Inglese (EN)</option>
                <option value="off">Disattivata (OFF)</option>
              </select>
            </div>
          </section>

          {/* ESPORTAZIONE E CONDIVISIONE */}
          <section className="drawer-section">
            <h3>Esporta e Condividi</h3>
            <div className="drawer-btn-stack">
              <button
                type="button"
                className="drawer-action-btn primary"
                onClick={() => {
                  onClose();
                  onPrint();
                }}
              >
                <Printer className="tb-ico" aria-hidden="true" />
                <span>Stampa / Salva PDF A4</span>
              </button>
              <button
                type="button"
                className="drawer-action-btn"
                onClick={() => {
                  onClose();
                  onDownloadHtml();
                }}
              >
                <Download className="tb-ico" aria-hidden="true" />
                <span>Scarica HTML autonomo</span>
              </button>
              <button
                type="button"
                className="drawer-action-btn"
                onClick={() => {
                  onClose();
                  onOpenShareModal();
                }}
              >
                <Share2 className="tb-ico" aria-hidden="true" />
                <span>Condividi sul tuo Cloud…</span>
              </button>
            </div>
          </section>

          {/* PRIVACY, INFO & PWA */}
          <section className="drawer-section">
            <h3>Privacy e Informazioni</h3>
            <div className="drawer-btn-stack">
              <button
                type="button"
                className="drawer-action-btn"
                onClick={() => {
                  onClose();
                  onOpenPrivacyModal();
                }}
              >
                <ShieldCheck className="tb-ico" aria-hidden="true" />
                <span>Privacy &amp; Trasparenza…</span>
              </button>
              <button
                type="button"
                className="drawer-action-btn"
                onClick={() => {
                  onClose();
                  onOpenInfoModal();
                }}
              >
                <Info className="tb-ico" aria-hidden="true" />
                <span>Info e limiti demo…</span>
              </button>
              <PWAInstallButton />
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
};
