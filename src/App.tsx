import { useCallback, useEffect, useState } from 'react';
import { LearnFlashcards } from './components/LearnFlashcards';
import { PracticeQuiz } from './components/PracticeQuiz';
import { ProgressView } from './components/ProgressView';
import { StudyDeck } from './components/StudyDeck';
import { AppSection, QuizAttempt, StudyState } from './types/study';
import { loadStudyState, saveStudyState } from './utils/studyHelpers';

export default function App() {
  const [section, setSection] = useState<AppSection>('learn');
  const [studyState, setStudyState] = useState<StudyState>(() => loadStudyState());
  const [preselectedQuizIds, setPreselectedQuizIds] = useState<string[] | null>(null);

  useEffect(() => {
    saveStudyState(studyState);
  }, [studyState]);

  const handleRecordResult = useCallback((termId: string, correct: boolean) => {
    setStudyState((prev) => {
      const existing = prev.progressByTerm[termId] ?? {
        mastered: false,
        correctCount: 0,
        incorrectCount: 0,
        flagged: false,
      };
      const nextCorrect = existing.correctCount + (correct ? 1 : 0);
      const nextIncorrect = existing.incorrectCount + (correct ? 0 : 1);
      // Mastered when answered correctly and net positive (or explicitly answered right on latest attempt with >=1 correct)
      const nextMastered = correct ? true : false;

      return {
        ...prev,
        progressByTerm: {
          ...prev.progressByTerm,
          [termId]: {
            ...existing,
            mastered: nextMastered,
            correctCount: nextCorrect,
            incorrectCount: nextIncorrect,
            lastReviewedAt: Date.now(),
          },
        },
      };
    });
  }, []);

  const handleToggleFlag = useCallback((termId: string) => {
    setStudyState((prev) => {
      const existing = prev.progressByTerm[termId] ?? {
        mastered: false,
        correctCount: 0,
        incorrectCount: 0,
        flagged: false,
      };
      return {
        ...prev,
        progressByTerm: {
          ...prev.progressByTerm,
          [termId]: {
            ...existing,
            flagged: !existing.flagged,
          },
        },
      };
    });
  }, []);

  const handleToggleAutoAdvance = useCallback(() => {
    setStudyState((prev) => ({
      ...prev,
      autoAdvanceLearn: !prev.autoAdvanceLearn,
    }));
  }, []);

  const handleSaveQuizAttempt = useCallback((attempt: QuizAttempt) => {
    setStudyState((prev) => ({
      ...prev,
      quizHistory: [attempt, ...prev.quizHistory].slice(0, 25),
    }));
  }, []);

  const handleResetProgress = useCallback(() => {
    setStudyState({
      progressByTerm: {},
      quizHistory: [],
      autoAdvanceLearn: studyState.autoAdvanceLearn,
    });
  }, [studyState.autoAdvanceLearn]);

  const launchQuizWithTerms = useCallback((termIds: string[]) => {
    setPreselectedQuizIds(termIds);
    setSection('quiz');
  }, []);

  const navItems: { id: AppSection; label: string }[] = [
    { id: 'learn', label: 'Learn Cards' },
    { id: 'quiz', label: 'Practice Quiz' },
    { id: 'deck', label: 'Study Deck' },
    { id: 'progress', label: 'Progress' },
  ];

  return (
    <div className="min-h-screen bg-[#0A0E1F] text-slate-100 flex flex-col">
      {/* 3-Zone Top Bar Contract */}
      <header className="border-b border-slate-800/80 bg-[#0A0E1F]/95 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setSection('learn')}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded"
          >
            Civil War Study
          </button>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary study sections"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                    active
                      ? 'text-white border-indigo-400'
                      : 'text-slate-400 hover:text-slate-100 border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setSection(section === 'quiz' ? 'learn' : 'quiz')}
              className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {section === 'quiz' ? 'Learn Mode' : 'Take Quiz'}
            </button>
          </div>
        </div>

        {/* Mobile sub-navigation row for narrow viewports */}
        <nav
          aria-label="Mobile study sections"
          className="flex md:hidden items-center justify-around border-t border-slate-800/70 px-2 py-2 text-xs font-medium"
        >
          {navItems.map((item) => {
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`px-2 py-1 rounded transition-colors whitespace-nowrap shrink-0 ${
                  active ? 'text-white underline underline-offset-4 decoration-indigo-400' : 'text-slate-400'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="flex-1">
        {section === 'learn' && (
          <LearnFlashcards
            progressByTerm={studyState.progressByTerm}
            autoAdvance={studyState.autoAdvanceLearn}
            onToggleAutoAdvance={handleToggleAutoAdvance}
            onRecordResult={handleRecordResult}
            onToggleFlag={handleToggleFlag}
            onOpenQuizWithIds={launchQuizWithTerms}
          />
        )}

        {section === 'quiz' && (
          <PracticeQuiz
            progressByTerm={studyState.progressByTerm}
            preselectedTermIds={preselectedQuizIds}
            onClearPreselected={() => setPreselectedQuizIds(null)}
            onRecordResult={handleRecordResult}
            onSaveQuizAttempt={handleSaveQuizAttempt}
            onToggleFlag={handleToggleFlag}
            onReturnToLearn={() => setSection('learn')}
          />
        )}

        {section === 'deck' && (
          <StudyDeck
            progressByTerm={studyState.progressByTerm}
            onToggleFlag={handleToggleFlag}
            onStartQuizFromFiltered={launchQuizWithTerms}
          />
        )}

        {section === 'progress' && (
          <ProgressView
            progressByTerm={studyState.progressByTerm}
            quizHistory={studyState.quizHistory}
            onQuizTerms={launchQuizWithTerms}
            onGoToLearn={() => setSection('learn')}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>
    </div>
  );
}
