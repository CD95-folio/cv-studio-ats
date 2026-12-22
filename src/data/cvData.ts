export type MatrixKey = 'admin' | 'support' | 'tech';
export type GdprMode = 'it' | 'en' | 'off';
export type ColorMode = 'color' | 'bw';
export type PhotoSize = '32' | '38' | '42';
export type PhotoShape = 'round' | 'rounded';

export interface MatrixContent {
  key: MatrixKey;
  label: string;
  filename: string;
  subtitle: string;
  profile: string;
  experienceHtml: string;
  educationHtml: string;
  certsHtml: string;
  skillsHtml: string;
}

export interface PalettePreset {
  id: string;
  name: string;
  hex: string;
}

export interface CloudTarget {
  id: string;
  name: string;
  description: string;
  url: string;
}

export const DEFAULT_ACCENT_HEX = '#3157D5';

export const PALETTE_PRESETS: PalettePreset[] = [
  { id: 'cobalt', name: 'Cobalto (Default)', hex: '#3157D5' },
  { id: 'forest', name: 'Verde Bosco', hex: '#1F6B4E' },
  { id: 'slate', name: 'Grafite Blu', hex: '#2C4C6B' },
  { id: 'burgundy', name: 'Bordeaux Sobrio', hex: '#8C2F39' },
  { id: 'amber', name: 'Ocra Scuro', hex: '#9A5B13' },
  { id: 'indigo', name: 'Indaco Notte', hex: '#4F3B9E' },
];

export const CLOUD_TARGETS: CloudTarget[] = [
  {
    id: 'drive',
    name: 'Google Drive',
    description: 'Apri il tuo spazio Google Drive in una nuova scheda.',
    url: 'https://drive.google.com',
  },
  {
    id: 'onedrive',
    name: 'Microsoft OneDrive',
    description: 'Apri il tuo spazio OneDrive in una nuova scheda.',
    url: 'https://onedrive.live.com',
  },
  {
    id: 'dropbox',
    name: 'Dropbox',
    description: 'Apri il tuo spazio Dropbox in una nuova scheda.',
    url: 'https://www.dropbox.com/home',
  },
];

