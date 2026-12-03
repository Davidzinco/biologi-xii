import React, { useMemo, useState } from 'react';
import {
  CrossType,
  TraitConfig,
  solveMendelianCross,
} from '../utils/geneticsEngine';
import { FormulaBlock, MathText } from './MathText';
import { Calculator, Grid3X3, Sparkles, CheckCircle2 } from 'lucide-react';

interface Preset {
  id: string;
  label: string;
  badge: string;
  crossType: CrossType;
  p1: string;
  p2: string;
  offspring: number;
  config: TraitConfig;
}

const PRESETS: Preset[] = [
  {
    id: 'dihybrid-classic',
    label: 'Dihibrid F2 (BbKk × BbKk · 320 tanaman)',
    badge: '9 : 3 : 3 : 1',
    crossType: 'dihybrid',
    p1: 'BbKk',
    p2: 'BbKk',
    offspring: 320,
    config: {
      locus1Letter: 'B',
      dominant1Label: 'Bulat',
      recessive1Label: 'Kisut',
      locus2Letter: 'K',
      dominant2Label: 'Kuning',
      recessive2Label: 'Hijau',
    },
  },
  {
    id: 'mono-dom',
    label: 'Monohibrid Dominan (Tt × Tt)',
    badge: '3 : 1',
    crossType: 'monohybrid-dominant',
    p1: 'Tt',
    p2: 'Tt',
    offspring: 100,
    config: {
      locus1Letter: 'T',
      dominant1Label: 'Tinggi',
      recessive1Label: 'Pendek',
    },
  },
  {
    id: 'mono-inter',
    label: 'Monohibrid Intermediet (Mm × Mm)',
    badge: '1 : 2 : 1',
    crossType: 'monohybrid-intermediate',
    p1: 'Mm',
    p2: 'Mm',
    offspring: 120,
    config: {
      locus1Letter: 'M',
      dominant1Label: 'Merah',
      recessive1Label: 'Putih',
      intermediate1Label: 'Merah Muda',
    },
  },
  {
    id: 'dihybrid-testcross',
    label: 'Uji Silang / Testcross (BbKk × bbkk)',
    badge: '1 : 1 : 1 : 1',
    crossType: 'dihybrid',
    p1: 'BbKk',
    p2: 'bbkk',
    offspring: 400,
    config: {
      locus1Letter: 'B',
      dominant1Label: 'Bulat',
      recessive1Label: 'Kisut',
      locus2Letter: 'K',
      dominant2Label: 'Kuning',
      recessive2Label: 'Hijau',
    },
  },
  {
    id: 'dihybrid-nonstd',
    label: 'Dihibrid Non-Standar (BbKk × Bbkk)',
    badge: '3 : 3 : 1 : 1',
    crossType: 'dihybrid',
    p1: 'BbKk',
    p2: 'Bbkk',
    offspring: 160,
    config: {
      locus1Letter: 'B',
      dominant1Label: 'Bulat',
      recessive1Label: 'Kisut',
      locus2Letter: 'K',
      dominant2Label: 'Kuning',
      recessive2Label: 'Hijau',
    },
  },
];

const MONO_OPTIONS_T = ['TT', 'Tt', 'tt'];
const MONO_OPTIONS_M = ['MM', 'Mm', 'mm'];
const DIHYBRID_OPTIONS = ['BBKK', 'BBKk', 'BBkk', 'BbKK', 'BbKk', 'Bbkk', 'bbKK', 'bbKk', 'bbkk'];

