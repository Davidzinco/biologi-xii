import { ChapterData, ChapterId, MustMemorizeNote } from '../types/biology';
import { bab1Data } from './bab1';
import { bab2Data } from './bab2';
import { bab3Data } from './bab3';
import { bab4Data } from './bab4';
import { bab5Data } from './bab5';

export const ALL_CHAPTERS: ChapterData[] = [
  bab1Data,
  bab2Data,
  bab3Data,
  bab4Data,
  bab5Data,
];

export const CHAPTER_MAP: Record<ChapterId, ChapterData> = {
  bab1: bab1Data,
  bab2: bab2Data,
  bab3: bab3Data,
  bab4: bab4Data,
  bab5: bab5Data,
};

export const ALL_MEMORIZE_NOTES: MustMemorizeNote[] = ALL_CHAPTERS.flatMap((chapter) =>
  chapter.sections.flatMap((section) => section.memorizeNotes)
);

export interface KisiKisiChecklistItem {
  id: string;
  chapterId: ChapterId;
  chapterLabel: string;
  sectionId: string;
  topic: string;
}

export const KISI_KISI_CHECKLIST: KisiKisiChecklistItem[] = [
  { id: 'kk-1', chapterId: 'bab1', chapterLabel: 'Bab 1', sectionId: 'bab1-faktor-luar', topic: 'Faktor luar yang memengaruhi pertumbuhan (Nutrisi, Cahaya/Etiolasi, Air, Suhu, O2, pH)' },
  { id: 'kk-2', chapterId: 'bab1', chapterLabel: 'Bab 1', sectionId: 'bab1-percobaan', topic: 'Merancang percobaan (rumusan masalah, hipotesis, variabel bebas/terikat/kontrol, kesimpulan)' },
  { id: 'kk-3', chapterId: 'bab1', chapterLabel: 'Bab 1', sectionId: 'bab1-grafik', topic: 'Grafik pertumbuhan (Kurva Sigmoid & interpretasi grafik gelap vs terang)' },
  { id: 'kk-4', chapterId: 'bab2', chapterLabel: 'Bab 2', sectionId: 'bab2-enzim-struktur', topic: 'Enzim: Struktur/komponen (Holoenzim), sifat kerja (grafik Ea), mekanisme Lock & Key vs Induced Fit' },
  { id: 'kk-5', chapterId: 'bab2', chapterLabel: 'Bab 2', sectionId: 'bab2-enzim-faktor', topic: 'Faktor kerja enzim (suhu, pH, inhibitor) & Percobaan Enzim Katalase' },
  { id: 'kk-6', chapterId: 'bab2', chapterLabel: 'Bab 2', sectionId: 'bab2-katabolisme', topic: 'Katabolisme: Respirasi aerob (4 tahap & 36/38 ATP) & Anaerob/Fermentasi' },
  { id: 'kk-7', chapterId: 'bab2', chapterLabel: 'Bab 2', sectionId: 'bab2-anabolisme', topic: 'Anabolisme: Fotosintesis (Reaksi Terang & Siklus Calvin) & Percobaan Ingenhousz' },
  { id: 'kk-8', chapterId: 'bab3', chapterLabel: 'Bab 3', sectionId: 'bab3-kromosom', topic: 'Kromosom (autosom, gonosom, formula kromosom/kariotipe somatis & gamet)' },
  { id: 'kk-9', chapterId: 'bab3', chapterLabel: 'Bab 3', sectionId: 'bab3-dna', topic: 'Struktur DNA (nukleotida, double helix antiparalel, aturan Chargaff) & beda DNA-RNA' },
  { id: 'kk-10', chapterId: 'bab3', chapterLabel: 'Bab 3', sectionId: 'bab3-replikasi', topic: 'Replikasi DNA (3 hipotesis & enzim Helikase, Primase, Polimerase, Ligase)' },
  { id: 'kk-11', chapterId: 'bab3', chapterLabel: 'Bab 3', sectionId: 'bab3-sintesis-protein', topic: 'Sintesis protein (Transkripsi DNA -> mRNA & Translasi mRNA -> Polipeptida)' },
  { id: 'kk-12', chapterId: 'bab4', chapterLabel: 'Bab 4', sectionId: 'bab4-mitosis', topic: 'Tahapan pembelahan mitosis (Interfase G1-S-G2 & PMAT)' },
  { id: 'kk-13', chapterId: 'bab4', chapterLabel: 'Bab 4', sectionId: 'bab4-meiosis', topic: 'Tahapan meiosis (Le-Zi-Pa-Di-Di, Meiosis I & II) dan Gametogenesis (Spermato & Oogenesis)' },
  { id: 'kk-14', chapterId: 'bab4', chapterLabel: 'Bab 4', sectionId: 'bab4-perbedaan', topic: 'Perbedaan pembelahan mitosis dan meiosis' },
  { id: 'kk-15', chapterId: 'bab5', chapterLabel: 'Bab 5', sectionId: 'bab5-monohibrid', topic: 'Hukum Mendel I (Segregasi) & Persilangan Monohibrid (Dominan & Intermediet)' },
  { id: 'kk-16', chapterId: 'bab5', chapterLabel: 'Bab 5', sectionId: 'bab5-dihibrid', topic: 'Hukum Mendel II (Asortasi Bebas), Persilangan Dihibrid, Rasio Genotip-Fenotip & Hitung Jumlah Individu' },
];
