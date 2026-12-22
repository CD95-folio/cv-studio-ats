export interface AccentPalette {
  accent: string;
  accentDark: string;
  accentSoft: string;
  accentTint: string;
  accentFocusBg: string;
}

export interface FillStatus {
  pct: number;
  level: 'ok' | 'warn' | 'over';
  label: string;
  shouldShowAtsWarning: boolean;
}

export interface FileClassification {
  status: 'readable' | 'pdf-or-word' | 'unsupported';
  message?: string;
}

export interface ExportDocumentInput {
  title: string;
  lang: string;
  mode: 'color' | 'bw';
  photoOn: boolean;
  photoSize: '32' | '38' | '42';
  photoShape: 'round' | 'rounded';
  gdpr: 'it' | 'en' | 'off';
  clOn: boolean;
  accentHex: string;
  cvSheetHtml: string;
  clSheetHtml: string;
  extraPagesHtml: string[];
}

export const ATS_SINGLE_PAGE_WARNING =
  "Attenzione: i recruiter e i software ATS preferiscono la pagina singola. Suggerimento: usa le parole chiave dell'annuncio e sii sintetico e conciso per restare in un solo foglio.";

export const PDF_WORD_LOCAL_MESSAGE =
  'Questa demo legge file .txt/.md in locale senza server: copia e incolla qui il testo dal tuo PDF o Word.';

export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const cleaned = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return null;
  }
  return {
    r: parseInt(cleaned.slice(0, 2), 16),
    g: parseInt(cleaned.slice(2, 4), 16),
    b: parseInt(cleaned.slice(4, 6), 16),
  };
}

export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  const toHex = (n: number) => clamp(n).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

function mixRgb(
  a: { r: number; g: number; b: number },
  b: { r: number; g: number; b: number },
  weightB: number
): { r: number; g: number; b: number } {
  const w = Math.max(0, Math.min(1, weightB));
  return {
    r: a.r * (1 - w) + b.r * w,
    g: a.g * (1 - w) + b.g * w,
    b: a.b * (1 - w) + b.b * w,
  };
}

/**
 * Derives harmonious UI & print divider tokens from any chosen accent hex.
 * Keeps neutral black/night ink untouched so body readability never degrades.
 */
export function deriveAccentPalette(hex: string): AccentPalette {
  const fallback = { r: 49, g: 87, b: 213 }; // #3157D5
  const base = hexToRgb(hex) ?? fallback;
  const white = { r: 255, g: 255, b: 255 };
  const night = { r: 21, g: 25, b: 37 };

  const soft = mixRgb(base, white, 0.72);
  const tint = mixRgb(base, white, 0.9);
  const focusBg = mixRgb(base, white, 0.94);
  const dark = mixRgb(base, night, 0.24);

  return {
    accent: rgbToHex(base.r, base.g, base.b),
    accentDark: rgbToHex(dark.r, dark.g, dark.b),
    accentSoft: rgbToHex(soft.r, soft.g, soft.b),
    accentTint: rgbToHex(tint.r, tint.g, tint.b),
    accentFocusBg: rgbToHex(focusBg.r, focusBg.g, focusBg.b),
  };
}

export function computeFillStatus(sheetHeightPx: number, a4HeightPx: number): FillStatus {
  if (!Number.isFinite(sheetHeightPx) || !Number.isFinite(a4HeightPx) || a4HeightPx <= 0) {
    return { pct: 0, level: 'ok', label: 'A4: --%', shouldShowAtsWarning: false };
  }
  const pct = Math.max(0, Math.round((sheetHeightPx / a4HeightPx) * 100));
  if (pct > 100) {
    return {
      pct,
      level: 'over',
      label: `A4: ${pct}% — Sfora`,
      shouldShowAtsWarning: true,
    };
  }
  if (pct >= 96) {
    return {
      pct,
      level: 'warn',
      label: `A4: ${pct}% — Quasi pieno`,
      shouldShowAtsWarning: false,
    };
  }
  return {
    pct,
    level: 'ok',
    label: `A4: ${pct}% — OK`,
    shouldShowAtsWarning: false,
  };
}

export function getFillReasonTooltip(fill: FillStatus, extraPagesCount = 0): string {
  if (extraPagesCount > 0) {
    return `Hai ${extraPagesCount + 1} pagine attive (${fill.pct}% sulla prima). I recruiter e gli ATS preferiscono una sola pagina: clicca per i consigli.`;
  }
  if (fill.level === 'over') {
    return `Rosso (${fill.pct}%): il contenuto supera 1 pagina A4 e può creare tagli o pagine extra. Clicca per i consigli di sintesi.`;
  }
  if (fill.level === 'warn') {
    return `Giallo (${fill.pct}%): pagina A4 quasi piena, resta poco margine di sicurezza. Clicca per ottimizzare lunghezza e respiro.`;
  }
  return `Verde (${fill.pct}%): lunghezza equilibrata su singola pagina A4. Clicca per tutti i consigli ATS.`;
}

