import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, Trash2, X } from 'lucide-react';
import {
  ColorMode,
  DEFAULT_ACCENT_HEX,
  DEFAULT_AVATAR_SVG,
  GDPR_TEXTS,
  GdprMode,
  INITIAL_COVER_LETTER,
  INITIAL_IDENTITY,
  MATRICES,
  MatrixKey,
  PhotoShape,
  PhotoSize,
  SECTION_LABELS,
} from './data/cvData';
import {
  ATS_SINGLE_PAGE_WARNING,
  computeFillStatus,
  deriveAccentPalette,
  FillStatus,
  generateStandaloneHtml,
  sanitizeFilename,
} from './utils/cvHelpers';
import { Toolbar } from './components/Toolbar';
import { SideMenuDrawer } from './components/SideMenuDrawer';
import { PaletteModal } from './components/PaletteModal';
import { DataInputModal } from './components/DataInputModal';
import { AIModal } from './components/AIModal';
import { PrivacyModal } from './components/PrivacyModal';
import { AtsTipsModal } from './components/AtsTipsModal';
import { FloatingA4Badge } from './components/FloatingA4Badge';
import { FloatingActionButtons } from './components/FloatingActionButtons';
import { InfoModal } from './components/InfoModal';
import { CloudShareModal } from './components/CloudShareModal';
import { OfflineIndicator } from './components/PWAInstallButton';
import { EditableHtmlBlock } from './components/EditableHtmlBlock';

interface CustomSection {
  id: string;
  title: string;
  bodyHtml: string;
}

interface ExtraPage {
  id: string;
  title: string;
  bodyHtml: string;
}

const INFO_DISMISSED_KEY = 'cv_studio_ats_hide_info';