export const DEFAULT_AVATAR_SVG =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" role="img" aria-label="Avatar neutro">
      <rect width="240" height="240" fill="#E9E7E4"/>
      <circle cx="120" cy="92" r="42" fill="#A69D93"/>
      <path d="M40 238c4-46 36-74 80-74s76 28 80 74" fill="#A69D93"/>
      <circle cx="120" cy="92" r="39" fill="#B6AEA5" opacity="0.35"/>
      <path d="M90 166l30 26 30-26" fill="none" stroke="#E9E7E4" stroke-width="6" stroke-linejoin="round"/>
    </svg>`
  );

export const GDPR_TEXTS: Record<GdprMode, string> = {
  it: 'Autorizzo il trattamento dei miei dati personali ai sensi del D. Lgs. 196/2003, coordinato con il D. Lgs. 101/2018, e del Regolamento UE 2016/679 (GDPR).',
  en: 'I hereby authorize the processing of my personal data contained in this CV for recruitment and selection purposes in accordance with the GDPR (EU Regulation 2016/679).',
  off: '',
};

export const AUTHOR_PORTFOLIO_URL = 'https://cd95-folio.github.io/';
export const AUTHOR_PORTFOLIO_LABEL = 'cd95-folio.github.io';

export const INITIAL_IDENTITY = {
  fullName: 'Marco Rossi',
  phone: '(+39) 000 0000000',
  email: 'marco.rossi@esempio.it',
  city: 'Milano (MI)',
  license: 'B (Automunito)',
  linkedinLabel: 'linkedin.com/in/marco-rossi-esempio',
  linkedinUrl: 'https://www.linkedin.com/in/marco-rossi-esempio',
  portfolioLabel: 'marco-rossi-esempio.github.io',
  portfolioUrl: 'https://marco-rossi-esempio.github.io',
  languagesHtml:
    '<strong>Italiano:</strong> Madrelingua &nbsp;|&nbsp; <strong>Inglese:</strong> B2 (Professionale) &nbsp;|&nbsp; <strong>Spagnolo:</strong> A2 (Base)',
};

export const MATRICES: Record<MatrixKey, MatrixContent> = {
  admin: {
    key: 'admin',
    label: 'Amministrativa / Back Office',
    filename: 'CV_Marco_Rossi_Amministrazione',
    subtitle: 'Impiegato Amministrativo e Back Office | Gestione Contabile, Excel e Archivi Digitali',
    profile:
      'Profilo amministrativo con solida esperienza nella gestione documentale, fatturazione attiva e passiva e supporto alla contabilità generale. Preciso nel rispetto di procedure e scadenze, utilizza con sicurezza Excel e gestionali ERP in contesti di back office strutturati e team multidisciplinari.',
    experienceHtml: `
      <div class="entry">
        <div class="entry-row">
          <div class="entry-title">Addetto Amministrativo e Back Office <span class="entry-meta">| Alfa Servizi S.r.l., Milano</span></div>
          <div class="entry-date">Mar 2022 – Presente</div>
        </div>
        <ul class="entry-bullets">
          <li>Registrazione fatture attive e passive, riconciliazione bancaria settimanale e monitoraggio scadenziari clienti e fornitori.</li>
          <li>Gestione anagrafiche su gestionale ERP aziendale e preparazione report mensili in Microsoft Excel (tabelle pivot e controlli).</li>
          <li>Archiviazione digitale conforme alle procedure interne e interfaccia quotidiana con studio commercialista esterno.</li>
        </ul>
      </div>
      <div class="entry">
        <div class="entry-row">
          <div class="entry-title">Impiegato Data Entry e Supporto Operativo <span class="entry-meta">| Beta Logistica S.p.A., Monza</span></div>
          <div class="entry-date">Gen 2020 – Feb 2022</div>
        </div>
        <ul class="entry-bullets">
          <li>Inserimento e verifica ordini, documenti di trasporto e note di credito secondo SLA giornalieri.</li>
          <li>Digitalizzazione archivi storici e riduzione del 20% delle anomalie anagrafiche tramite checklist di controllo.</li>
        </ul>
      </div>
      <div class="entry">
        <div class="entry-row">
          <div class="entry-title">Tirocinio Area Contabile <span class="entry-meta">| Studio Associato Verde, Como</span></div>
          <div class="entry-date">Set 2018 – Giu 2019</div>
        </div>
        <div class="entry-compact">Prima nota cassa e banca, protocollazione corrispondenza e supporto alla preparazione di prospetti fiscali periodici.</div>
      </div>
    `,
    educationHtml: `
      <div class="entry">
        <div class="entry-row">
          <div class="entry-title">Corso di Contabilità Avanzata e Gestionale ERP (180 ore) <span class="entry-meta">| Centro Formazione Nord</span></div>
          <div class="entry-date">Ott 2021 – Gen 2022</div>
        </div>
        <div class="entry-compact">Ciclo attivo e passivo, centri di costo, bilanci intermedi e reportistica operativa su fogli di calcolo.</div>
      </div>
      <div class="entry">
        <div class="entry-row">
          <div class="entry-title">Diploma Tecnico Economico — Amministrazione, Finanza e Marketing <span class="entry-meta">| Istituto Tecnico Esempio, Milano</span></div>
          <div class="entry-date">2013 – 2018</div>
        </div>
        <div class="entry-compact">Economia aziendale, diritto commerciale, ragioneria generale e informatica gestionale.</div>
      </div>
    `,
    certsHtml: `
      <li><strong>Competenze Digitali Avanzate (Livello Standard)</strong> — Ente Certificatore Esempio (2023)</li>
      <li><strong>Sicurezza Generale Lavoratori (4 ore)</strong> — Scuola Sicurezza Lavoro (2022, ID DEMO-2022-001)</li>
      <li><strong>Certificazione Inglese B2</strong> — Istituto Linguistico Esempio (2020)</li>
    `,
    skillsHtml:
      'Contabilità generale &bull; Ciclo attivo e passivo &bull; Riconciliazione bancaria &bull; Gestionale ERP &bull; Microsoft Excel (Tabelle pivot, CERCA.VERT) &bull; Back office &bull; Gestione scadenze e archivi &bull; Data entry &bull; Reportistica mensile &bull; Fatturazione elettronica',
  },

  support: {
    key: 'support',
    label: 'Supporto Clienti / Operations',
    filename: 'CV_Marco_Rossi_Supporto_Clienti',
    subtitle: 'Specialista Supporto Clienti e Operations | CRM, Gestione Ticket, KPI e Qualità',
    profile:
      'Specialista nell’assistenza clienti multicanale con esperienza nella gestione di ticket complessi, monitoraggio KPI di servizio e coordinamento operativo. Orientato alla risoluzione chiara ed empatica delle richieste, combina padronanza di piattaforme CRM con attitudine analitica e lavoro in lingua inglese.',
    experienceHtml: `
      <div class="entry">
        <div class="entry-row">
          <div class="entry-title">Specialista Supporto Clienti Senior <span class="entry-meta">| Gamma Cloud S.r.l., Milano / Remoto</span></div>
          <div class="entry-date">Apr 2022 – Presente</div>
        </div>
        <ul class="entry-bullets">
          <li>Gestione coda di richieste via email, chat e telefono per clienti business italiani ed europei in lingua inglese (B2).</li>
          <li>Analisi settimanale dei ticket ricorrenti e aggiornamento knowledge base interna con riduzione del 18% dei tempi medi di risposta.</li>
          <li>Affiancamento nuovi colleghi sulle procedure di escalation e rispetto degli indicatori CSAT e SLA.</li>
        </ul>
      </div>
      <div class="entry">
        <div class="entry-row">
          <div class="entry-title">Addetto Assistenza e Front Office <span class="entry-meta">| Delta Retail Group, Milano</span></div>
          <div class="entry-date">Mag 2019 – Mar 2022</div>
        </div>
        <ul class="entry-bullets">
          <li>Assistenza post-vendita, gestione resi e reclami con tracciamento completo su CRM aziendale.</li>
          <li>Preparazione riepiloghi settimanali sulle segnalazioni di prodotto per il team operativo.</li>
        </ul>
      </div>
      <div class="entry">
        <div class="entry-row">
          <div class="entry-title">Collaboratore Accoglienza Eventi <span class="entry-meta">| Agenzia Esempio, Bergamo</span></div>
          <div class="entry-date">Giu 2018 – Apr 2019</div>
        </div>
        <div class="entry-compact">Accoglienza pubblico, gestione iscrizioni digitali e supporto informativo in sede.</div>
      </div>
    `,
    educationHtml: `
      <div class="entry">
        <div class="entry-row">
          <div class="entry-title">Corso Customer Operations e CRM Analytics (120 ore) <span class="entry-meta">| Accademia Digitale Esempio</span></div>
          <div class="entry-date">Feb – Apr 2022</div>
        </div>
        <div class="entry-compact">Gestione pipeline di assistenza, KPI di soddisfazione cliente, scrittura chiara e basi di automazione flussi.</div>
      </div>
      <div class="entry">
        <div class="entry-row">
          <div class="entry-title">Diploma Tecnico Economico <span class="entry-meta">| Istituto Tecnico Esempio, Milano</span></div>
          <div class="entry-date">2013 – 2018</div>
        </div>
      </div>
    `,
    certsHtml: `
      <li><strong>Certificazione Inglese B2</strong> — Istituto Linguistico Esempio (2020)</li>
      <li><strong>Competenze Digitali Avanzate (Livello Standard)</strong> — Ente Certificatore Esempio (2023)</li>
      <li><strong>Sicurezza Generale Lavoratori (4 ore)</strong> — Scuola Sicurezza Lavoro (2022, ID DEMO-2022-001)</li>
    `,
    skillsHtml:
      'Assistenza clienti multicanale &bull; CRM e ticketing &bull; Analisi KPI e CSAT &bull; Gestione SLA ed escalation &bull; Scrittura knowledge base &bull; Gestione reclami &bull; Microsoft Excel &bull; Onboarding colleghi &bull; Comunicazione scritta e orale &bull; Lingua inglese (B2)',
  },

  tech: {
    key: 'tech',
    label: 'Tecnica / Supporto IT',
    filename: 'CV_Marco_Rossi_Tecnica_IT',
    subtitle: 'Tecnico Supporto IT e Assemblaggio | Hardware, Reti Base e Documentazione Tecnica',
    profile:
      'Tecnico junior con esperienza pratica nella diagnostica hardware/software, configurazione postazioni di lavoro e manutenzione preventiva. Abituato a lavorare per checklist, documentare interventi e collaborare con utenti non tecnici con linguaggio semplice e preciso.',
    experienceHtml: `
      <div class="entry">
        <div class="entry-row">
          <div class="entry-title">Tecnico Help Desk e Manutenzione PC <span class="entry-meta">| Epsilon Sistemi S.r.l., Milano</span></div>
          <div class="entry-date">Gen 2022 – Presente</div>
        </div>
        <ul class="entry-bullets">
          <li>Installazione, configurazione e ripristino di postazioni Windows/Linux, periferiche di rete e pacchetti office.</li>
          <li>Diagnostica guasti hardware, sostituzione componenti e inventario apparati aziendali tramite fogli strutturati.</li>
          <li>Redazione guide rapide per gli utenti finali per ridurre le richieste ripetitive di primo livello.</li>
        </ul>
      </div>
      <div class="entry">
        <div class="entry-row">
          <div class="entry-title">Assistente Laboratorio Tecnico <span class="entry-meta">| Zeta Elettronica S.n.c., Sesto San Giovanni</span></div>
          <div class="entry-date">Ott 2019 – Dic 2021</div>
        </div>
        <ul class="entry-bullets">
          <li>Test funzionali di apparecchiature elettroniche, controllo continuità base e preparazione ordini tecnici.</li>
          <li>Aggiornamento registro interventi e gestione scorte ricambi secondo procedure interne di qualità.</li>
        </ul>
      </div>
      <div class="entry">
        <div class="entry-row">
          <div class="entry-title">Tirocinio Supporto Ufficio <span class="entry-meta">| Officina Digitale Esempio, Milano</span></div>
          <div class="entry-date">Set 2018 – Giu 2019</div>
        </div>
        <div class="entry-compact">Affiancamento nella catalogazione apparati, backup locali programmati e supporto informatico di base.</div>
      </div>
    `,
    educationHtml: `
      <div class="entry">
        <div class="entry-row">
          <div class="entry-title">Corso Tecnico Reti e Sicurezza Informatica Base (200 ore) <span class="entry-meta">| Polo Tecnologico Esempio</span></div>
          <div class="entry-date">Set – Dic 2021</div>
        </div>
        <div class="entry-compact">Architettura PC, fondamenti TCP/IP, gestione backup, sicurezza postazioni e introduzione alla documentazione di servizio.</div>
      </div>
      <div class="entry">
        <div class="entry-row">
          <div class="entry-title">Diploma Tecnico Informatico e Telecomunicazioni <span class="entry-meta">| Istituto Tecnico Esempio, Milano</span></div>
          <div class="entry-date">2013 – 2018</div>
        </div>
      </div>
    `,
    certsHtml: `
      <li><strong>Sicurezza Generale Lavoratori (4 ore)</strong> — Scuola Sicurezza Lavoro (2022, ID DEMO-2022-001)</li>
      <li><strong>Competenze Digitali Avanzate (Livello Standard)</strong> — Ente Certificatore Esempio (2023)</li>
      <li><strong>Certificazione Inglese B2</strong> — Istituto Linguistico Esempio (2020)</li>
    `,
    skillsHtml:
      'Diagnostica hardware e software &bull; Assemblaggio PC &bull; Configurazione Windows e Linux &bull; Fondamenti reti TCP/IP &bull; Backup e ripristino &bull; Help desk L1/L2 &bull; Documentazione tecnica &bull; Gestione inventario apparati &bull; Test funzionali &bull; Sicurezza postazioni',
  },
};

export const INITIAL_COVER_LETTER = {
  docLabel: 'Lettera di Presentazione',
  date: 'Milano, 15/05/2026',
  recipient: 'Ufficio Risorse Umane — Azienda Esempio S.p.A.',
  subject: 'Candidatura per la posizione in oggetto',
  salutation: 'Gentile Responsabile della Selezione,',
  bodyHtml: '',
  signoff: 'Cordiali saluti,',
};

export const SECTION_LABELS = {
  profile: 'Profilo Professionale',
  experience: 'Esperienza Professionale',
  education: 'Istruzione e Formazione',
  certs: 'Certificazioni',
  skills: 'Competenze',
  languages: 'Lingue',
};