export const HeredityCalculator: React.FC = () => {
  const [crossType, setCrossType] = useState<CrossType>('dihybrid');
  const [p1, setP1] = useState<string>('BbKk');
  const [p2, setP2] = useState<string>('BbKk');
  const [offspringInput, setOffspringInput] = useState<string>('320');
  const [config, setConfig] = useState<TraitConfig>(PRESETS[0].config);
  const [selectedPhenotype, setSelectedPhenotype] = useState<string | null>(null);
  const [hoveredPhenotype, setHoveredPhenotype] = useState<string | null>(null);

  const totalOffspring = useMemo(() => {
    const parsed = Number(offspringInput);
    if (!Number.isFinite(parsed) || parsed < 0) return 0;
    return Math.min(100000, Math.floor(parsed));
  }, [offspringInput]);

  const activePhenotype = hoveredPhenotype ?? selectedPhenotype;

  const applyPreset = (preset: Preset) => {
    setCrossType(preset.crossType);
    setP1(preset.p1);
    setP2(preset.p2);
    setOffspringInput(String(preset.offspring));
    setConfig(preset.config);
    setSelectedPhenotype(null);
    setHoveredPhenotype(null);
  };

  const handleModeChange = (nextType: CrossType) => {
    setCrossType(nextType);
    setSelectedPhenotype(null);
    setHoveredPhenotype(null);
    if (nextType === 'monohybrid-dominant') {
      setP1('Tt');
      setP2('Tt');
      setConfig(PRESETS[1].config);
    } else if (nextType === 'monohybrid-intermediate') {
      setP1('Mm');
      setP2('Mm');
      setConfig(PRESETS[2].config);
    } else {
      setP1('BbKk');
      setP2('BbKk');
      setConfig(PRESETS[0].config);
    }
  };

  const genotypeChoices =
    crossType === 'dihybrid'
      ? DIHYBRID_OPTIONS
      : crossType === 'monohybrid-intermediate'
        ? MONO_OPTIONS_M
        : MONO_OPTIONS_T;

  const result = useMemo(() => {
    try {
      return solveMendelianCross(crossType, p1, p2, config, totalOffspring);
    } catch {
      return null;
    }
  }, [crossType, p1, p2, config, totalOffspring]);

  const formatNumber = (val: number) => {
    return Number.isInteger(val) ? val.toString() : val.toFixed(2).replace('.', ',');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="specimen-plate p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-chlorophyll font-semibold mb-2">
          <Calculator className="w-4 h-4" />
          <span>KALKULATOR &amp; PANDUAN HITUNG HEREDITAS · HUKUM MENDEL I &amp; II</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
          Langkah-Langkah Perhitungan Persilangan Genetika
        </h1>
        <p className="text-sm text-muted mt-2 max-w-3xl leading-relaxed">
          Pilih contoh kasus ASAS atau atur genotip parental (P1 × P2) dan total keturunan sendiri.
          Sistem akan memecah perhitungan menjadi <strong>5 langkah baku</strong>: rumus gamet <span className="font-mono font-semibold text-ink">2<sup>n</sup></span>, papan catur Punnett interaktif, rasio genotip-fenotip, hingga jumlah individu tiap sifat.
        </p>

        {/* Presets */}
        <div className="mt-5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-muted mb-2">
            Preset Soal Sering Keluar di ASAS:
          </div>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset)}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-chip border border-line bg-surface-subtle hover:border-chlorophyll hover:bg-chlorophyll-soft/50 text-xs font-medium text-ink transition-colors"
              >
                <span>{preset.label}</span>
                <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-chip bg-surface border border-line text-chlorophyll font-semibold whitespace-nowrap shrink-0">
                  {preset.badge}
                </span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Control Bar */}
      <section className="specimen-plate p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-4">
          <label htmlFor="cross-type" className="block text-xs font-mono uppercase text-muted mb-1.5">
            Jenis Persilangan
          </label>
          <select
            id="cross-type"
            value={crossType}
            onChange={(e) => handleModeChange(e.target.value as CrossType)}
            className="w-full h-10 px-3 rounded-card border border-line bg-surface text-sm font-medium text-ink"
          >
            <option value="monohybrid-dominant">Monohibrid — Dominasi Penuh (1 Sifat)</option>
            <option value="monohybrid-intermediate">Monohibrid — Intermediet (1 Sifat)</option>
            <option value="dihybrid">Dihibrid — Hukum Mendel II (2 Sifat)</option>
          </select>
        </div>

        <div className="md:col-span-3">
          <label htmlFor="parent-1" className="block text-xs font-mono uppercase text-muted mb-1.5">
            Induk 1 (P1)
          </label>
          <select
            id="parent-1"
            value={p1}
            onChange={(e) => setP1(e.target.value)}
            className="w-full h-10 px-3 rounded-card border border-line bg-surface text-sm font-mono font-bold text-ink"
          >
            {genotypeChoices.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <label htmlFor="parent-2" className="block text-xs font-mono uppercase text-muted mb-1.5">
            Induk 2 (P2)
          </label>
          <select
            id="parent-2"
            value={p2}
            onChange={(e) => setP2(e.target.value)}
            className="w-full h-10 px-3 rounded-card border border-line bg-surface text-sm font-mono font-bold text-ink"
          >
            {genotypeChoices.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label htmlFor="total-offspring" className="block text-xs font-mono uppercase text-muted mb-1.5">
            Total Keturunan (N)
          </label>
          <input
            id="total-offspring"
            type="number"
            min={0}
            max={100000}
            step={result?.totalBoxes ?? 1}
            value={offspringInput}
            onChange={(e) => {
              const raw = e.target.value;
              if (raw === '') {
                setOffspringInput('');
                return;
              }
              const num = Number(raw);
              if (Number.isFinite(num) && num >= 0) {
                setOffspringInput(String(Math.min(100000, Math.floor(num))));
              }
            }}
            onBlur={() => {
              if (offspringInput.trim() === '') setOffspringInput('0');
            }}
            className="w-full h-10 px-3 rounded-card border border-line bg-surface text-sm font-mono font-bold text-ink tabular-nums"
          />
        </div>

        {/* Trait Legend */}
        <div className="md:col-span-12 pt-2 border-t border-line flex flex-wrap gap-3 text-xs text-muted">
          <span className="font-mono font-semibold text-ink">Keterangan Alel:</span>
          <span>
            <code className="font-mono font-bold text-chlorophyll">{config.locus1Letter}</code> = {config.dominant1Label} (Dominan),{' '}
            <code className="font-mono font-bold text-ink">{config.locus1Letter.toLowerCase()}</code> = {config.recessive1Label} (Resesif)
            {crossType === 'monohybrid-intermediate' && config.intermediate1Label
              ? `, ${config.locus1Letter}${config.locus1Letter.toLowerCase()} = ${config.intermediate1Label} (Intermediet)`
              : ''}
          </span>
          {crossType === 'dihybrid' && config.locus2Letter && (
            <span>
              · <code className="font-mono font-bold text-chlorophyll">{config.locus2Letter}</code> = {config.dominant2Label} (Dominan),{' '}
              <code className="font-mono font-bold text-ink">{config.locus2Letter.toLowerCase()}</code> = {config.recessive2Label} (Resesif)
            </span>
          )}
        </div>
      </section>

      {result && (
        <div className="space-y-6">
          {/* Steps 1 & 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {result.steps.slice(0, 2).map((step) => (
              <div key={step.stepNumber} className="specimen-plate p-5">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="w-7 h-7 rounded-chip bg-chlorophyll text-chlorophyll-fg font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    0{step.stepNumber}
                  </span>
                  <h2 className="font-display text-base font-semibold text-ink">{step.title}</h2>
                </div>
                <p className="text-xs text-muted leading-relaxed">
                  <MathText text={step.description} />
                </p>
                {step.latex && <FormulaBlock latex={step.latex} />}
              </div>
            ))}
          </div>

          {/* Step 3: Interactive Punnett Square */}
          <section className="specimen-plate p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-chip bg-chlorophyll text-chlorophyll-fg font-mono text-xs font-bold flex items-center justify-center shrink-0">
                  03
                </span>
                <h2 className="font-display text-lg font-semibold text-ink">
                  {result.steps[2].title}
                </h2>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs text-muted">
                <Grid3X3 className="w-4 h-4 text-chlorophyll" />
                <span>Arahkan kursor / klik fenotip untuk menyorot kotak yang sama</span>
              </div>
            </div>
            <p className="text-xs text-muted mb-4 leading-relaxed">{result.steps[2].description}</p>

            {/* Quick Phenotype Filter Chips */}
            <div className="flex flex-wrap gap-2 mb-4">
              <button
                type="button"
                onClick={() => {
                  setSelectedPhenotype(null);
                  setHoveredPhenotype(null);
                }}
                aria-pressed={selectedPhenotype === null}
                className={`px-2.5 py-1 rounded-chip text-xs font-medium border transition-colors ${
                  activePhenotype === null
                    ? 'bg-ink text-canvas border-ink'
                    : 'bg-surface-subtle text-muted border-line hover:text-ink'
                }`}
              >
                Semua ({result.totalBoxes})
              </button>
              {result.phenotypeRatios.map((pr) => {
                const isPinned = selectedPhenotype === pr.code;
                const isActive = activePhenotype === pr.code;
                return (
                  <button
                    key={pr.code}
                    type="button"
                    aria-pressed={isPinned}
                    onClick={() =>
                      setSelectedPhenotype((prev) => (prev === pr.code ? null : pr.code))
                    }
                    onMouseEnter={() => setHoveredPhenotype(pr.code)}
                    onMouseLeave={() => setHoveredPhenotype(null)}
                    className={`px-2.5 py-1 rounded-chip text-xs font-medium border transition-colors ${
                      isActive
                        ? 'bg-chlorophyll text-chlorophyll-fg border-chlorophyll'
                        : 'bg-surface-subtle text-ink border-line hover:border-chlorophyll'
                    }`}
                  >
                    {pr.label} (<span className="font-mono">{pr.code}</span>) · {pr.count}/{result.totalBoxes}
                  </button>
                );
              })}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-center">
                <thead>
                  <tr>
                    <th className="p-2.5 border border-line bg-surface-subtle font-mono text-xs text-muted w-24">
                      G1 \ G2
                    </th>
                    {result.parent2Gametes.map((g2) => (
                      <th
                        key={g2}
                        className="p-2.5 border border-line bg-surface-subtle font-mono text-sm font-bold text-chlorophyll"
                      >
                        {g2}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.punnettGrid.map((row, rIdx) => (
                    <tr key={result.parent1Gametes[rIdx]}>
                      <th className="p-2.5 border border-line bg-surface-subtle font-mono text-sm font-bold text-chlorophyll">
                        {result.parent1Gametes[rIdx]}
                      </th>
                      {row.map((cell) => {
                        const isHighlighted =
                          activePhenotype !== null && activePhenotype === cell.phenotypeCode;
                        const isDimmed =
                          activePhenotype !== null && activePhenotype !== cell.phenotypeCode;
                        return (
                          <td
                            key={`${cell.rowGamete}-${cell.colGamete}`}
                            onClick={() =>
                              setSelectedPhenotype((prev) =>
                                prev === cell.phenotypeCode ? null : cell.phenotypeCode
                              )
                            }
                            onMouseEnter={() => setHoveredPhenotype(cell.phenotypeCode)}
                            onMouseLeave={() => setHoveredPhenotype(null)}
                            className={`p-2.5 border border-line transition-colors cursor-pointer ${
                              isHighlighted
                                ? 'bg-chlorophyll-soft border-chlorophyll'
                                : isDimmed
                                  ? 'bg-surface opacity-45'
                                  : 'bg-surface hover:bg-surface-subtle'
                            }`}
                          >
                            <div className="font-mono text-sm font-bold text-ink">
                              {cell.genotype}
                            </div>
                            <div className="text-[11px] text-muted mt-0.5 leading-tight">
                              {cell.phenotype}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Step 4 & 5: Phenotype & Genotype Tables with Offspring Proportion Calculations */}
          <section className="specimen-plate p-5 space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-chip bg-chlorophyll text-chlorophyll-fg font-mono text-xs font-bold flex items-center justify-center shrink-0">
                04–05
              </span>
              <div>
                <h2 className="font-display text-lg font-semibold text-ink">
                  Rekap Rasio &amp; Perhitungan Jumlah Individu (Total N = {result.totalOffspring})
                </h2>
                <p className="text-xs text-muted">
                  Rumus proporsi: <MathText text={'$\\text{Jumlah Individu} = \\frac{\\text{Rasio Ditanyakan}}{\\text{Total Rasio}} \\times N$'} />
                </p>
              </div>
            </div>

            {/* Phenotype Summary Table */}
            <div>
              <h3 className="font-sans text-xs font-mono font-bold uppercase tracking-wider text-chlorophyll mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> A. Perbandingan Fenotip (Sifat Tampak)
              </h3>
              <div className="overflow-x-auto rounded-card border border-line">
                <table className="w-full text-sm text-left border-collapse">
                  <thead className="bg-surface-subtle border-b border-line text-xs font-mono uppercase text-muted">
                    <tr>
                      <th className="py-2.5 px-3">Fenotip</th>
                      <th className="py-2.5 px-3">Kode</th>
                      <th className="py-2.5 px-3 text-right">Rasio</th>
                      <th className="py-2.5 px-3 text-right">Persentase</th>
                      <th className="py-2.5 px-3">Langkah Hitung</th>
                      <th className="py-2.5 px-3 text-right">Jumlah Individu</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line tabular-nums">
                    {result.phenotypeRatios.map((item) => (
                      <tr
                        key={item.code}
                        onMouseEnter={() => setHoveredPhenotype(item.code)}
                        onMouseLeave={() => setHoveredPhenotype(null)}
                        className="hover:bg-surface-subtle/70"
                      >
                        <td className="py-2.5 px-3 font-semibold text-ink">{item.label}</td>
                        <td className="py-2.5 px-3 font-mono text-xs text-muted">{item.code}</td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold text-chlorophyll">
                          {item.count}/{result.totalBoxes} ({item.simplifiedCount})
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono text-muted">
                          {item.percentage.toFixed(2).replace('.', ',')}%
                        </td>
                        <td className="py-2.5 px-3 text-xs">
                          <MathText text={`$${item.exactFractionText}$`} />
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold text-ink">
                          {formatNumber(item.expectedIndividuals)} individu
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-2 text-xs text-muted flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-chlorophyll" />
                <span>
                  Rasio Fenotip Sederhana:{' '}
                  <strong className="font-mono text-ink">
                    {result.phenotypeRatios.map((r) => r.simplifiedCount).join(' : ')}
                  </strong>
                </span>
              </div>
            </div>

            {/* Genotype Summary Table */}
            <div>
              <h3 className="font-sans text-xs font-mono font-bold uppercase tracking-wider text-cellular mb-2">
                B. Perbandingan Genotip ({result.genotypeRatios.length} Macam Genotip)
              </h3>
              <div className="overflow-x-auto rounded-card border border-line">
                <table className="w-full text-sm text-left border-collapse">
                  <thead className="bg-surface-subtle border-b border-line text-xs font-mono uppercase text-muted">
                    <tr>
                      <th className="py-2.5 px-3">Genotip</th>
                      <th className="py-2.5 px-3 text-right">Rasio</th>
                      <th className="py-2.5 px-3 text-right">Persentase</th>
                      <th className="py-2.5 px-3">Langkah Hitung</th>
                      <th className="py-2.5 px-3 text-right">Jumlah Individu</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line tabular-nums">
                    {result.genotypeRatios.map((item) => (
                      <tr key={item.code} className="hover:bg-surface-subtle/70">
                        <td className="py-2.5 px-3 font-mono font-bold text-ink">{item.code}</td>
                        <td className="py-2.5 px-3 text-right font-mono text-cellular font-semibold">
                          {item.count}/{result.totalBoxes}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono text-muted">
                          {item.percentage.toFixed(2).replace('.', ',')}%
                        </td>
                        <td className="py-2.5 px-3 text-xs">
                          <MathText text={`$${item.exactFractionText}$`} />
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold text-ink">
                          {formatNumber(item.expectedIndividuals)} individu
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
