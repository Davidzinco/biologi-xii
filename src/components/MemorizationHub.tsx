import React, { useEffect, useMemo, useState } from 'react';
import { ALL_MEMORIZE_NOTES, CHAPTER_MAP } from '../data';
import { ChapterId, MemorizePriority } from '../types/biology';
import { MathText } from './MathText';
import {
  BookmarkCheck,
  Bookmark,
  Eye,
  EyeOff,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

interface MemorizationHubProps {
  memorizedIds: string[];
  onToggleMemorized: (id: string) => void;
  onResetMemorized: () => void;
}

export const MemorizationHub: React.FC<MemorizationHubProps> = ({
  memorizedIds,
  onToggleMemorized,
  onResetMemorized,
}) => {
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterId>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | MemorizePriority>('all');
  const [mode, setMode] = useState<'list' | 'flashcard'>('list');
  const [blurAnswers, setBlurAnswers] = useState<boolean>(false);
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({});
  const [flashIndex, setFlashIndex] = useState<number>(0);
  const [flashFlipped, setFlashFlipped] = useState<boolean>(false);

  const filtered = useMemo(() => {
    return ALL_MEMORIZE_NOTES.filter((n) => {
      if (chapterFilter !== 'all' && n.chapterId !== chapterFilter) return false;
      if (priorityFilter !== 'all' && n.priority !== priorityFilter) return false;
      return true;
    });
  }, [chapterFilter, priorityFilter]);

  const totalNotes = ALL_MEMORIZE_NOTES.length;
  const memorizedCount = memorizedIds.filter((id) =>
    ALL_MEMORIZE_NOTES.some((n) => n.id === id)
  ).length;
  const progressPct = totalNotes > 0 ? Math.round((memorizedCount / totalNotes) * 100) : 0;

  const safeFlashIndex = filtered.length > 0 ? flashIndex % filtered.length : 0;
  const currentCard = filtered[safeFlashIndex];

  useEffect(() => {
    if (mode !== 'flashcard' || filtered.length === 0) return;
    const onWindowKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        tag === 'button' ||
        target?.getAttribute?.('role') === 'button'
      ) {
        return;
      }
      if (e.key === ' ') {
        e.preventDefault();
        setFlashFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setFlashIndex((i) => (i + 1) % filtered.length);
        setFlashFlipped(false);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setFlashIndex((i) => (i - 1 + filtered.length) % filtered.length);
        setFlashFlipped(false);
      }
    };
    window.addEventListener('keydown', onWindowKeyDown);
    return () => window.removeEventListener('keydown', onWindowKeyDown);
  }, [mode, filtered.length]);

  return (
    <div className="space-y-6">
      {/* Header + Progress */}
      <header className="specimen-plate p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-specimen-fg font-semibold mb-1.5">
              <Sparkles className="w-4 h-4" />
              <span>BANK HAFALAN WAJIB &amp; FLASHCARD ASAS BIOLOGI XII</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              Catatan Penting yang Wajib Dihafal
            </h1>
            <p className="text-sm text-muted mt-1.5 max-w-2xl">
              Kumpulan rumus, jembatan keledai, dan jebakan soal ASAS dari Bab 1 sampai Bab 5. Gunakan <strong>Mode Tutup Jawaban</strong> atau <strong>Flashcard</strong> untuk menguji daya ingatmu!
            </p>
          </div>

          <div className="w-full sm:w-64 p-3.5 rounded-card border border-line bg-surface-subtle">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-mono uppercase text-muted">Progres Hafalan</span>
              <span className="font-mono font-bold text-chlorophyll tabular-nums">
                {memorizedCount}/{totalNotes} ({progressPct}%)
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-line overflow-hidden">
              <div
                className="h-full bg-chlorophyll transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            {memorizedCount > 0 && (
              <button
                type="button"
                onClick={onResetMemorized}
                className="mt-2 inline-flex items-center gap-1 text-[11px] text-muted hover:text-crimson"
              >
                <RotateCcw className="w-3 h-3" /> Reset progres hafalan
              </button>
            )}
          </div>
        </div>

        {/* Filters & Mode Toggle */}
        <div className="mt-5 pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <select
              aria-label="Filter berdasarkan bab"
              value={chapterFilter}
              onChange={(e) => {
                setChapterFilter(e.target.value as 'all' | ChapterId);
                setFlashIndex(0);
                setFlashFlipped(false);
              }}
              className="h-9 px-3 rounded-chip border border-line bg-surface text-xs font-semibold text-ink"
            >
              <option value="all">Semua Bab (1–5)</option>
              <option value="bab1">Bab 1: Pertumbuhan &amp; Perkembangan</option>
              <option value="bab2">Bab 2: Metabolisme</option>
              <option value="bab3">Bab 3: Materi Genetik</option>
              <option value="bab4">Bab 4: Pembelahan Sel</option>
              <option value="bab5">Bab 5: Hukum Mendel I &amp; II</option>
            </select>

            <select
              aria-label="Filter prioritas hafalan"
              value={priorityFilter}
              onChange={(e) => {
                setPriorityFilter(e.target.value as 'all' | MemorizePriority);
                setFlashIndex(0);
                setFlashFlipped(false);
              }}
              className="h-9 px-3 rounded-chip border border-line bg-surface text-xs font-semibold text-ink"
            >
              <option value="all">Semua Prioritas</option>
              <option value="sangat-sering">Sangat Sering Keluar</option>
              <option value="kunci-hitungan">Kunci Hitungan</option>
              <option value="jebakan-soal">Awas Jebakan Soal</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {mode === 'list' && (
              <button
                type="button"
                onClick={() => {
                  setBlurAnswers((prev) => !prev);
                  setRevealedCards({});
                }}
                className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-chip border text-xs font-semibold transition-colors ${
                  blurAnswers
                    ? 'bg-specimen text-specimen-on border-specimen'
                    : 'bg-surface border-line text-ink hover:border-specimen'
                }`}
              >
                {blurAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {blurAnswers ? 'Mode Uji Aktif (Klik Kartu untuk Buka)' : 'Mode Tutup Jawaban'}
              </button>
            )}

            <div className="inline-flex rounded-chip border border-line bg-surface-subtle p-1">
              <button
                type="button"
                onClick={() => setMode('list')}
                className={`px-3 py-1 text-xs font-semibold rounded-chip transition-colors ${
                  mode === 'list' ? 'bg-chlorophyll text-chlorophyll-fg' : 'text-muted hover:text-ink'
                }`}
              >
                Daftar Ringkas
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('flashcard');
                  setFlashFlipped(false);
                }}
                className={`px-3 py-1 text-xs font-semibold rounded-chip transition-colors ${
                  mode === 'flashcard' ? 'bg-chlorophyll text-chlorophyll-fg' : 'text-muted hover:text-ink'
                }`}
              >
                Mode Flashcard
              </button>
            </div>
          </div>
        </div>
      </header>

      {filtered.length === 0 ? (
        <div className="specimen-plate p-8 text-center text-sm text-muted">
          Tidak ada catatan hafalan yang cocok dengan filter tersebut.
        </div>
      ) : mode === 'list' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((note) => {
            const isMem = memorizedIds.includes(note.id);
            const isHidden = blurAnswers && !revealedCards[note.id];
            const ch = CHAPTER_MAP[note.chapterId];
            return (
              <div
                key={note.id}
                className={`specimen-plate p-5 flex flex-col justify-between gap-3 ${
                  isMem ? 'border-chlorophyll/60' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-chip bg-surface-subtle border border-line font-mono text-[10px] font-bold text-ink">
                        BAB {ch.number}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-chip font-mono text-[10px] font-bold uppercase ${
                          note.priority === 'jebakan-soal'
                            ? 'bg-crimson-soft text-crimson'
                            : note.priority === 'kunci-hitungan'
                              ? 'bg-chlorophyll-soft text-chlorophyll'
                              : 'bg-specimen-soft text-specimen-fg'
                        }`}
                      >
                        {note.priority === 'jebakan-soal'
                          ? 'Jebakan Soal'
                          : note.priority === 'kunci-hitungan'
                            ? 'Kunci Hitungan'
                            : 'Sering Keluar'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleMemorized(note.id)}
                      aria-pressed={isMem}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-chip text-xs font-semibold border transition-colors ${
                        isMem
                          ? 'bg-chlorophyll text-chlorophyll-fg border-chlorophyll'
                          : 'bg-surface-subtle text-ink border-line hover:border-chlorophyll'
                      }`}
                    >
                      {isMem ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                      {isMem ? 'Hafal' : 'Tandai'}
                    </button>
                  </div>

                  <h2 className="font-display text-lg font-bold text-ink">
                    <MathText text={note.title} />
                  </h2>
                  <div className="text-[11px] font-mono text-muted mb-2">{note.topic}</div>

                  {isHidden ? (
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedCards((prev) => ({ ...prev, [note.id]: true }))
                      }
                      className="w-full py-6 px-4 rounded-card border border-dashed border-specimen bg-specimen-soft/35 text-xs font-semibold text-specimen-fg hover:bg-specimen-soft/60 transition-colors"
                    >
                      Coba ingat dulu di kepalamu... lalu klik di sini untuk membuka jawaban!
                    </button>
                  ) : (
                    <div className="space-y-2.5">
                      <p className="text-sm text-ink/90 leading-relaxed">
                        <MathText text={note.content} />
                      </p>
                      {note.mnemonic && (
                        <div className="p-2.5 rounded-chip bg-specimen-soft/60 border border-specimen/30 text-xs text-ink">
                          <strong className="font-mono text-specimen-fg">Trik Hafal: </strong>
                          <MathText text={note.mnemonic} />
                        </div>
                      )}
                      {note.examTip && (
                        <p className="text-xs text-muted">
                          <strong className="text-ink">Tips ASAS: </strong>
                          <MathText text={note.examTip} />
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Flashcard Active Recall Mode */
        currentCard && (
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-muted">
              <span>
                Kartu {safeFlashIndex + 1} dari {filtered.length} · BAB {CHAPTER_MAP[currentCard.chapterId].number}
              </span>
              <span>{currentCard.topic}</span>
            </div>

            <div
              onClick={() => setFlashFlipped((f) => !f)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  e.stopPropagation();
                  setFlashFlipped((f) => !f);
                }
              }}
              className="specimen-plate p-6 sm:p-8 min-h-[280px] flex flex-col justify-between cursor-pointer hover:border-chlorophyll transition-colors"
            >
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-specimen-fg font-bold mb-2">
                  {flashFlipped ? 'JAWABAN & KUNCI HAFALAN' : 'PERTANYAAN UJI INGATAN (KLIK UNTUK BALIK)'}
                </div>
                <h2 className="font-display text-2xl font-bold text-ink">
                  <MathText text={currentCard.title} />
                </h2>
              </div>

              {flashFlipped ? (
                <div className="mt-5 space-y-3 border-t border-line pt-4">
                  <p className="text-sm sm:text-base text-ink leading-relaxed">
                    <MathText text={currentCard.content} />
                  </p>
                  {currentCard.mnemonic && (
                    <div className="p-3 rounded-chip bg-specimen-soft/70 text-xs text-ink">
                      <strong className="font-mono text-specimen-fg">Jembatan Keledai: </strong>
                      <MathText text={currentCard.mnemonic} />
                    </div>
                  )}
                  {currentCard.examTip && (
                    <p className="text-xs text-muted">
                      <strong className="text-ink">Tips ASAS: </strong>
                      <MathText text={currentCard.examTip} />
                    </p>
                  )}
                </div>
              ) : (
                <div className="py-8 text-center text-sm text-muted">
                  Sebutkan isi penting / rumus / jembatan keledai untuk topik di atas, lalu klik kartu ini untuk mengecek jawabanmu.
                </div>
              )}

              <div className="pt-4 border-t border-line flex items-center justify-between text-xs text-muted">
                <span>Klik di mana saja pada kartu atau tekan Spasi</span>
                <span className="font-mono text-chlorophyll font-semibold">
                  {flashFlipped ? 'Tutup Jawaban' : 'Buka Jawaban →'}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setFlashIndex((i) => (i - 1 + filtered.length) % filtered.length);
                  setFlashFlipped(false);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-chip border border-line bg-surface hover:border-chlorophyll text-sm font-semibold text-ink"
              >
                <ChevronLeft className="w-4 h-4" /> Sebelumnya
              </button>

              <button
                type="button"
                onClick={() => onToggleMemorized(currentCard.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-chip text-sm font-semibold border transition-colors ${
                  memorizedIds.includes(currentCard.id)
                    ? 'bg-chlorophyll text-chlorophyll-fg border-chlorophyll'
                    : 'bg-surface border-line text-ink hover:border-chlorophyll'
                }`}
              >
                <BookmarkCheck className="w-4 h-4" />
                {memorizedIds.includes(currentCard.id) ? 'Sudah Hafal ✓' : 'Tandai Sudah Hafal'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setFlashIndex((i) => (i + 1) % filtered.length);
                  setFlashFlipped(false);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-chip bg-chlorophyll text-chlorophyll-fg text-sm font-semibold hover:opacity-90"
              >
                Berikutnya <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
};
