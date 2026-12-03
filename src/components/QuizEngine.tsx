import React, { useMemo, useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/quizData';
import { ALL_CHAPTERS, CHAPTER_MAP } from '../data';
import { ChapterId } from '../types/biology';
import { MathText } from './MathText';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  Lightbulb,
  ClipboardCheck,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';

interface QuizEngineProps {
  initialChapterFilter?: 'all' | ChapterId;
  onJumpToChapter: (chapterId: ChapterId) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

export const QuizEngine: React.FC<QuizEngineProps> = ({
  initialChapterFilter = 'all',
  onJumpToChapter,
}) => {
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterId>(initialChapterFilter);
  const [mode, setMode] = useState<'practice' | 'exam'>('practice');
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  const questions = useMemo(() => {
    if (chapterFilter === 'all') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.chapterId === chapterFilter);
  }, [chapterFilter]);

  const safeIdx = Math.min(currentIdx, Math.max(0, questions.length - 1));
  const currentQ = questions[safeIdx];

  const resetQuiz = (nextFilter?: 'all' | ChapterId, nextMode?: 'practice' | 'exam') => {
    if (nextFilter !== undefined) setChapterFilter(nextFilter);
    if (nextMode !== undefined) setMode(nextMode);
    setAnswers({});
    setCurrentIdx(0);
    setSubmitted(false);
  };

  const selectOption = (qId: string, optionIdx: number) => {
    if (submitted) return;
    if (mode === 'practice' && answers[qId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const score = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  const chapterBreakdown = useMemo(() => {
    return ALL_CHAPTERS.map((ch) => {
      const chQs = questions.filter((q) => q.chapterId === ch.id);
      const chCorrect = chQs.filter((q) => answers[q.id] === q.correctIndex).length;
      return {
        chapter: ch,
        total: chQs.length,
        correct: chCorrect,
      };
    }).filter((b) => b.total > 0);
  }, [questions, answers]);

  const showResultForCurrent =
    currentQ &&
    (submitted || (mode === 'practice' && answers[currentQ.id] !== undefined));

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="specimen-plate p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-chlorophyll font-semibold mb-1.5">
              <ClipboardCheck className="w-4 h-4" />
              <span>LATIHAN SOAL &amp; SIMULASI ASAS BIOLOGI XII ({questions.length} SOAL)</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              Bank Soal Kisi-Kisi ASAS &amp; Pembahasan Lengkap
            </h1>
            <p className="text-sm text-muted mt-1">
              Seluruh soal disusun sesuai kisi-kisi ASAS Biologi Kelas XII (termasuk tabel data percobaan katalase, sintesis protein, dan hitungan hereditas).
            </p>
          </div>
          <button
            type="button"
            onClick={() => resetQuiz()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-chip border border-line bg-surface-subtle hover:border-chlorophyll text-xs font-semibold text-ink"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Ulangi Sesi
          </button>
        </div>

        {/* Filters */}
        <div className="mt-4 pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <select
              aria-label="Filter bab soal"
              value={chapterFilter}
              onChange={(e) => resetQuiz(e.target.value as 'all' | ChapterId)}
              className="h-9 px-3 rounded-chip border border-line bg-surface text-xs font-semibold text-ink"
            >
              <option value="all">Semua Bab — Simulasi ASAS ({QUIZ_QUESTIONS.length} Soal)</option>
              <option value="bab1">Bab 1: Pertumbuhan &amp; Perkembangan</option>
              <option value="bab2">Bab 2: Metabolisme</option>
              <option value="bab3">Bab 3: Materi Genetik</option>
              <option value="bab4">Bab 4: Pembelahan Sel</option>
              <option value="bab5">Bab 5: Hukum Mendel I &amp; II</option>
            </select>

            <div className="inline-flex rounded-chip border border-line bg-surface-subtle p-1">
              <button
                type="button"
                onClick={() => resetQuiz(undefined, 'practice')}
                className={`px-3 py-1 text-xs font-semibold rounded-chip transition-colors ${
                  mode === 'practice' ? 'bg-chlorophyll text-chlorophyll-fg' : 'text-muted hover:text-ink'
                }`}
              >
                Mode Latihan (Pembahasan Langsung)
              </button>
              <button
                type="button"
                onClick={() => resetQuiz(undefined, 'exam')}
                className={`px-3 py-1 text-xs font-semibold rounded-chip transition-colors ${
                  mode === 'exam' ? 'bg-chlorophyll text-chlorophyll-fg' : 'text-muted hover:text-ink'
                }`}
              >
                Mode Ujian (Nilai di Akhir)
              </button>
            </div>
          </div>

          <div className="text-xs font-mono text-muted tabular-nums">
            Terjawab: <strong className="text-ink">{answeredCount}/{questions.length}</strong>
          </div>
        </div>
      </header>

      {/* Final Report Banner if Submitted */}
      {submitted && (
        <section className="specimen-plate p-5 sm:p-6 border-chlorophyll/50 bg-chlorophyll-soft/35 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-card bg-chlorophyll text-chlorophyll-fg flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono uppercase text-chlorophyll font-bold">
                  HASIL EVALUASI ASAS BIOLOGI XII
                </div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-ink tabular-nums">
                  Skor {score} / 100{' '}
                  <span className="text-sm font-sans font-normal text-muted">
                    ({correctCount} benar dari {questions.length} soal)
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => resetQuiz()}
              className="px-4 py-2 rounded-chip bg-chlorophyll text-chlorophyll-fg text-sm font-semibold hover:opacity-90"
            >
              Coba Lagi
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 pt-2">
            {chapterBreakdown.map((b) => {
              const pct = Math.round((b.correct / b.total) * 100);
              return (
                <button
                  key={b.chapter.id}
                  type="button"
                  onClick={() => onJumpToChapter(b.chapter.id)}
                  className="text-left p-3 rounded-card border border-line bg-surface hover:border-chlorophyll transition-colors"
                >
                  <div className="text-[11px] font-mono text-muted">BAB {b.chapter.number}</div>
                  <div className="text-xs font-semibold text-ink truncate">{b.chapter.title}</div>
                  <div className="mt-1.5 flex items-center justify-between font-mono text-xs tabular-nums">
                    <span className={pct >= 75 ? 'text-chlorophyll font-bold' : 'text-crimson font-bold'}>
                      {b.correct}/{b.total} ({pct}%)
                    </span>
                    <span className="text-[10px] text-muted underline">Review</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Question Number Strip */}
      <div className="flex flex-wrap gap-1.5">
        {questions.map((q, idx) => {
          const picked = answers[q.id];
          const isCurrent = idx === safeIdx;
          const isRevealed = submitted || (mode === 'practice' && picked !== undefined);
          let pillClass = 'bg-surface border-line text-muted hover:text-ink';
          if (isRevealed && picked !== undefined) {
            pillClass =
              picked === q.correctIndex
                ? 'bg-chlorophyll-soft border-chlorophyll text-chlorophyll font-bold'
                : 'bg-crimson-soft border-crimson text-crimson font-bold';
          } else if (picked !== undefined) {
            pillClass = 'bg-cellular-soft border-cellular text-cellular font-bold';
          }
          if (isCurrent) {
            pillClass += ' ring-2 ring-chlorophyll ring-offset-1 ring-offset-canvas';
          }
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setCurrentIdx(idx)}
              className={`w-9 h-9 rounded-chip border font-mono text-xs tabular-nums transition-colors ${pillClass}`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Active Question Card */}
      {currentQ && (
        <section className="specimen-plate p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-line">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 rounded-chip bg-surface-subtle border border-line font-mono text-xs font-bold text-ink">
                SOAL {safeIdx + 1} / {questions.length}
              </span>
              <span className="px-2 py-0.5 rounded-chip bg-chlorophyll-soft text-chlorophyll font-mono text-[11px] font-semibold">
                BAB {CHAPTER_MAP[currentQ.chapterId].number} · {currentQ.kisiKisiTopic}
              </span>
              <span className="px-2 py-0.5 rounded-chip bg-specimen-soft text-specimen-fg font-mono text-[11px] font-semibold">
                {currentQ.difficulty}
              </span>
            </div>
          </div>

          <div className="text-base text-ink leading-relaxed font-medium">
            <MathText text={currentQ.question} />
          </div>

          {/* Optional Data Table Context */}
          {currentQ.tableContext && (
            <div className="overflow-x-auto rounded-card border border-line">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-surface-subtle border-b border-line font-mono text-[11px] uppercase text-muted">
                  <tr>
                    {currentQ.tableContext.headers.map((h) => (
                      <th key={h} className="py-2 px-3">
                        <MathText text={h} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {currentQ.tableContext.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="py-2 px-3 text-ink">
                          <MathText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Options */}
          <div className="space-y-2.5">
            {currentQ.options.map((opt, optIdx) => {
              const selected = answers[currentQ.id] === optIdx;
              const isCorrectOption = optIdx === currentQ.correctIndex;

              let btnStyle = 'border-line bg-surface hover:border-chlorophyll/70 text-ink';
              if (showResultForCurrent) {
                if (isCorrectOption) {
                  btnStyle = 'border-chlorophyll bg-chlorophyll-soft/75 text-ink';
                } else if (selected && !isCorrectOption) {
                  btnStyle = 'border-crimson bg-crimson-soft/75 text-ink';
                } else {
                  btnStyle = 'border-line bg-surface opacity-65 text-muted';
                }
              } else if (selected) {
                btnStyle = 'border-chlorophyll bg-chlorophyll-soft/60 text-ink';
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() => selectOption(currentQ.id, optIdx)}
                  className={`w-full text-left p-3.5 rounded-card border transition-colors flex items-start gap-3 ${btnStyle}`}
                >
                  <span className="w-6 h-6 rounded-chip border border-line bg-surface font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 text-ink">
                    {OPTION_LETTERS[optIdx]}
                  </span>
                  <span className="text-sm leading-relaxed flex-1">
                    <MathText text={opt} />
                  </span>
                  {showResultForCurrent && isCorrectOption && (
                    <CheckCircle2 className="w-5 h-5 text-chlorophyll shrink-0 mt-0.5" />
                  )}
                  {showResultForCurrent && selected && !isCorrectOption && (
                    <XCircle className="w-5 h-5 text-crimson shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Box */}
          {showResultForCurrent && (
            <div className="rounded-card border border-line bg-surface-subtle p-4 space-y-2.5">
              <div className="text-xs font-mono font-bold uppercase text-chlorophyll">
                Pembahasan Soal:
              </div>
              <p className="text-sm text-ink leading-relaxed">
                <MathText text={currentQ.explanation} />
              </p>
              <div className="pt-2 border-t border-line flex items-start gap-2 text-xs text-specimen-fg">
                <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  <strong>Kunci Hafalan: </strong>
                  <MathText text={currentQ.memorizeTip} />
                </span>
              </div>
            </div>
          )}

          {/* Prev / Next / Submit Controls */}
          <div className="pt-3 border-t border-line flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={safeIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-chip border border-line bg-surface text-sm font-semibold text-ink disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" /> Soal Sebelumnya
            </button>

            <div className="flex items-center gap-2.5">
              {!submitted && (mode === 'exam' || answeredCount === questions.length) && (
                <button
                  type="button"
                  onClick={() => setSubmitted(true)}
                  className="px-4 py-2 rounded-chip bg-specimen text-specimen-on text-sm font-semibold hover:opacity-90"
                >
                  Selesai &amp; Lihat Skor ({answeredCount}/{questions.length})
                </button>
              )}
              {safeIdx < questions.length - 1 && (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-chip bg-chlorophyll text-chlorophyll-fg text-sm font-semibold hover:opacity-90"
                >
                  Soal Berikutnya <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