export function classifyUploadedFile(fileName: string): FileClassification {
  const lower = fileName.trim().toLowerCase();
  if (lower.endsWith('.txt') || lower.endsWith('.md')) {
    return { status: 'readable' };
  }
  if (lower.endsWith('.pdf') || lower.endsWith('.doc') || lower.endsWith('.docx')) {
    return {
      status: 'pdf-or-word',
      message: PDF_WORD_LOCAL_MESSAGE,
    };
  }
  return {
    status: 'unsupported',
    message:
      'Formato non supportato in questa demo locale. Usa un file .txt o .md oppure incolla direttamente il testo.',
  };
}

export function buildAiPrompt(cvText: string, jobText: string): string {
  const cleanCv = cvText.trim();
  const cleanJob = jobText.trim();

  const lines: string[] = [
    'Agisci come un esperto di selezione del personale e riscrittura CV ATS-friendly in italiano.',
    '',
    'OBIETTIVO:',
    'Riscrivi e sintetizza i contenuti del CV qui sotto per adattarli in modo realistico e onesto alla posizione target, mantenendo il risultato entro UNA SOLA PAGINA A4.',
    '',
    'REGOLE VINCOLANTI:',
    '- Non inventare esperienze, titoli, certificazioni, date o competenze non presenti nei dati di partenza.',
    '- Colonna singola lineare, nessuna barra grafica di livello, nessuna emoji, nessuna parola spezzata.',
    '- Usa frasi brevi e concrete (massimo 2-3 punti per esperienza recente; 1 riga per esperienze datate).',
    '- Evidenzia risultati misurabili o attività operative verificabili.',
    '- Inserisci in modo naturale le parole chiave pertinenti dell’annuncio (solo se coerenti con il profilo reale).',
    '- Restituisci output strutturato nelle sezioni: Sottotitolo, Profilo Professionale (max 3 righe), Esperienze, Istruzione e Formazione, Certificazioni, Competenze (8-12 parole chiave separate da punto).',
  ];

  if (cleanJob.length > 0) {
    lines.push(
      '',
      'ANNUNCIO / PROPOSTA DI LAVORO (linea guida):',
      '---',
      cleanJob,
      '---'
    );
  } else {
    lines.push(
      '',
      'NOTA ANNUNCIO: Nessun annuncio inserito. Ottimizza il CV in modo chiaro, sintetico e versatile su 1 pagina A4.'
    );
  }

  if (cleanCv.length > 0) {
    lines.push(
      '',
      'DATI DEL CV ATTUALE / PROFILO:',
      '---',
      cleanCv,
      '---'
    );
  } else {
    lines.push(
      '',
      'DATI DEL CV ATTUALE / PROFILO: [Incolla qui il tuo CV attuale, le tue esperienze, formazione e competenze]'
    );
  }

  return lines.join('\n');
}

