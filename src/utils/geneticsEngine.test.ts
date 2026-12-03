import { describe, it, expect } from 'vitest';
import katex from 'katex';
import {
  countHeterozygousLoci,
  generateGametes,
  combineGametes,
  solveMendelianCross,
  calculateIndividualCount,
  TraitConfig,
} from './geneticsEngine';

const peaDihybridConfig: TraitConfig = {
  locus1Letter: 'B',
  dominant1Label: 'Bulat',
  recessive1Label: 'Kisut',
  locus2Letter: 'K',
  dominant2Label: 'Kuning',
  recessive2Label: 'Hijau',
};

const heightMonoConfig: TraitConfig = {
  locus1Letter: 'T',
  dominant1Label: 'Tinggi',
  recessive1Label: 'Pendek',
};

const flowerInterConfig: TraitConfig = {
  locus1Letter: 'M',
  dominant1Label: 'Merah',
  recessive1Label: 'Putih',
  intermediate1Label: 'Merah Muda',
};

describe('geneticsEngine', () => {
  it('counts heterozygous loci accurately for mono, dihybrid, and multi-locus genotypes', () => {
    expect(countHeterozygousLoci('TT')).toBe(0);
    expect(countHeterozygousLoci('tt')).toBe(0);
    expect(countHeterozygousLoci('Tt')).toBe(1);
    expect(countHeterozygousLoci('BbKk')).toBe(2);
    expect(countHeterozygousLoci('BBkk')).toBe(0);
    expect(countHeterozygousLoci('AaBBCcDd')).toBe(3);
  });

  it('throws on invalid genotype lengths or mismatched allele letters', () => {
    expect(() => countHeterozygousLoci('BbK')).toThrow();
    expect(() => countHeterozygousLoci('BK')).toThrow();
    expect(() => generateGametes('')).toThrow();
  });

  it('generates exact unique gametes following 2^n rule', () => {
    expect(generateGametes('TT')).toEqual(['T']);
    expect(generateGametes('Tt')).toEqual(['T', 't']);
    expect(generateGametes('BbKk')).toEqual(['BK', 'Bk', 'bK', 'bk']);
    expect(generateGametes('Bbkk')).toEqual(['Bk', 'bk']);
    expect(generateGametes('bbkk')).toEqual(['bk']);
    expect(generateGametes('AaBBCcDd')).toHaveLength(8);
  });

  it('combines gametes with dominant allele normalized first', () => {
    expect(combineGametes('t', 'T')).toBe('Tt');
    expect(combineGametes('bk', 'BK')).toBe('BbKk');
    expect(combineGametes('bK', 'Bk')).toBe('BbKk');
  });

  it('solves monohybrid dominant cross Tt x Tt -> 1:2:1 geno, 3:1 pheno', () => {
    const res = solveMendelianCross('monohybrid-dominant', 'Tt', 'Tt', heightMonoConfig, 100);
    expect(res.totalBoxes).toBe(4);
    expect(res.genotypeRatios.map((r) => `${r.code}:${r.simplifiedCount}`)).toEqual([
      'TT:1',
      'Tt:2',
      'tt:1',
    ]);
    expect(res.phenotypeRatios.map((r) => `${r.label}:${r.simplifiedCount}`)).toEqual([
      'Tinggi:3',
      'Pendek:1',
    ]);
    expect(res.phenotypeRatios[0].expectedIndividuals).toBe(75);
    expect(res.phenotypeRatios[1].expectedIndividuals).toBe(25);
  });

  it('solves monohybrid intermediate cross Mm x Mm -> 1:2:1 pheno', () => {
    const res = solveMendelianCross('monohybrid-intermediate', 'Mm', 'Mm', flowerInterConfig, 120);
    expect(res.phenotypeRatios.map((r) => `${r.label}:${r.simplifiedCount}`)).toEqual([
      'Merah:1',
      'Merah Muda:2',
      'Putih:1',
    ]);
    expect(res.phenotypeRatios[1].expectedIndividuals).toBe(60);
  });

  it('solves classic dihybrid BbKk x BbKk -> 9:3:3:1 and exact counts for 320 offspring', () => {
    const res = solveMendelianCross('dihybrid', 'BbKk', 'BbKk', peaDihybridConfig, 320);
    expect(res.totalBoxes).toBe(16);
    expect(res.genotypeRatios).toHaveLength(9);

    const bulatKuning = res.phenotypeRatios.find((r) => r.code === 'B_K_');
    const bulatHijau = res.phenotypeRatios.find((r) => r.code === 'B_kk');
    const kisutKuning = res.phenotypeRatios.find((r) => r.code === 'bbK_');
    const kisutHijau = res.phenotypeRatios.find((r) => r.code === 'bbkk');

    expect(bulatKuning?.simplifiedCount).toBe(9);
    expect(bulatHijau?.simplifiedCount).toBe(3);
    expect(kisutKuning?.simplifiedCount).toBe(3);
    expect(kisutHijau?.simplifiedCount).toBe(1);

    // Exact example from user's task text: 320 offspring -> Bulat Hijau = 60, BBKK = 20
    expect(bulatHijau?.expectedIndividuals).toBe(60);
    const bbkkDom = res.genotypeRatios.find((r) => r.code === 'BBKK');
    expect(bbkkDom?.expectedIndividuals).toBe(20);
    const doubleHet = res.genotypeRatios.find((r) => r.code === 'BbKk');
    expect(doubleHet?.expectedIndividuals).toBe(80);
  });

  it('solves dihybrid testcross BbKk x bbkk -> 1:1:1:1', () => {
    const res = solveMendelianCross('dihybrid', 'BbKk', 'bbkk', peaDihybridConfig, 400);
    expect(res.totalBoxes).toBe(4);
    expect(res.phenotypeRatios.map((r) => r.simplifiedCount)).toEqual([1, 1, 1, 1]);
    expect(res.phenotypeRatios.every((r) => r.expectedIndividuals === 100)).toBe(true);
  });

  it('solves non-standard dihybrid BbKk x Bbkk -> 3:3:1:1 (total 8)', () => {
    const res = solveMendelianCross('dihybrid', 'BbKk', 'Bbkk', peaDihybridConfig, 160);
    expect(res.totalBoxes).toBe(8);
    const bulatKuning = res.phenotypeRatios.find((r) => r.code === 'B_K_');
    const bulatHijau = res.phenotypeRatios.find((r) => r.code === 'B_kk');
    const kisutKuning = res.phenotypeRatios.find((r) => r.code === 'bbK_');
    const kisutHijau = res.phenotypeRatios.find((r) => r.code === 'bbkk');

    expect(bulatKuning?.expectedIndividuals).toBe(60);
    expect(bulatHijau?.expectedIndividuals).toBe(60);
    expect(kisutKuning?.expectedIndividuals).toBe(20);
    expect(kisutHijau?.expectedIndividuals).toBe(20);
  });

  it('handles edge cases: homozygous x homozygous, reversed alleles, and 0/negative offspring', () => {
    const res = solveMendelianCross('dihybrid', 'BBKK', 'bbkk', peaDihybridConfig, 0);
    expect(res.totalBoxes).toBe(1);
    expect(res.genotypeRatios[0].code).toBe('BbKk');
    expect(res.genotypeRatios[0].percentage).toBe(100);
    expect(res.genotypeRatios[0].expectedIndividuals).toBe(0);
    expect(calculateIndividualCount(3, 16, -50)).toBe(0);

    // Reversed allele casing normalized cleanly
    const reversed = solveMendelianCross('dihybrid', 'bBkK', 'bBkK', peaDihybridConfig, 160);
    expect(reversed.parent1).toBe('BbKk');
    expect(reversed.parent2).toBe('BbKk');
    const sumPct = reversed.phenotypeRatios.reduce((acc, r) => acc + r.percentage, 0);
    expect(sumPct).toBeCloseTo(100, 6);
    const sumInd = reversed.phenotypeRatios.reduce((acc, r) => acc + r.expectedIndividuals, 0);
    expect(sumInd).toBeCloseTo(160, 6);

    // Every generated step LaTeX formula must render cleanly under strict KaTeX
    for (const step of reversed.steps) {
      if (step.latex) {
        expect(() =>
          katex.renderToString(step.latex!, { displayMode: true, throwOnError: true, strict: 'ignore' })
        ).not.toThrow();
      }
    }
    expect(reversed.steps[3].latex).toContain('\\text{Bulat Kuning}');
  });
});
