import React from 'react';
import {
  ALL_CHAPTERS,
  ALL_MEMORIZE_NOTES,
  KISI_KISI_CHECKLIST,
} from '../data';
import { QUIZ_QUESTIONS } from '../data/quizData';
import { ChapterId } from '../types/biology';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckSquare,
  Square,
  Sparkles,
  Dna,
  ClipboardCheck,
} from 'lucide-react';

interface HomePageProps {
  memorizedIds: string[];
  checkedKisiIds: string[];
  onToggleKisi: (id: string) => void;
  onNavigateChapter: (chapterId: ChapterId, sectionId?: string) => void;
  onNavigateHeredity: () => void;
  onNavigateLab: () => void;
  onNavigateMemorize: () => void;
  onNavigateQuiz: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  memorizedIds,
  checkedKisiIds,
  onToggleKisi,
  onNavigateChapter,
  onNavigateHeredity,
  onNavigateLab,
  onNavigateMemorize,
  onNavigateQuiz,
}) => {
  const kisiPct = Math.round((checkedKisiIds.length / KISI_KISI_CHECKLIST.length) * 100);
  const memPct = Math.round((memorizedIds.length / ALL_MEMORIZE_NOTES.length) * 100);

  return (
    <div className="space-y-8">
      {/* Editorial Specimen Hero */}
      <section className="specimen-plate p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-chip bg-chlorophyll-soft text-chlorophyll font-mono text-xs font-bold tracking-wider uppercase">
              ATLAS PEMBELAJARAN · KISI-KISI ASAS BIOLOGI KELAS XII
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-ink leading-[1.15]">
              Kuasai Seluruh Materi Biologi XII &amp; Hitungan Hereditas Tanpa Bingung
            </h1>
            <p className="text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
              Dirancang presisi mengikuti <strong>Kisi-Kisi ASAS Biologi XII</strong>: lengkap dengan bedah setiap komponen biologis, grafik &amp; simulasi percobaan interaktif, panduan <strong>5 langkah perhitungan Hukum Mendel I &amp; II</strong>, catatan <strong>Wajib Hafal</strong>, serta bank soal ASAS.
            </p>
            <div className="pt-2 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onNavigateChapter('bab1')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-chip bg-chlorophyll text-chlorophyll-fg text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <BookOpen className="w-4 h-4" /> Mulai Belajar Bab 1
              </button>
              <button
                type="button"
                onClick={onNavigateHeredity}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-chip border border-chlorophyll text-chlorophyll bg-chlorophyll-soft/40 hover:bg-chlorophyll-soft text-sm font-semibold transition-colors"
              >
                <Calculator className="w-4 h-4" /> Kalkulator Hereditas
              </button>
              <button
                type="button"
                onClick={onNavigateQuiz}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-chip border border-line bg-surface-subtle hover:border-ink text-sm font-semibold text-ink transition-colors"
              >
                <ClipboardCheck className="w-4 h-4" /> Latihan ASAS ({QUIZ_QUESTIONS.length} Soal)
              </button>
            </div>
          </div>

          {/* Study Readiness Telemetry */}
          <div className="lg:col-span-4 space-y-3 border-t lg:border-t-0 lg:border-l border-line pt-5 lg:pt-0 lg:pl-6">
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted">
              Status Kesiapan ASAS Kamu
            </div>
            <div className="p-3.5 rounded-card border border-line bg-surface-subtle">
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-ink">Checklist Kisi-Kisi</span>
                <span className="font-mono font-bold text-chlorophyll tabular-nums">
                  {checkedKisiIds.length}/{KISI_KISI_CHECKLIST.length} ({kisiPct}%)
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-line overflow-hidden">
                <div className="h-full bg-chlorophyll" style={{ width: `${kisiPct}%` }} />
              </div>
            </div>
            <div className="p-3.5 rounded-card border border-line bg-surface-subtle">
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-ink">Catatan Wajib Hafal</span>
                <span className="font-mono font-bold text-specimen-fg tabular-nums">
                  {memorizedIds.length}/{ALL_MEMORIZE_NOTES.length} ({memPct}%)
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-line overflow-hidden">
                <div className="h-full bg-specimen" style={{ width: `${memPct}%` }} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onNavigateMemorize}
                className="p-2.5 rounded-card border border-specimen/40 bg-specimen-soft/60 text-left hover:border-specimen transition-colors"
              >
                <Sparkles className="w-4 h-4 text-specimen-fg mb-1" />
                <div className="text-xs font-bold text-ink">Bank Hafalan</div>
                <div className="text-[11px] text-muted">{ALL_MEMORIZE_NOTES.length} kartu &amp; trik</div>
              </button>
              <button
                type="button"
                onClick={onNavigateLab}
                className="p-2.5 rounded-card border border-cellular/40 bg-cellular-soft/50 text-left hover:border-cellular transition-colors"
              >
                <Dna className="w-4 h-4 text-cellular mb-1" />
                <div className="text-xs font-bold text-ink">Lab Molekuler</div>
                <div className="text-[11px] text-muted">DNA &amp; Hitung ATP</div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Specimen Chapter Cards */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-chlorophyll font-semibold">
              INDEKS MATERI LENGKAP · 5 BAB UTAMA
            </span>
            <h2 className="font-display text-2xl font-bold text-ink mt-0.5">
              Pilih Bab untuk Bedah Komponen &amp; Contoh Soal
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ALL_CHAPTERS.map((ch) => {
            const memCount = ch.sections.reduce((acc, s) => acc + s.memorizeNotes.length, 0);
            const compCount = ch.sections.reduce((acc, s) => acc + (s.components?.length ?? 0), 0);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onNavigateChapter(ch.id)}
                className="specimen-plate p-5 text-left hover:border-chlorophyll transition-colors flex flex-col justify-between gap-4 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="px-2 py-0.5 rounded-chip bg-chlorophyll-soft text-chlorophyll font-mono text-xs font-bold">
                      BAB {ch.number}
                    </span>
                    <span className="text-[11px] font-mono text-muted tabular-nums">
                      {compCount} komponen · {memCount} wajib hafal
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-ink group-hover:text-chlorophyll transition-colors">
                    {ch.title}
                  </h3>
                  <p className="text-xs text-muted mt-1.5 leading-relaxed">{ch.tagline}</p>
                </div>

                <div className="pt-3 border-t border-line flex items-center justify-between text-xs font-semibold text-chlorophyll">
                  <span>Pelajari Bab {ch.number}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>
            );
          })}

          {/* Dedicated 6th Bento Card: Step-by-Step Heredity Lab */}
          <button
            type="button"
            onClick={onNavigateHeredity}
            className="rounded-card border border-chlorophyll/50 bg-chlorophyll-soft/45 p-5 text-left hover:border-chlorophyll transition-colors flex flex-col justify-between gap-4 group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="px-2 py-0.5 rounded-chip bg-chlorophyll text-chlorophyll-fg font-mono text-xs font-bold">
                  LAB HITUNGAN
                </span>
                <span className="text-[11px] font-mono text-chlorophyll font-semibold">
                  5 Langkah Baku
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-ink">
                Kalkulator &amp; Papan Punnett Hereditas
              </h3>
              <p className="text-xs text-muted mt-1.5 leading-relaxed">
                Simulasikan Monohibrid (Dominan/Intermediet) &amp; Dihibrid lengkap dengan rumus gamet 2<sup>n</sup>, papan Punnett interaktif, rasio, dan hitung jumlah individu!
              </p>
            </div>
            <div className="pt-3 border-t border-chlorophyll/25 flex items-center justify-between text-xs font-bold text-chlorophyll">
              <span>Buka Kalkulator Hereditas</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </button>
        </div>
      </section>

      {/* Interactive Kisi-Kisi ASAS Checklist */}
      <section className="specimen-plate p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-line">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-chlorophyll font-semibold">
              SESUAI DOKUMEN RESMI · KISI-KISI ASAS BIOLOGI KELAS XII
            </span>
            <h2 className="font-display text-xl font-bold text-ink mt-0.5">
              Checklist Penguasaan Kisi-Kisi ({checkedKisiIds.length}/{KISI_KISI_CHECKLIST.length} Selesai)
            </h2>
          </div>
          <span className="text-xs text-muted">
            Centang indikator yang sudah kamu kuasai atau klik untuk langsung melompat ke materinya.
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {KISI_KISI_CHECKLIST.map((item) => {
            const checked = checkedKisiIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`p-3 rounded-card border flex items-start gap-3 transition-colors ${
                  checked
                    ? 'border-chlorophyll/40 bg-chlorophyll-soft/35'
                    : 'border-line bg-surface hover:bg-surface-subtle/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onToggleKisi(item.id)}
                  aria-label={`Tandai kisi-kisi ${item.topic}`}
                  className="mt-0.5 text-chlorophyll shrink-0"
                >
                  {checked ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4 text-muted" />}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateChapter(item.chapterId, item.sectionId)}
                  className="text-left flex-1 group"
                >
                  <span className="font-mono text-[10px] font-bold uppercase text-chlorophyll mr-2">
                    {item.chapterLabel}
                  </span>
                  <span
                    className={`text-xs sm:text-sm leading-snug group-hover:underline ${
                      checked ? 'line-through text-muted' : 'text-ink'
                    }`}
                  >
                    {item.topic}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