export function sanitizeFilename(raw: string, fallback = 'CV_Marco_Rossi'): string {
  const cleaned = raw
    .trim()
    .replace(/[^a-zA-Z0-9À-ÿ_-]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return cleaned.length > 0 ? cleaned.slice(0, 80) : fallback;
}

export function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function generateStandaloneHtml(input: ExportDocumentInput): string {
  const palette = deriveAccentPalette(input.accentHex);
  const safeTitle = escapeHtmlAttr(input.title || 'CV_ATS_Export');

  const extraPagesMarkup = input.extraPagesHtml
    .map(
      (pageHtml, idx) =>
        `  <section class="sheet extra-sheet" aria-label="Pagina aggiuntiva ${idx + 2}">\n${pageHtml}\n  </section>`
    )
    .join('\n\n');

  return `<!DOCTYPE html>
<html lang="${escapeHtmlAttr(input.lang)}"
      data-mode="${input.mode}"
      data-photo="${input.photoOn ? 'on' : 'off'}"
      data-photo-size="${input.photoSize}"
      data-photo-shape="${input.photoShape}"
      data-gdpr="${input.gdpr}"
      data-cl="${input.clOn ? 'on' : 'off'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${safeTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-canvas: #E9E7E4;
      --paper: #FFFFFF;
      --night: #151925;
      --accent: ${palette.accent};
      --accent-soft: ${palette.accentSoft};
      --ink-muted: #3A4256;
      --ink-subtle: #555D70;
      --font-main: 'Archivo', system-ui, -apple-system, 'Segoe UI', sans-serif;
      --photo-size: ${input.photoSize}mm;
    }
    html[data-mode="bw"] {
      --night: #000000;
      --accent: #000000;
      --accent-soft: #555555;
      --ink-muted: #1A1A1A;
      --ink-subtle: #333333;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; hyphens: none; -webkit-hyphens: none; }
    body {
      font-family: var(--font-main);
      background: var(--bg-canvas);
      color: var(--night);
      font-variant-numeric: tabular-nums;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
      padding: 20px 0 36px;
    }
    .sheet {
      width: 210mm;
      min-height: 296mm;
      background: var(--paper);
      margin: 0 auto 20px;
      padding: 9mm 12mm 8mm;
      box-shadow: 0 4px 22px rgba(21, 25, 37, 0.14);
      display: flex;
      flex-direction: column;
    }
    .cv-header {
      display: flex; align-items: center; justify-content: space-between; gap: 16px;
      border-bottom: 2px solid var(--accent); padding-bottom: 8px; margin-bottom: 9px;
    }
    .cv-header-main { flex: 1; min-width: 0; }
    .cv-name { font-size: 25pt; font-weight: 700; color: var(--night); line-height: 1.06; letter-spacing: -0.02em; margin-bottom: 4px; }
    .cv-subtitle { font-size: 10.2pt; font-weight: 600; color: var(--accent); line-height: 1.24; margin-bottom: 7px; }
    .cv-contacts { display: flex; flex-wrap: wrap; gap: 2.5px 12px; font-size: 8.6pt; color: var(--ink-subtle); line-height: 1.38; }
    .cv-contacts strong { color: var(--night); font-weight: 600; }
    .cv-contacts a { color: var(--accent); text-decoration: none; }
    .cv-photo-wrap { width: var(--photo-size); height: var(--photo-size); flex-shrink: 0; overflow: hidden; border: 1.5px solid var(--accent-soft); background: #E9E7E4; }
    html[data-photo-shape="round"] .cv-photo-wrap { border-radius: 50%; }
    html[data-photo-shape="rounded"] .cv-photo-wrap { border-radius: 8px; }
    html[data-photo="off"] .cv-photo-wrap { display: none; }
    .cv-photo { width: 100%; height: 100%; object-fit: cover; object-position: top center; display: block; }
    .cv-section { margin-bottom: 8px; }
    .section-title { font-size: 9.8pt; font-weight: 700; color: var(--accent); text-transform: uppercase; letter-spacing: 0.06em; border-bottom: 1px solid var(--accent-soft); padding-bottom: 2px; margin-bottom: 5px; }
    .profile-text { font-size: 9pt; line-height: 1.38; color: var(--night); }
    .entry { margin-bottom: 6px; }
    .entry:last-child { margin-bottom: 0; }
    .entry-row { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
    .entry-title { font-size: 9.2pt; font-weight: 700; color: var(--night); line-height: 1.24; }
    .entry-meta { font-size: 8.6pt; color: var(--ink-muted); font-weight: 500; }
    .entry-date { font-size: 8.3pt; font-weight: 600; color: var(--ink-subtle); white-space: nowrap; flex-shrink: 0; }
    .entry-bullets { padding-left: 15px; margin-top: 2px; font-size: 8.75pt; line-height: 1.34; color: var(--night); }
    .entry-bullets li { margin-bottom: 1.5px; }
    .entry-compact { font-size: 8.6pt; line-height: 1.3; color: var(--ink-muted); margin-top: 1.5px; }
    .inline-list { font-size: 8.75pt; line-height: 1.38; color: var(--night); }
    .cert-grid { list-style: none; padding: 0; font-size: 8.6pt; line-height: 1.34; }
    .cert-grid li { margin-bottom: 1.5px; }
    .cv-footer { margin-top: auto; padding-top: 6px; border-top: 0.8px solid var(--accent-soft); font-size: 7.3pt; line-height: 1.3; color: var(--ink-subtle); }
    html[data-gdpr="off"] .cv-footer { display: none; }
    html[data-cl="off"] #cl-sheet { display: none; }
    .cl-meta { margin: 14px 0 20px; padding: 10px 14px; border-left: 3px solid var(--accent); font-size: 9.6pt; line-height: 1.55; }
    .cl-meta strong { display: inline-block; min-width: 78px; color: var(--accent); }
    .cl-salutation { font-size: 10.4pt; font-weight: 600; margin-bottom: 14px; }
    .cl-body { font-size: 10.2pt; line-height: 1.62; min-height: 95mm; }
    .cl-body p { margin-bottom: 12px; }
    .cl-closing { margin-top: 24px; font-size: 10.4pt; }
    .cl-signature { margin-top: 8px; font-size: 15pt; font-weight: 700; color: var(--accent); }
    .cl-footer-contacts { margin-top: auto; padding-top: 8px; border-top: 1px solid var(--accent-soft); display: flex; flex-wrap: wrap; gap: 2px 14px; font-size: 8.4pt; color: var(--ink-subtle); }
    .no-print { display: none !important; }
    @page { size: A4 portrait; margin: 0; }
    @media print {
      body { background: #FFFFFF !important; padding: 0 !important; }
      .sheet { margin: 0 !important; box-shadow: none !important; page-break-after: always; break-after: page; }
      .sheet:last-of-type { page-break-after: auto; break-after: auto; }
    }
  </style>
</head>
<body>
  <main id="cv-sheet" class="sheet" aria-label="Curriculum Vitae">
${input.cvSheetHtml}
  </main>

${extraPagesMarkup}

  <section id="cl-sheet" class="sheet" aria-label="Lettera di Presentazione">
${input.clSheetHtml}
  </section>
</body>
</html>
`;
}
