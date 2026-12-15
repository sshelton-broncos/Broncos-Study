import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Flag,
  RotateCcw,
  X,
} from 'lucide-react';
import { CIVIL_WAR_TERMS, MODULES } from '../data/civilWarTerms';
import {
  CivilWarTerm,
  ModuleId,
  QuizAnswerRecord,
  QuizAttempt,
  QuizFormat,
  QuizGradingMode,
  QuizQuestion,
  TermProgress,
} from '../types/study';
import {
  buildDefinitionOptions,
  buildTermOptions,
  checkWrittenAnswer,
  formatDuration,
  shuffleArray,
} from '../utils/studyHelpers';
import { SpeakButton } from './SpeakButton';

interface PracticeQuizProps {
  progressByTerm: Record<string, TermProgress>;
  preselectedTermIds?: string[] | null;
  onClearPreselected?: () => void;
  onRecordResult: (termId: string, correct: boolean) => void;
  onSaveQuizAttempt: (attempt: QuizAttempt) => void;
  onToggleFlag: (termId: string) => void;
  onReturnToLearn: () => void;
}

type QuizScope =
  | 'all'
  | 'prewar'
  | 'civilwar'
  | ModuleId
  | 'flagged'
  | 'unmastered'
  | 'custom';
type QuizStage = 'setup' | 'active' | 'results';

const PREWAR_MODULES = new Set<ModuleId>(['5.2', '5.3', '5.4', '5.5', '5.6', '5.7']);
const CIVILWAR_MODULES = new Set<ModuleId>(['5.8', '5.9', '5.10', '5.11']);

