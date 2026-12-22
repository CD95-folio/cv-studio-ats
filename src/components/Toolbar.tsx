import React from 'react';
import {
  Edit3,
  FilePlus2,
  FileText,
  Menu,
  Plus,
  Sparkles,
} from 'lucide-react';
import { MATRICES, MatrixKey } from '../data/cvData';

interface ToolbarProps {
  matrix: MatrixKey;
  onMatrixChange: (key: MatrixKey) => void;
  clOn: boolean;
  onClChange: (on: boolean) => void;
  onAddSection: () => void;
  onAddPage: () => void;
  editMode: boolean;
  onToggleEditMode: () => void;
  hasDataInput: boolean;
  onOpenDataInputModal: () => void;
  onOpenAiModal: () => void;
  drawerOpen: boolean;
  onToggleDrawer: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  matrix,
  onMatrixChange,
  clOn,
  onClChange,
  onAddSection,
  onAddPage,
  editMode,
  onToggleEditMode,
  hasDataInput,
  onOpenDataInputModal,
  onOpenAiModal,
  drawerOpen,
  onToggleDrawer,
}) => {
  return (
    <header className="toolbar no-print" role="toolbar" aria-label="Controlli principali CV Studio ATS">
      <div className="tb-brand">
        <span className="tb-brand-name">CV Studio ATS</span>
      </div>

      <div className="tb-main-controls">
        <div className="tb-group">
          <label htmlFor="matrix-select" className="tb-label">
            Matrice
          </label>
          <select
            id="matrix-select"
            className="tb-select"
            value={matrix}
            onChange={(e) => onMatrixChange(e.target.value as MatrixKey)}
            title="Carica una delle 3 matrici fittizie di esempio"
          >
            {(Object.keys(MATRICES) as MatrixKey[]).map((key) => (
              <option key={key} value={key}>
                {MATRICES[key].label}
              </option>
            ))}
          </select>
        </div>

        <div className="tb-group">
          <label htmlFor="cl-select" className="tb-label">
            Lettera
          </label>
          <select
            id="cl-select"
            className="tb-select"
            value={clOn ? 'on' : 'off'}
            onChange={(e) => onClChange(e.target.value === 'on')}
            title="Default OFF; si attiva automaticamente se scrivi nel corpo lettera"
          >
            <option value="off">OFF</option>
            <option value="on">ON</option>
          </select>
        </div>

        <div className="tb-group">
          <button
            type="button"
            className="tb-btn"
            onClick={onAddSection}
            title="Aggiunge una nuova sezione personalizzabile prima di Lingue e GDPR"
          >
            <Plus className="tb-ico" aria-hidden="true" />
            <span>Sezione</span>
          </button>
          <button
            type="button"
            className="tb-btn"
            onClick={onAddPage}
            title="Aggiunge una nuova pagina A4 editabile"
          >
            <FilePlus2 className="tb-ico" aria-hidden="true" />
            <span>Pagina</span>
          </button>
        </div>

        <div className="tb-group tb-group-last">
          <button
            type="button"
            className={`tb-btn ${editMode ? 'active' : ''}`}
            aria-pressed={editMode}
            onClick={onToggleEditMode}
          >
            <Edit3 className="tb-ico" aria-hidden="true" />
            <span>{editMode ? 'Modifica: ON' : 'Modifica: OFF'}</span>
          </button>
        </div>
      </div>

      <div className="tb-right-controls">
        <button
          type="button"
          className={`tb-btn featured ${hasDataInput ? 'has-content' : ''}`}
          onClick={onOpenDataInputModal}
          title="Inserisci o carica .txt/.md con il tuo CV e l'annuncio"
        >
          <FileText className="tb-ico" aria-hidden="true" />
          <span>Input Dati</span>
        </button>

        <button
          type="button"
          className="tb-btn primary"
          onClick={onOpenAiModal}
          title="Genera prompt ATS per la tua AI o esplora la demo BYOK"
        >
          <Sparkles className="tb-ico" aria-hidden="true" />
          <span>Prompt &amp; AI</span>
        </button>

        <button
          type="button"
          id="btn-hamburger-menu"
          className={`tb-btn menu-btn ${drawerOpen ? 'active' : ''}`}
          aria-expanded={drawerOpen}
          aria-controls="side-menu-drawer"
          aria-label="Apri menu impostazioni e strumenti"
          onClick={onToggleDrawer}
        >
          <Menu className="tb-ico" aria-hidden="true" />
          <span>Menu</span>
        </button>
      </div>
    </header>
  );
};
