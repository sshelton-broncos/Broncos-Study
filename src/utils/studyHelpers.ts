import { CIVIL_WAR_TERMS } from '../data/civilWarTerms';
import { CivilWarTerm, StudyState } from '../types/study';

const STORAGE_KEY = 'civil_war_study_state_v1';

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Picks 3 plausible distractors, prioritizing same category + same module,
 * then same category, then same module, then any remaining terms.
 */
export function pickSmartDistractors(
  target: CivilWarTerm,
  pool: CivilWarTerm[] = CIVIL_WAR_TERMS,
  count = 3
): CivilWarTerm[] {
  const candidates = pool.filter((item) => item.id !== target.id);
  const fullPool =
    candidates.length >= count
      ? candidates
      : CIVIL_WAR_TERMS.filter((item) => item.id !== target.id);

  const sameCatSameMod = shuffleArray(
    fullPool.filter((c) => c.category === target.category && c.module === target.module)
  );
  const sameCat = shuffleArray(
    fullPool.filter((c) => c.category === target.category && c.module !== target.module)
  );
  const sameMod = shuffleArray(
    fullPool.filter((c) => c.category !== target.category && c.module === target.module)
  );
  const others = shuffleArray(
    fullPool.filter((c) => c.category !== target.category && c.module !== target.module)
  );

  const ordered = [...sameCatSameMod, ...sameCat, ...sameMod, ...others];
  const unique: CivilWarTerm[] = [];
  const seen = new Set<string>();
  for (const item of ordered) {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      unique.push(item);
    }
    if (unique.length === count) break;
  }
  return unique;
}

export function buildTermOptions(target: CivilWarTerm, pool: CivilWarTerm[]): string[] {
  const distractors = pickSmartDistractors(target, pool, 3).map((d) => d.term);
  return shuffleArray([target.term, ...distractors]);
}

export function buildDefinitionOptions(target: CivilWarTerm, pool: CivilWarTerm[]): string[] {
  const distractors = pickSmartDistractors(target, pool, 3).map((d) => d.definition);
  return shuffleArray([target.definition, ...distractors]);
}

export function normalizeAnswer(input: string): string {
  return input
    .toLowerCase()
    .replace(/\([^)]*\)/g, '') // ignore parenthetical alternates like (First Manassas)
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\b(the|a|an|of)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function checkWrittenAnswer(userInput: string, expectedTerm: string): boolean {
  const cleanedUser = normalizeAnswer(userInput);
  if (!cleanedUser) return false;

  const cleanedExpected = normalizeAnswer(expectedTerm);
  if (cleanedUser === cleanedExpected) return true;

  // Also check parenthetical alternate if present, e.g., "First Manassas"
  const parenMatch = expectedTerm.match(/\(([^)]+)\)/);
  if (parenMatch) {
    const alt = normalizeAnswer(parenMatch[1]);
    if (alt && cleanedUser === alt) return true;
  }

  // Handle common ordinal variations like 13th vs Thirteenth, 14th vs Fourteenth, 15th vs Fifteenth
  const ordinalMap: Record<string, string> = {
    '13th': 'thirteenth',
    '14th': 'fourteenth',
    '15th': 'fifteenth',
    '1st': 'first',
    '2nd': 'second',
    'vs': 'versus',
  };

  const expandOrdinals = (str: string) =>
    str
      .split(' ')
      .map((word) => ordinalMap[word] || word)
      .join(' ');

  if (expandOrdinals(cleanedUser) === expandOrdinals(cleanedExpected)) {
    return true;
  }

  // Allow last-name-only or core-phrase match only if >= 5 chars and exact last token of a person's name?
  // Better: require reasonably close edit distance (typo tolerance up to 2 chars on longer answers)
  const a = expandOrdinals(cleanedUser);
  const b = expandOrdinals(cleanedExpected);
  if (b.length >= 8 && levenshtein(a, b) <= 2) {
    return true;
  }

  return false;
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

export function loadStudyState(): StudyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StudyState;
      return {
        progressByTerm: parsed.progressByTerm || {},
        quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
        autoAdvanceLearn: Boolean(parsed.autoAdvanceLearn),
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    progressByTerm: {},
    quizHistory: [],
    autoAdvanceLearn: false,
  };
}

export function saveStudyState(state: StudyState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

export function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
