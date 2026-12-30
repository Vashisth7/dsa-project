import { getProblemLanguageSolutionA } from './problem-language-solutions-a';
import { getProblemLanguageSolutionB } from './problem-language-solutions-b';

export type SolutionLanguage = 'java' | 'python';

export function getProblemLanguageSolutionById(
  problemId: string,
  language: SolutionLanguage,
): string | undefined {
  const solutionA = getProblemLanguageSolutionA(problemId, language);
  const solutionB = getProblemLanguageSolutionB(problemId, language);

  if (solutionA !== undefined && solutionB !== undefined) {
    throw new Error(`Duplicate ${language} solutions found for ${problemId}`);
  }

  return solutionA ?? solutionB;
}
