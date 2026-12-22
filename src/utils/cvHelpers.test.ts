import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAiPrompt,
  classifyUploadedFile,
  computeFillStatus,
  deriveAccentPalette,
  generateStandaloneHtml,
  getFillReasonTooltip,
  hexToRgb,
  PDF_WORD_LOCAL_MESSAGE,
  rgbToHex,
  sanitizeFilename,
} from './cvHelpers';

test('getFillReasonTooltip explains green, amber, red, and multipage states clearly', () => {
  assert.match(getFillReasonTooltip(computeFillStatus(760, 1000)), /Verde \(76%\)/);
  assert.match(getFillReasonTooltip(computeFillStatus(980, 1000)), /Giallo \(98%\)/);
  assert.match(getFillReasonTooltip(computeFillStatus(1080, 1000)), /Rosso \(108%\)/);
  assert.match(getFillReasonTooltip(computeFillStatus(760, 1000), 1), /2 pagine attive/);
});

test('hexToRgb and rgbToHex handle valid and invalid inputs', () => {
  assert.deepEqual(hexToRgb('#3157D5'), { r: 49, g: 87, b: 213 });
  assert.deepEqual(hexToRgb('151925'), { r: 21, g: 25, b: 37 });
  assert.equal(hexToRgb('#123'), null);
  assert.equal(hexToRgb('not-a-color'), null);
  assert.equal(rgbToHex(49, 87, 213), '#3157D5');
  assert.equal(rgbToHex(300, -10, 128), '#FF0080');
});

test('deriveAccentPalette computes cohesive light/dark accents and falls back safely', () => {
  const cobalt = deriveAccentPalette('#3157D5');
  assert.equal(cobalt.accent, '#3157D5');
  assert.match(cobalt.accentSoft, /^#[0-9A-F]{6}$/);
  assert.match(cobalt.accentDark, /^#[0-9A-F]{6}$/);
  assert.notEqual(cobalt.accentSoft, cobalt.accent);
  assert.notEqual(cobalt.accentDark, cobalt.accent);

  const fallback = deriveAccentPalette('invalid');
  assert.equal(fallback.accent, '#3157D5');
});

test('computeFillStatus classifies OK, warn, and overflow thresholds accurately', () => {
  const ok = computeFillStatus(850, 1000);
  assert.equal(ok.pct, 85);
  assert.equal(ok.level, 'ok');
  assert.equal(ok.shouldShowAtsWarning, false);

  const warn = computeFillStatus(970, 1000);
  assert.equal(warn.pct, 97);
  assert.equal(warn.level, 'warn');
  assert.equal(warn.shouldShowAtsWarning, false);

  const over = computeFillStatus(1050, 1000);
  assert.equal(over.pct, 105);
  assert.equal(over.level, 'over');
  assert.equal(over.shouldShowAtsWarning, true);

  const empty = computeFillStatus(0, 0);
  assert.equal(empty.label, 'A4: --%');
});

test('classifyUploadedFile accepts txt/md and explains pdf/word local limit clearly', () => {
  assert.equal(classifyUploadedFile('cv.txt').status, 'readable');
  assert.equal(classifyUploadedFile('profilo.MD').status, 'readable');

  const pdf = classifyUploadedFile('curriculum.pdf');
  assert.equal(pdf.status, 'pdf-or-word');
  assert.equal(pdf.message, PDF_WORD_LOCAL_MESSAGE);

  const docx = classifyUploadedFile('curriculum.docx');
  assert.equal(docx.status, 'pdf-or-word');
  assert.equal(docx.message, PDF_WORD_LOCAL_MESSAGE);

  assert.equal(classifyUploadedFile('image.png').status, 'unsupported');
});

test('buildAiPrompt includes optional inputs and 1-page ATS rules', () => {
  const withBoth = buildAiPrompt('Esperienza amministrazione 3 anni', 'Cerchiamo addetto back office Excel');
  assert.match(withBoth, /UNA SOLA PAGINA A4/);
  assert.match(withBoth, /Esperienza amministrazione 3 anni/);
  assert.match(withBoth, /Cerchiamo addetto back office Excel/);

  const cvOnly = buildAiPrompt('Esperienza supporto clienti', '');
  assert.match(cvOnly, /Nessun annuncio inserito/);
  assert.match(cvOnly, /Esperienza supporto clienti/);

  const empty = buildAiPrompt('', '');
  assert.match(empty, /\[Incolla qui il tuo CV attuale/);
});

test('sanitizeFilename strips unsafe characters cleanly', () => {
  assert.equal(sanitizeFilename('CV Marco Rossi / 2026!'), 'CV_Marco_Rossi_2026');
  assert.equal(sanitizeFilename('   '), 'CV_Marco_Rossi');
});

test('generateStandaloneHtml outputs self-contained markup with chosen accent and states', () => {
  const html = generateStandaloneHtml({
    title: 'CV_Marco_Rossi_Test',
    lang: 'it',
    mode: 'color',
    photoOn: true,
    photoSize: '38',
    photoShape: 'round',
    gdpr: 'it',
    clOn: false,
    accentHex: '#1F6B4E',
    cvSheetHtml: '<h1>Marco Rossi</h1>',
    clSheetHtml: '<p>Lettera</p>',
    extraPagesHtml: ['<h2>Pagina Extra</h2>'],
  });
  assert.match(html, /<!DOCTYPE html>/);
  assert.match(html, /#1F6B4E/);
  assert.match(html, /data-cl="off"/);
  assert.match(html, /data-photo-size="38"/);
  assert.match(html, /Pagina Extra/);
  assert.doesNotMatch(html, /data-edit="on"/);
  assert.doesNotMatch(html, /fonts\.googleapis\.com|fonts\.gstatic\.com/);
});
