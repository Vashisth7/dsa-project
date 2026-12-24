export type DsaVideoPattern =
  | 'Hash Map'
  | 'Two Pointers'
  | 'Sliding Window'
  | 'Monotonic Stack'
  | 'Fast & Slow Pointers'
  | 'Binary Search'
  | 'BFS/DFS'
  | 'Dynamic Programming';

export interface DsaPatternVideo {
  title: string;
  pattern: DsaVideoPattern;
  youtubeId: string;
  duration: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  channel?: string;
}

export const DSA_VIDEO_PATTERNS: DsaVideoPattern[] = [
  'Hash Map',
  'Two Pointers',
  'Sliding Window',
  'Monotonic Stack',
  'Fast & Slow Pointers',
  'Binary Search',
  'BFS/DFS',
  'Dynamic Programming',
];

export const PATTERN_VIDEOS: DsaPatternVideo[] = [
  // Hash Map (3)
  {
    title: 'Two Sum — One-Pass HashMap',
    pattern: 'Hash Map',
    youtubeId: 'KLlXCFG5TnA',
    duration: '8 min',
    difficulty: 'Easy',
    channel: 'NeetCode',
  },
  {
    title: 'Valid Anagram — Hash Map Counting',
    pattern: 'Hash Map',
    youtubeId: '9UtInBqnCgA',
    duration: '9 min',
    difficulty: 'Easy',
    channel: 'NeetCode',
  },
  {
    title: 'Group Anagrams — Frequency Signature',
    pattern: 'Hash Map',
    youtubeId: 'vzdNOK2oB2E',
    duration: '12 min',
    difficulty: 'Medium',
    channel: 'NeetCode',
  },

  // Two Pointers (3)
  {
    title: 'Valid Palindrome — Inward Pointers',
    pattern: 'Two Pointers',
    youtubeId: 'jJXJ16kPFWg',
    duration: '10 min',
    difficulty: 'Easy',
    channel: 'NeetCode',
  },
  {
    title: '3Sum — Sort & Converging Pointers',
    pattern: 'Two Pointers',
    youtubeId: 'jzZsG8n2R9A',
    duration: '13 min',
    difficulty: 'Medium',
    channel: 'NeetCode',
  },
  {
    title: 'Container With Most Water',
    pattern: 'Two Pointers',
    youtubeId: 'UuiTKBwPgAo',
    duration: '10 min',
    difficulty: 'Medium',
    channel: 'NeetCode',
  },

  // Sliding Window (3)
  {
    title: 'Best Time to Buy & Sell Stock',
    pattern: 'Sliding Window',
    youtubeId: '1pkOgXD63yU',
    duration: '8 min',
    difficulty: 'Easy',
    channel: 'NeetCode',
  },
  {
    title: 'Longest Substring Without Repeating Chars',
    pattern: 'Sliding Window',
    youtubeId: 'wiGpQwVHdE0',
    duration: '10 min',
    difficulty: 'Medium',
    channel: 'NeetCode',
  },
  {
    title: 'Minimum Window Substring',
    pattern: 'Sliding Window',
    youtubeId: 'jSto0O4AJbM',
    duration: '19 min',
    difficulty: 'Hard',
    channel: 'NeetCode',
  },

  // Monotonic Stack (3)
  {
    title: 'Valid Parentheses — Stack Basics',
    pattern: 'Monotonic Stack',
    youtubeId: 'WTzjTskDFMg',
    duration: '10 min',
    difficulty: 'Easy',
    channel: 'NeetCode',
  },
  {
    title: 'Daily Temperatures',
    pattern: 'Monotonic Stack',
    youtubeId: 'cTBiBSnjO3c',
    duration: '12 min',
    difficulty: 'Medium',
    channel: 'NeetCode',
  },
  {
    title: 'Next Greater Element (Circular & Optimal)',
    pattern: 'Monotonic Stack',
    youtubeId: 'Du881K7Jtk8',
    duration: '18 min',
    difficulty: 'Medium',
    channel: 'takeUforward',
  },

  // Fast & Slow Pointers (3)
  {
    title: 'Linked List Cycle — Floyd’s Algorithm',
    pattern: 'Fast & Slow Pointers',
    youtubeId: 'gBTe7lFR3vc',
    duration: '8 min',
    difficulty: 'Easy',
    channel: 'NeetCode',
  },
  {
    title: 'Middle of the Linked List',
    pattern: 'Fast & Slow Pointers',
    youtubeId: 'A2_ldqM4QcY',
    duration: '6 min',
    difficulty: 'Easy',
    channel: 'NeetCode',
  },
  {
    title: 'Find the Duplicate Number',
    pattern: 'Fast & Slow Pointers',
    youtubeId: 'wjYnzkAhcNk',
    duration: '14 min',
    difficulty: 'Medium',
    channel: 'NeetCode',
  },

  // Binary Search (3)
  {
    title: 'Binary Search Fundamentals',
    pattern: 'Binary Search',
    youtubeId: 's4DPM8ct1pI',
    duration: '7 min',
    difficulty: 'Easy',
    channel: 'NeetCode',
  },
  {
    title: 'Search in Rotated Sorted Array',
    pattern: 'Binary Search',
    youtubeId: 'U8XENwh8Oy8',
    duration: '14 min',
    difficulty: 'Medium',
    channel: 'NeetCode',
  },
  {
    title: 'Koko Eating Bananas — Search on Answer',
    pattern: 'Binary Search',
    youtubeId: 'U2SozAs9RzA',
    duration: '12 min',
    difficulty: 'Medium',
    channel: 'NeetCode',
  },

  // BFS/DFS (3)
  {
    title: 'Number of Islands — Grid BFS / DFS',
    pattern: 'BFS/DFS',
    youtubeId: 'pV2kpPD66nE',
    duration: '13 min',
    difficulty: 'Medium',
    channel: 'NeetCode',
  },
  {
    title: 'Binary Tree Level Order Traversal (BFS)',
    pattern: 'BFS/DFS',
    youtubeId: '6ZnyEApgFYg',
    duration: '10 min',
    difficulty: 'Medium',
    channel: 'NeetCode',
  },
  {
    title: 'Rotting Oranges — Multi-Source BFS',
    pattern: 'BFS/DFS',
    youtubeId: 'y704fEOx0s0',
    duration: '12 min',
    difficulty: 'Medium',
    channel: 'NeetCode',
  },

  // Dynamic Programming (3)
  {
    title: 'Climbing Stairs — 1D DP Intuition',
    pattern: 'Dynamic Programming',
    youtubeId: 'Y0lT9Fck7qI',
    duration: '12 min',
    difficulty: 'Easy',
    channel: 'NeetCode',
  },
  {
    title: 'House Robber — Optimal State Transition',
    pattern: 'Dynamic Programming',
    youtubeId: '73r3KWiEvyk',
    duration: '10 min',
    difficulty: 'Medium',
    channel: 'NeetCode',
  },
  {
    title: 'Coin Change — Bottom-Up Tabulation',
    pattern: 'Dynamic Programming',
    youtubeId: 'H9bfqozjoqs',
    duration: '13 min',
    difficulty: 'Medium',
    channel: 'NeetCode',
  },
];
