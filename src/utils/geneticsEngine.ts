export type CrossType = 'monohybrid-dominant' | 'monohybrid-intermediate' | 'dihybrid';

export interface TraitConfig {
  locus1Letter: string; // e.g., 'T' or 'B'
  dominant1Label: string; // e.g., 'Tinggi' or 'Bulat'
  recessive1Label: string; // e.g., 'Pendek' or 'Kisut'
  intermediate1Label?: string; // e.g., 'Merah Muda'
  locus2Letter?: string; // e.g., 'K'
  dominant2Label?: string; // e.g., 'Kuning'
  recessive2Label?: string; // e.g., 'Hijau'
}

export interface PunnettCell {
  rowGamete: string;
  colGamete: string;
  genotype: string;
  phenotype: string;
  phenotypeCode: string;
}

export interface RatioItem {
  label: string;
  code: string;
  count: number;
  simplifiedCount: number;
  percentage: number;
  expectedIndividuals: number;
  exactFractionText: string;
}

export interface CrossStep {
  stepNumber: number;
  title: string;
  description: string;
  latex?: string;
}

export interface CrossResult {
  crossType: CrossType;
  parent1: string;
  parent2: string;
  parent1HeterozygousCount: number;
  parent2HeterozygousCount: number;
  parent1Gametes: string[];
  parent2Gametes: string[];
  punnettGrid: PunnettCell[][];
  totalBoxes: number;
  genotypeRatios: RatioItem[];
  phenotypeRatios: RatioItem[];
  simplifiedGenotypeRatioString: string;
  simplifiedPhenotypeRatioString: string;
  totalOffspring: number;
  steps: CrossStep[];
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function gcdArray(nums: number[]): number {
  if (nums.length === 0) return 1;
  return nums.reduce((acc, val) => gcd(acc, val), nums[0]);
}

function isUpper(ch: string): boolean {
  return ch === ch.toUpperCase() && ch !== ch.toLowerCase();
}

export function normalizeLocusPair(a: string, b: string): string {
  // Always put dominant (uppercase) first, e.g., t + T -> Tt
  if (isUpper(b) && !isUpper(a)) {
    return b + a;
  }
  return a + b;
}

export function countHeterozygousLoci(genotype: string): number {
  if (genotype.length % 2 !== 0) {
    throw new Error(`Genotip tidak valid (panjang harus genap): ${genotype}`);
  }
  let count = 0;
  for (let i = 0; i < genotype.length; i += 2) {
    const a = genotype[i];
    const b = genotype[i + 1];
    if (a.toLowerCase() !== b.toLowerCase()) {
      throw new Error(`Pasangan alel tidak cocok pada posisi ${i}: ${a}${b}`);
    }
    if (a !== b) {
      count += 1;
    }
  }
  return count;
}

export function generateGametes(genotype: string): string[] {
  if (genotype.length % 2 !== 0 || genotype.length === 0) {
    throw new Error(`Genotip tidak valid: ${genotype}`);
  }
  const loci: string[][] = [];
  for (let i = 0; i < genotype.length; i += 2) {
    const a = genotype[i];
    const b = genotype[i + 1];
    if (a.toLowerCase() !== b.toLowerCase()) {
      throw new Error(`Pasangan alel tidak cocok: ${a}${b}`);
    }
    // Preserve dominant-first ordering, unique alleles for unique gamete types
    const ordered = normalizeLocusPair(a, b);
    const unique = ordered[0] === ordered[1] ? [ordered[0]] : [ordered[0], ordered[1]];
    loci.push(unique);
  }

  let combinations: string[] = [''];
  for (const alleles of loci) {
    const next: string[] = [];
    for (const prefix of combinations) {
      for (const allele of alleles) {
        next.push(prefix + allele);
      }
    }
    combinations = next;
  }
  return combinations;
}

export function combineGametes(g1: string, g2: string): string {
  if (g1.length !== g2.length) {
    throw new Error(`Panjang gamet tidak sama: ${g1} vs ${g2}`);
  }
  let result = '';
  for (let i = 0; i < g1.length; i++) {
    result += normalizeLocusPair(g1[i], g2[i]);
  }
  return result;
}

export function resolvePhenotype(
  genotype: string,
  crossType: CrossType,
  config: TraitConfig
): { label: string; code: string } {
  if (crossType === 'monohybrid-dominant') {
    const hasDominant = isUpper(genotype[0]) || isUpper(genotype[1]);
    const upper = config.locus1Letter.toUpperCase();
    const lower = config.locus1Letter.toLowerCase();
    return hasDominant
      ? { label: config.dominant1Label, code: `${upper}_` }
      : { label: config.recessive1Label, code: `${lower}${lower}` };
  }

  if (crossType === 'monohybrid-intermediate') {
    const upper = config.locus1Letter.toUpperCase();
    const lower = config.locus1Letter.toLowerCase();
    if (genotype === `${upper}${upper}`) {
      return { label: config.dominant1Label, code: `${upper}${upper}` };
    }
    if (genotype === `${lower}${lower}`) {
      return { label: config.recessive1Label, code: `${lower}${lower}` };
    }
    return {
      label: config.intermediate1Label ?? `Intermediet (${config.dominant1Label}-${config.recessive1Label})`,
      code: `${upper}${lower}`,
    };
  }

  // Dihybrid
  const u1 = config.locus1Letter.toUpperCase();
  const l1 = config.locus1Letter.toLowerCase();
  const u2 = (config.locus2Letter ?? 'K').toUpperCase();
  const l2 = (config.locus2Letter ?? 'K').toLowerCase();

  const dom1 = isUpper(genotype[0]) || isUpper(genotype[1]);
  const dom2 = isUpper(genotype[2]) || isUpper(genotype[3]);

  const trait1 = dom1 ? config.dominant1Label : config.recessive1Label;
  const trait2 = dom2
    ? (config.dominant2Label ?? 'Kuning')
    : (config.recessive2Label ?? 'Hijau');

  const code1 = dom1 ? `${u1}_` : `${l1}${l1}`;
  const code2 = dom2 ? `${u2}_` : `${l2}${l2}`;

  return {
    label: `${trait1} ${trait2}`,
    code: `${code1}${code2}`,
  };
}

export function calculateIndividualCount(
  ratioPart: number,
  totalRatio: number,
  totalOffspring: number
): number {
  if (totalRatio <= 0 || totalOffspring < 0) return 0;
  return (ratioPart / totalRatio) * totalOffspring;
}

export function solveMendelianCross(
  crossType: CrossType,
  parent1Raw: string,
  parent2Raw: string,
  config: TraitConfig,
  totalOffspring: number
): CrossResult {
  const safeOffspring = Number.isFinite(totalOffspring) && totalOffspring >= 0 ? totalOffspring : 0;
  const expectedLength = crossType === 'dihybrid' ? 4 : 2;
  const p1Trim = parent1Raw.trim();
  const p2Trim = parent2Raw.trim();

  if (p1Trim.length !== expectedLength || p2Trim.length !== expectedLength) {
    throw new Error(
      `Genotip parental harus terdiri dari ${expectedLength} huruf untuk tipe ${crossType}.`
    );
  }

  // Normalize parental genotypes (e.g., tT -> Tt, bBkK -> BbKk)
  const normalizeParent = (p: string) => {
    let out = '';
    for (let i = 0; i < p.length; i += 2) {
      out += normalizeLocusPair(p[i], p[i + 1]);
    }
    return out;
  };

  const parent1 = normalizeParent(p1Trim);
  const parent2 = normalizeParent(p2Trim);

  const n1 = countHeterozygousLoci(parent1);
  const n2 = countHeterozygousLoci(parent2);

  const g1 = generateGametes(parent1);
  const g2 = generateGametes(parent2);

  const punnettGrid: PunnettCell[][] = g1.map((rowGamete) =>
    g2.map((colGamete) => {
      const genotype = combineGametes(rowGamete, colGamete);
      const pheno = resolvePhenotype(genotype, crossType, config);
      return {
        rowGamete,
        colGamete,
        genotype,
        phenotype: pheno.label,
        phenotypeCode: pheno.code,
      };
    })
  );

  const totalBoxes = g1.length * g2.length;
  const genotypeCounts = new Map<string, number>();
  const phenotypeCounts = new Map<string, { label: string; code: string; count: number }>();

  for (const row of punnettGrid) {
    for (const cell of row) {
      genotypeCounts.set(cell.genotype, (genotypeCounts.get(cell.genotype) ?? 0) + 1);
      const existing = phenotypeCounts.get(cell.phenotypeCode);
      if (existing) {
        existing.count += 1;
      } else {
        phenotypeCounts.set(cell.phenotypeCode, {
          label: cell.phenotype,
          code: cell.phenotypeCode,
          count: 1,
        });
      }
    }
  }

  const genoCountsArr = Array.from(genotypeCounts.values());
  const genoGcd = gcdArray(genoCountsArr);
  const genotypeRatios: RatioItem[] = Array.from(genotypeCounts.entries()).map(([geno, count]) => {
    const simplified = count / genoGcd;
    return {
      label: geno,
      code: geno,
      count,
      simplifiedCount: simplified,
      percentage: (count / totalBoxes) * 100,
      expectedIndividuals: calculateIndividualCount(count, totalBoxes, safeOffspring),
      exactFractionText: `\\frac{${count}}{${totalBoxes}} \\times ${safeOffspring}`,
    };
  });

  const phenoEntries = Array.from(phenotypeCounts.values());
  const phenoGcd = gcdArray(phenoEntries.map((p) => p.count));
  const phenotypeRatios: RatioItem[] = phenoEntries.map((p) => {
    const simplified = p.count / phenoGcd;
    return {
      label: p.label,
      code: p.code,
      count: p.count,
      simplifiedCount: simplified,
      percentage: (p.count / totalBoxes) * 100,
      expectedIndividuals: calculateIndividualCount(p.count, totalBoxes, safeOffspring),
      exactFractionText: `\\frac{${p.count}}{${totalBoxes}} \\times ${safeOffspring}`,
    };
  });

  const simplifiedGenotypeRatioString = genotypeRatios
    .map((r) => `${r.simplifiedCount}\\,${r.code}`)
    .join(' : ');

  const simplifiedPhenotypeRatioString = phenotypeRatios
    .map((r) => `${r.simplifiedCount}\\text{ ${r.label}}`)
    .join(' : ');

  const steps: CrossStep[] = [
    {
      stepNumber: 1,
      title: 'Tentukan Parental (P) dan Hitung Jumlah Pasangan Alel Heterozigot (n)',
      description: `Identifikasi genotip induk jantan/betina. Hitung berapa pasang alel yang heterozigot (huruf besar + kecil, misal Bb) untuk menentukan jumlah macam gamet dengan rumus $2^n$.`,
      latex: `\\begin{aligned} P &: ${parent1} \\times ${parent2} \\\\ n_1 &= ${n1} \\Rightarrow 2^{${n1}} = ${g1.length}\\text{ gamet} \\\\ n_2 &= ${n2} \\Rightarrow 2^{${n2}} = ${g2.length}\\text{ gamet} \\end{aligned}`,
    },
    {
      stepNumber: 2,
      title: 'Tulis Semua Macam Gamet (G) dengan Hukum Segregasi / Metode Garpu',
      description: `Pisahkan pasangan alel pada masing-masing induk. Pada dihibrid, pasangkan tiap alel sifat ke-1 dengan tiap alel sifat ke-2 (Hukum Mendel II / Asortasi Bebas).`,
      latex: `\\begin{aligned} G_1 &= \\{${g1.join(', ')}\\} \\\\ G_2 &= \\{${g2.join(', ')}\\} \\end{aligned}`,
    },
    {
      stepNumber: 3,
      title: `Susun Papan Catur Punnett (${g1.length} × ${g2.length} = ${totalBoxes} Kombinasi)`,
      description: `Gabungkan setiap gamet baris (Induk 1) dengan gamet kolom (Induk 2). Selalu tuliskan huruf dominan (kapital) di depan huruf resesif pada tiap pasang alel (contoh: b + B ditulis Bb).`,
    },
    {
      stepNumber: 4,
      title: 'Rekap Perbandingan Genotip dan Fenotip',
      description: `Kelompokkan kotak dengan kombinasi huruf sama untuk Rasio Genotip, dan kelompokkan berdasarkan sifat tampak (dominan/intermediet/resesif) untuk Rasio Fenotip.`,
      latex: `\\text{Rasio Fenotip} = ${phenotypeRatios.map((r) => r.simplifiedCount).join(' : ')} \\quad (${phenotypeRatios.map((r) => `\\text{${r.label}}`).join(' : ')})`,
    },
    {
      stepNumber: 5,
      title: `Hitung Jumlah Individu dari Total ${safeOffspring} Keturunan`,
      description: `Gunakan rumus proporsi: (Rasio yang ditanyakan / Total seluruh rasio) × Total keturunan (${safeOffspring}).`,
      latex: `\\text{Jumlah Individu} = \\frac{\\text{Rasio Ditanyakan}}{${totalBoxes}} \\times ${safeOffspring}`,
    },
  ];

  return {
    crossType,
    parent1,
    parent2,
    parent1HeterozygousCount: n1,
    parent2HeterozygousCount: n2,
    parent1Gametes: g1,
    parent2Gametes: g2,
    punnettGrid,
    totalBoxes,
    genotypeRatios,
    phenotypeRatios,
    simplifiedGenotypeRatioString,
    simplifiedPhenotypeRatioString,
    totalOffspring: safeOffspring,
    steps,
  };
}
