import { useMemo, useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { CIVIL_WAR_TERMS, MODULES } from '../data/civilWarTerms';
import { QuizAttempt, TermProgress } from '../types/study';
import { formatDuration } from '../utils/studyHelpers';

interface ProgressViewProps {
  progressByTerm: Record<string, TermProgress>;
  quizHistory: QuizAttempt[];
  onQuizTerms: (termIds: string[]) => void;
  onGoToLearn: () => void;
  onResetProgress: () => void;
}

export function ProgressView({
  progressByTerm,
  quizHistory,
  onQuizTerms,
  onGoToLearn,
  onResetProgress,
}: ProgressViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const stats = useMemo(() => {
    const masteredCount = CIVIL_WAR_TERMS.filter((t) => progressByTerm[t.id]?.mastered).length;
    const flaggedCount = CIVIL_WAR_TERMS.filter((t) => progressByTerm[t.id]?.flagged).length;
    const reviewedCount = CIVIL_WAR_TERMS.filter((t) => {
      const p = progressByTerm[t.id];
      return p && (p.correctCount > 0 || p.incorrectCount > 0);
    }).length;

    const avgQuizScore =
      quizHistory.length > 0
        ? Math.round(
            quizHistory.reduce(
              (acc, q) => acc + (q.totalQuestions > 0 ? (q.correctCount / q.totalQuestions) * 100 : 0),
              0
            ) / quizHistory.length
          )
        : null;

    return {
      masteredCount,
      flaggedCount,
      reviewedCount,
      avgQuizScore,
    };
  }, [progressByTerm, quizHistory]);

  const weakestTerms = useMemo(() => {
    return CIVIL_WAR_TERMS.filter((t) => {
      const p = progressByTerm[t.id];
      return p && p.incorrectCount > 0;
    })
      .sort((a, b) => {
        const pa = progressByTerm[a.id];
        const pb = progressByTerm[b.id];
        return (pb?.incorrectCount ?? 0) - (pa?.incorrectCount ?? 0);
      })
      .slice(0, 8);
  }, [progressByTerm]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-1.5">
            Study Progress & Readiness
          </h1>
          <p className="text-sm text-slate-400">
            Track mastery across all {CIVIL_WAR_TERMS.length} terms from Manifest Destiny through Reconstruction.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-400 hover:text-rose-300 bg-[#161E35] border border-slate-800 rounded-xl transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Progress</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-rose-950/40 border border-rose-500/40 rounded-xl px-3 py-1.5">
              <span className="text-xs text-rose-200">Clear all stats?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-2.5 py-1 text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white rounded-lg"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2 py-1 text-xs text-slate-300 hover:text-white"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Key Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#161E35] border border-slate-700/70 rounded-2xl p-5">
          <div className="text-xs text-slate-400 mb-1">Terms Mastered</div>
          <div className="text-2xl sm:text-3xl font-mono tabular-nums font-bold text-emerald-400">
            {stats.masteredCount}
            <span className="text-base font-normal text-slate-400">/{CIVIL_WAR_TERMS.length}</span>
          </div>
        </div>

        <div className="bg-[#161E35] border border-slate-700/70 rounded-2xl p-5">
          <div className="text-xs text-slate-400 mb-1">Terms Reviewed</div>
          <div className="text-2xl sm:text-3xl font-mono tabular-nums font-bold text-white">
            {stats.reviewedCount}
            <span className="text-base font-normal text-slate-400">/{CIVIL_WAR_TERMS.length}</span>
          </div>
        </div>

        <div className="bg-[#161E35] border border-slate-700/70 rounded-2xl p-5">
          <div className="text-xs text-slate-400 mb-1">Flagged for Review</div>
          <div className="text-2xl sm:text-3xl font-mono tabular-nums font-bold text-amber-300">
            {stats.flaggedCount}
          </div>
        </div>

        <div className="bg-[#161E35] border border-slate-700/70 rounded-2xl p-5">
          <div className="text-xs text-slate-400 mb-1">Average Quiz Score</div>
          <div className="text-2xl sm:text-3xl font-mono tabular-nums font-bold text-indigo-300">
            {stats.avgQuizScore !== null ? `${stats.avgQuizScore}%` : '—'}
          </div>
        </div>
      </div>

      {/* Module Mastery Breakdown */}
      <div className="bg-[#161E35] border border-slate-700/70 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-5">Mastery by Module</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          {MODULES.map((mod) => {
            const modTerms = CIVIL_WAR_TERMS.filter((t) => t.module === mod.id);
            const modMastered = modTerms.filter((t) => progressByTerm[t.id]?.mastered).length;
            const pct = Math.round((modMastered / modTerms.length) * 100);

            return (
              <div key={mod.id}>
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm mb-1.5">
                  <span className="font-medium text-slate-200">{mod.label}</span>
                  <span className="font-mono tabular-nums text-xs text-slate-400">
                    {modMastered}/{modTerms.length} mastered ({pct}%)
                  </span>
                </div>
                <div className="h-2.5 bg-[#101629] rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-emerald-500 transition-all duration-300 rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Two-column lower section: Weakest Terms + Quiz History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Terms Needing Reinforcement */}
        <div className="bg-[#161E35] border border-slate-700/70 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white">Terms to Reinforce</h2>
              {weakestTerms.length > 0 && (
                <button
                  type="button"
                  onClick={() => onQuizTerms(weakestTerms.map((t) => t.id))}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-300 hover:text-indigo-200"
                >
                  <span>Quiz these</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {weakestTerms.length === 0 ? (
              <div className="py-8 text-center text-sm text-slate-400">
                No missed terms recorded yet. Start a Learn round or Practice Quiz to identify areas to focus on.
              </div>
            ) : (
              <div className="divide-y divide-slate-800/80">
                {weakestTerms.map((term) => {
                  const p = progressByTerm[term.id];
                  return (
                    <div key={term.id} className="py-3 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-slate-100 truncate">
                          {term.term}
                        </div>
                        <div className="text-xs text-slate-400">Module {term.module}</div>
                      </div>
                      <div className="text-xs font-mono tabular-nums text-rose-300 shrink-0">
                        {p?.incorrectCount} missed · {p?.correctCount} right
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onGoToLearn}
            className="mt-5 w-full py-2.5 bg-[#1F294A] hover:bg-[#28355E] text-slate-100 text-sm font-medium rounded-xl border border-slate-700 transition-colors"
          >
            Open Learn Flashcards
          </button>
        </div>

        {/* Recent Quiz Attempts */}
        <div className="bg-[#161E35] border border-slate-700/70 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Recent Quiz History</h2>

          {quizHistory.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-400">
              Completed practice quizzes will appear here with your score and timing.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-xs text-slate-400">
                    <th className="pb-2.5 font-medium">Scope</th>
                    <th className="pb-2.5 font-medium">Score</th>
                    <th className="pb-2.5 font-medium text-right">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {quizHistory.slice(0, 8).map((attempt) => {
                    const pct = Math.round(
                      (attempt.correctCount / Math.max(1, attempt.totalQuestions)) * 100
                    );
                    return (
                      <tr key={attempt.id}>
                        <td className="py-3 pr-3">
                          <div className="font-medium text-slate-200 text-xs sm:text-sm">
                            {attempt.scopeLabel}
                          </div>
                          <div className="text-xs text-slate-500">
                            {new Date(attempt.completedAt).toLocaleDateString()} · {attempt.format}
                          </div>
                        </td>
                        <td className="py-3 pr-3 font-mono tabular-nums">
                          <span
                            className={`inline-flex items-center gap-1 font-semibold ${
                              pct >= 80
                                ? 'text-emerald-400'
                                : pct >= 60
                                  ? 'text-amber-300'
                                  : 'text-rose-400'
                            }`}
                          >
                            {pct >= 80 && <Check className="w-3.5 h-3.5" />}
                            {pct}%
                          </span>
                          <span className="text-xs text-slate-400 ml-1.5">
                            ({attempt.correctCount}/{attempt.totalQuestions})
                          </span>
                        </td>
                        <td className="py-3 text-right font-mono tabular-nums text-xs text-slate-400">
                          {formatDuration(attempt.durationSeconds)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
