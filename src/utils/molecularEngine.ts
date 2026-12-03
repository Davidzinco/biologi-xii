export const CODON_TABLE: Record<string, { name: string; abbr: string; isStop?: boolean; isStart?: boolean }> = {
  AUG: { name: 'Metionin (Start)', abbr: 'Met', isStart: true },
  UUU: { name: 'Fenilalanin', abbr: 'Phe' },
  UUC: { name: 'Fenilalanin', abbr: 'Phe' },
  UUA: { name: 'Leusin', abbr: 'Leu' },
  UUG: { name: 'Leusin', abbr: 'Leu' },
  CUU: { name: 'Leusin', abbr: 'Leu' },
  CUC: { name: 'Leusin', abbr: 'Leu' },
  CUA: { name: 'Leusin', abbr: 'Leu' },
  CUG: { name: 'Leusin', abbr: 'Leu' },
  AUU: { name: 'Isoleusin', abbr: 'Ile' },
  AUC: { name: 'Isoleusin', abbr: 'Ile' },
  AUA: { name: 'Isoleusin', abbr: 'Ile' },
  GUU: { name: 'Valin', abbr: 'Val' },
  GUC: { name: 'Valin', abbr: 'Val' },
  GUA: { name: 'Valin', abbr: 'Val' },
  GUG: { name: 'Valin', abbr: 'Val' },
  UCU: { name: 'Serin', abbr: 'Ser' },
  UCC: { name: 'Serin', abbr: 'Ser' },
  UCA: { name: 'Serin', abbr: 'Ser' },
  UCG: { name: 'Serin', abbr: 'Ser' },
  AGU: { name: 'Serin', abbr: 'Ser' },
  AGC: { name: 'Serin', abbr: 'Ser' },
  CCU: { name: 'Prolin', abbr: 'Pro' },
  CCC: { name: 'Prolin', abbr: 'Pro' },
  CCA: { name: 'Prolin', abbr: 'Pro' },
  CCG: { name: 'Prolin', abbr: 'Pro' },
  ACU: { name: 'Treonin', abbr: 'Thr' },
  ACC: { name: 'Treonin', abbr: 'Thr' },
  ACA: { name: 'Treonin', abbr: 'Thr' },
  ACG: { name: 'Treonin', abbr: 'Thr' },
  GCU: { name: 'Alanin', abbr: 'Ala' },
  GCC: { name: 'Alanin', abbr: 'Ala' },
  GCA: { name: 'Alanin', abbr: 'Ala' },
  GCG: { name: 'Alanin', abbr: 'Ala' },
  UAU: { name: 'Tirosin', abbr: 'Tyr' },
  UAC: { name: 'Tirosin', abbr: 'Tyr' },
  UAA: { name: 'STOP (Ochre)', abbr: 'STOP', isStop: true },
  UAG: { name: 'STOP (Amber)', abbr: 'STOP', isStop: true },
  UGA: { name: 'STOP (Opal)', abbr: 'STOP', isStop: true },
  CAU: { name: 'Histidin', abbr: 'His' },
  CAC: { name: 'Histidin', abbr: 'His' },
  CAA: { name: 'Glutamin', abbr: 'Gln' },
  CAG: { name: 'Glutamin', abbr: 'Gln' },
  AAU: { name: 'Asparagin', abbr: 'Asn' },
  AAC: { name: 'Asparagin', abbr: 'Asn' },
  AAA: { name: 'Lisin', abbr: 'Lys' },
  AAG: { name: 'Lisin', abbr: 'Lys' },
  GAU: { name: 'Asam Aspartat', abbr: 'Asp' },
  GAC: { name: 'Asam Aspartat', abbr: 'Asp' },
  GAA: { name: 'Asam Glutamat', abbr: 'Glu' },
  GAG: { name: 'Asam Glutamat', abbr: 'Glu' },
  UGU: { name: 'Sistein', abbr: 'Cys' },
  UGC: { name: 'Sistein', abbr: 'Cys' },
  UGG: { name: 'Triptofan', abbr: 'Trp' },
  CGU: { name: 'Arginin', abbr: 'Arg' },
  CGC: { name: 'Arginin', abbr: 'Arg' },
  CGA: { name: 'Arginin', abbr: 'Arg' },
  CGG: { name: 'Arginin', abbr: 'Arg' },
  AGA: { name: 'Arginin', abbr: 'Arg' },
  AGG: { name: 'Arginin', abbr: 'Arg' },
  GGU: { name: 'Glisin', abbr: 'Gly' },
  GGC: { name: 'Glisin', abbr: 'Gly' },
  GGA: { name: 'Glisin', abbr: 'Gly' },
  GGG: { name: 'Glisin', abbr: 'Gly' },
};

