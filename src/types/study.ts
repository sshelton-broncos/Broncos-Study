export type ModuleId =
  | '5.2'
  | '5.3'
  | '5.4'
  | '5.5'
  | '5.6'
  | '5.7'
  | '5.8'
  | '5.9'
  | '5.10'
  | '5.11';

export type TermCategory =
  | 'battle'
  | 'person'
  | 'legislation'
  | 'policy'
  | 'organization'
  | 'event';

export interface CivilWarTerm {
  id: string;
  term: string;
  definition: string;
  module: ModuleId;
  moduleTitle: string;
  category: TermCategory;
}

export interface TermProgress {
  mastered: boolean;
  correctCount: number;
  incorrectCount: number;
  flagged: boolean;
  lastReviewedAt?: number;
}

export type QuizFormat = 'def-to-term' | 'term-to-def' | 'written' | 'mixed';

export type QuizGradingMode = 'end' | 'instant';

export interface QuizQuestion {
  id: string;
  termId: string;
  term: string;
  definition: string;
  module: ModuleId;
  questionType: 'def-to-term' | 'term-to-def' | 'written';
  options?: string[]; // term names for def-to-term, definitions for term-to-def
  correctAnswer: string;
}

export interface QuizAnswerRecord {
  questionId: string;
  termId: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  overridden?: boolean;
}

export interface QuizAttempt {
  id: string;
  completedAt: number;
  scopeLabel: string;
  format: QuizFormat;
  totalQuestions: number;
  correctCount: number;
  durationSeconds: number;
  missedTermIds: string[];
}

export interface StudyState {
  progressByTerm: Record<string, TermProgress>;
  quizHistory: QuizAttempt[];
  autoAdvanceLearn: boolean;
}

export type AppSection = 'learn' | 'quiz' | 'deck' | 'progress';
