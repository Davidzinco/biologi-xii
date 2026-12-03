import { describe, it, expect } from 'vitest';
import katex from 'katex';
import { ALL_CHAPTERS, ALL_MEMORIZE_NOTES, KISI_KISI_CHECKLIST } from './index';
import { QUIZ_QUESTIONS } from './quizData';

function assertAllKatexValid(text: string, context: string) {
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const tex = (match[1] ?? match[2] ?? '').trim();
    expect(() => {
      katex.renderToString(tex, {
        displayMode: Boolean(match?.[1]),
        throwOnError: true,
        strict: 'ignore',
      });
    }, `Invalid KaTeX in ${context}: ${tex}`).not.toThrow();
  }
}

describe('curriculum and quiz data integrity', () => {
  it('covers all 5 required chapters with non-empty sections and memorize notes', () => {
    expect(ALL_CHAPTERS).toHaveLength(5);
    for (const ch of ALL_CHAPTERS) {
      expect(ch.sections.length).toBeGreaterThan(0);
      expect(ch.kisiKisiItems.length).toBeGreaterThan(0);
    }
    expect(ALL_MEMORIZE_NOTES.length).toBeGreaterThanOrEqual(14);
  });

  it('maps every kisi-kisi checklist item to a real chapter and section ID', () => {
    for (const item of KISI_KISI_CHECKLIST) {
      const ch = ALL_CHAPTERS.find((c) => c.id === item.chapterId);
      expect(ch).toBeDefined();
      const sec = ch?.sections.find((s) => s.id === item.sectionId);
      expect(sec).toBeDefined();
    }
  });

  it('validates all 26 quiz questions have valid options, correctIndex, explanations, and cover all 5 chapters', () => {
    expect(QUIZ_QUESTIONS.length).toBeGreaterThanOrEqual(25);
    const seenIds = new Set<string>();
    const coveredChapters = new Set<string>();

    for (const q of QUIZ_QUESTIONS) {
      expect(seenIds.has(q.id)).toBe(false);
      seenIds.add(q.id);
      coveredChapters.add(q.chapterId);

      expect(q.options.length).toBeGreaterThanOrEqual(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(q.explanation.trim().length).toBeGreaterThan(10);
      expect(q.memorizeTip.trim().length).toBeGreaterThan(5);
    }

    expect(coveredChapters.size).toBe(5);
  });

  it('renders every KaTeX formula in all chapters and quiz questions without syntax errors', () => {
    for (const ch of ALL_CHAPTERS) {
      assertAllKatexValid(ch.overview, `${ch.id}.overview`);
      for (const sec of ch.sections) {
        assertAllKatexValid(sec.summary, `${sec.id}.summary`);
        if (sec.formulaBlock) {
          expect(() =>
            katex.renderToString(sec.formulaBlock!, { displayMode: true, throwOnError: true, strict: 'ignore' })
          ).not.toThrow();
        }
        for (const comp of sec.components ?? []) {
          assertAllKatexValid(comp.role, `${sec.id}.${comp.name}.role`);
          assertAllKatexValid(comp.detail, `${sec.id}.${comp.name}.detail`);
          if (comp.example) assertAllKatexValid(comp.example, `${sec.id}.${comp.name}.example`);
        }
        for (const b of sec.bullets ?? []) {
          assertAllKatexValid(b.term, `${sec.id}.bullet.term`);
          assertAllKatexValid(b.explanation, `${sec.id}.bullet.explanation`);
        }
        for (const note of sec.memorizeNotes) {
          assertAllKatexValid(note.title, `${note.id}.title`);
          assertAllKatexValid(note.content, `${note.id}.content`);
          if (note.mnemonic) assertAllKatexValid(note.mnemonic, `${note.id}.mnemonic`);
          if (note.examTip) assertAllKatexValid(note.examTip, `${note.id}.examTip`);
        }
        if (sec.table) {
          for (const h of sec.table.headers) assertAllKatexValid(h, `${sec.id}.table.header`);
          for (const row of sec.table.rows) {
            for (const cell of row) assertAllKatexValid(cell, `${sec.id}.table.cell`);
          }
          if (sec.table.footnote) assertAllKatexValid(sec.table.footnote, `${sec.id}.table.footnote`);
        }
        for (const ex of sec.examples ?? []) {
          assertAllKatexValid(ex.title, `${ex.id}.title`);
          assertAllKatexValid(ex.question, `${ex.id}.question`);
          for (const g of ex.given ?? []) assertAllKatexValid(g, `${ex.id}.given`);
          for (const st of ex.steps) {
            assertAllKatexValid(st.label, `${ex.id}.step.label`);
            assertAllKatexValid(st.detail, `${ex.id}.step.detail`);
          }
          assertAllKatexValid(ex.finalAnswer, `${ex.id}.finalAnswer`);
          assertAllKatexValid(ex.keyTakeaway, `${ex.id}.keyTakeaway`);
        }
      }
    }

    for (const q of QUIZ_QUESTIONS) {
      assertAllKatexValid(q.question, `${q.id}.question`);
      if (q.tableContext) {
        for (const h of q.tableContext.headers) assertAllKatexValid(h, `${q.id}.table.header`);
        for (const row of q.tableContext.rows) {
          for (const cell of row) assertAllKatexValid(cell, `${q.id}.table.cell`);
        }
      }
      q.options.forEach((opt, i) => assertAllKatexValid(opt, `${q.id}.opt${i}`));
      assertAllKatexValid(q.explanation, `${q.id}.explanation`);
      assertAllKatexValid(q.memorizeTip, `${q.id}.memorizeTip`);
    }
  });
});