export function PracticeQuiz({
  progressByTerm,
  preselectedTermIds,
  onClearPreselected,
  onRecordResult,
  onSaveQuizAttempt,
  onToggleFlag,
  onReturnToLearn,
}: PracticeQuizProps) {
  const [stage, setStage] = useState<QuizStage>('setup');
  const [scope, setScope] = useState<QuizScope>('all');
  const [customIds, setCustomIds] = useState<string[]>([]);
  const [questionCountChoice, setQuestionCountChoice] = useState<number | 'all'>(20);
  const [format, setFormat] = useState<QuizFormat>('def-to-term');
  const [gradingMode, setGradingMode] = useState<QuizGradingMode>('end');

  // Active quiz state
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, QuizAnswerRecord>>({});
  const [writtenInput, setWrittenInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'missed'>('all');

  useEffect(() => {
    if (preselectedTermIds && preselectedTermIds.length > 0) {
      setCustomIds(preselectedTermIds);
      setScope('custom');
      setQuestionCountChoice('all');
      if (onClearPreselected) onClearPreselected();
    }
  }, [preselectedTermIds, onClearPreselected]);

  const availablePool = useMemo(() => {
    if (scope === 'custom' && customIds.length > 0) {
      return CIVIL_WAR_TERMS.filter((t) => customIds.includes(t.id));
    }
    if (scope === 'prewar') {
      return CIVIL_WAR_TERMS.filter((t) => PREWAR_MODULES.has(t.module));
    }
    if (scope === 'civilwar') {
      return CIVIL_WAR_TERMS.filter((t) => CIVILWAR_MODULES.has(t.module));
    }
    if (scope === 'flagged') {
      return CIVIL_WAR_TERMS.filter((t) => progressByTerm[t.id]?.flagged);
    }
    if (scope === 'unmastered') {
      return CIVIL_WAR_TERMS.filter((t) => !progressByTerm[t.id]?.mastered);
    }
    if (MODULES.some((m) => m.id === scope)) {
      return CIVIL_WAR_TERMS.filter((t) => t.module === scope);
    }
    return CIVIL_WAR_TERMS;
  }, [scope, customIds, progressByTerm]);

  const scopeLabel = useMemo(() => {
    if (scope === 'custom') return `Selected Terms (${availablePool.length})`;
    if (scope === 'prewar') return 'Modules 5.2–5.7 (Pre-War)';
    if (scope === 'civilwar') return 'Modules 5.8–5.11 (War & Recon.)';
    if (scope === 'flagged') return 'Flagged Terms';
    if (scope === 'unmastered') return 'Unmastered Terms';
    if (scope === 'all') return 'All Modules (5.2–5.11)';
    return MODULES.find((m) => m.id === scope)?.shortLabel ?? scope;
  }, [scope, availablePool.length]);

  // Timer during active quiz
  useEffect(() => {
    if (stage !== 'active') return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [stage]);

  const startQuiz = (overridePool?: CivilWarTerm[], customLabel?: string) => {
    const sourcePool = overridePool ?? availablePool;
    if (sourcePool.length === 0) return;

    const targetCount =
      overridePool || questionCountChoice === 'all'
        ? sourcePool.length
        : Math.min(questionCountChoice, sourcePool.length);

    const picked = shuffleArray(sourcePool).slice(0, targetCount);

    const generated: QuizQuestion[] = picked.map((item, idx) => {
      let qType: 'def-to-term' | 'term-to-def' | 'written' = 'def-to-term';
      if (format === 'mixed') {
        const mod = idx % 3;
        qType = mod === 0 ? 'def-to-term' : mod === 1 ? 'term-to-def' : 'written';
      } else {
        qType = format;
      }

      if (qType === 'def-to-term') {
        return {
          id: `${item.id}-${idx}`,
          termId: item.id,
          term: item.term,
          definition: item.definition,
          module: item.module,
          questionType: 'def-to-term',
          options: buildTermOptions(item, CIVIL_WAR_TERMS),
          correctAnswer: item.term,
        };
      }
      if (qType === 'term-to-def') {
        return {
          id: `${item.id}-${idx}`,
          termId: item.id,
          term: item.term,
          definition: item.definition,
          module: item.module,
          questionType: 'term-to-def',
          options: buildDefinitionOptions(item, CIVIL_WAR_TERMS),
          correctAnswer: item.definition,
        };
      }
      return {
        id: `${item.id}-${idx}`,
        termId: item.id,
        term: item.term,
        definition: item.definition,
        module: item.module,
        questionType: 'written',
        correctAnswer: item.term,
      };
    });

    if (customLabel) {
      setCustomIds(sourcePool.map((t) => t.id));
      setScope('custom');
    }

    setQuestions(generated);
    setCurrentIndex(0);
    setAnswers({});
    setWrittenInput('');
    setShowHint(false);
    setElapsedSeconds(0);
    setReviewFilter('all');
    setStage('active');
  };

  const currentQuestion = questions[currentIndex] ?? null;
  const currentAnswerRecord = currentQuestion ? answers[currentQuestion.id] : undefined;

  const submitAnswer = (userAnswer: string) => {
    if (!currentQuestion) return;
    if (gradingMode === 'instant' && currentAnswerRecord) return;

    const isCorrect =
      currentQuestion.questionType === 'written'
        ? checkWrittenAnswer(userAnswer, currentQuestion.correctAnswer)
        : userAnswer === currentQuestion.correctAnswer;

    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        questionId: currentQuestion.id,
        termId: currentQuestion.termId,
        userAnswer,
        correctAnswer: currentQuestion.correctAnswer,
        isCorrect,
      },
    }));

    if (gradingMode === 'instant') {
      onRecordResult(currentQuestion.termId, isCorrect);
    }
  };

  const handleOverrideWritten = (questionId: string) => {
    setAnswers((prev) => {
      const existing = prev[questionId];
      if (!existing) return prev;
      return {
        ...prev,
        [questionId]: {
          ...existing,
          isCorrect: true,
          overridden: true,
        },
      };
    });
  };

  const finishQuiz = () => {
    // Record results to mastery progress if grade-at-end
    const missedIds: string[] = [];
    let correctCount = 0;

    questions.forEach((q) => {
      const rec = answers[q.id];
      const right = Boolean(rec?.isCorrect);
      if (right) {
        correctCount += 1;
      } else {
        missedIds.push(q.termId);
      }
      if (gradingMode === 'end') {
        onRecordResult(q.termId, right);
      }
    });

    onSaveQuizAttempt({
      id: `quiz-${Date.now()}`,
      completedAt: Date.now(),
      scopeLabel,
      format,
      totalQuestions: questions.length,
      correctCount,
      durationSeconds: elapsedSeconds,
      missedTermIds: missedIds,
    });

    setStage('results');
  };

  // Keyboard shortcuts 1-4 for multiple-choice options
  useEffect(() => {
    if (stage !== 'active' || !currentQuestion) return;
    if (currentQuestion.questionType === 'written') return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (['1', '2', '3', '4'].includes(e.key) && currentQuestion.options) {
        const idx = Number(e.key) - 1;
        if (currentQuestion.options[idx]) {
          e.preventDefault();
          submitAnswer(currentQuestion.options[idx]);
        }
      } else if (e.key === 'Enter' && currentAnswerRecord) {
        e.preventDefault();
        if (currentIndex < questions.length - 1) {
          setCurrentIndex((i) => i + 1);
          setWrittenInput('');
          setShowHint(false);
        } else {
          finishQuiz();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, currentQuestion, currentAnswerRecord, currentIndex, questions.length]);

  const handleWrittenSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!writtenInput.trim()) return;
    submitAnswer(writtenInput.trim());
  };

  // Sync written input when navigating between questions in end-graded mode
  useEffect(() => {
    if (!currentQuestion || currentQuestion.questionType !== 'written') return;
    const saved = answers[currentQuestion.id];
    setWrittenInput(saved ? saved.userAnswer : '');
    setShowHint(false);
  }, [currentIndex, currentQuestion?.id]);

  // STAGE 1: QUIZ SETUP
  if (stage === 'setup') {
    const flaggedCount = CIVIL_WAR_TERMS.filter((t) => progressByTerm[t.id]?.flagged).length;
    const unmasteredCount = CIVIL_WAR_TERMS.filter((t) => !progressByTerm[t.id]?.mastered).length;

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-2">
            Configure Practice Quiz
          </h1>
          <p className="text-sm text-slate-400">
            Test your recall across Manifest Destiny, sectional crisis, Civil War battles, and Reconstruction.
          </p>
        </div>

        <div className="bg-[#161E35] border border-slate-700/70 rounded-2xl p-6 sm:p-8 space-y-8 shadow-xl">
          {/* Scope Selector */}
          <div>
            <label className="block text-sm font-semibold text-slate-200 mb-3">
              1. Study Scope
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setScope('all')}
                className={`p-3.5 rounded-xl border text-left transition-colors ${
                  scope === 'all'
                    ? 'bg-indigo-600/20 border-indigo-400 text-white'
                    : 'bg-[#1B2440] border-slate-700/80 text-slate-300 hover:border-slate-500'
                }`}
              >
                <div className="text-sm font-semibold">All Modules (5.2–5.11)</div>
                <div className="text-xs text-slate-400 font-mono tabular-nums">
                  {CIVIL_WAR_TERMS.length} terms
                </div>
              </button>

              <button
                type="button"
                onClick={() => setScope('prewar')}
                className={`p-3.5 rounded-xl border text-left transition-colors ${
                  scope === 'prewar'
                    ? 'bg-indigo-600/20 border-indigo-400 text-white'
                    : 'bg-[#1B2440] border-slate-700/80 text-slate-300 hover:border-slate-500'
                }`}
              >
                <div className="text-sm font-semibold">5.2–5.7 Pre-War Era</div>
                <div className="text-xs text-slate-400 font-mono tabular-nums">
                  {CIVIL_WAR_TERMS.filter((t) => PREWAR_MODULES.has(t.module)).length} terms
                </div>
              </button>

              <button
                type="button"
                onClick={() => setScope('civilwar')}
                className={`p-3.5 rounded-xl border text-left transition-colors ${
                  scope === 'civilwar'
                    ? 'bg-indigo-600/20 border-indigo-400 text-white'
                    : 'bg-[#1B2440] border-slate-700/80 text-slate-300 hover:border-slate-500'
                }`}
              >
                <div className="text-sm font-semibold">5.8–5.11 War & Recon.</div>
                <div className="text-xs text-slate-400 font-mono tabular-nums">
                  {CIVIL_WAR_TERMS.filter((t) => CIVILWAR_MODULES.has(t.module)).length} terms
                </div>
              </button>

              {MODULES.map((mod) => {
                const count = CIVIL_WAR_TERMS.filter((t) => t.module === mod.id).length;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setScope(mod.id)}
                    className={`p-3.5 rounded-xl border text-left transition-colors ${
                      scope === mod.id
                        ? 'bg-indigo-600/20 border-indigo-400 text-white'
                        : 'bg-[#1B2440] border-slate-700/80 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <div className="text-sm font-semibold">{mod.shortLabel}</div>
                    <div className="text-xs text-slate-400 font-mono tabular-nums">
                      {count} terms · {mod.pages}
                    </div>
                  </button>
                );
              })}

              <button
                type="button"
                disabled={unmasteredCount === 0}
                onClick={() => setScope('unmastered')}
                className={`p-3.5 rounded-xl border text-left transition-colors disabled:opacity-45 disabled:cursor-not-allowed ${
                  scope === 'unmastered'
                    ? 'bg-indigo-600/20 border-indigo-400 text-white'
                    : 'bg-[#1B2440] border-slate-700/80 text-slate-300 hover:border-slate-500'
                }`}
              >
                <div className="text-sm font-semibold">Unmastered Only</div>
                <div className="text-xs text-slate-400 font-mono tabular-nums">
                  {unmasteredCount} terms remaining
                </div>
              </button>

              <button
                type="button"
                disabled={flaggedCount === 0}
                onClick={() => setScope('flagged')}
                className={`p-3.5 rounded-xl border text-left transition-colors disabled:opacity-45 disabled:cursor-not-allowed ${
                  scope === 'flagged'
                    ? 'bg-amber-500/20 border-amber-400 text-white'
                    : 'bg-[#1B2440] border-slate-700/80 text-slate-300 hover:border-slate-500'
                }`}
              >
                <div className="text-sm font-semibold">Flagged Terms</div>
                <div className="text-xs text-slate-400 font-mono tabular-nums">
                  {flaggedCount} flagged
                </div>
              </button>

              {scope === 'custom' && customIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setScope('custom')}
                  className="p-3.5 rounded-xl border text-left bg-indigo-600/20 border-indigo-400 text-white"
                >
                  <div className="text-sm font-semibold">Selected Batch</div>
                  <div className="text-xs text-slate-300 font-mono tabular-nums">
                    {customIds.length} terms
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Question Format + Length + Grading */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-200 mb-3">
                2. Question Format
              </label>
              <div className="space-y-2">
                {[
                  {
                    id: 'def-to-term' as const,
                    title: 'Definition → Term (Multiple Choice)',
                    desc: 'Read the definition, pick the matching term from 4 choices.',
                  },
                  {
                    id: 'term-to-def' as const,
                    title: 'Term → Definition (Multiple Choice)',
                    desc: 'See the historical term, choose its accurate definition.',
                  },
                  {
                    id: 'written' as const,
                    title: 'Written Recall',
                    desc: 'Type the exact term from memory given its definition.',
                  },
                  {
                    id: 'mixed' as const,
                    title: 'Mixed Assessment',
                    desc: 'Combines multiple choice, reverse match, and written recall.',
                  },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFormat(opt.id)}
                    className={`w-full p-3 rounded-xl border text-left transition-colors ${
                      format === opt.id
                        ? 'bg-indigo-600/20 border-indigo-400 text-white'
                        : 'bg-[#1B2440] border-slate-700/80 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <div className="text-sm font-semibold">{opt.title}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-200 mb-3">
                  3. Question Count
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {([10, 20, 30, 'all'] as const).map((count) => {
                    const label = count === 'all' ? `All (${availablePool.length})` : `${count}`;
                    return (
                      <button
                        key={String(count)}
                        type="button"
                        onClick={() => setQuestionCountChoice(count)}
                        className={`py-2.5 px-2 rounded-xl border text-xs font-mono tabular-nums font-semibold transition-colors whitespace-nowrap ${
                          questionCountChoice === count
                            ? 'bg-indigo-600/20 border-indigo-400 text-white'
                            : 'bg-[#1B2440] border-slate-700/80 text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-200 mb-3">
                  4. Grading Style
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setGradingMode('end')}
                    className={`p-3 rounded-xl border text-left transition-colors ${
                      gradingMode === 'end'
                        ? 'bg-indigo-600/20 border-indigo-400 text-white'
                        : 'bg-[#1B2440] border-slate-700/80 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <div className="text-sm font-semibold">Grade at End</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      Simulates a real history exam.
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setGradingMode('instant')}
                    className={`p-3 rounded-xl border text-left transition-colors ${
                      gradingMode === 'instant'
                        ? 'bg-indigo-600/20 border-indigo-400 text-white'
                        : 'bg-[#1B2440] border-slate-700/80 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <div className="text-sm font-semibold">Instant Check</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      See right/wrong after each item.
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-800">
            <div className="text-xs text-slate-400">
              Ready:{' '}
              <span className="text-slate-200 font-medium">
                {questionCountChoice === 'all'
                  ? availablePool.length
                  : Math.min(questionCountChoice, availablePool.length)}{' '}
                questions
              </span>{' '}
              from {scopeLabel}
            </div>

            <button
              type="button"
              disabled={availablePool.length === 0}
              onClick={() => startQuiz()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              <span>Begin Quiz</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // STAGE 2: ACTIVE QUIZ
  if (stage === 'active' && currentQuestion) {
    const answeredCount = Object.keys(answers).length;
    const isLast = currentIndex === questions.length - 1;
    const progressPercent = ((currentIndex + 1) / questions.length) * 100;

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 md:py-8">
        {/* Quiz Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setStage('setup')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Quiz Setup</span>
            </button>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="text-sm font-medium text-slate-200 font-mono tabular-nums">
              Question {currentIndex + 1} / {questions.length}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-slate-300">
            <span>{answeredCount} answered</span>
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              {formatDuration(elapsedSeconds)}
            </span>
          </div>
        </div>

        {/* Thin Progress Track */}
        <div className="h-2 bg-[#17203B] rounded-full overflow-hidden mb-6 border border-slate-800">
          <div
            className="h-full bg-indigo-500 transition-all duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Question Card */}
        <div className="bg-[#161E35] border border-slate-700/70 rounded-2xl p-6 sm:p-8 md:p-10 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-slate-300">
                {currentQuestion.questionType === 'term-to-def' ? 'Term' : 'Definition'}
              </span>
              <SpeakButton
                text={
                  currentQuestion.questionType === 'term-to-def'
                    ? currentQuestion.term
                    : currentQuestion.definition
                }
              />
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400">Module {currentQuestion.module}</span>
              <button
                type="button"
                onClick={() => onToggleFlag(currentQuestion.termId)}
                className={`p-1.5 rounded-lg transition-colors ${
                  progressByTerm[currentQuestion.termId]?.flagged
                    ? 'text-amber-300 bg-amber-500/15'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
                }`}
                aria-label="Flag term"
              >
                <Flag
                  className={`w-3.5 h-3.5 ${
                    progressByTerm[currentQuestion.termId]?.flagged ? 'fill-current' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="mb-8">
            {currentQuestion.questionType === 'term-to-def' ? (
              <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                {currentQuestion.term}
              </h2>
            ) : (
              <p className="text-lg sm:text-xl text-slate-50 leading-relaxed font-medium">
                {currentQuestion.definition}
              </p>
            )}
          </div>

          {/* Multiple choice (Def -> Term) */}
          {currentQuestion.questionType === 'def-to-term' && currentQuestion.options && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-8">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = currentAnswerRecord?.userAnswer === opt;
                const isCorrect = opt === currentQuestion.correctAnswer;
                const showFeedback = gradingMode === 'instant' && Boolean(currentAnswerRecord);

                let styleClass =
                  'bg-[#1B2440] border-slate-700/80 hover:border-indigo-400/70 hover:bg-[#222D50] text-slate-100';
                let badgeClass = 'bg-[#263156] text-slate-300 border-slate-600/70';

                if (showFeedback) {
                  if (isCorrect) {
                    styleClass = 'bg-emerald-950/50 border-emerald-500 text-emerald-50';
                    badgeClass = 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50';
                  } else if (isSelected) {
                    styleClass = 'bg-rose-950/50 border-rose-500 text-rose-50';
                    badgeClass = 'bg-rose-500/20 text-rose-300 border-rose-400/50';
                  } else {
                    styleClass = 'bg-[#151C33] border-slate-800 text-slate-500 opacity-65';
                  }
                } else if (isSelected) {
                  styleClass = 'bg-indigo-600/25 border-indigo-400 text-white';
                  badgeClass = 'bg-indigo-500 text-white border-indigo-400';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={showFeedback}
                    onClick={() => submitAnswer(opt)}
                    className={`flex items-center justify-between gap-3 w-full text-left px-4 py-4 rounded-xl border transition-all duration-150 ${styleClass}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-lg border font-mono tabular-nums text-xs font-semibold flex items-center justify-center shrink-0 ${badgeClass}`}
                      >
                        {showFeedback && isCorrect ? (
                          <Check className="w-4 h-4" />
                        ) : showFeedback && isSelected && !isCorrect ? (
                          <X className="w-4 h-4" />
                        ) : (
                          idx + 1
                        )}
                      </span>
                      <span className="text-sm sm:text-base font-medium">{opt}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Multiple choice (Term -> Def) */}
          {currentQuestion.questionType === 'term-to-def' && currentQuestion.options && (
            <div className="space-y-3 mb-8">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = currentAnswerRecord?.userAnswer === opt;
                const isCorrect = opt === currentQuestion.correctAnswer;
                const showFeedback = gradingMode === 'instant' && Boolean(currentAnswerRecord);

                let styleClass =
                  'bg-[#1B2440] border-slate-700/80 hover:border-indigo-400/70 hover:bg-[#222D50] text-slate-200';
                let badgeClass = 'bg-[#263156] text-slate-300 border-slate-600/70';

                if (showFeedback) {
                  if (isCorrect) {
                    styleClass = 'bg-emerald-950/50 border-emerald-500 text-emerald-50';
                    badgeClass = 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50';
                  } else if (isSelected) {
                    styleClass = 'bg-rose-950/50 border-rose-500 text-rose-50';
                    badgeClass = 'bg-rose-500/20 text-rose-300 border-rose-400/50';
                  } else {
                    styleClass = 'bg-[#151C33] border-slate-800 text-slate-500 opacity-65';
                  }
                } else if (isSelected) {
                  styleClass = 'bg-indigo-600/25 border-indigo-400 text-white';
                  badgeClass = 'bg-indigo-500 text-white border-indigo-400';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={showFeedback}
                    onClick={() => submitAnswer(opt)}
                    className={`flex items-start gap-3.5 w-full text-left px-4 py-3.5 rounded-xl border transition-all duration-150 ${styleClass}`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg border font-mono tabular-nums text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 ${badgeClass}`}
                    >
                      {showFeedback && isCorrect ? (
                        <Check className="w-4 h-4" />
                      ) : showFeedback && isSelected && !isCorrect ? (
                        <X className="w-4 h-4" />
                      ) : (
                        idx + 1
                      )}
                    </span>
                    <span className="text-sm leading-relaxed">{opt}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Written Recall */}
          {currentQuestion.questionType === 'written' && (
            <form onSubmit={handleWrittenSubmit} className="mb-8 space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={writtenInput}
                  disabled={gradingMode === 'instant' && Boolean(currentAnswerRecord)}
                  onChange={(e) => setWrittenInput(e.target.value)}
                  placeholder="Type the matching Civil War term..."
                  className="flex-1 bg-[#11172B] border border-slate-700 focus:border-indigo-400 rounded-xl px-4 py-3 text-base text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  autoFocus
                />
                {!(gradingMode === 'instant' && currentAnswerRecord) && (
                  <button
                    type="submit"
                    disabled={!writtenInput.trim()}
                    className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0"
                  >
                    {gradingMode === 'instant' ? 'Check Answer' : 'Save Answer'}
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="text-indigo-300 hover:text-indigo-200 transition-colors"
                >
                  {showHint
                    ? `Hint: Starts with "${currentQuestion.term.slice(0, 3)}..." (${currentQuestion.term.length} characters)`
                    : 'Need a hint?'}
                </button>
                {gradingMode === 'end' && currentAnswerRecord && (
                  <span className="text-emerald-400">Saved: "{currentAnswerRecord.userAnswer}"</span>
                )}
              </div>

              {gradingMode === 'instant' && currentAnswerRecord && (
                <div
                  className={`p-4 rounded-xl border ${
                    currentAnswerRecord.isCorrect
                      ? 'bg-emerald-950/40 border-emerald-500/60 text-emerald-100'
                      : 'bg-rose-950/40 border-rose-500/60 text-rose-100'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      {currentAnswerRecord.isCorrect ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-400" />
                          <span>Correct</span>
                        </>
                      ) : (
                        <>
                          <X className="w-4 h-4 text-rose-400" />
                          <span>Expected: {currentQuestion.correctAnswer}</span>
                        </>
                      )}
                    </div>
                    {!currentAnswerRecord.isCorrect && (
                      <button
                        type="button"
                        onClick={() => handleOverrideWritten(currentQuestion.id)}
                        className="text-xs underline text-slate-300 hover:text-white"
                      >
                        Override: I was right
                      </button>
                    )}
                  </div>
                </div>
              )}
            </form>
          )}

          {/* Quiz Navigation Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-slate-800">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-300 bg-[#1B2440] hover:bg-[#243054] disabled:opacity-40 border border-slate-700/80 rounded-xl transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-3">
              {!isLast ? (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                  className="inline-flex items-center gap-2 px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-colors"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={finishQuiz}
                  className="inline-flex items-center gap-2 px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-xl transition-colors"
                >
                  <Check className="w-4 h-4" />
                  <span>Finish & Grade Quiz</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Question Jump Strip */}
        <div className="mt-6 flex flex-wrap items-center gap-1.5">
          {questions.map((q, idx) => {
            const rec = answers[q.id];
            const isCurrent = idx === currentIndex;
            let btnStyle = 'bg-[#161E35] border-slate-800 text-slate-400 hover:text-white';
            if (isCurrent) {
              btnStyle = 'bg-indigo-600 border-indigo-400 text-white';
            } else if (rec) {
              if (gradingMode === 'instant') {
                btnStyle = rec.isCorrect
                  ? 'bg-emerald-950/60 border-emerald-600/60 text-emerald-300'
                  : 'bg-rose-950/60 border-rose-600/60 text-rose-300';
              } else {
                btnStyle = 'bg-[#253057] border-slate-600 text-slate-200';
              }
            }

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`w-8 h-8 rounded-lg border font-mono tabular-nums text-xs font-medium transition-colors ${btnStyle}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // STAGE 3: QUIZ RESULTS
  const correctTotal = questions.filter((q) => answers[q.id]?.isCorrect).length;
  const accuracyPct = questions.length
    ? Math.round((correctTotal / questions.length) * 100)
    : 0;
  const missedQuestions = questions.filter((q) => !answers[q.id]?.isCorrect);

  const visibleReview =
    reviewFilter === 'missed' ? missedQuestions : questions;

  // Per-module breakdown for this quiz
  const moduleStats = MODULES.map((m) => {
    const modQuestions = questions.filter((q) => q.module === m.id);
    if (modQuestions.length === 0) return null;
    const modCorrect = modQuestions.filter((q) => answers[q.id]?.isCorrect).length;
    return {
      ...m,
      total: modQuestions.length,
      correct: modCorrect,
      pct: Math.round((modCorrect / modQuestions.length) * 100),
    };
  }).filter(Boolean) as Array<{
    id: ModuleId;
    shortLabel: string;
    total: number;
    correct: number;
    pct: number;
  }>;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="bg-[#161E35] border border-slate-700/70 rounded-2xl p-6 sm:p-8 mb-8 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
          <div>
            <p className="text-xs font-medium text-indigo-300 mb-1">
              Quiz Complete · {scopeLabel}
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold text-white">
              {accuracyPct >= 90
                ? 'Strong command of the material'
                : accuracyPct >= 75
                  ? 'Solid progress — review a few key terms'
                  : 'Keep drilling these Civil War terms'}
            </h1>
          </div>

          <div className="flex items-center gap-8 shrink-0">
            <div>
              <div className="text-xs text-slate-400">Score</div>
              <div
                className={`text-3xl font-mono tabular-nums font-bold ${
                  accuracyPct >= 80
                    ? 'text-emerald-400'
                    : accuracyPct >= 60
                      ? 'text-amber-300'
                      : 'text-rose-400'
                }`}
              >
                {accuracyPct}%
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400">Correct</div>
              <div className="text-2xl font-mono tabular-nums font-semibold text-white">
                {correctTotal}/{questions.length}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400">Time</div>
              <div className="text-2xl font-mono tabular-nums font-semibold text-slate-200">
                {formatDuration(elapsedSeconds)}
              </div>
            </div>
          </div>
        </div>

        {/* Module Breakdown */}
        {moduleStats.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-6">
            {moduleStats.map((ms) => (
              <div
                key={ms.id}
                className="p-3.5 rounded-xl bg-[#11172B] border border-slate-800"
              >
                <div className="text-xs text-slate-400 mb-1">{ms.shortLabel}</div>
                <div className="flex items-baseline justify-between">
                  <span className="text-lg font-mono tabular-nums font-semibold text-white">
                    {ms.pct}%
                  </span>
                  <span className="text-xs font-mono tabular-nums text-slate-400">
                    {ms.correct}/{ms.total}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {missedQuestions.length > 0 && (
            <button
              type="button"
              onClick={() => {
                const missedTerms = CIVIL_WAR_TERMS.filter((t) =>
                  missedQuestions.some((mq) => mq.termId === t.id)
                );
                startQuiz(missedTerms, `Missed Terms (${missedTerms.length})`);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake Missed Terms ({missedQuestions.length})</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setStage('setup')}
            className="px-4 py-2.5 bg-[#1F294A] hover:bg-[#28355E] text-slate-100 text-sm font-medium rounded-xl border border-slate-700 transition-colors"
          >
            Configure New Quiz
          </button>
          <button
            type="button"
            onClick={onReturnToLearn}
            className="px-4 py-2.5 text-slate-300 hover:text-white text-sm font-medium rounded-xl hover:bg-slate-800/70 transition-colors"
          >
            Back to Learn Flashcards
          </button>
        </div>
      </div>

      {/* Answer Review */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white">Answer Breakdown</h2>
        <div className="flex items-center p-1 bg-[#131A33] border border-slate-800 rounded-xl">
          <button
            type="button"
            onClick={() => setReviewFilter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              reviewFilter === 'all' ? 'bg-[#253057] text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            All ({questions.length})
          </button>
          <button
            type="button"
            onClick={() => setReviewFilter('missed')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              reviewFilter === 'missed'
                ? 'bg-rose-500/20 text-rose-200'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Missed ({missedQuestions.length})
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {visibleReview.map((q, idx) => {
          const rec = answers[q.id];
          const isRight = Boolean(rec?.isCorrect);
          return (
            <div
              key={q.id}
              className={`p-5 rounded-xl border ${
                isRight
                  ? 'bg-[#141C32] border-slate-800'
                  : 'bg-rose-950/20 border-rose-500/40'
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono tabular-nums text-slate-400">#{idx + 1}</span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span className="text-slate-400">Module {q.module}</span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      isRight ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {isRight ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                    {isRight ? 'Correct' : 'Missed'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleFlag(q.termId)}
                  className={`p-1.5 rounded-lg transition-colors ${
                    progressByTerm[q.termId]?.flagged
                      ? 'text-amber-300 bg-amber-500/15'
                      : 'text-slate-500 hover:text-slate-200'
                  }`}
                  aria-label="Flag term"
                >
                  <Flag
                    className={`w-3.5 h-3.5 ${
                      progressByTerm[q.termId]?.flagged ? 'fill-current' : ''
                    }`}
                  />
                </button>
              </div>

              <div className="text-base font-semibold text-white mb-1">{q.term}</div>
              <p className="text-sm text-slate-300 leading-relaxed mb-3">{q.definition}</p>

              {!isRight && (
                <div className="text-xs text-rose-300">
                  Your answer:{' '}
                  <span className="font-medium">
                    {rec?.userAnswer ? rec.userAnswer : 'No answer selected'}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
