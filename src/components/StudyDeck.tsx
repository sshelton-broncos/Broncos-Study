import { useMemo, useState } from 'react';
import { Check, Eye, EyeOff, Flag, Search } from 'lucide-react';
import { CIVIL_WAR_TERMS, MODULES } from '../data/civilWarTerms';
import { ModuleId, TermProgress } from '../types/study';
import { SpeakButton } from './SpeakButton';

interface StudyDeckProps {
  progressByTerm: Record<string, TermProgress>;
  onToggleFlag: (termId: string) => void;
  onStartQuizFromFiltered: (termIds: string[]) => void;
}

type DeckModuleFilter = 'all' | 'prewar' | 'civilwar' | ModuleId;
type DeckStatusFilter = 'all' | 'mastered' | 'learning' | 'flagged';

const PREWAR_MODULES = new Set<ModuleId>(['5.2', '5.3', '5.4', '5.5', '5.6', '5.7']);
const CIVILWAR_MODULES = new Set<ModuleId>(['5.8', '5.9', '5.10', '5.11']);

export function StudyDeck({
  progressByTerm,
  onToggleFlag,
  onStartQuizFromFiltered,
}: StudyDeckProps) {
  const [query, setQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState<DeckModuleFilter>('all');
  const [statusFilter, setStatusFilter] = useState<DeckStatusFilter>('all');
  const [hideDefinitions, setHideDefinitions] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CIVIL_WAR_TERMS.filter((item) => {
      if (moduleFilter === 'prewar' && !PREWAR_MODULES.has(item.module)) return false;
      if (moduleFilter === 'civilwar' && !CIVILWAR_MODULES.has(item.module)) return false;
      if (
        moduleFilter !== 'all' &&
        moduleFilter !== 'prewar' &&
        moduleFilter !== 'civilwar' &&
        item.module !== moduleFilter
      ) {
        return false;
      }
      const prog = progressByTerm[item.id];
      if (statusFilter === 'mastered' && !prog?.mastered) return false;
      if (statusFilter === 'learning' && prog?.mastered) return false;
      if (statusFilter === 'flagged' && !prog?.flagged) return false;

      if (q) {
        return (
          item.term.toLowerCase().includes(q) ||
          item.definition.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, moduleFilter, statusFilter, progressByTerm]);

  const toggleSingleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-1.5">
            History Study Deck
          </h1>
          <p className="text-sm text-slate-400">
            Browse all {CIVIL_WAR_TERMS.length} terms and definitions from Modules 5.2–5.11.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setHideDefinitions((h) => !h);
              setRevealedIds({});
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-[#161E35] border border-slate-700/80 text-slate-200 hover:bg-[#1E2847] transition-colors whitespace-nowrap shrink-0"
          >
            {hideDefinitions ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{hideDefinitions ? 'Show All Definitions' : 'Self-Test (Hide Definitions)'}</span>
          </button>

          {filteredTerms.length > 0 && (
            <button
              type="button"
              onClick={() => onStartQuizFromFiltered(filteredTerms.map((t) => t.id))}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors whitespace-nowrap shrink-0"
            >
              Quiz Filtered ({filteredTerms.length})
            </button>
          )}
        </div>
      </div>

      {/* Search + Filter Controls */}
      <div className="bg-[#161E35] border border-slate-700/70 rounded-2xl p-4 sm:p-5 mb-6 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search terms, people, battles, amendments, or keywords..."
            className="w-full bg-[#101629] border border-slate-700/80 focus:border-indigo-400 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/25"
          />
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#101629] rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setModuleFilter('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  moduleFilter === 'all'
                    ? 'bg-[#253057] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                All Modules
              </button>
              <button
                type="button"
                onClick={() => setModuleFilter('prewar')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  moduleFilter === 'prewar'
                    ? 'bg-[#253057] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                5.2–5.7 Pre-War
              </button>
              <button
                type="button"
                onClick={() => setModuleFilter('civilwar')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  moduleFilter === 'civilwar'
                    ? 'bg-[#253057] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                5.8–5.11 War & Recon.
              </button>
            </div>

            <select
              aria-label="Filter by specific module"
              value={MODULES.some((m) => m.id === moduleFilter) ? moduleFilter : 'none'}
              onChange={(e) => {
                const val = e.target.value;
                setModuleFilter(val === 'none' ? 'all' : (val as ModuleId));
              }}
              className="bg-[#101629] border border-slate-800 hover:border-slate-700 text-xs font-medium text-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            >
              <option value="none">Module: Pick Individual...</option>
              {MODULES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.shortLabel}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#101629] rounded-xl border border-slate-800 self-start lg:self-auto">
            {(
              [
                { id: 'all', label: 'All Status' },
                { id: 'mastered', label: 'Mastered' },
                { id: 'learning', label: 'To Learn' },
                { id: 'flagged', label: 'Flagged' },
              ] as const
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStatusFilter(s.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  statusFilter === s.id
                    ? 'bg-[#253057] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-xs text-slate-400 font-mono tabular-nums mb-3">
        Showing {filteredTerms.length} of {CIVIL_WAR_TERMS.length} terms
      </div>

      {/* Terms List */}
      {filteredTerms.length === 0 ? (
        <div className="bg-[#161E35] border border-slate-800 rounded-2xl p-10 text-center">
          <p className="text-sm text-slate-300 mb-4">
            No Civil War terms match your current search or filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setModuleFilter('all');
              setStatusFilter('all');
            }}
            className="px-4 py-2 text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-slate-800/80 bg-[#161E35] border border-slate-700/70 rounded-2xl overflow-hidden">
          {filteredTerms.map((item) => {
            const prog = progressByTerm[item.id];
            const isRevealed = !hideDefinitions || Boolean(revealedIds[item.id]);

            return (
              <div
                key={item.id}
                className="p-5 sm:p-6 hover:bg-[#19233D] transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="md:w-1/3 shrink-0">
                    <h2 className="text-base font-semibold text-white mb-1">{item.term}</h2>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
                      <span>Module {item.module}</span>
                      <span aria-hidden="true">·</span>
                      <span className="capitalize">{item.category}</span>
                      {prog?.mastered && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                            <Check className="w-3 h-3" />
                            Mastered
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="md:flex-1">
                    {isRevealed ? (
                      <p className="text-sm text-slate-200 leading-relaxed">{item.definition}</p>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleSingleReveal(item.id)}
                        className="text-xs font-medium text-indigo-300 hover:text-indigo-200 py-1.5 px-3 rounded-lg bg-[#101629] border border-slate-700/70 transition-colors"
                      >
                        Reveal definition
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 self-end md:self-start">
                    <SpeakButton text={`${item.term}. ${item.definition}`} label="Read term and definition" />
                    <button
                      type="button"
                      onClick={() => onToggleFlag(item.id)}
                      aria-label={prog?.flagged ? 'Remove flag' : 'Flag term'}
                      className={`p-2 rounded-lg transition-colors ${
                        prog?.flagged
                          ? 'text-amber-300 bg-amber-500/15'
                          : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
                      }`}
                    >
                      <Flag className={`w-4 h-4 ${prog?.flagged ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