export interface SynthesisTriplet {
  dnaTemplate: string;
  dnaCoding: string;
  mRNA: string;
  tRNA: string;
  aminoAcid: string;
  abbr: string;
  isStart: boolean;
  isStop: boolean;
  translated: boolean;
}

export interface ProteinSynthesisResult {
  cleanedInput: string;
  inputType: 'template' | 'coding';
  dnaTemplateFull: string;
  dnaCodingFull: string;
  mRNAFull: string;
  tRNAFull: string;
  triplets: SynthesisTriplet[];
  polypeptideChain: string[];
  hasStartCodon: boolean;
  stoppedAtCodon?: string;
  remainderBases: string;
}

function dnaComplementBase(b: string): string {
  switch (b) {
    case 'A': return 'T';
    case 'T': return 'A';
    case 'G': return 'C';
    case 'C': return 'G';
    default: throw new Error(`Basa DNA tidak valid: ${b}`);
  }
}

function templateToRnaBase(b: string): string {
  switch (b) {
    case 'A': return 'U';
    case 'T': return 'A';
    case 'G': return 'C';
    case 'C': return 'G';
    default: throw new Error(`Basa DNA tidak valid: ${b}`);
  }
}

function rnaComplementBase(b: string): string {
  switch (b) {
    case 'A': return 'U';
    case 'U': return 'A';
    case 'G': return 'C';
    case 'C': return 'G';
    default: throw new Error(`Basa RNA tidak valid: ${b}`);
  }
}

export function simulateProteinSynthesis(
  rawSequence: string,
  inputType: 'template' | 'coding' = 'template'
): ProteinSynthesisResult {
  // Strip only standard sequence delimiters & polarity labels (spaces, dashes, 3', 5', arrows)
  const stripped = rawSequence
    .toUpperCase()
    .replace(/3'|5'|3’|5’|->|→|[\s\-–—,;/]+/g, '');

  const invalidChars = Array.from(new Set(stripped.replace(/[ATGC]/g, '').split('')));
  if (invalidChars.length > 0) {
    if (invalidChars.includes('U')) {
      throw new Error(
        'Terdeteksi basa Urasil (U). Masukkan urutan untai DNA (hanya A, T, G, C), bukan mRNA/RNA!'
      );
    }
    throw new Error(
      `Terdapat karakter basa DNA tidak valid (${invalidChars.join(', ')}). Gunakan hanya huruf A, T, G, atau C.`
    );
  }

  const cleaned = stripped;
  if (cleaned.length < 3) {
    throw new Error('Masukkan minimal 3 basa nitrogen DNA (A, T, G, atau C).');
  }

  const dnaTemplateFull =
    inputType === 'template'
      ? cleaned
      : cleaned.split('').map(dnaComplementBase).join('');

  const dnaCodingFull =
    inputType === 'coding'
      ? cleaned
      : cleaned.split('').map(dnaComplementBase).join('');

  const mRNAFull = dnaTemplateFull.split('').map(templateToRnaBase).join('');
  const tRNAFull = mRNAFull.split('').map(rnaComplementBase).join('');

  const completeLen = Math.floor(cleaned.length / 3) * 3;
  const remainderBases = cleaned.slice(completeLen);

  const triplets: SynthesisTriplet[] = [];
  const polypeptideChain: string[] = [];

  // Check if sequence contains AUG; if it does, start translating at first AUG, else translate all triplets for school drill visibility
  const codonList: string[] = [];
  for (let i = 0; i < completeLen; i += 3) {
    codonList.push(mRNAFull.slice(i, i + 3));
  }

  const firstStartIndex = codonList.indexOf('AUG');
  const hasStartCodon = firstStartIndex !== -1;
  let activelyTranslating = !hasStartCodon; // If no AUG, decode every triplet (common in short SMA questions)
  let stopped = false;
  let stoppedAtCodon: string | undefined;

  for (let idx = 0; idx < codonList.length; idx++) {
    const startPos = idx * 3;
    const dnaTemplate = dnaTemplateFull.slice(startPos, startPos + 3);
    const dnaCoding = dnaCodingFull.slice(startPos, startPos + 3);
    const mRNA = codonList[idx];
    const tRNA = tRNAFull.slice(startPos, startPos + 3);
    const info = CODON_TABLE[mRNA] ?? { name: 'Tidak Dikenal', abbr: '???' };

    if (!stopped && hasStartCodon && idx === firstStartIndex) {
      activelyTranslating = true;
    }

    const isStop = Boolean(info.isStop);
    let translated = false;

    if (activelyTranslating && !stopped) {
      if (isStop) {
        stopped = true;
        stoppedAtCodon = mRNA;
        activelyTranslating = false;
      } else {
        translated = true;
        polypeptideChain.push(info.name);
      }
    }

    triplets.push({
      dnaTemplate,
      dnaCoding,
      mRNA,
      tRNA,
      aminoAcid: info.name,
      abbr: info.abbr,
      isStart: Boolean(info.isStart),
      isStop,
      translated,
    });
  }

  return {
    cleanedInput: cleaned,
    inputType,
    dnaTemplateFull,
    dnaCodingFull,
    mRNAFull,
    tRNAFull,
    triplets,
    polypeptideChain,
    hasStartCodon,
    stoppedAtCodon,
    remainderBases,
  };
}