export default function App() {
  const [matrix, setMatrix] = useState<MatrixKey>('admin');
  const [colorMode, setColorMode] = useState<ColorMode>('color');
  const [accentHex, setAccentHex] = useState<string>(DEFAULT_ACCENT_HEX);

  const [photoOn, setPhotoOn] = useState(true);
  const [photoSize, setPhotoSize] = useState<PhotoSize>('38');
  const [photoShape, setPhotoShape] = useState<PhotoShape>('round');
  const [photoSrc, setPhotoSrc] = useState<string>(DEFAULT_AVATAR_SVG);
  const [photoDragOver, setPhotoDragOver] = useState(false);

  const [gdpr, setGdpr] = useState<GdprMode>('it');
  const [clOn, setClOn] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const [customSections, setCustomSections] = useState<CustomSection[]>([]);
  const [extraPages, setExtraPages] = useState<ExtraPage[]>([]);
  const [atsNoticeDismissed, setAtsNoticeDismissed] = useState(false);

  // Shared texts between DataInputModal and AIModal (kept purely in memory)
  const [cvInputText, setCvInputText] = useState('');
  const [jobInputText, setJobInputText] = useState('');

  // Dedicated windows / drawer states
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [paletteModalOpen, setPaletteModalOpen] = useState(false);
  const [dataInputModalOpen, setDataInputModalOpen] = useState(false);
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [atsTipsModalOpen, setAtsTipsModalOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [infoModalOpen, setInfoModalOpen] = useState(false);
  const [hideInfoOnStart, setHideInfoOnStart] = useState(false);

  const [fillStatus, setFillStatus] = useState<FillStatus>({
    pct: 0,
    level: 'ok',
    label: 'A4: --%',
    shouldShowAtsWarning: false,
  });

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const cvSheetRef = useRef<HTMLElement>(null);
  const clSheetRef = useRef<HTMLElement>(null);
  const extraPageRefs = useRef<Record<string, HTMLElement | null>>({});
  const probeRef = useRef<HTMLDivElement>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);

  // Refs for matrix-driven editable areas so typing never fights React state
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const profileRef = useRef<HTMLParagraphElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);
  const educationRef = useRef<HTMLDivElement>(null);
  const certsRef = useRef<HTMLUListElement>(null);
  const skillsRef = useRef<HTMLParagraphElement>(null);
  const gdprTextRef = useRef<HTMLParagraphElement>(null);
  const clBodyRef = useRef<HTMLDivElement>(null);

  const palette = useMemo(() => deriveAccentPalette(accentHex), [accentHex]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  const updateFillMeter = useCallback(() => {
    const sheet = cvSheetRef.current;
    const probe = probeRef.current;
    if (!sheet || !probe) return;
    const a4Height = probe.getBoundingClientRect().height;
    if (!a4Height) return;

    // Measure actual content height rather than forced min-height: 296mm
    const cs = window.getComputedStyle(sheet);
    const padTop = parseFloat(cs.paddingTop) || 0;
    const padBottom = parseFloat(cs.paddingBottom) || 0;
    let contentHeight = padTop + padBottom;
    Array.from(sheet.children).forEach((child) => {
      const el = child as HTMLElement;
      const style = window.getComputedStyle(el);
      if (style.display === 'none') return;
      const rect = el.getBoundingClientRect();
      const mt = parseFloat(style.marginTop) || 0;
      const mb = parseFloat(style.marginBottom) || 0;
      const effectiveMt = el.classList.contains('cv-footer') ? 10 : mt;
      contentHeight += rect.height + effectiveMt + mb;
    });

    const next = computeFillStatus(contentHeight, a4Height);
    setFillStatus(next);
    if (next.shouldShowAtsWarning) {
      setAtsNoticeDismissed(false);
    }
  }, []);

  // Sync HTML data attributes & global CSS accent tokens
  useEffect(() => {
    const html = document.documentElement;
    html.lang = 'it';
    html.setAttribute('data-mode', colorMode);
    html.setAttribute('data-photo', photoOn ? 'on' : 'off');
    html.setAttribute('data-photo-size', photoSize);
    html.setAttribute('data-photo-shape', photoShape);
    html.setAttribute('data-gdpr', gdpr);
    html.setAttribute('data-cl', clOn ? 'on' : 'off');
    html.setAttribute('data-edit', editMode ? 'on' : 'off');
    html.setAttribute('data-matrix', matrix);

    if (colorMode === 'bw') {
      html.style.removeProperty('--accent');
      html.style.removeProperty('--accent-dark');
      html.style.removeProperty('--accent-soft');
      html.style.removeProperty('--accent-tint');
      html.style.removeProperty('--accent-focus-bg');
    } else {
      html.style.setProperty('--accent', palette.accent);
      html.style.setProperty('--accent-dark', palette.accentDark);
      html.style.setProperty('--accent-soft', palette.accentSoft);
      html.style.setProperty('--accent-tint', palette.accentTint);
      html.style.setProperty('--accent-focus-bg', palette.accentFocusBg);
    }
  }, [colorMode, photoOn, photoSize, photoShape, gdpr, clOn, editMode, matrix, palette]);

  // Apply matrix contents whenever matrix changes
  useEffect(() => {
    const data = MATRICES[matrix];
    document.title = `${data.filename} — CV Studio ATS`;
    if (subtitleRef.current) subtitleRef.current.textContent = data.subtitle;
    if (profileRef.current) profileRef.current.textContent = data.profile;
    if (experienceRef.current) experienceRef.current.innerHTML = data.experienceHtml.trim();
    if (educationRef.current) educationRef.current.innerHTML = data.educationHtml.trim();
    if (certsRef.current) certsRef.current.innerHTML = data.certsHtml.trim();
    if (skillsRef.current) skillsRef.current.innerHTML = data.skillsHtml;

    requestAnimationFrame(() => updateFillMeter());
  }, [matrix, updateFillMeter]);

  // Update GDPR text cleanly
  useEffect(() => {
    if (gdprTextRef.current) {
      gdprTextRef.current.textContent = GDPR_TEXTS[gdpr] || '';
    }
    requestAnimationFrame(() => updateFillMeter());
  }, [gdpr, updateFillMeter]);

  // Re-measure A4 fill on layout changes
  useEffect(() => {
    const raf = requestAnimationFrame(() => updateFillMeter());
    const onResize = () => updateFillMeter();
    window.addEventListener('resize', onResize);
    window.addEventListener('load', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', onResize);
    };
  }, [photoOn, photoSize, customSections.length, updateFillMeter]);

  // Opening Info modal respects localStorage preference & ?autostart=1
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const autostart = params.get('autostart') === '1';
    let savedHide = false;
    try {
      savedHide = window.localStorage.getItem(INFO_DISMISSED_KEY) === '1';
    } catch {
      savedHide = false;
    }
    setHideInfoOnStart(savedHide);
    if (!savedHide && !autostart) {
      setInfoModalOpen(true);
    }
  }, []);

  const handleCloseInfoModal = (dontShowAgain: boolean) => {
    setHideInfoOnStart(dontShowAgain);
    try {
      if (dontShowAgain) {
        window.localStorage.setItem(INFO_DISMISSED_KEY, '1');
      } else {
        window.localStorage.removeItem(INFO_DISMISSED_KEY);
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setInfoModalOpen(false);
  };

  const handlePhotoFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Seleziona un file immagine valido (JPG, PNG, WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        setPhotoSrc(ev.target.result);
        setPhotoOn(true);
        showToast('Foto caricata localmente nel browser.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddSection = () => {
    const id = `sec-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    setCustomSections((prev) => [
      ...prev,
      {
        id,
        title: 'Nuova Sezione (Progetti / Volontariato)',
        bodyHtml:
          '<ul class="entry-bullets"><li>Aggiungi qui un’attività rilevante, un progetto o una nota utile per la candidatura.</li></ul>',
      },
    ]);
    if (!editMode) setEditMode(true);
    showToast('Sezione aggiunta prima di Lingue e GDPR.');
    requestAnimationFrame(() => updateFillMeter());
  };

  const handleRemoveSection = (id: string) => {
    setCustomSections((prev) => prev.filter((sec) => sec.id !== id));
    requestAnimationFrame(() => updateFillMeter());
  };

  const handleAddPage = () => {
    const id = `page-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    setExtraPages((prev) => [
      ...prev,
      {
        id,
        title: `Pagina Aggiuntiva ${prev.length + 2}`,
        bodyHtml:
          '<p class="profile-text">Spazio libero editabile e stampabile su formato A4. Usa questo foglio solo se strettamente necessario (es. portfolio progetti, pubblicazioni o referenze estese).</p>',
      },
    ]);
    setAtsNoticeDismissed(false);
    if (!editMode) setEditMode(true);
    showToast('Nuova pagina A4 aggiunta.');
  };

  const handleRemovePage = (id: string) => {
    setExtraPages((prev) => prev.filter((p) => p.id !== id));
    delete extraPageRefs.current[id];
  };

  const cleanSheetCloneHtml = (el: HTMLElement | null): string => {
    if (!el) return '';
    const clone = el.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('.no-print').forEach((node) => node.remove());
    clone.querySelectorAll('[contenteditable]').forEach((node) => {
      node.removeAttribute('contenteditable');
      node.removeAttribute('spellcheck');
    });
    clone.querySelectorAll('.editable').forEach((node) => node.classList.remove('editable'));
    return clone.innerHTML;
  };

  const handleDownloadHtml = () => {
    const cvSheetHtml = cleanSheetCloneHtml(cvSheetRef.current);
    const clSheetHtml = cleanSheetCloneHtml(clSheetRef.current);
    const extraPagesHtml = extraPages
      .map((p) => cleanSheetCloneHtml(extraPageRefs.current[p.id] ?? null))
      .filter(Boolean);

    const exportTitle = sanitizeFilename(MATRICES[matrix].filename);
    const htmlContent = generateStandaloneHtml({
      title: exportTitle,
      lang: 'it',
      mode: colorMode,
      photoOn,
      photoSize,
      photoShape,
      gdpr,
      clOn,
      accentHex,
      cvSheetHtml,
      clSheetHtml,
      extraPagesHtml,
    });

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${exportTitle}.html`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('File HTML autonomo scaricato con le modifiche correnti.');
  };

  const handlePrint = () => {
    const wasEditing = editMode;
    if (wasEditing) {
      setEditMode(false);
    }
    window.setTimeout(() => {
      window.print();
      if (wasEditing) {
        setEditMode(true);
      }
    }, 60);
  };

  const editableProps = {
    contentEditable: editMode,
    suppressContentEditableWarning: true,
    spellCheck: editMode,
  } as const;

  const showAtsWarning =
    (fillStatus.shouldShowAtsWarning || extraPages.length > 0) && !atsNoticeDismissed;

  const handlePhotoDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setPhotoDragOver(false);
    handlePhotoFile(e.dataTransfer.files[0]);
  };

  return (
    <div className="app-shell">
      {/* Hidden A4 height calibration probe (297mm) */}
      <div id="a4-probe" ref={probeRef} aria-hidden="true" />

      {/* Hidden photo file input */}
      <input
        ref={photoInputRef}
        id="photo-file-input"
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          handlePhotoFile(e.target.files?.[0]);
          e.target.value = '';
        }}
      />

      <Toolbar
        matrix={matrix}
        onMatrixChange={setMatrix}
        clOn={clOn}
        onClChange={setClOn}
        onAddSection={handleAddSection}
        onAddPage={handleAddPage}
        editMode={editMode}
        onToggleEditMode={() => setEditMode((prev) => !prev)}
        hasDataInput={cvInputText.trim().length > 0 || jobInputText.trim().length > 0}
        onOpenDataInputModal={() => setDataInputModalOpen(true)}
        onOpenAiModal={() => setAiModalOpen(true)}
        drawerOpen={drawerOpen}
        onToggleDrawer={() => setDrawerOpen((prev) => !prev)}
      />

      {/* Friendly single-page ATS warning banner (hidden in print) */}
      {showAtsWarning && (
        <div className="ats-warning-banner no-print" role="alert">
          <AlertTriangle className="tb-ico ats-warn-ico" aria-hidden="true" />
          <p>{ATS_SINGLE_PAGE_WARNING}</p>
          <button
            type="button"
            className="ats-warn-close"
            aria-label="Chiudi avviso pagina singola"
            onClick={() => setAtsNoticeDismissed(true)}
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Subtle status toast (hidden in print) */}
      {toastMsg && (
        <div className="app-toast no-print" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}

      <OfflineIndicator />

      {/* Floating dock: Export (floppy disk), Share, and A4 percentage badge */}
      <div className="floating-dock no-print" aria-label="Azioni rapide fluttuanti">
        <FloatingActionButtons
          onDownloadHtml={handleDownloadHtml}
          onPrint={handlePrint}
          onOpenShareModal={() => setShareModalOpen(true)}
        />
        <FloatingA4Badge
          fillStatus={fillStatus}
          extraPagesCount={extraPages.length}
          onClick={() => setAtsTipsModalOpen(true)}
        />
      </div>

      {/* Workspace sheets area */}
      <div className="sheets-stage">
        {/* =====================================================================
            PAGINA 1: CURRICULUM VITAE (1 PAGINA A4, COLONNA SINGOLA ATS)
            ===================================================================== */}
        <main
          id="cv-sheet"
          ref={cvSheetRef}
          className="sheet"
          aria-label="Curriculum Vitae"
          onInput={() => requestAnimationFrame(() => updateFillMeter())}
        >
          <header className="cv-header">
            <div className="cv-header-main">
              <h1 className="cv-name editable" {...editableProps}>
                {INITIAL_IDENTITY.fullName}
              </h1>

              <p
                id="zm-subtitle"
                ref={subtitleRef}
                className="cv-subtitle editable"
                {...editableProps}
              />

              <div className="cv-contacts">
                <span className="editable" {...editableProps}>
                  <strong>Tel:</strong> {INITIAL_IDENTITY.phone}
                </span>
                <span className="editable" {...editableProps}>
                  <strong>Email:</strong>{' '}
                  <a
                    href={`mailto:${INITIAL_IDENTITY.email}`}
                    onClick={(e) => {
                      if (editMode) e.preventDefault();
                    }}
                  >
                    {INITIAL_IDENTITY.email}
                  </a>
                </span>
                <span className="editable" {...editableProps}>
                  <strong>Residenza:</strong> {INITIAL_IDENTITY.city}
                </span>
                <span className="editable" {...editableProps}>
                  <strong>Patente:</strong> {INITIAL_IDENTITY.license}
                </span>
                <span className="editable" {...editableProps}>
                  <strong>LinkedIn:</strong>{' '}
                  <a
                    href={INITIAL_IDENTITY.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (editMode) e.preventDefault();
                    }}
                  >
                    {INITIAL_IDENTITY.linkedinLabel}
                  </a>
                </span>
                <span className="editable" {...editableProps}>
                  <strong>Portfolio:</strong>{' '}
                  <a
                    href={INITIAL_IDENTITY.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (editMode) e.preventDefault();
                    }}
                  >
                    {INITIAL_IDENTITY.portfolioLabel}
                  </a>
                </span>
              </div>
            </div>

            <div
              className={`cv-photo-wrap ${photoDragOver ? 'is-dragover' : ''}`}
              title="Trascina qui una foto dal computer oppure usa il menu laterale"
              onDragOver={(e) => {
                e.preventDefault();
                setPhotoDragOver(true);
              }}
              onDragLeave={() => setPhotoDragOver(false)}
              onDrop={handlePhotoDrop}
            >
              <img id="cv-photo-img" className="cv-photo" src={photoSrc} alt="Foto profilo" />
              <span className="photo-drop-hint no-print" aria-hidden="true">
                Rilascia foto
              </span>
            </div>
          </header>

          {/* Profilo */}
          <section className="cv-section">
            <h2 id="lbl-profile" className="section-title editable" {...editableProps}>
              {SECTION_LABELS.profile}
            </h2>
            <p
              id="zm-profile"
              ref={profileRef}
              className="profile-text editable"
              {...editableProps}
            />
          </section>

          {/* Esperienza */}
          <section className="cv-section">
            <h2 id="lbl-experience" className="section-title editable" {...editableProps}>
              {SECTION_LABELS.experience}
            </h2>
            <div id="zm-experience" ref={experienceRef} className="editable" {...editableProps} />
          </section>

          {/* Istruzione e Formazione */}
          <section className="cv-section">
            <h2 id="lbl-education" className="section-title editable" {...editableProps}>
              {SECTION_LABELS.education}
            </h2>
            <div id="zm-education" ref={educationRef} className="editable" {...editableProps} />
          </section>

          {/* Certificazioni */}
          <section className="cv-section">
            <h2 id="lbl-certs" className="section-title editable" {...editableProps}>
              {SECTION_LABELS.certs}
            </h2>
            <ul id="zm-certs" ref={certsRef} className="cert-grid editable" {...editableProps} />
          </section>

          {/* Competenze */}
          <section className="cv-section">
            <h2 id="lbl-skills" className="section-title editable" {...editableProps}>
              {SECTION_LABELS.skills}
            </h2>
            <p
              id="zm-skills"
              ref={skillsRef}
              className="inline-list editable"
              {...editableProps}
            />
          </section>

          {/* Sezioni personalizzate aggiunte dall'utente (prima di Lingue/GDPR) */}
          {customSections.map((section) => (
            <section key={section.id} className="cv-section custom-section">
              <div className="custom-section-head">
                <h2 className="section-title editable" {...editableProps}>
                  {section.title}
                </h2>
                <button
                  type="button"
                  className="section-delete-btn no-print"
                  onClick={() => handleRemoveSection(section.id)}
                  aria-label={`Elimina sezione ${section.title}`}
                >
                  <Trash2 size={12} aria-hidden="true" />
                  <span>Elimina</span>
                </button>
              </div>
              <EditableHtmlBlock
                className="inline-list"
                initialHtml={section.bodyHtml}
                editMode={editMode}
                onInput={() => requestAnimationFrame(() => updateFillMeter())}
              />
            </section>
          ))}

          {/* Lingue */}
          <section className="cv-section cv-section-last">
            <h2 id="lbl-languages" className="section-title editable" {...editableProps}>
              {SECTION_LABELS.languages}
            </h2>
            <EditableHtmlBlock
              id="zf-languages"
              as="p"
              className="inline-list"
              initialHtml={INITIAL_IDENTITY.languagesHtml}
              editMode={editMode}
              onInput={() => requestAnimationFrame(() => updateFillMeter())}
            />
          </section>

          {/* GDPR Footer */}
          <footer className="cv-footer">
            <p id="zf-gdpr-text" ref={gdprTextRef} className="editable" {...editableProps} />
          </footer>
        </main>

        {/* =====================================================================
            PAGINE AGGIUNTIVE A4 (Aggiungi / Elimina pagina)
            ===================================================================== */}
        {extraPages.map((page, index) => (
          <section
            key={page.id}
            ref={(el) => {
              extraPageRefs.current[page.id] = el;
            }}
            className="sheet extra-sheet"
            aria-label={`Pagina aggiuntiva ${index + 2}`}
          >
            <div className="extra-sheet-toolbar no-print">
              <span className="extra-sheet-label">
                Pagina A4 #{index + 2} (estensione opzionale)
              </span>
              <button
                type="button"
                className="section-delete-btn"
                onClick={() => handleRemovePage(page.id)}
                aria-label={`Elimina pagina ${index + 2}`}
              >
                <Trash2 size={12} aria-hidden="true" />
                <span>Elimina pagina</span>
              </button>
            </div>

            <header className="cv-header extra-header">
              <div className="cv-header-main">
                <h2 className="extra-page-title editable" {...editableProps}>
                  {page.title}
                </h2>
                <p className="cv-subtitle editable" {...editableProps}>
                  {INITIAL_IDENTITY.fullName} — Allegato al Curriculum Vitae
                </p>
              </div>
            </header>

            <div className="cv-section extra-page-body">
              <h3 className="section-title editable" {...editableProps}>
                Dettagli aggiuntivi / Progetti selezionati
              </h3>
              <EditableHtmlBlock initialHtml={page.bodyHtml} editMode={editMode} />
            </div>

            <footer className="cl-footer-contacts">
              <span className="editable" {...editableProps}>
                {INITIAL_IDENTITY.fullName}
              </span>
              <span className="editable" {...editableProps}>
                {INITIAL_IDENTITY.email}
              </span>
              <span className="editable" {...editableProps}>
                {INITIAL_IDENTITY.phone}
              </span>
            </footer>
          </section>
        ))}

        {/* =====================================================================
            COVER LETTER (Default OFF; si attiva se popolata o via selettore)
            ===================================================================== */}
        <section
          id="cl-sheet"
          ref={clSheetRef}
          className="sheet"
          hidden={!clOn}
          aria-hidden={!clOn}
          aria-label="Lettera di Presentazione"
        >
          <header className="cv-header">
            <div className="cv-header-main">
              <h2 className="cv-name editable" {...editableProps}>
                {INITIAL_IDENTITY.fullName}
              </h2>
              <p id="cl-doc-label" className="cv-subtitle editable" {...editableProps}>
                {INITIAL_COVER_LETTER.docLabel}
              </p>
              <div className="cv-contacts">
                <span className="editable" {...editableProps}>
                  <strong>Tel:</strong> {INITIAL_IDENTITY.phone}
                </span>
                <span className="editable" {...editableProps}>
                  <strong>Email:</strong> {INITIAL_IDENTITY.email}
                </span>
                <span className="editable" {...editableProps}>
                  <strong>Residenza:</strong> {INITIAL_IDENTITY.city}
                </span>
                <span className="editable" {...editableProps}>
                  <strong>LinkedIn:</strong> {INITIAL_IDENTITY.linkedinLabel}
                </span>
              </div>
            </div>
            <div
              className={`cv-photo-wrap ${photoDragOver ? 'is-dragover' : ''}`}
              onDragOver={(e) => {
                e.preventDefault();
                setPhotoDragOver(true);
              }}
              onDragLeave={() => setPhotoDragOver(false)}
              onDrop={handlePhotoDrop}
            >
              <img className="cv-photo" src={photoSrc} alt="Foto profilo" />
            </div>
          </header>

          <div className="cl-meta">
            <div>
              <strong>Data:</strong>{' '}
              <span id="cl-date" className="editable" {...editableProps}>
                {INITIAL_COVER_LETTER.date}
              </span>
            </div>
            <div>
              <strong>A:</strong>{' '}
              <span id="cl-recipient" className="editable" {...editableProps}>
                {INITIAL_COVER_LETTER.recipient}
              </span>
            </div>
            <div>
              <strong>Oggetto:</strong>{' '}
              <span id="cl-subject" className="editable" {...editableProps}>
                {INITIAL_COVER_LETTER.subject}
              </span>
            </div>
          </div>

          <p id="cl-salutation" className="cl-salutation editable" {...editableProps}>
            {INITIAL_COVER_LETTER.salutation}
          </p>

          <div
            id="cl-body"
            ref={clBodyRef}
            className="cl-body editable"
            {...editableProps}
            onInput={() => {
              const txt = clBodyRef.current?.textContent?.trim() ?? '';
              if (txt.length > 0 && !clOn) {
                setClOn(true);
              }
            }}
          />

          <div className="cl-closing">
            <p id="cl-signoff" className="editable" {...editableProps}>
              {INITIAL_COVER_LETTER.signoff}
            </p>
            <div className="cl-signature editable" {...editableProps}>
              {INITIAL_IDENTITY.fullName}
            </div>
          </div>

          <footer className="cl-footer-contacts">
            <span className="editable" {...editableProps}>
              {INITIAL_IDENTITY.city} — Patente {INITIAL_IDENTITY.license}
            </span>
            <span className="editable" {...editableProps}>
              {INITIAL_IDENTITY.phone}
            </span>
            <span className="editable" {...editableProps}>
              {INITIAL_IDENTITY.email}
            </span>
            <span className="editable" {...editableProps}>
              {INITIAL_IDENTITY.portfolioLabel}
            </span>
          </footer>
        </section>
      </div>

      {/* Footer informativo minimale (nascosto in stampa) */}
      <footer className="site-footer no-print">
        <p>
          <strong>CV Studio ATS</strong> — Strumento dimostrativo 100% client-side. Tutti i dati
          esposti sono fittizi. Elaborazione locale nel browser, nessun tracciamento, nessun
          invio dati a server esterni.
        </p>
        <div className="site-footer-links">
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => setPrivacyModalOpen(true)}
          >
            Privacy &amp; Trasparenza
          </button>
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => setInfoModalOpen(true)}
          >
            Info e limiti demo
          </button>
        </div>
      </footer>

      {/* Menu laterale hamburger per tutte le funzioni secondarie */}
      <SideMenuDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        colorMode={colorMode}
        onColorModeChange={setColorMode}
        onOpenPaletteModal={() => setPaletteModalOpen(true)}
        photoOn={photoOn}
        onPhotoOnChange={setPhotoOn}
        photoSize={photoSize}
        onPhotoSizeChange={setPhotoSize}
        photoShape={photoShape}
        onPhotoShapeChange={setPhotoShape}
        onTriggerPhotoUpload={() => photoInputRef.current?.click()}
        gdpr={gdpr}
        onGdprChange={setGdpr}
        onDownloadHtml={handleDownloadHtml}
        onPrint={handlePrint}
        onOpenShareModal={() => setShareModalOpen(true)}
        onOpenPrivacyModal={() => setPrivacyModalOpen(true)}
        onOpenInfoModal={() => setInfoModalOpen(true)}
      />

      {/* Finestre dedicate per ogni funzione */}
      <PaletteModal
        open={paletteModalOpen}
        accentHex={accentHex}
        colorMode={colorMode}
        onColorModeChange={setColorMode}
        onChangeColor={(hex) => {
          setAccentHex(hex);
          if (colorMode === 'bw') setColorMode('color');
        }}
        onResetColor={() => {
          setAccentHex(DEFAULT_ACCENT_HEX);
          setColorMode('color');
        }}
        onClose={() => setPaletteModalOpen(false)}
      />

      <DataInputModal
        open={dataInputModalOpen}
        cvText={cvInputText}
        jobText={jobInputText}
        onCvTextChange={setCvInputText}
        onJobTextChange={setJobInputText}
        onOpenAiModal={() => setAiModalOpen(true)}
        onClose={() => setDataInputModalOpen(false)}
      />

      <AIModal
        open={aiModalOpen}
        cvText={cvInputText}
        jobText={jobInputText}
        onOpenDataInput={() => setDataInputModalOpen(true)}
        onClose={() => setAiModalOpen(false)}
      />

      <PrivacyModal
        open={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
      />

      <AtsTipsModal
        open={atsTipsModalOpen}
        fillStatus={fillStatus}
        extraPagesCount={extraPages.length}
        clOn={clOn}
        onClose={() => setAtsTipsModalOpen(false)}
      />

      <InfoModal
        open={infoModalOpen}
        dontShowAgainInitial={hideInfoOnStart}
        onClose={handleCloseInfoModal}
      />

      <CloudShareModal
        open={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        onDownloadFirst={handleDownloadHtml}
      />
    </div>
  );
}
