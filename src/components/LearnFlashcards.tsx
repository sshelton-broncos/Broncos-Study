import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Flag,
  HelpCircle,
  RotateCcw,
  Shuffle,
  X,
} from 'lucide-react';
import { CIVIL_WAR_TERMS, MODULES } from '../data/civilWarTerms';
import { CivilWarTerm, ModuleId, TermProgress } from '../types/study';
import { buildTermOptions, shuffleArray } from '../utils/studyHelpers';
import { SpeakButton } from './SpeakButton';

interface LearnFlashcardsProps {
  progressByTerm: Record<string, TermProgress>;
  autoAdvance: boolean;
  onToggleAutoAdvance: () => void;
  onRecordResult: (termId: string, correct: boolean) => void;
  onToggleFlag: (termId: string) => void;
  onOpenQuizWithIds?: (termIds: string[]) => void;
}

type ScopeFilter = 'all' | 'prewar' | 'civilwar' | ModuleId | 'flagged' | 'unmastered';
type LearnSubMode = 'choice' | 'flip';

const ROUND_SIZE = 10;
const PREWAR_MODULES = new Set<ModuleId>(['5.2', '5.3', '5.4', '5.5', '5.6', '5.7']);
const CIVILWAR_MODULES = new Set<ModuleId>(['5.8', '5.9', '5.10', '5.11']);