export interface AtpBreakdown {
  glucoseCount: number;
  cellType: 'eukariotik' | 'prokariotik' | 'fermentasi-alkohol' | 'fermentasi-laktat';
  stages: {
    name: string;
    location: string;
    directAtp: number;
    nadh: number;
    fadh2: number;
    co2: number;
    subtotalAtp: number;
  }[];
  transportCost: number;
  totalAtp: number;
  totalCo2: number;
  byproductSummary: string;
}

export function calculateRespirationAtp(
  glucoseCount: number,
  cellType: 'eukariotik' | 'prokariotik' | 'fermentasi-alkohol' | 'fermentasi-laktat'
): AtpBreakdown {
  const n = Math.max(0, Math.floor(glucoseCount));

  if (cellType === 'fermentasi-alkohol' || cellType === 'fermentasi-laktat') {
    const isAlcohol = cellType === 'fermentasi-alkohol';
    return {
      glucoseCount: n,
      cellType,
      stages: [
        {
          name: 'Glikolisis (Sitoplasma)',
          location: 'Sitoplasma',
          directAtp: 2 * n,
          nadh: 0, // NADH dipakai kembali untuk mereduksi asetaldehida / piruvat
          fadh2: 0,
          co2: isAlcohol ? 2 * n : 0,
          subtotalAtp: 2 * n,
        },
      ],
      transportCost: 0,
      totalAtp: 2 * n,
      totalCo2: isAlcohol ? 2 * n : 0,
      byproductSummary: isAlcohol
        ? `${2 * n} Etanol (C2H5OH) + ${2 * n} CO2 + ${2 * n} ATP`
        : `${2 * n} Asam Laktat (C3H6O3) + ${2 * n} ATP (tanpa CO2)`,
    };
  }

  const glikolisis = {
    name: '1. Glikolisis',
    location: 'Sitoplasma',
    directAtp: 2 * n,
    nadh: 2 * n,
    fadh2: 0,
    co2: 0,
    subtotalAtp: 2 * n + 2 * n * 3,
  };
  const doStage = {
    name: '2. Dekarboksilasi Oksidatif (DO)',
    location: 'Matriks mitokondria',
    directAtp: 0,
    nadh: 2 * n,
    fadh2: 0,
    co2: 2 * n,
    subtotalAtp: 2 * n * 3,
  };
  const krebs = {
    name: '3. Siklus Krebs',
    location: 'Matriks mitokondria',
    directAtp: 2 * n,
    nadh: 6 * n,
    fadh2: 2 * n,
    co2: 4 * n,
    subtotalAtp: 2 * n + 6 * n * 3 + 2 * n * 2,
  };
  const ste = {
    name: '4. Sistem Transpor Elektron (Konversi NADH & FADH2)',
    location: 'Krista (membran dalam mitokondria)',
    directAtp: 0,
    nadh: 10 * n,
    fadh2: 2 * n,
    co2: 0,
    subtotalAtp: 10 * n * 3 + 2 * n * 2, // 34 ATP per glukosa
  };

  const transportCost = cellType === 'eukariotik' ? 2 * n : 0;
  const totalAtp = 38 * n - transportCost;

  return {
    glucoseCount: n,
    cellType,
    stages: [glikolisis, doStage, krebs, ste],
    transportCost,
    totalAtp,
    totalCo2: 6 * n,
    byproductSummary: `${6 * n} CO2 + ${6 * n} H2O + ${totalAtp} ATP (${cellType === 'eukariotik' ? '36 ATP bersih/glukosa' : '38 ATP/glukosa'})`,
  };
}
