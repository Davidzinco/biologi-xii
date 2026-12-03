import { describe, it, expect } from 'vitest';
import { simulateProteinSynthesis, calculateRespirationAtp } from './molecularEngine';

describe('molecularEngine', () => {
  it('transcribes DNA template 3->5 to mRNA, tRNA, and stops translation at UAA', () => {
    const res = simulateProteinSynthesis('TAC-GGA-CGT-ACC-ATT-GGG', 'template');
    expect(res.dnaCodingFull).toBe('ATGCCTGCATGGTAACCC');
    expect(res.mRNAFull).toBe('AUGCCUGCAUGGUAACCC');
    expect(res.tRNAFull).toBe('UACGGACGUACCAUUGGG');
    expect(res.hasStartCodon).toBe(true);
    expect(res.stoppedAtCodon).toBe('UAA');
    // Only 4 amino acids before stop codon UAA; GGG after stop is NOT translated
    expect(res.polypeptideChain).toEqual([
      'Metionin (Start)',
      'Prolin',
      'Alanin',
      'Triptofan',
    ]);
  });

  it('supports DNA coding (sense) input with quick trick T -> U', () => {
    const res = simulateProteinSynthesis('ATG TTT GGG TAG', 'coding');
    expect(res.mRNAFull).toBe('AUGUUUGGGUAG');
    expect(res.dnaTemplateFull).toBe('TACAAACCCATC');
    expect(res.stoppedAtCodon).toBe('UAG');
    expect(res.polypeptideChain).toHaveLength(3);
  });

  it('throws on sequences shorter than 3 valid DNA bases or containing invalid bases (including RNA U)', () => {
    expect(() => simulateProteinSynthesis('AT', 'template')).toThrow();
    expect(() => simulateProteinSynthesis('XYZ123', 'template')).toThrow(/tidak valid/i);
    expect(() => simulateProteinSynthesis('AUG UUU UAG', 'coding')).toThrow(/Urasil/i);
    expect(() => simulateProteinSynthesis('TAC XGG ATT', 'template')).toThrow(/tidak valid/i);
  });

  it('handles polarity markers, sequences without AUG, and leading stop codon cleanly', () => {
    const withPolarity = simulateProteinSynthesis("3'-TAC GGA ATT-5'", 'template');
    expect(withPolarity.mRNAFull).toBe('AUGCCUUAA');
    expect(withPolarity.polypeptideChain).toEqual(['Metionin (Start)', 'Prolin']);

    const noAug = simulateProteinSynthesis('AAA CCC', 'template');
    expect(noAug.hasStartCodon).toBe(false);
    expect(noAug.polypeptideChain).toEqual(['Fenilalanin', 'Glisin']);

    const leadingStop = simulateProteinSynthesis('ATT AAA', 'template');
    expect(leadingStop.stoppedAtCodon).toBe('UAA');
    expect(leadingStop.polypeptideChain).toEqual([]);
  });

  it('calculates ATP for eukaryotic, prokaryotic, alcohol & lactic fermentation accurately', () => {
    const euk = calculateRespirationAtp(1, 'eukariotik');
    expect(euk.totalAtp).toBe(36);
    expect(euk.totalCo2).toBe(6);

    const prok = calculateRespirationAtp(2, 'prokariotik');
    expect(prok.totalAtp).toBe(76);
    expect(prok.totalCo2).toBe(12);

    const alc = calculateRespirationAtp(3, 'fermentasi-alkohol');
    expect(alc.totalAtp).toBe(6);
    expect(alc.totalCo2).toBe(6);

    const lac = calculateRespirationAtp(3, 'fermentasi-laktat');
    expect(lac.totalAtp).toBe(6);
    expect(lac.totalCo2).toBe(0);
  });
});
