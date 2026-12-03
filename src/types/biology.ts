export type ChapterId = 'bab1' | 'bab2' | 'bab3' | 'bab4' | 'bab5';

export type MemorizePriority = 'sangat-sering' | 'kunci-hitungan' | 'jebakan-soal';

export type DiagramId =
  | 'sigmoid-growth'
  | 'enzyme-energy-mechanism'
  | 'katalase-lab'
  | 'photosynthesis-ingenhousz'
  | 'dna-replication'
  | 'cell-division'
  | 'heredity-preview';

export interface ComponentItem {
  name: string;
  role: string;
  locationOrCategory?: string;
  detail: string;
  example?: string;
}

export interface MustMemorizeNote {
  id: string;
  chapterId: ChapterId;
  topic: string;
  title: string;
  priority: MemorizePriority;
  content: string;
  mnemonic?: string;
  examTip?: string;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
  footnote?: string;
}

export interface WorkedExample {
  id: string;
  title: string;
  difficulty: 'Dasar' | 'Sedang' | 'HOTS / ASAS';
  question: string;
  given?: string[];
  steps: {
    label: string;
    detail: string;
  }[];
  finalAnswer: string;
  keyTakeaway: string;
}

export interface SubSection {
  id: string;
  title: string;
  kisiKisiRef: string;
  summary: string;
  formulaBlock?: string;
  components?: ComponentItem[];
  bullets?: {
    term: string;
    explanation: string;
  }[];
  table?: ComparisonTable;
  diagramId?: DiagramId;
  memorizeNotes: MustMemorizeNote[];
  examples?: WorkedExample[];
}

export interface ChapterData {
  id: ChapterId;
  number: string;
  title: string;
  subtitle: string;
  tagline: string;
  kisiKisiItems: string[];
  overview: string;
  sections: SubSection[];
}

export interface QuizQuestion {
  id: string;
  chapterId: ChapterId;
  kisiKisiTopic: string;
  difficulty: 'Dasar' | 'Sedang' | 'HOTS';
  question: string;
  tableContext?: {
    headers: string[];
    rows: string[][];
  };
  options: string[];
  correctIndex: number;
  explanation: string;
  memorizeTip: string;
}
