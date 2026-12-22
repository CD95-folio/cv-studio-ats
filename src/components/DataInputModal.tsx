import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Upload, X } from 'lucide-react';
import { classifyUploadedFile } from '../utils/cvHelpers';

interface DataInputModalProps {
  open: boolean;
  cvText: string;
  jobText: string;
  onCvTextChange: (value: string) => void;
  onJobTextChange: (value: string) => void;
  onOpenAiModal: () => void;
  onClose: () => void;
}

export const DataInputModal: React.FC<DataInputModalProps> = ({
  open,
  cvText,
  jobText,
  onCvTextChange,
  onJobTextChange,
  onOpenAiModal,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cvFileInputRef = useRef<HTMLInputElement>(null);
  const jobFileInputRef = useRef<HTMLInputElement>(null);

  const [cvFeedback, setCvFeedback] = useState<{ type: 'ok' | 'warn'; text: string } | null>(null);
  const [jobFeedback, setJobFeedback] = useState<{ type: 'ok' | 'warn'; text: string } | null>(null);
  const [cvDragOver, setCvDragOver] = useState(false);
  const [jobDragOver, setJobDragOver] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleLocalFile = (file: File | undefined, target: 'cv' | 'job') => {
    if (!file) return;
    const setValue = target === 'cv' ? onCvTextChange : onJobTextChange;
    const setFeedback = target === 'cv' ? setCvFeedback : setJobFeedback;

    const classification = classifyUploadedFile(file.name);
    if (classification.status !== 'readable') {
      setFeedback({
        type: 'warn',
        text: classification.message || 'Formato non supportato.',
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const content = typeof ev.target?.result === 'string' ? ev.target.result : '';
      setValue(content);
      setFeedback({
        type: 'ok',
        text: `File "${file.name}" letto localmente nel browser (${content.length} caratteri).`,
      });
    };
    reader.onerror = () => {
      setFeedback({
        type: 'warn',
        text: 'Impossibile leggere il file selezionato. Copia e incolla il testo manualmente.',
      });
    };
    reader.readAsText(file, 'UTF-8');
  };

  return (
    <dialog
      ref={dialogRef}
      id="data-input-modal"
      className="site-dialog site-dialog-wide no-print"
      aria-labelledby="data-input-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="site-dialog-head">
        <div>
          <h2 id="data-input-title">Input Dati</h2>
          <p className="site-dialog-sub">
            Carica o incolla il tuo CV attuale e l’annuncio target: tutto resta in locale nel
            browser.
          </p>
        </div>
        <button
          type="button"
          className="site-dialog-x"
          aria-label="Chiudi finestra Input Dati"
          onClick={onClose}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="ai-grid">
        <div
          className={`ai-dropzone ${cvDragOver ? 'is-dragover' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setCvDragOver(true);
          }}
          onDragLeave={() => setCvDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setCvDragOver(false);
            handleLocalFile(e.dataTransfer.files[0], 'cv');
          }}
        >
          <div className="ai-field-head">
            <label htmlFor="modal-cv-input" className="ai-field-label">
              Il tuo CV attuale / Chi sei
            </label>
            <button
              type="button"
              className="ai-upload-btn"
              onClick={() => cvFileInputRef.current?.click()}
            >
              <Upload className="tb-ico" aria-hidden="true" />
              <span>Carica .txt / .md</span>
            </button>
            <input
              ref={cvFileInputRef}
              type="file"
              accept=".txt,.md,.pdf,.doc,.docx"
              hidden
              onChange={(e) => {
                handleLocalFile(e.target.files?.[0], 'cv');
                e.target.value = '';
              }}
            />
          </div>
          <textarea
            id="modal-cv-input"
            className="ai-textarea"
            rows={7}
            placeholder="Incolla qui il testo del tuo CV attuale (oppure trascina un file .txt o .md)..."
            value={cvText}
            onChange={(e) => onCvTextChange(e.target.value)}
          />
          {cvFeedback && (
            <p
              className={`ai-feedback ${cvFeedback.type === 'warn' ? 'is-warn' : 'is-ok'}`}
              role="status"
            >
              {cvFeedback.text}
            </p>
          )}
        </div>

        <div
          className={`ai-dropzone ${jobDragOver ? 'is-dragover' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setJobDragOver(true);
          }}
          onDragLeave={() => setJobDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setJobDragOver(false);
            handleLocalFile(e.dataTransfer.files[0], 'job');
          }}
        >
          <div className="ai-field-head">
            <label htmlFor="modal-job-input" className="ai-field-label">
              Annuncio / Proposta di lavoro (opzionale)
            </label>
            <button
              type="button"
              className="ai-upload-btn"
              onClick={() => jobFileInputRef.current?.click()}
            >
              <Upload className="tb-ico" aria-hidden="true" />
              <span>Carica .txt / .md</span>
            </button>
            <input
              ref={jobFileInputRef}
              type="file"
              accept=".txt,.md,.pdf,.doc,.docx"
              hidden
              onChange={(e) => {
                handleLocalFile(e.target.files?.[0], 'job');
                e.target.value = '';
              }}
            />
          </div>
          <p className="ai-helper-text">
            Facoltativo: funge solo da linea guida per evidenziare le parole chiave coerenti col
            tuo profilo reale.
          </p>
          <textarea
            id="modal-job-input"
            className="ai-textarea"
            rows={6}
            placeholder="Incolla qui l’annuncio di lavoro (oppure trascina un file .txt o .md)..."
            value={jobText}
            onChange={(e) => onJobTextChange(e.target.value)}
          />
          {jobFeedback && (
            <p
              className={`ai-feedback ${jobFeedback.type === 'warn' ? 'is-warn' : 'is-ok'}`}
              role="status"
            >
              {jobFeedback.text}
            </p>
          )}
        </div>
      </div>

      <div className="site-dialog-foot">
        <button type="button" className="site-pill-btn outline" onClick={onClose}>
          Chiudi
        </button>
        <button
          type="button"
          className="site-pill-btn main"
          onClick={() => {
            onClose();
            onOpenAiModal();
          }}
        >
          <span>Vai a Prompt &amp; AI</span>
          <ArrowRight className="tb-ico" aria-hidden="true" />
        </button>
      </div>
    </dialog>
  );
};
