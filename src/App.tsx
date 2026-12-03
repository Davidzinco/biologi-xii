import React, { useEffect, useState } from 'react';
import { Layout, ActiveView } from './components/Layout';
import { HomePage } from './components/HomePage';
import { ChapterView } from './components/ChapterView';
import { HeredityCalculator } from './components/HeredityCalculator';
import { MolecularLab } from './components/MolecularLab';
import { MemorizationHub } from './components/MemorizationHub';
import { QuizEngine } from './components/QuizEngine';
import { ALL_CHAPTERS, ALL_MEMORIZE_NOTES, CHAPTER_MAP } from './data';
import { ChapterId } from './types/biology';

const STORAGE_MEM_KEY = 'biologi-xii-memorized-v1';
const STORAGE_KISI_KEY = 'biologi-xii-kisi-v1';
const STORAGE_THEME_KEY = 'biologi-xii-theme-v1';

function readStoredList(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ActiveView>({ type: 'home' });
  const [memorizedIds, setMemorizedIds] = useState<string[]>(() =>
    readStoredList(STORAGE_MEM_KEY)
  );
  const [checkedKisiIds, setCheckedKisiIds] = useState<string[]>(() =>
    readStoredList(STORAGE_KISI_KEY)
  );
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_MEM_KEY, JSON.stringify(memorizedIds));
    } catch {
      // ignore storage errors
    }
  }, [memorizedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KISI_KEY, JSON.stringify(checkedKisiIds));
    } catch {
      // ignore storage errors
    }
  }, [checkedKisiIds]);

  const toggleMemorized = (id: string) => {
    setMemorizedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleKisi = (id: string) => {
    setCheckedKisiIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const navigateView = (view: ActiveView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToChapter = (chapterId: ChapterId, sectionId?: string) => {
    setActiveView({ type: 'chapter', chapterId });
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderMain = () => {
    if (activeView.type === 'home') {
      return (
        <HomePage
          memorizedIds={memorizedIds}
          checkedKisiIds={checkedKisiIds}
          onToggleKisi={toggleKisi}
          onNavigateChapter={navigateToChapter}
          onNavigateHeredity={() => navigateView({ type: 'heredity' })}
          onNavigateLab={() => navigateView({ type: 'lab' })}
          onNavigateMemorize={() => navigateView({ type: 'memorize' })}
          onNavigateQuiz={() => navigateView({ type: 'quiz', chapterFilter: 'all' })}
        />
      );
    }

    if (activeView.type === 'chapter') {
      const chapter = CHAPTER_MAP[activeView.chapterId];
      const currentIdx = ALL_CHAPTERS.findIndex((c) => c.id === chapter.id);
      const nextChapter =
        currentIdx >= 0 && currentIdx < ALL_CHAPTERS.length - 1
          ? ALL_CHAPTERS[currentIdx + 1]
          : undefined;

      return (
        <ChapterView
          chapter={chapter}
          memorizedIds={memorizedIds}
          onToggleMemorized={toggleMemorized}
          onJumpToHeredity={() => navigateView({ type: 'heredity' })}
          onStartChapterQuiz={() =>
            navigateView({ type: 'quiz', chapterFilter: chapter.id })
          }
          onNextChapter={
            nextChapter ? () => navigateToChapter(nextChapter.id) : undefined
          }
          nextChapterLabel={
            nextChapter ? `Bab ${nextChapter.number}: ${nextChapter.title}` : undefined
          }
        />
      );
    }

    if (activeView.type === 'heredity') {
      return <HeredityCalculator />;
    }

    if (activeView.type === 'lab') {
      return <MolecularLab />;
    }

    if (activeView.type === 'memorize') {
      return (
        <MemorizationHub
          memorizedIds={memorizedIds}
          onToggleMemorized={toggleMemorized}
          onResetMemorized={() => setMemorizedIds([])}
        />
      );
    }

    return (
      <QuizEngine
        key={activeView.chapterFilter ?? 'all'}
        initialChapterFilter={activeView.chapterFilter ?? 'all'}
        onJumpToChapter={(chId) => navigateToChapter(chId)}
      />
    );
  };

  return (
    <Layout
      activeView={activeView}
      onChangeView={setActiveView}
      darkMode={darkMode}
      onToggleDarkMode={() => setDarkMode((d) => !d)}
      memorizedCount={memorizedIds.length}
      totalMemorizeCount={ALL_MEMORIZE_NOTES.length}
    >
      {renderMain()}
    </Layout>
  );
};

export default App;
