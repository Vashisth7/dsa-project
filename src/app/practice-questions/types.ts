export type PracticeLanguage = 'cpp' | 'java' | 'python';

export type PracticeDifficulty = 'Easy' | 'Medium' | 'Hard';

export interface PracticeSolutions {
  cpp: string;
  java: string;
  python: string;
}

export interface PracticeQuestion {
  id: string;
  title: string;
  difficulty: PracticeDifficulty;
  kind?: 'concept' | 'code';
  explanation: string;
  sampleInput: string;
  sampleOutput: string;
  timeComplexity: string;
  spaceComplexity: string;
  solutions: PracticeSolutions;
}

export interface PracticeTopicGroup {
  id: string;
  order: number;
  title: string;
  icon: string;
  description: string;
  questions: PracticeQuestion[];
}
