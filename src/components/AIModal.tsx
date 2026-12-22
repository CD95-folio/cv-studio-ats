import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, FileText, X } from 'lucide-react';
import { buildAiPrompt } from '../utils/cvHelpers';

interface AIModalProps {
  open: boolean;
  cvText: string;
  jobText: string;
  onOpenDataInput: () => void;
  onClose: () => void;
}

export const AIModal: React.FC<AIModalProps> = ({
  open,
  cvText,
  jobText,
  onOpenDataInput,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [showPreview, setShowPreview] = useState(true);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const generatedPrompt = buildAiPrompt(cvText, jobText);
  const hasCv = cvText.trim().length > 0;
  const hasJob = jobText.trim().length > 0;

  const handleCopyPrompt = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(generatedPrompt);
      } else {
        const ta = document.createElement('textarea');
        ta.value = generatedPrompt;
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 3000);
    } catch {
      setCopyStatus('error');
      setShowPreview(true);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id="ai-modal"
      className="site-dialog site-dialog-wide no-print"
      aria-labelledby="ai-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="site-dialog-head">
        <div>
          <h2 id="ai-modal-title">Prompt &amp; AI</h2>
          <p className="site-dialog-sub">
            Genera un prompt pronto da incollare su ChatGPT, Claude, Gemini o qualsiasi altra AI
            testuale per riscrivere il CV entro 1 pagina A4.
          </p>
        </div>
        <button
          type="button"
          className="site-dialog-x"
          aria-label="Chiudi finestra AI"
          onClick={onClose}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="ai-source-summary">
        <span>
          <strong>CV inserito:</strong> {hasCv ? `Sì (${cvText.trim().length} caratteri)` : 'No (opzionale)'}
          {' · '}
          <strong>Annuncio inserito:</strong>{' '}
          {hasJob ? `Sì (${jobText.trim().length} caratteri)` : 'No (opzionale)'}
        </span>
        <button
          type="button"
          className="ai-upload-btn"
          onClick={() => {
            onClose();
            onOpenDataInput();
          }}
        >
          <FileText className="tb-ico" aria-hidden="true" />
          <span>Modifica testi in Input Dati</span>
        </button>
      </div>

      <div className="ai-prompt-actions">
        <button type="button" className="site-pill-btn main" onClick={handleCopyPrompt}>
          {copyStatus === 'copied' ? (
            <Check className="tb-ico" aria-hidden="true" />
          ) : (
            <Copy className="tb-ico" aria-hidden="true" />
          )}
          <span>
            {copyStatus === 'copied'
              ? 'Prompt copiato negli appunti!'
              : 'Copia Prompt per la tua AI'}
          </span>
        </button>
        <button
          type="button"
          className="site-pill-btn outline"
          onClick={() => setShowPreview((prev) => !prev)}
          aria-expanded={showPreview}
        >
          {showPreview ? 'Nascondi anteprima' : 'Mostra anteprima'}
        </button>
      </div>

      {copyStatus === 'error' && (
        <p className="ai-feedback is-warn" role="alert">
          Copia automatica non disponibile in questo contesto: seleziona e copia manualmente il
          prompt qui sotto.
        </p>
      )}

      {showPreview && (
        <textarea
          className="ai-textarea ai-prompt-preview"
          readOnly
          rows={9}
          value={generatedPrompt}
          aria-label="Anteprima del prompt generato"
        />
      )}

      <div className="ai-byok-box">
        <div className="ai-byok-head">
          <h3>API AI — Modello BYOK (Bring Your Own Key)</h3>
          <span className="ai-demo-label">
            Solo Demo UI — Predisposizione futura (non attiva)
          </span>
        </div>
        <div className="ai-byok-fields">
          <label className="ai-byok-field">
            <span>Provider</span>
            <select disabled defaultValue="openai">
              <option value="openai">OpenAI (non attivo)</option>
              <option value="anthropic">Anthropic Claude (non attivo)</option>
              <option value="gemini">Google Gemini (non attivo)</option>
            </select>
          </label>
          <label className="ai-byok-field">
            <span>Chiave API personale</span>
            <input
              type="password"
              disabled
              placeholder="Disabilitato in questa demo statica"
            />
          </label>
        </div>
        <p className="ai-byok-note">
          Nessuna chiamata <code>fetch()</code> reale viene eseguita e nessuna chiave viene raccolta
          o memorizzata nel browser.
        </p>
      </div>

      <div className="site-dialog-foot">
        <span className="modal-mini-note">
          Le regole ATS di sintesi e veridicità sono già incluse nel prompt.
        </span>
        <button type="button" className="site-pill-btn outline" onClick={onClose}>
          Chiudi
        </button>
      </div>
    </dialog>
  );
};
