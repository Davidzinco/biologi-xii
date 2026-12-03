import React, { useState } from 'react';
import { ChapterData, MustMemorizeNote, WorkedExample } from '../types/biology';
import { MathText, FormulaBlock } from './MathText';
import { BioDiagram } from './BioDiagrams';
import {
  BookmarkCheck,
  Bookmark,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  AlertTriangle,
  Layers,
  CheckCircle2,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';

interface ChapterViewProps {
  chapter: ChapterData;
  memorizedIds: string[];
  onToggleMemorized: (id: string) => void;
  onJumpToHeredity: () => void;
  onStartChapterQuiz: () => void;
  onNextChapter?: () => void;
  nextChapterLabel?: string;
}

const PRIORITY_META = {
  'sangat-sering': {
    label: 'WAJIB HAFAL · SERING KELUAR',
    badgeClass: 'bg-specimen text-specimen-on',
    boxClass: 'border-specimen/50 bg-specimen-soft/60',
  },
  'kunci-hitungan': {
    label: 'WAJIB HAFAL · KUNCI HITUNGAN',
    badgeClass: 'bg-chlorophyll text-chlorophyll-fg',
    boxClass: 'border-chlorophyll/50 bg-chlorophyll-soft/50',
  },
  'jebakan-soal': {
    label: 'AWAS JEBAKAN SOAL ASAS!',
    badgeClass: 'bg-crimson text-crimson-on',
    boxClass: 'border-crimson/40 bg-crimson-soft/55',
  },
};

const MemorizeCard: React.FC<{
  note: MustMemorizeNote;
  isMemorized: boolean;
  onToggle: (id: string) => void;
}> = ({ note, isMemorized, onToggle }) => {
  const meta = PRIORITY_META[note.priority];
  return (
    <div className={`rounded-card border p-4 sm:p-5 ${meta.boxClass}`}>
      <div className="flex flex-wrap items-start justify-between gap-2 mb-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-chip font-mono text-[10px] font-bold tracking-wide ${meta.badgeClass}`}>
            {note.priority === 'jebakan-soal' ? (
              <AlertTriangle className="w-3 h-3" />
            ) : (
              <Lightbulb className="w-3 h-3" />
            )}
            {meta.label}
          </span>
          <span className="text-xs font-mono text-muted">{note.topic}</span>
        </div>
        <button
          type="button"
          onClick={() => onToggle(note.id)}
          aria-pressed={isMemorized}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-chip text-xs font-semibold border transition-colors ${
            isMemorized
              ? 'bg-chlorophyll text-chlorophyll-fg border-chlorophyll'
              : 'bg-surface text-ink border-line hover:border-chlorophyll'
          }`}
        >
          {isMemorized ? (
            <>
              <BookmarkCheck className="w-3.5 h-3.5" /> Sudah Hafal
            </>
          ) : (
            <>
              <Bookmark className="w-3.5 h-3.5" /> Tandai Hafal
            </>
          )}
        </button>
      </div>

      <h4 className="font-display text-base font-bold text-ink">
        <MathText text={note.title} />
      </h4>
      <p className="text-sm text-ink/90 mt-1.5 leading-relaxed">
        <MathText text={note.content} />
      </p>

      {note.mnemonic && (
        <div className="mt-3 px-3 py-2 rounded-chip bg-surface/90 border border-line text-xs text-ink">
          <strong className="font-mono text-specimen-fg">Trik Hafalan / Jembatan Keledai: </strong>
          <MathText text={note.mnemonic} />
        </div>
      )}

      {note.examTip && (
        <div className="mt-2 text-xs text-muted leading-relaxed">
          <strong className="text-ink">Tips Ujian ASAS: </strong>
          <MathText text={note.examTip} />
        </div>
      )}
    </div>
  );
};

const WorkedExampleCard: React.FC<{ example: WorkedExample }> = ({ example }) => {
  const [revealedCount, setRevealedCount] = useState<number>(example.steps.length);
  const allRevealed = revealedCount >= example.steps.length;

  return (
    <div className="specimen-plate p-4 sm:p-5 my-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-line">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-chip bg-cellular-soft text-cellular font-mono text-[10px] font-bold uppercase">
            CONTOH SOAL · {example.difficulty}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRevealedCount(allRevealed ? 0 : example.steps.length)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-chlorophyll hover:underline"
          >
            {allRevealed ? (
              <>
                Sembunyikan Pembahasan <ChevronUp className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                Tampilkan Semua Langkah <ChevronDown className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </div>

      <h4 className="font-display text-base font-bold text-ink mb-2">
        <MathText text={example.title} />
      </h4>
      <div className="p-3.5 rounded-card bg-surface-subtle border border-line text-sm text-ink leading-relaxed">
        <MathText text={example.question} />
      </div>

      {example.given && example.given.length > 0 && (
        <div className="mt-3 text-xs text-muted">
          <span className="font-mono font-bold text-ink uppercase">Diketahui: </span>
          {example.given.map((g, idx) => (
            <span key={idx} className="inline-block mr-3 mt-1">
              • <MathText text={g} />
            </span>
          ))}
        </div>
      )}

      {revealedCount === 0 ? (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setRevealedCount(1)}
            className="px-3.5 py-2 rounded-chip bg-chlorophyll text-chlorophyll-fg text-xs font-semibold hover:opacity-90"
          >
            Buka Langkah 1 dari {example.steps.length}
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-2.5">
          {example.steps.slice(0, revealedCount).map((st, idx) => (
            <div key={idx} className="flex gap-3 p-3 rounded-card border border-line bg-surface">
              <span className="w-6 h-6 rounded-chip bg-chlorophyll-soft text-chlorophyll font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <div className="text-sm leading-relaxed">
                <div className="font-semibold text-ink">
                  <MathText text={st.label} />
                </div>
                <div className="text-muted text-xs sm:text-sm mt-0.5">
                  <MathText text={st.detail} />
                </div>
              </div>
            </div>
          ))}

          {!allRevealed ? (
            <button
              type="button"
              onClick={() => setRevealedCount((c) => c + 1)}
              className="px-3.5 py-2 rounded-chip border border-chlorophyll text-chlorophyll text-xs font-semibold hover:bg-chlorophyll-soft/50"
            >
              Lanjut Langkah {revealedCount + 1} →
            </button>
          ) : (
            <div className="p-3.5 rounded-card border border-chlorophyll/50 bg-chlorophyll-soft/45 space-y-1.5">
              <div className="text-xs font-mono font-bold text-chlorophyll uppercase flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Jawaban Akhir
              </div>
              <div className="text-sm font-semibold text-ink">
                <MathText text={example.finalAnswer} />
              </div>
              <div className="text-xs text-muted pt-1 border-t border-chlorophyll/20">
                <strong className="text-ink">Intisari: </strong>
                <MathText text={example.keyTakeaway} />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  memorizedIds,
  onToggleMemorized,
  onJumpToHeredity,
  onStartChapterQuiz,
  onNextChapter,
  nextChapterLabel,
}) => {
  return (
    <article className="space-y-8">
      {/* Specimen Plate Header */}
      <header className="specimen-plate p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-chip bg-chlorophyll text-chlorophyll-fg font-mono text-xs font-bold tracking-wider">
            SPECIMEN PLATE · BAB {chapter.number}
          </span>
          <button
            type="button"
            onClick={onStartChapterQuiz}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-chip border border-line bg-surface-subtle hover:border-chlorophyll text-xs font-semibold text-ink transition-colors"
          >
            <GraduationCap className="w-4 h-4 text-chlorophyll" />
            Latihan Soal Bab {chapter.number}
          </button>
        </div>

        <h1 className="font-display text-2xl sm:text-4xl font-bold text-ink">
          {chapter.title}
        </h1>
        <p className="text-sm sm:text-base font-medium text-chlorophyll mt-1">
          {chapter.subtitle}
        </p>
        <p className="text-sm text-muted mt-3 leading-relaxed max-w-4xl">
          <MathText text={chapter.overview} />
        </p>

        {/* Kisi-kisi Tags */}
        <div className="mt-5 pt-4 border-t border-line">
          <div className="text-[11px] font-mono uppercase tracking-wider text-muted mb-2">
            Cakupan Kisi-Kisi ASAS Biologi XII pada Bab Ini:
          </div>
          <div className="flex flex-wrap gap-2">
            {chapter.kisiKisiItems.map((item) => (
              <span
                key={item}
                className="px-2.5 py-1 rounded-chip bg-surface-subtle border border-line text-xs text-ink"
              >
                ✓ {item}
              </span>
            ))}
          </div>
        </div>

        {/* Sub-section Quick Jump */}
        <div className="mt-4 flex flex-wrap gap-2">
          {chapter.sections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="text-xs font-semibold text-chlorophyll hover:underline px-2 py-1 rounded-chip bg-chlorophyll-soft/45"
            >
              {sec.title}
            </a>
          ))}
        </div>
      </header>

      {/* Sections */}
      {chapter.sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="scroll-mt-20 space-y-5 pt-2"
        >
          <div className="border-b border-line pb-3">
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted">
              Kisi-Kisi: {section.kisiKisiRef}
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mt-1">
              {section.title}
            </h2>
            <p className="text-sm text-muted mt-2 leading-relaxed">
              <MathText text={section.summary} />
            </p>
          </div>

          {section.formulaBlock && (
            <FormulaBlock latex={section.formulaBlock} label="Persamaan / Rumus Kunci" />
          )}

          {/* Component Breakdown Grid */}
          {section.components && section.components.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-ink">
                <Layers className="w-4 h-4 text-chlorophyll" />
                <span>Bedah Lengkap Setiap Komponen ({section.components.length} Komponen)</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {section.components.map((comp) => (
                  <div
                    key={comp.name}
                    className="specimen-plate p-4 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <h3 className="font-sans text-sm font-bold text-ink">
                          {comp.name}
                        </h3>
                        {comp.locationOrCategory && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-chip bg-surface-subtle border border-line text-muted">
                            {comp.locationOrCategory}
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-semibold text-chlorophyll mb-1.5">
                        <MathText text={comp.role} />
                      </p>
                      <p className="text-xs text-muted leading-relaxed">
                        <MathText text={comp.detail} />
                      </p>
                    </div>
                    {comp.example && (
                      <div className="mt-2 pt-2 border-t border-line text-[11px] text-ink/90">
                        <strong className="font-mono text-muted">Contoh: </strong>
                        <MathText text={comp.example} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Concept Bullets */}
          {section.bullets && section.bullets.length > 0 && (
            <div className="specimen-plate p-4 sm:p-5 space-y-3">
              {section.bullets.map((b) => (
                <div key={b.term} className="text-sm leading-relaxed">
                  <strong className="text-ink">• <MathText text={b.term} />: </strong>
                  <span className="text-muted">
                    <MathText text={b.explanation} />
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Interactive Diagram */}
          {section.diagramId && (
            <BioDiagram id={section.diagramId} onJumpToHeredity={onJumpToHeredity} />
          )}

          {/* Comparison Table */}
          {section.table && (
            <div className="specimen-plate overflow-hidden">
              <div className="px-4 py-3 bg-surface-subtle border-b border-line">
                <h3 className="font-sans text-sm font-bold text-ink">
                  {section.table.title}
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-line bg-surface-subtle/60 text-muted font-mono text-[11px] uppercase">
                      {section.table.headers.map((h) => (
                        <th key={h} className="py-2.5 px-3.5 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line tabular-nums">
                    {section.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-surface-subtle/50">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-2.5 px-3.5 align-top leading-relaxed ${
                              cIdx === 0 ? 'font-semibold text-ink' : 'text-muted'
                            }`}
                          >
                            <MathText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {section.table.footnote && (
                <div className="px-4 py-2.5 bg-surface-subtle/50 border-t border-line text-xs text-muted">
                  <strong className="text-ink">Catatan: </strong>
                  <MathText text={section.table.footnote} />
                </div>
              )}
            </div>
          )}

          {/* Must-Memorize Notes */}
          {section.memorizeNotes.length > 0 && (
            <div className="space-y-3">
              {section.memorizeNotes.map((note) => (
                <MemorizeCard
                  key={note.id}
                  note={note}
                  isMemorized={memorizedIds.includes(note.id)}
                  onToggle={onToggleMemorized}
                />
              ))}
            </div>
          )}

          {/* Worked Examples */}
          {section.examples && section.examples.length > 0 && (
            <div>
              {section.examples.map((ex) => (
                <WorkedExampleCard key={ex.id} example={ex} />
              ))}
            </div>
          )}
        </section>
      ))}

      {/* Chapter Footer Navigation */}
      <footer className="specimen-plate p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-muted uppercase">Selesai Mempelajari Bab {chapter.number}?</div>
          <div className="text-sm font-semibold text-ink mt-0.5">
            Uji pemahamanmu lewat latihan soal khusus Bab {chapter.number} atau lanjut ke bab berikutnya.
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onStartChapterQuiz}
            className="px-4 py-2 rounded-chip border border-chlorophyll text-chlorophyll text-sm font-semibold hover:bg-chlorophyll-soft/50 transition-colors"
          >
            Latihan Soal Bab {chapter.number}
          </button>
          {onNextChapter && nextChapterLabel && (
            <button
              type="button"
              onClick={onNextChapter}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-chip bg-chlorophyll text-chlorophyll-fg text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Lanjut: {nextChapterLabel} <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </footer>
    </article>
  );
};
