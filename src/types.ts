export interface DataTable {
  caption?: string;
  headers: string[];
  rows: string[][];
  highlightLastRow?: boolean;
}

export interface FigureItem {
  src: string;
  caption: string;
}

export interface SolutionStep {
  title: string;
  methodUsed?: string;
  unitRef?: string; // e.g., "unit-2", "unit-3", ..., "unit-10"
  formula?: string; // KaTeX display formula (without $$ delimiters)
  explanation: string; // Markdown + inline $...$ / display $$...$$ KaTeX
  calculation?: string; // Optional step-by-step arithmetic/symbolic breakdown
  table?: DataTable;
  diagram?: string; // Monospace tree / search trace / game tree visualization
  result?: string; // Highlighted partial takeaway for this step
}

export interface SubQuestion {
  id: string;
  label: string;
  prompt: string;
  steps: SolutionStep[];
  finalAnswer: string;
}

export interface ProblemItem {
  id: string;
  number: string;
  title: string;
  points?: string;
  topics: string[];
  unitIds: string[];
  statement: string;
  dataTables?: DataTable[];
  figures?: FigureItem[];
  crossRef?: string;
  subQuestions: SubQuestion[];
}

export interface ProblemCollection {
  id: string;
  kind: 'exam' | 'exercise';
  title: string;
  subtitle: string;
  year: string;
  sourceFile: string;
  languageNote?: string;
  description: string;
  problems: ProblemItem[];
}

export interface TheoryFormula {
  name: string;
  latex: string;
  meaning: string;
}

export interface TheoryAlgorithm {
  name: string;
  steps: string[];
}

export interface TheorySection {
  id: string;
  title: string;
  content: string;
  formulas?: TheoryFormula[];
  algorithm?: TheoryAlgorithm;
  table?: DataTable;
  examTips?: string[];
}

export interface TheoryUnit {
  id: string; // "unit-1" .. "unit-10"
  number: number;
  title: string;
  shortTitle: string;
  sourceFile: string;
  summary: string;
  keyConventions: string[];
  sections: TheorySection[];
}