export function LearnFlashcards({
  progressByTerm,
  autoAdvance,
  onToggleAutoAdvance,
  onRecordResult,
  onToggleFlag,
  onOpenQuizWithIds,
}: LearnFlashcardsProps) {
  const [scope, setScope] = useState<ScopeFilter>('all');
  const [subMode, setSubMode] = useState<LearnSubMode>('choice');

  // Pool of terms matching the active filter
  const filteredPool = useMemo(() => {
    if (scope === 'all') return CIVIL_WAR_TERMS;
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
    return CIVIL_WAR_TERMS.filter((t) => t.module === scope);
  }, [scope, progressByTerm]);

  const flaggedCount = useMemo(
    () => CIVIL_WAR_TERMS.filter((t) => progressByTerm[t.id]?.flagged).length,
    [progressByTerm]
  );

  const unmasteredCount = useMemo(
    () => CIVIL_WAR_TERMS.filter((t) => !progressByTerm[t.id]?.mastered).length,
    [progressByTerm]
  );

  const masteredInPool = useMemo(
    () => filteredPool.filter((t) => progressByTerm[t.id]?.mastered).length,
    [filteredPool, progressByTerm]
  );

  // Round queue state for Multiple-Choice Learn mode
  const [roundQueue, setRoundQueue] = useState<CivilWarTerm[]>([]);
  const [roundTotalUnique, setRoundTotalUnique] = useState(0);
  const [roundCompletedIds, setRoundCompletedIds] = useState<string[]>([]);
  const [roundMissedIds, setRoundMissedIds] = useState<string[]>([]);
  const [roundNumber, setRoundNumber] = useState(1);

  // Per-card interaction state
  const [options, setOptions] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [revealedDontKnow, setRevealedDontKnow] = useState(false);

  // Classic Flip card state
  const [flipIndex, setFlipIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [flipDeck, setFlipDeck] = useState<CivilWarTerm[]>(filteredPool);

  const buildNewRound = useCallback(
    (pool: CivilWarTerm[], nextRoundNum = 1, customTerms?: CivilWarTerm[]) => {
      const source = customTerms ?? pool;
      if (source.length === 0) {
        setRoundQueue([]);
        setRoundTotalUnique(0);
        setRoundCompletedIds([]);
        setRoundMissedIds([]);
        setSelectedOption(null);
        setRevealedDontKnow(false);
        return;
      }

      // Prioritize unmastered terms first when starting from a broader pool
      const unmastered = shuffleArray(source.filter((t) => !progressByTerm[t.id]?.mastered));
      const mastered = shuffleArray(source.filter((t) => progressByTerm[t.id]?.mastered));
      const prioritized = [...unmastered, ...mastered];
      const slice = customTerms ? shuffleArray(customTerms) : prioritized.slice(0, ROUND_SIZE);

      setRoundQueue(slice);
      setRoundTotalUnique(slice.length);
      setRoundCompletedIds([]);
      setRoundMissedIds([]);
      setRoundNumber(nextRoundNum);
      setSelectedOption(null);
      setRevealedDontKnow(false);
    },
    [progressByTerm]
  );

  // Re-initialize round when scope changes
  useEffect(() => {
    buildNewRound(filteredPool, 1);
    setFlipDeck(filteredPool);
    setFlipIndex(0);
    setIsFlipped(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scope]);

  const currentCard = roundQueue[0] ?? null;
  const roundFinished = filteredPool.length > 0 && roundQueue.length === 0 && roundTotalUnique > 0;

  // Build 4 options whenever the active top card changes
  useEffect(() => {
    if (!currentCard) {
      setOptions([]);
      return;
    }
    setOptions(buildTermOptions(currentCard, CIVIL_WAR_TERMS));
    setSelectedOption(null);
    setRevealedDontKnow(false);
  }, [currentCard?.id, roundQueue.length]);

  const isAnswered = selectedOption !== null || revealedDontKnow;
  const isCorrectSelection =
    selectedOption !== null && currentCard !== null && selectedOption === currentCard.term;

  const advanceCard = useCallback(() => {
    if (!currentCard) return;

    const wasCorrect = selectedOption === currentCard.term && !revealedDontKnow;

    setRoundQueue((prev) => {
      if (prev.length === 0) return prev;
      const [head, ...rest] = prev;
      if (wasCorrect) {
        return rest;
      }
      // Re-insert missed card a couple slots later (or at end) so the learner retries it
      const insertAt = Math.min(rest.length, 2);
      const updated = [...rest];
      updated.splice(insertAt, 0, head);
      return updated;
    });

    if (wasCorrect) {
      setRoundCompletedIds((prev) =>
        prev.includes(currentCard.id) ? prev : [...prev, currentCard.id]
      );
    }

    setSelectedOption(null);
    setRevealedDontKnow(false);
  }, [currentCard, selectedOption, revealedDontKnow]);

  const handleSelectOption = useCallback(
    (option: string) => {
      if (!currentCard || isAnswered) return;
      setSelectedOption(option);
      const isRight = option === currentCard.term;
      onRecordResult(currentCard.id, isRight);
      if (!isRight) {
        setRoundMissedIds((prev) =>
          prev.includes(currentCard.id) ? prev : [...prev, currentCard.id]
        );
      }
    },
    [currentCard, isAnswered, onRecordResult]
  );

  const handleDontKnow = useCallback(() => {
    if (!currentCard || isAnswered) return;
    setRevealedDontKnow(true);
    onRecordResult(currentCard.id, false);
    setRoundMissedIds((prev) =>
      prev.includes(currentCard.id) ? prev : [...prev, currentCard.id]
    );
  }, [currentCard, isAnswered, onRecordResult]);

  // Optional auto-advance when user answers correctly
  useEffect(() => {
    if (!autoAdvance || !isCorrectSelection || subMode !== 'choice') return;
    const timer = window.setTimeout(() => {
      advanceCard();
    }, 850);
    return () => window.clearTimeout(timer);
  }, [autoAdvance, isCorrectSelection, subMode, advanceCard]);

  // Keyboard shortcuts: 1-4 to pick option, Enter/Space to advance, F to flag
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (subMode === 'flip') {
        if (e.code === 'Space') {
          e.preventDefault();
          setIsFlipped((f) => !f);
        } else if (e.key === 'ArrowRight') {
          setIsFlipped(false);
          setFlipIndex((i) => (flipDeck.length ? (i + 1) % flipDeck.length : 0));
        } else if (e.key === 'ArrowLeft') {
          setIsFlipped(false);
          setFlipIndex((i) => (flipDeck.length ? (i - 1 + flipDeck.length) % flipDeck.length : 0));
        }
        return;
      }

      if (!currentCard) return;

      if (!isAnswered && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (options[idx]) {
          e.preventDefault();
          handleSelectOption(options[idx]);
        }
      } else if (isAnswered && (e.key === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        advanceCard();
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        onToggleFlag(currentCard.id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    subMode,
    currentCard,
    isAnswered,
    options,
    handleSelectOption,
    advanceCard,
    onToggleFlag,
    flipDeck.length,
  ]);

  // Segmented progress calculation (6 visual segments like reference)
  const totalSegments = 6;
  const overallMasteryRatio =
    filteredPool.length > 0 ? masteredInPool / filteredPool.length : 0;
  const currentRoundRatio =
    roundTotalUnique > 0 ? roundCompletedIds.length / roundTotalUnique : 0;

  const activeFlipCard = flipDeck[flipIndex] ?? null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 md:py-8">
      {/* Workspace Controls: Scope filter + Module dropdown + Sub-mode switch */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-6">
        <div
          className="flex flex-wrap items-center gap-1.5 p-1 bg-[#131A33] border border-slate-800 rounded-xl"
          role="tablist"
          aria-label="Filter study scope"
        >
          <button
            type="button"
            onClick={() => setScope('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              scope === 'all'
                ? 'bg-[#253057] text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            All ({CIVIL_WAR_TERMS.length})
          </button>
          <button
            type="button"
            onClick={() => setScope('prewar')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              scope === 'prewar'
                ? 'bg-[#253057] text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            5.2–5.7 Pre-War
          </button>
          <button
            type="button"
            onClick={() => setScope('civilwar')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              scope === 'civilwar'
                ? 'bg-[#253057] text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            5.8–5.11 War & Recon.
          </button>
          <button
            type="button"
            onClick={() => setScope('unmastered')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              scope === 'unmastered'
                ? 'bg-[#253057] text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            To Learn ({unmasteredCount})
          </button>
          <button
            type="button"
            onClick={() => setScope('flagged')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              scope === 'flagged'
                ? 'bg-amber-500/20 text-amber-200 border border-amber-500/30'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            Flagged ({flaggedCount})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
          <select
            aria-label="Select specific module"
            value={MODULES.some((m) => m.id === scope) ? scope : 'none'}
            onChange={(e) => {
              const val = e.target.value;
              setScope(val === 'none' ? 'all' : (val as ModuleId));
            }}
            className="bg-[#131A33] border border-slate-800 hover:border-slate-700 text-xs font-medium text-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          >
            <option value="none">Module: Pick Individual...</option>
            {MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.shortLabel}
              </option>
            ))}
          </select>

          <div className="flex items-center p-1 bg-[#131A33] border border-slate-800 rounded-xl">
            <button
              type="button"
              onClick={() => setSubMode('choice')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                subMode === 'choice'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              Match Terms
            </button>
            <button
              type="button"
              onClick={() => setSubMode('flip')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                subMode === 'flip'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              Flip Cards
            </button>
          </div>
        </div>
      </div>

      {/* Empty filter state */}
      {filteredPool.length === 0 && (
        <div className="bg-[#161E35] border border-slate-800 rounded-2xl p-10 text-center">
          <h2 className="text-xl font-semibold text-white mb-2">
            {scope === 'flagged'
              ? 'No flagged terms yet'
              : 'Every term in this set is mastered'}
          </h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto mb-6">
            {scope === 'flagged'
              ? 'Use the flag button on any flashcard to mark tricky Civil War concepts for focused review.'
              : 'Switch back to All Terms or launch a Practice Quiz to test your retention.'}
          </p>
          <button
            type="button"
            onClick={() => setScope('all')}
            className="px-4 py-2 text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors"
          >
            Show All {CIVIL_WAR_TERMS.length} Terms
          </button>
        </div>
      )}

      {/* MODE A: MATCH TERMS (Definition at top, 4 Terms at bottom — matches user's example) */}
      {filteredPool.length > 0 && subMode === 'choice' && (
        <div>
          {/* Multi-segment progress track + round / total counters */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span className="font-medium text-slate-300">
                Round {roundNumber} <span aria-hidden="true">·</span>{' '}
                <span className="font-mono tabular-nums">
                  {roundCompletedIds.length}/{roundTotalUnique}
                </span>{' '}
                completed this round
              </span>
              <span className="font-mono tabular-nums text-slate-400">
                {masteredInPool} / {filteredPool.length} mastered
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex-1 grid grid-cols-6 gap-2 items-center">
                {Array.from({ length: totalSegments }).map((_, idx) => {
                  const segmentStart = idx / totalSegments;
                  const segmentEnd = (idx + 1) / totalSegments;
                  const fillPercent = Math.max(
                    0,
                    Math.min(
                      100,
                      ((overallMasteryRatio - segmentStart) / (segmentEnd - segmentStart)) * 100
                    )
                  );
                  return (
                    <div
                      key={idx}
                      className="h-2.5 bg-[#1B2340] rounded-full overflow-hidden border border-slate-800/80"
                    >
                      <div
                        className="h-full bg-emerald-500 transition-all duration-300 rounded-full"
                        style={{ width: `${fillPercent}%` }}
                      />
                    </div>
                  );
                })}
              </div>

              <div
                className="w-8 h-8 rounded-full bg-emerald-600/20 border border-emerald-500/60 text-emerald-300 font-mono tabular-nums text-xs font-semibold flex items-center justify-center shrink-0"
                title="Completed in current round"
              >
                {roundCompletedIds.length}
              </div>
              <div
                className="w-8 h-8 rounded-full bg-[#1B2340] border border-slate-700 text-slate-300 font-mono tabular-nums text-xs font-semibold flex items-center justify-center shrink-0"
                title="Total terms in selected set"
              >
                {filteredPool.length}
              </div>
            </div>
          </div>

          {/* Round Complete Summary */}
          {roundFinished && (
            <div className="bg-[#161E35] border border-slate-700/70 rounded-2xl p-8 md:p-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
                <div>
                  <p className="text-xs font-medium text-emerald-400 mb-1">
                    Round {roundNumber} Complete
                  </p>
                  <h2 className="text-2xl md:text-3xl font-semibold text-white">
                    {roundMissedIds.length === 0
                      ? 'Clean sweep on this batch'
                      : `Finished with ${roundMissedIds.length} term${roundMissedIds.length === 1 ? '' : 's'} to reinforce`}
                  </h2>
                </div>
                <div className="flex items-center gap-6 shrink-0">
                  <div>
                    <div className="text-xs text-slate-400">First-try accuracy</div>
                    <div className="text-2xl font-mono tabular-nums font-semibold text-white">
                      {Math.round(
                        ((roundTotalUnique - roundMissedIds.length) / roundTotalUnique) * 100
                      )}
                      %
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Overall mastery</div>
                    <div className="text-2xl font-mono tabular-nums font-semibold text-emerald-400">
                      {masteredInPool}/{filteredPool.length}
                    </div>
                  </div>
                </div>
              </div>

              {roundMissedIds.length > 0 && (
                <div className="my-6">
                  <h3 className="text-sm font-medium text-slate-300 mb-3">
                    Terms missed during this round
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {roundMissedIds.map((id) => {
                      const item = CIVIL_WAR_TERMS.find((t) => t.id === id);
                      if (!item) return null;
                      return (
                        <div
                          key={id}
                          className="p-4 rounded-xl bg-[#11172B] border border-slate-800"
                        >
                          <div className="font-semibold text-slate-100 text-sm mb-1">
                            {item.term}
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                            {item.definition}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => buildNewRound(filteredPool, roundNumber + 1)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-colors"
                >
                  <span>Continue to Next Round</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                {roundMissedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const missedTerms = CIVIL_WAR_TERMS.filter((t) =>
                        roundMissedIds.includes(t.id)
                      );
                      buildNewRound(filteredPool, roundNumber + 1, missedTerms);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1F294A] hover:bg-[#28355E] text-slate-200 text-sm font-medium rounded-xl border border-slate-700 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Drill Missed Terms ({roundMissedIds.length})</span>
                  </button>
                )}
                {onOpenQuizWithIds && (
                  <button
                    type="button"
                    onClick={() => onOpenQuizWithIds(filteredPool.map((t) => t.id))}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-slate-300 hover:text-white text-sm font-medium rounded-xl hover:bg-slate-800/70 transition-colors"
                  >
                    <span>Take a Quiz on This Set</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Active Flashcard Prompt Card */}
          {currentCard && !roundFinished && (
            <div className="bg-[#161E35] border border-slate-700/70 rounded-2xl p-6 sm:p-8 md:p-10 shadow-xl">
              {/* Card Header Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-slate-300">Definition</span>
                  <SpeakButton text={currentCard.definition} label="Read definition aloud" />
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span>{currentCard.moduleTitle}</span>
                  <span aria-hidden="true">·</span>
                  <span className="capitalize">{currentCard.category}</span>
                </div>
              </div>

              {/* Definition at the top */}
              <div className="min-h-[108px] flex items-center mb-8">
                <p className="text-lg sm:text-xl md:text-2xl font-medium text-slate-50 leading-relaxed">
                  {currentCard.definition}
                </p>
              </div>

              {/* Choose an answer label + live round progress */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-slate-300">
                  {isAnswered
                    ? isCorrectSelection
                      ? 'Correct match'
                      : 'Review the correct term below'
                    : 'Choose an answer'}
                </span>
                <span className="text-xs font-mono tabular-nums text-slate-400">
                  {Math.round(currentRoundRatio * 100)}% round
                </span>
              </div>

              {/* 2x2 Grid of Term Choices at the bottom */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-7">
                {options.map((option, idx) => {
                  const isThisCorrect = option === currentCard.term;
                  const isThisSelected = option === selectedOption;

                  let cardClasses =
                    'bg-[#1B2440] border-slate-700/80 hover:border-indigo-400/70 hover:bg-[#222D50] text-slate-100';
                  let badgeClasses = 'bg-[#263156] text-slate-300 border-slate-600/70';
                  let statusLabel: string | null = null;

                  if (isAnswered) {
                    if (isThisCorrect) {
                      cardClasses =
                        'bg-emerald-950/50 border-emerald-500 text-emerald-50';
                      badgeClasses =
                        'bg-emerald-500/20 text-emerald-300 border-emerald-400/50';
                      statusLabel = 'Correct';
                    } else if (isThisSelected && !isThisCorrect) {
                      cardClasses = 'bg-rose-950/50 border-rose-500 text-rose-50';
                      badgeClasses = 'bg-rose-500/20 text-rose-300 border-rose-400/50';
                      statusLabel = 'Incorrect';
                    } else {
                      cardClasses =
                        'bg-[#151C33] border-slate-800/80 text-slate-500 opacity-65';
                      badgeClasses = 'bg-[#1D2542] text-slate-500 border-slate-700/60';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(option)}
                      className={`group relative flex items-center justify-between gap-3 w-full text-left px-4 py-4 rounded-xl border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${cardClasses} ${
                        !isAnswered ? 'cursor-pointer active:scale-[0.99]' : 'cursor-default'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`w-7 h-7 rounded-lg border font-mono tabular-nums text-xs font-semibold flex items-center justify-center shrink-0 transition-colors ${badgeClasses}`}
                        >
                          {isAnswered && isThisCorrect ? (
                            <Check className="w-4 h-4" />
                          ) : isAnswered && isThisSelected && !isThisCorrect ? (
                            <X className="w-4 h-4" />
                          ) : (
                            idx + 1
                          )}
                        </span>
                        <span className="text-sm sm:text-base font-medium leading-snug">
                          {option}
                        </span>
                      </div>

                      {statusLabel && (
                        <span
                          className={`text-xs font-semibold shrink-0 ${
                            isThisCorrect ? 'text-emerald-300' : 'text-rose-300'
                          }`}
                        >
                          {statusLabel}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Card Footer Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-800/90">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={onToggleAutoAdvance}
                    className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    <span
                      className={`w-8 h-4.5 rounded-full relative transition-colors inline-flex items-center ${
                        autoAdvance ? 'bg-indigo-600' : 'bg-slate-700'
                      }`}
                    >
                      <span
                        className={`w-3.5 h-3.5 rounded-full bg-white transition-transform ${
                          autoAdvance ? 'translate-x-4' : 'translate-x-0.5'
                        }`}
                      />
                    </span>
                    <span>Auto-advance on correct</span>
                  </button>

                  <span className="hidden sm:inline text-xs text-slate-500">
                    Keys 1–4 to answer · Enter to continue
                  </span>
                </div>

                <div className="flex items-center gap-3 ml-auto">
                  <button
                    type="button"
                    onClick={() => onToggleFlag(currentCard.id)}
                    aria-label={
                      progressByTerm[currentCard.id]?.flagged
                        ? 'Remove flag'
                        : 'Flag term for review'
                    }
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      progressByTerm[currentCard.id]?.flagged
                        ? 'bg-amber-500/15 text-amber-300 border border-amber-500/40'
                        : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/80'
                    }`}
                  >
                    <Flag
                      className={`w-3.5 h-3.5 ${
                        progressByTerm[currentCard.id]?.flagged ? 'fill-current' : ''
                      }`}
                    />
                    <span>{progressByTerm[currentCard.id]?.flagged ? 'Flagged' : 'Flag'}</span>
                  </button>

                  {!isAnswered ? (
                    <button
                      type="button"
                      onClick={handleDontKnow}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-indigo-300 hover:text-indigo-200 hover:bg-indigo-500/15 transition-colors whitespace-nowrap shrink-0"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>Don't know?</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={advanceCard}
                      className="inline-flex items-center gap-2 px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Continue</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE B: CLASSIC FLIP CARDS */}
      {filteredPool.length > 0 && subMode === 'flip' && activeFlipCard && (
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-4 text-xs text-slate-400">
            <span className="font-mono tabular-nums">
              Card {flipIndex + 1} of {flipDeck.length}
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setFlipDeck((prev) => shuffleArray(prev));
                  setFlipIndex(0);
                  setIsFlipped(false);
                }}
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Shuffle Deck</span>
              </button>
            </div>
          </div>

          <div
            onClick={() => setIsFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.code === 'Space') {
                e.preventDefault();
                setIsFlipped((f) => !f);
              }
            }}
            className="w-full min-h-[320px] bg-[#161E35] border border-slate-700/70 hover:border-indigo-400/50 rounded-2xl p-8 md:p-12 flex flex-col justify-between cursor-pointer transition-colors select-none shadow-xl"
          >
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-semibold text-slate-300">
                {isFlipped ? 'Term' : 'Definition'}
              </span>
              <div
                className="flex items-center gap-2"
                onClick={(e) => e.stopPropagation()}
              >
                <SpeakButton
                  text={isFlipped ? activeFlipCard.term : activeFlipCard.definition}
                />
                <button
                  type="button"
                  onClick={() => onToggleFlag(activeFlipCard.id)}
                  className={`p-2 rounded-lg transition-colors ${
                    progressByTerm[activeFlipCard.id]?.flagged
                      ? 'text-amber-300 bg-amber-500/15'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
                  }`}
                  aria-label="Flag term"
                >
                  <Flag
                    className={`w-4 h-4 ${
                      progressByTerm[activeFlipCard.id]?.flagged ? 'fill-current' : ''
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="my-8 text-center">
              {isFlipped ? (
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-3">
                    {activeFlipCard.term}
                  </h2>
                  <p className="text-xs text-slate-400">
                    {activeFlipCard.moduleTitle} · {activeFlipCard.category}
                  </p>
                </div>
              ) : (
                <p className="text-lg sm:text-xl text-slate-100 leading-relaxed max-w-2xl mx-auto">
                  {activeFlipCard.definition}
                </p>
              )}
            </div>

            <div className="text-center text-xs text-slate-500">
              Click card or press Space to flip
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mt-5">
            <button
              type="button"
              onClick={() => {
                setIsFlipped(false);
                setFlipIndex((i) => (i - 1 + flipDeck.length) % flipDeck.length);
              }}
              className="px-4 py-2 text-sm font-medium text-slate-300 bg-[#161E35] border border-slate-700/70 hover:bg-[#1E2949] rounded-xl transition-colors"
            >
              Previous
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onRecordResult(activeFlipCard.id, false);
                  setIsFlipped(false);
                  setFlipIndex((i) => (i + 1) % flipDeck.length);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-rose-200 bg-rose-950/40 border border-rose-500/40 hover:bg-rose-950/70 rounded-xl transition-colors"
              >
                <X className="w-4 h-4" />
                <span>Still Learning</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onRecordResult(activeFlipCard.id, true);
                  setIsFlipped(false);
                  setFlipIndex((i) => (i + 1) % flipDeck.length);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-emerald-200 bg-emerald-950/40 border border-emerald-500/40 hover:bg-emerald-950/70 rounded-xl transition-colors"
              >
                <Check className="w-4 h-4" />
                <span>Know It</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsFlipped(false);
                setFlipIndex((i) => (i + 1) % flipDeck.length);
              }}
              className="px-4 py-2 text-sm font-medium text-slate-300 bg-[#161E35] border border-slate-700/70 hover:bg-[#1E2949] rounded-xl transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
