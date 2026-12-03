import React, { useState } from 'react';
import { ALL_CHAPTERS } from '../data';
import { ChapterId } from '../types/biology';
import {
  Leaf,
  Home,
  Calculator,
  Dna,
  BookmarkCheck,
  ClipboardCheck,
  Sun,
  Moon,
  Menu,
  X,
} from 'lucide-react';

export type ActiveView =
  | { type: 'home' }
  | { type: 'chapter'; chapterId: ChapterId }
  | { type: 'heredity' }
  | { type: 'lab' }
  | { type: 'memorize' }
  | { type: 'quiz'; chapterFilter?: 'all' | ChapterId };

interface LayoutProps {
  activeView: ActiveView;
  onChangeView: (view: ActiveView) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  memorizedCount: number;
  totalMemorizeCount: number;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  activeView,
  onChangeView,
  darkMode,
  onToggleDarkMode,
  memorizedCount,
  totalMemorizeCount,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const go = (view: ActiveView) => {
    onChangeView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navContent = (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-line flex items-center justify-between">
        <button
          type="button"
          onClick={() => go({ type: 'home' })}
          className="flex items-center gap-2.5 text-left"
        >
          <span className="w-8 h-8 rounded-chip bg-chlorophyll text-chlorophyll-fg flex items-center justify-center shrink-0">
            <Leaf className="w-4 h-4" />
          </span>
          <div>
            <div className="font-display font-bold text-base text-ink leading-none">
              Atlas Biologi XII
            </div>
            <div className="text-[10px] font-mono text-muted uppercase tracking-wider mt-1">
              Panduan Lengkap ASAS
            </div>
          </div>
        </button>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 text-muted hover:text-ink"
          aria-label="Tutup menu navigasi"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-5" aria-label="Navigasi Utama">
        {/* Core Tools */}
        <div className="space-y-1">
          <div className="px-2.5 text-[10px] font-mono uppercase tracking-wider text-muted font-semibold mb-1.5">
            Navigasi &amp; Alat Belajar
          </div>
          <button
            type="button"
            onClick={() => go({ type: 'home' })}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-chip text-sm font-medium transition-colors ${
              activeView.type === 'home'
                ? 'bg-chlorophyll text-chlorophyll-fg font-semibold'
                : 'text-ink hover:bg-surface-subtle'
            }`}
          >
            <Home className="w-4 h-4 shrink-0" /> Beranda &amp; Kisi-Kisi
          </button>
          <button
            type="button"
            onClick={() => go({ type: 'heredity' })}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-chip text-sm font-medium transition-colors ${
              activeView.type === 'heredity'
                ? 'bg-chlorophyll text-chlorophyll-fg font-semibold'
                : 'text-ink hover:bg-surface-subtle'
            }`}
          >
            <Calculator className="w-4 h-4 shrink-0" /> Kalkulator Hereditas
          </button>
          <button
            type="button"
            onClick={() => go({ type: 'lab' })}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-chip text-sm font-medium transition-colors ${
              activeView.type === 'lab'
                ? 'bg-chlorophyll text-chlorophyll-fg font-semibold'
                : 'text-ink hover:bg-surface-subtle'
            }`}
          >
            <Dna className="w-4 h-4 shrink-0" /> Lab DNA &amp; ATP
          </button>
          <button
            type="button"
            onClick={() => go({ type: 'memorize' })}
            className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-chip text-sm font-medium transition-colors ${
              activeView.type === 'memorize'
                ? 'bg-chlorophyll text-chlorophyll-fg font-semibold'
                : 'text-ink hover:bg-surface-subtle'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <BookmarkCheck className="w-4 h-4 shrink-0" /> Bank Wajib Hafal
            </span>
            <span
              className={`font-mono text-[10px] px-1.5 py-0.5 rounded-chip tabular-nums ${
                activeView.type === 'memorize'
                  ? 'bg-chlorophyll-fg/15 text-chlorophyll-fg font-bold'
                  : 'bg-specimen-soft text-specimen-fg font-bold'
              }`}
            >
              {memorizedCount}/{totalMemorizeCount}
            </span>
          </button>
          <button
            type="button"
            onClick={() => go({ type: 'quiz', chapterFilter: 'all' })}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-chip text-sm font-medium transition-colors ${
              activeView.type === 'quiz'
                ? 'bg-chlorophyll text-chlorophyll-fg font-semibold'
                : 'text-ink hover:bg-surface-subtle'
            }`}
          >
            <ClipboardCheck className="w-4 h-4 shrink-0" /> Latihan Soal ASAS
          </button>
        </div>

        {/* Chapters 1-5 */}
        <div className="space-y-1">
          <div className="px-2.5 text-[10px] font-mono uppercase tracking-wider text-muted font-semibold mb-1.5">
            5 Bab Materi Kisi-Kisi
          </div>
          {ALL_CHAPTERS.map((ch) => {
            const isActive =
              activeView.type === 'chapter' && activeView.chapterId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => go({ type: 'chapter', chapterId: ch.id })}
                className={`w-full flex items-start gap-2.5 px-2.5 py-2 rounded-chip text-left transition-colors ${
                  isActive
                    ? 'bg-chlorophyll-soft text-chlorophyll font-semibold'
                    : 'text-ink hover:bg-surface-subtle'
                }`}
              >
                <span className="font-mono text-[11px] font-bold mt-0.5 opacity-75">
                  {ch.number}
                </span>
                <span className="text-xs leading-snug">{ch.title}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Theme Toggle Footer */}
      <div className="p-3 border-t border-line">
        <button
          type="button"
          onClick={onToggleDarkMode}
          className="w-full flex items-center justify-between px-3 py-2 rounded-chip border border-line bg-surface-subtle hover:border-chlorophyll text-xs font-semibold text-ink transition-colors"
        >
          <span className="flex items-center gap-2">
            {darkMode ? <Sun className="w-4 h-4 text-specimen" /> : <Moon className="w-4 h-4 text-chlorophyll" />}
            {darkMode ? 'Mode Terang (Lab Paper)' : 'Mode Gelap (Microscope)'}
          </span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col lg:flex-row">
      {/* Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-30 bg-surface border-b border-line px-4 h-14 flex items-center justify-between">
        <button
          type="button"
          onClick={() => go({ type: 'home' })}
          className="flex items-center gap-2"
        >
          <span className="w-7 h-7 rounded-chip bg-chlorophyll text-chlorophyll-fg flex items-center justify-center">
            <Leaf className="w-4 h-4" />
          </span>
          <span className="font-display font-bold text-base text-ink">Atlas Biologi XII</span>
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label="Ganti tema terang/gelap"
            className="p-2 rounded-chip border border-line bg-surface-subtle text-ink"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Buka menu navigasi"
            className="p-2 rounded-chip border border-line bg-surface-subtle text-ink"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-50 w-72 max-w-[85vw] bg-surface border-r border-line h-full">
            {navContent}
          </aside>
        </div>
      )}

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 xl:w-72 shrink-0 bg-surface border-r border-line sticky top-0 h-screen">
        {navContent}
      </aside>

      {/* Main Content Workspace */}
      <main className="flex-1 min-w-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </div>
      </main>
    </div>
  );
};
