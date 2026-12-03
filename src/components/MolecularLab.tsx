import React, { useMemo, useState } from 'react';
import {
  simulateProteinSynthesis,
  calculateRespirationAtp,
} from '../utils/molecularEngine';
import { Dna, Flame, AlertCircle, ArrowRight } from 'lucide-react';

const DNA_PRESETS = [
  { label: 'Contoh ASAS 1 (Ada Start & Stop)', type: 'template' as const, seq: 'TAC GGA CGT ACC ATT' },
  { label: 'Contoh ASAS 2 (Stop UAG di Tengah)', type: 'coding' as const, seq: 'ATG TTT GGG TAG CCC' },
  { label: 'Contoh ASAS 3 (Polipeptida Pendek)', type: 'template' as const, seq: 'TAC AAA CCC TTT ACT' },
];

export const MolecularLab: React.FC = () => {
  const [dnaInput, setDnaInput] = useState<string>('TAC GGA CGT ACC ATT');
  const [inputType, setInputType] = useState<'template' | 'coding'>('template');

  const [glucoseInput, setGlucoseInput] = useState<string>('1');
  const [cellType, setCellType] = useState<
    'eukariotik' | 'prokariotik' | 'fermentasi-alkohol' | 'fermentasi-laktat'
  >('eukariotik');

  const glucoseCount = useMemo(() => {
    const parsed = Number(glucoseInput);
    if (!Number.isFinite(parsed) || parsed < 1) return 1;
    return Math.min(100, Math.floor(parsed));
  }, [glucoseInput]);

  const synth = useMemo(() => {
    try {
      return { data: simulateProteinSynthesis(dnaInput, inputType), error: null };
    } catch (e) {
      return {
        data: null,
        error: e instanceof Error ? e.message : 'Urutan basa tidak valid.',
      };
    }
  }, [dnaInput, inputType]);

  const atp = useMemo(
    () => calculateRespirationAtp(glucoseCount, cellType),
    [glucoseCount, cellType]
  );

  return (
    <div className="space-y-8">
      {/* Lab 1: Protein Synthesis Simulator */}
      <section className="specimen-plate p-5 sm:p-6 space-y-5">
        <div className="pb-4 border-b border-line">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cellular font-semibold mb-1.5">
            <Dna className="w-4 h-4" />
            <span>LAB MOLEKULER 01 · BAB 3 MATERI GENETIK</span>
          </div>
          <h1 className="font-display text-2xl font-bold text-ink">
            Simulator Transkripsi &amp; Translasi (Sintesis Protein)
          </h1>
          <p className="text-sm text-muted mt-1">
            Ketik urutan basa DNA (A, T, G, C) dari soal latihanmu untuk melihat konversi langkah demi langkah ke <strong>mRNA (Kodon)</strong>, <strong>tRNA (Antikodon)</strong>, dan urutan <strong>Asam Amino</strong> secara otomatis.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {DNA_PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setInputType(p.type);
                setDnaInput(p.seq);
              }}
              className="px-3 py-1.5 rounded-chip border border-line bg-surface-subtle hover:border-chlorophyll text-xs font-medium text-ink transition-colors"
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-4">
            <label htmlFor="dna-strand-type" className="block text-xs font-mono uppercase text-muted mb-1.5">
              Jenis Untai DNA yang Diketahui
            </label>
            <select
              id="dna-strand-type"
              value={inputType}
              onChange={(e) => setInputType(e.target.value as 'template' | 'coding')}
              className="w-full h-10 px-3 rounded-card border border-line bg-surface text-sm font-medium text-ink"
            >
              <option value="template">DNA Template / Antisense (3&apos; → 5&apos;)</option>
              <option value="coding">DNA Coding / Sense (5&apos; → 3&apos;)</option>
            </select>
          </div>
          <div className="md:col-span-8">
            <label htmlFor="dna-sequence-input" className="block text-xs font-mono uppercase text-muted mb-1.5">
              Urutan Basa Nitrogen DNA (A, T, G, C — Spasi/Strip Otomatis Diabaikan)
            </label>
            <input
              id="dna-sequence-input"
              type="text"
              value={dnaInput}
              onChange={(e) => setDnaInput(e.target.value)}
              placeholder="Contoh: TAC GGA CGT ACC ATT"
              className="w-full h-10 px-3 rounded-card border border-line bg-surface font-mono text-sm font-bold tracking-wider text-ink uppercase"
            />
          </div>
        </div>

        {synth.error && (
          <div className="p-3.5 rounded-card border border-crimson/40 bg-crimson-soft text-crimson text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{synth.error}</span>
          </div>
        )}

        {synth.data && (
          <div className="space-y-4">
            {/* Triplet Alignment Table */}
            <div className="overflow-x-auto rounded-card border border-line">
              <table className="w-full text-center border-collapse font-mono text-xs">
                <thead>
                  <tr className="bg-surface-subtle border-b border-line text-muted">
                    <th className="py-2 px-3 text-left font-sans font-semibold">Tahap / Untai</th>
                    {synth.data.triplets.map((_, idx) => (
                      <th key={idx} className="py-2 px-3 border-l border-line">
                        Triplet {idx + 1}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  <tr>
                    <td className="py-2.5 px-3 text-left font-sans font-semibold text-ink bg-surface-subtle/50">
                      DNA Template (3&apos;→5&apos;)
                    </td>
                    {synth.data.triplets.map((t, i) => (
                      <td key={i} className="py-2.5 px-3 border-l border-line font-bold text-ink">
                        {t.dnaTemplate}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 text-left font-sans font-semibold text-muted bg-surface-subtle/50">
                      DNA Coding (5&apos;→3&apos;)
                    </td>
                    {synth.data.triplets.map((t, i) => (
                      <td key={i} className="py-2.5 px-3 border-l border-line text-muted">
                        {t.dnaCoding}
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-chlorophyll-soft/40">
                    <td className="py-2.5 px-3 text-left font-sans font-bold text-chlorophyll">
                      mRNA / Kodon (5&apos;→3&apos;)
                    </td>
                    {synth.data.triplets.map((t, i) => (
                      <td key={i} className="py-2.5 px-3 border-l border-line font-bold text-chlorophyll">
                        {t.mRNA}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 text-left font-sans font-semibold text-cellular bg-surface-subtle/50">
                      tRNA / Antikodon
                    </td>
                    {synth.data.triplets.map((t, i) => (
                      <td key={i} className="py-2.5 px-3 border-l border-line text-cellular">
                        {t.isStop ? '— (Stop)' : t.tRNA}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 text-left font-sans font-bold text-ink bg-surface-subtle/50">
                      Asam Amino (Translasi)
                    </td>
                    {synth.data.triplets.map((t, i) => (
                      <td
                        key={i}
                        className={`py-2.5 px-3 border-l border-line font-sans font-semibold ${
                          t.isStop
                            ? 'bg-crimson-soft text-crimson'
                            : t.translated
                              ? 'bg-specimen-soft/50 text-ink'
                              : 'text-muted line-through opacity-60'
                        }`}
                      >
                        {t.aminoAcid}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Polypeptide Output Box */}
            <div className="rounded-card border border-chlorophyll/40 bg-chlorophyll-soft/40 p-4">
              <div className="text-xs font-mono font-bold uppercase text-chlorophyll mb-2">
                Hasil Polipeptida ({synth.data.polypeptideChain.length} Asam Amino Terbentuk):
              </div>
              {synth.data.polypeptideChain.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2">
                  {synth.data.polypeptideChain.map((aa, i) => (
                    <React.Fragment key={i}>
                      <span className="px-2.5 py-1 rounded-chip bg-surface border border-chlorophyll/40 text-xs font-semibold text-ink">
                        {aa}
                      </span>
                      {i < synth.data.polypeptideChain.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-chlorophyll" />
                      )}
                    </React.Fragment>
                  ))}
                  {synth.data.stoppedAtCodon && (
                    <span className="px-2.5 py-1 rounded-chip bg-crimson-soft border border-crimson/40 text-xs font-mono font-bold text-crimson">
                      STOP ({synth.data.stoppedAtCodon})
                    </span>
                  )}
                </div>
              ) : (
                <p className="text-xs text-muted">Belum ada rantai asam amino yang diterjemahkan (berhenti pada kodon stop).</p>
              )}
              {!synth.data.hasStartCodon && (
                <p className="text-[11px] font-mono text-specimen-fg mt-2">
                  Catatan: Urutan tidak mengandung kodon start (AUG), sehingga seluruh triplet tetap diterjemahkan untuk latihan pencocokan tabel kodon.
                </p>
              )}
              {synth.data.remainderBases && (
                <p className="text-[11px] font-mono text-muted mt-2">
                  Catatan: Sisa {synth.data.remainderBases.length} basa ({synth.data.remainderBases}) tidak membentuk triplet penuh (3 basa).
                </p>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Lab 2: Respiration ATP Calculator */}
      <section className="specimen-plate p-5 sm:p-6 space-y-5">
        <div className="pb-4 border-b border-line">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-specimen-fg font-semibold mb-1.5">
            <Flame className="w-4 h-4" />
            <span>LAB METABOLISME 02 · BAB 2 KATABOLISME</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-ink">
            Kalkulator ATP &amp; Produk Respirasi Sel (Aerob vs Fermentasi)
          </h2>
          <p className="text-sm text-muted mt-1">
            Bandingkan perolehan ATP, NADH, FADH₂, dan CO₂ pada sel eukariotik (36 ATP), prokariotik (38 ATP), fermentasi alkohol, dan fermentasi asam laktat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-4">
            <label htmlFor="glucose-count" className="block text-xs font-mono uppercase text-muted mb-1.5">
              Jumlah Molekul Glukosa (C₆H₁₂O₆)
            </label>
            <input
              id="glucose-count"
              type="number"
              min={1}
              max={100}
              value={glucoseInput}
              onChange={(e) => {
                const raw = e.target.value;
                if (raw === '') {
                  setGlucoseInput('');
                  return;
                }
                const num = Number(raw);
                if (Number.isFinite(num) && num >= 0) {
                  setGlucoseInput(String(Math.min(100, Math.floor(num))));
                }
              }}
              onBlur={() => {
                const parsed = Number(glucoseInput);
                if (!Number.isFinite(parsed) || parsed < 1) {
                  setGlucoseInput('1');
                }
              }}
              className="w-full h-10 px-3 rounded-card border border-line bg-surface font-mono font-bold text-sm text-ink tabular-nums"
            />
          </div>
          <div className="md:col-span-8">
            <label htmlFor="cell-respiration-type" className="block text-xs font-mono uppercase text-muted mb-1.5">
              Jalur Metabolisme / Jenis Sel
            </label>
            <select
              id="cell-respiration-type"
              value={cellType}
              onChange={(e) => setCellType(e.target.value as typeof cellType)}
              className="w-full h-10 px-3 rounded-card border border-line bg-surface text-sm font-medium text-ink"
            >
              <option value="eukariotik">Respirasi Aerob — Sel Eukariotik (36 ATP bersih / glukosa)</option>
              <option value="prokariotik">Respirasi Aerob — Sel Prokariotik (38 ATP / glukosa)</option>
              <option value="fermentasi-alkohol">Respirasi Anaerob — Fermentasi Alkohol (Ragi · 2 ATP + CO₂)</option>
              <option value="fermentasi-laktat">Respirasi Anaerob — Fermentasi Asam Laktat (Otot · 2 ATP, tanpa CO₂)</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto rounded-card border border-line">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-surface-subtle border-b border-line text-xs font-mono uppercase text-muted">
              <tr>
                <th className="py-2.5 px-3">Tahapan</th>
                <th className="py-2.5 px-3">Tempat</th>
                <th className="py-2.5 px-3 text-right">ATP Langsung</th>
                <th className="py-2.5 px-3 text-right">NADH</th>
                <th className="py-2.5 px-3 text-right">FADH₂</th>
                <th className="py-2.5 px-3 text-right">CO₂</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line tabular-nums">
              {atp.stages.map((s) => (
                <tr key={s.name}>
                  <td className="py-2.5 px-3 font-semibold text-ink">{s.name}</td>
                  <td className="py-2.5 px-3 text-xs text-muted">{s.location}</td>
                  <td className="py-2.5 px-3 text-right font-mono">{s.directAtp}</td>
                  <td className="py-2.5 px-3 text-right font-mono">{s.nadh}</td>
                  <td className="py-2.5 px-3 text-right font-mono">{s.fadh2}</td>
                  <td className="py-2.5 px-3 text-right font-mono">{s.co2}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-card border border-chlorophyll/40 bg-chlorophyll-soft/50">
            <div className="text-[11px] font-mono uppercase text-muted">Total Energi Bersih</div>
            <div className="text-2xl font-display font-bold text-chlorophyll tabular-nums mt-0.5">
              {atp.totalAtp} ATP
            </div>
            {atp.transportCost > 0 && (
              <div className="text-[11px] text-muted mt-1">
                (Dikurangi {atp.transportCost} ATP untuk transpor NADH sitoplasma → mitokondria)
              </div>
            )}
          </div>
          <div className="p-3.5 rounded-card border border-line bg-surface-subtle">
            <div className="text-[11px] font-mono uppercase text-muted">Total Pelepasan CO₂</div>
            <div className="text-2xl font-display font-bold text-ink tabular-nums mt-0.5">
              {atp.totalCo2} CO₂
            </div>
          </div>
          <div className="p-3.5 rounded-card border border-line bg-surface-subtle">
            <div className="text-[11px] font-mono uppercase text-muted">Ringkasan Produk Akhir</div>
            <div className="text-xs font-mono font-semibold text-ink mt-1.5 leading-relaxed">
              {atp.byproductSummary}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
