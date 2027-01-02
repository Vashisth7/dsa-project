export interface DpCellCoord {
  r: number;
  c: number;
}

export interface DpVisualStep {
  label: string;
  explanation: string;
  narration: string;
  formula: string;
  /** Table values (1 row for 1D DP, multiple rows for 2D DP) */
  grid: string[][];
  rowHeaders?: string[];
  colHeaders?: string[];
  /** Currently computed cell(s) highlighted amber */
  targetCells?: DpCellCoord[];
  /** Source dependency cells (glowing arrow origins!) */
  sourceCells?: DpCellCoord[];
  /** Final answer cell(s) highlighted green */
  foundCells?: DpCellCoord[];
  vars: Record<string, string | number>;
  outputLabel?: string;
  outputText?: string;
  codeLines: {
    cpp: number[];
    java: number[];
    python: number[];
  };
  codeWhat: string;
  codeHow: string;
  isFinal?: boolean;
}

export interface DpVisualPreset {
  id: string;
  title: string;
  finalOutput: string;
  approach: string;
  whyItWorks: string;
  edgeCases: string[];
  steps: DpVisualStep[];
}

export const DP_VISUAL_PRESETS: Record<string, DpVisualPreset> = {
  'dp-1': {
    id: 'dp-1',
    title: 'DP Intro · Count Ways (n = 5)',
    finalOutput: 'Ways for n=5: 8',
    approach: 'Cache subproblem answers in dp[] so each state dp[i] = dp[i-1] + dp[i-2] is computed only once.',
    whyItWorks: 'Eliminates exponential duplicate recursion, turning O(2ⁿ) into O(n) time.',
    edgeCases: ['Base cases dp[0] = 1, dp[1] = 1.'],
    steps: [
      {
        label: 'Base cases: dp[0]=1, dp[1]=1',
        explanation: 'Initialize the table with the two known base cases.',
        narration: 'Fill base cases dp 0 equals 1 and dp 1 equals 1.',
        formula: 'dp[0] = 1 · dp[1] = 1',
        grid: [['1', '1', '·', '·', '·', '·']],
        colHeaders: ['0', '1', '2', '3', '4', '5'],
        targetCells: [{ r: 0, c: 0 }, { r: 0, c: 1 }],
        vars: { n: 5 },
        codeLines: { cpp: [8, 9], java: [4, 5], python: [4, 5] },
        codeWhat: 'Allocate dp[0..5] and set base values.',
        codeHow: 'Every larger cell builds directly on earlier cells.',
      },
      {
        label: 'dp[5] = dp[4] + dp[3] = 5 + 3 = 8',
        explanation: 'Each slot adds the two cells immediately before it → dp[5] = 8!',
        narration: 'Adding the previous two cells fills the table up to dp 5 equals 8!',
        formula: 'dp[5] = 5 + 3 = 8 ✓',
        grid: [['1', '1', '2', '3', '5', '8']],
        colHeaders: ['0', '1', '2', '3', '4', '5'],
        sourceCells: [{ r: 0, c: 3 }, { r: 0, c: 4 }],
        foundCells: [{ r: 0, c: 5 }],
        outputLabel: 'Final Output',
        outputText: 'Ways for n=5: 8',
        vars: { 'dp[5]': '8 ✓' },
        codeLines: { cpp: [10, 11], java: [6, 7], python: [6, 7, 8] },
        codeWhat: 'dp[i] = dp[i-1] + dp[i-2] for i=2..5.',
        codeHow: 'Time O(n), space O(n).',
        isFinal: true,
      },
    ],
  },

  'dp-2': {
    id: 'dp-2',
    title: 'Memoization vs Tabulation · fib(10)',
    finalOutput: 'fibMemo(10) = 55, fibTab(10) = 55',
    approach: 'Memoization computes top-down with recursion + cache; Tabulation fills bottom-up with a loop.',
    whyItWorks: 'Both compute each unique subproblem once → O(n) time, O(n) space, identical answer 55.',
    edgeCases: ['Tabulation avoids recursion stack overflow for very large n.'],
    steps: [
      {
        label: 'Fill Fibonacci table 0..10 → 55',
        explanation: 'Each entry sums its two previous neighbors (showing 0..6 & 8..10): fib(10) = 55.',
        narration: 'Both top-down memoization and bottom-up tabulation compute fib of 10 equals 55.',
        formula: 'fib(10) = fib(9) + fib(8) = 34 + 21 = 55',
        grid: [['0', '1', '1', '2', '3', '5', '…', '21', '34', '55']],
        colHeaders: ['0', '1', '2', '3', '4', '5', '', '8', '9', '10'],
        sourceCells: [{ r: 0, c: 7 }, { r: 0, c: 8 }],
        foundCells: [{ r: 0, c: 9 }],
        outputLabel: 'Final Output',
        outputText: 'fibMemo(10) = 55, fibTab(10) = 55',
        vars: { memo: '55 ✓', tab: '55 ✓' },
        codeLines: { cpp: [6, 7, 14, 21, 22], java: [5, 6, 13, 21, 22], python: [4, 12, 17, 18] },
        codeWhat: 'Cache results in memo[] or build bottom-up in dp[].',
        codeHow: 'Both achieve O(n) time.',
        isFinal: true,
      },
    ],
  },

  'dp-3': {
    id: 'dp-3',
    title: 'Fibonacci DP (Space O(1)) · n = 10',
    finalOutput: 'fib(10) = 55',
    approach: 'Keep only the last two variables (a, b) instead of a full array since dp[i] only needs dp[i-1] and dp[i-2].',
    whyItWorks: 'Rolling variables keep time at O(n) while cutting space from O(n) to O(1).',
    edgeCases: ['n <= 1 returns n directly.'],
    steps: [
      {
        label: 'Rolling window: a=21, b=34 → c=55',
        explanation: 'At i=10, adding a(21) + b(34) produces fib(10) = 55!',
        narration: 'Using just two rolling variables, 21 plus 34 gives fib of 10 equals 55!',
        formula: 'fib(10) = 21 + 34 = 55 ✓',
        grid: [['0', '1', '1', '2', '3', '5', '8', '13', '21', '34', '55']],
        colHeaders: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
        sourceCells: [{ r: 0, c: 8 }, { r: 0, c: 9 }],
        foundCells: [{ r: 0, c: 10 }],
        outputLabel: 'Final Output',
        outputText: 'fib(10) = 55',
        vars: { a: 21, b: 34, fib10: '55 ✓' },
        codeLines: { cpp: [5, 7, 8, 9, 11], java: [3, 5, 6, 7, 9], python: [3, 5, 6] },
        codeWhat: 'Update c = a + b; a = b; b = c.',
        codeHow: 'Time O(n), space O(1).',
        isFinal: true,
      },
    ],
  },

  'dp-4': {
    id: 'dp-4',
    title: 'Climbing Stairs · n = 5',
    finalOutput: 'Ways to climb 5 stairs: 8',
    approach: 'To reach step i, arrive from step i-1 (1-step hop) or step i-2 (2-step hop). So ways[i] = ways[i-1] + ways[i-2].',
    whyItWorks: 'Rolling prev2 and prev1 saves space while computing exact counts in O(n).',
    edgeCases: ['n=1 → 1 way; n=2 → 2 ways.'],
    steps: [
      {
        label: 'Stairs 1..5 → ways[5] = 8',
        explanation: 'ways[5] = ways[4](5) + ways[3](3) = 8 distinct paths!',
        narration: 'Combine step 4 and step 3: 5 plus 3 equals 8 ways to climb 5 stairs!',
        formula: 'ways(5) = 5 + 3 = 8 ✓',
        grid: [['1', '2', '3', '5', '8']],
        colHeaders: ['s=1', 's=2', 's=3', 's=4', 's=5'],
        sourceCells: [{ r: 0, c: 2 }, { r: 0, c: 3 }],
        foundCells: [{ r: 0, c: 4 }],
        outputLabel: 'Final Output',
        outputText: 'Ways to climb 5 stairs: 8',
        vars: { prev2: 3, prev1: 5, ans: '8 ✓' },
        codeLines: { cpp: [5, 7, 8, 9, 11], java: [3, 5, 6, 7, 9], python: [3, 5, 6] },
        codeWhat: 'Iterate prev2, prev1 = prev1, prev1 + prev2.',
        codeHow: 'Time O(n), space O(1).',
        isFinal: true,
      },
    ],
  },

  'dp-5': {
    id: 'dp-5',
    title: '0/1 Knapsack · W=50, wt=[10,20,30], val=[60,100,120]',
    finalOutput: 'Max value: 220',
    approach: 'Use 1D dp[w] iterated backward (W down to wt[i]) so each item is used at most once.',
    whyItWorks: 'Choosing items (20, 100) + (30, 120) gives total weight 50 and max value 220!',
    edgeCases: ['Backward loop is mandatory in 1D DP — forward loop would turn it into unbounded knapsack.'],
    steps: [
      {
        label: 'After item 1 (wt=10, val=60) & item 2 (wt=20, val=100)',
        explanation: 'At capacity 30 we can take both items: 60 + 100 = 160.',
        narration: 'After adding items 1 and 2, capacity 30 holds value 160.',
        formula: 'dp[30] = max(100, dp[20]+60) = 160',
        grid: [['0', '60', '100', '160', '160', '160']],
        colHeaders: ['0', '10', '20', '30', '40', '50'],
        sourceCells: [{ r: 0, c: 2 }],
        targetCells: [{ r: 0, c: 3 }],
        vars: { item: 2, wt: 20, val: 100 },
        codeLines: { cpp: [8, 9], java: [4, 5], python: [3, 4] },
        codeWhat: 'dp[w] = max(dp[w], dp[w - wt[i]] + val[i]).',
        codeHow: 'Iterate w backward so item i is counted at most once.',
      },
      {
        label: 'Add item 3 (wt=30, val=120) → dp[50] = 220!',
        explanation: 'dp[50] = max(160, dp[20](100) + 120) = 220!',
        narration: 'Adding item 3 updates dp 50 to max of 160 and 100 plus 120, which is 220!',
        formula: 'dp[50] = dp[20](100) + 120 = 220 ✓',
        grid: [['0', '60', '100', '160', '180', '220']],
        colHeaders: ['0', '10', '20', '30', '40', '50'],
        sourceCells: [{ r: 0, c: 2 }],
        foundCells: [{ r: 0, c: 5 }],
        outputLabel: 'Final Output',
        outputText: 'Max value: 220',
        vars: { best: '220 ✓' },
        codeLines: { cpp: [9, 12, 19], java: [5, 8, 15], python: [4, 5, 10] },
        codeWhat: 'Return dp[50] = 220.',
        codeHow: 'Time O(n·W), space O(W).',
        isFinal: true,
      },
    ],
  },

  'dp-6': {
    id: 'dp-6',
    title: 'Longest Common Subsequence · "abcde" & "ace"',
    finalOutput: 'LCS length: 3',
    approach: 'If a[i-1] == b[j-1], add 1 to diagonal dp[i-1][j-1]; otherwise take max of top dp[i-1][j] and left dp[i][j-1].',
    whyItWorks: 'Common chars ("a", "c", "e") match along diagonal steps totaling length 3.',
    edgeCases: ['First row and column stay 0 (empty prefix).'],
    steps: [
      {
        label: 'Fill 2D LCS table → dp[5][3] = 3',
        explanation: 'Diagonal matches occur at (a,a)→1, (c,c)→2, and (e,e)→3!',
        narration: 'Diagonal matches for a, c, and e climb from 1 to 2 to 3. LCS length is 3!',
        formula: 'dp[5][3] = 1 + dp[4][2] = 1 + 2 = 3 ✓',
        grid: [
          ['0', '0', '0', '0'],
          ['0', '1', '1', '1'],
          ['0', '1', '1', '1'],
          ['0', '1', '2', '2'],
          ['0', '1', '2', '2'],
          ['0', '1', '2', '3'],
        ],
        rowHeaders: ['""', 'a', 'b', 'c', 'd', 'e'],
        colHeaders: ['""', 'a', 'c', 'e'],
        sourceCells: [{ r: 4, c: 2 }],
        foundCells: [{ r: 5, c: 3 }],
        outputLabel: 'Final Output',
        outputText: 'LCS length: 3',
        vars: { lcs: '"ace"', len: '3 ✓' },
        codeLines: { cpp: [11, 12, 15], java: [6, 7, 10], python: [5, 6, 8, 9] },
        codeWhat: 'Match adds 1 to diagonal; mismatch takes max(top, left).',
        codeHow: 'Time O(m·n), space O(m·n).',
        isFinal: true,
      },
    ],
  },

  'dp-7': {
    id: 'dp-7',
    title: 'Longest Increasing Subsequence · [10,9,2,5,3,7,101,18]',
    finalOutput: 'LIS length: 4',
    approach: 'dp[i] = length of best increasing subsequence ending at index i. Check every j < i with nums[j] < nums[i].',
    whyItWorks: 'Subsequence [2, 3, 7, 18] (or [2, 5, 7, 101]) reaches length 4.',
    edgeCases: ['Every single element starts at dp[i] = 1.'],
    steps: [
      {
        label: 'Fill dp[i] → max is 4!',
        explanation: 'At 7 (idx 5): dp=3; at 101 (idx 6) and 18 (idx 7): dp=4!',
        narration: 'Extending the increasing subsequence 2, 3, 7 to 101 or 18 gives LIS length 4!',
        formula: 'max(dp) = 4  ([2, 3, 7, 18]) ✓',
        grid: [['1', '1', '1', '2', '2', '3', '4', '4']],
        colHeaders: ['10', '9', '2', '5', '3', '7', '101', '18'],
        sourceCells: [{ r: 0, c: 2 }, { r: 0, c: 4 }, { r: 0, c: 5 }],
        foundCells: [{ r: 0, c: 6 }, { r: 0, c: 7 }],
        outputLabel: 'Final Output',
        outputText: 'LIS length: 4',
        vars: { lis: '4 ✓' },
        codeLines: { cpp: [11, 13, 15], java: [10, 12, 14], python: [6, 7, 8] },
        codeWhat: 'dp[i] = max(dp[i], dp[j] + 1) when nums[j] < nums[i].',
        codeHow: 'Time O(n²), space O(n).',
        isFinal: true,
      },
    ],
  },

  'dp-8': {
    id: 'dp-8',
    title: 'Coin Change · coins=[1,2,5], amount=11',
    finalOutput: 'Min coins for 11: 3',
    approach: 'dp[a] = min coins to form amount a. Try each coin c <= a: dp[a] = min(dp[a], dp[a-c] + 1).',
    whyItWorks: 'Amount 11 uses 5 + 5 + 1 = 3 coins (dp[6] + 1 = 2 + 1 = 3)!',
    edgeCases: ['Initialize dp[] to INF (amount+1); return -1 if unreachable.'],
    steps: [
      {
        label: 'dp[11] = min(dp[10]+1, dp[9]+1, dp[6]+1) = 3',
        explanation: 'Taking coin 5 from dp[6]=2 gives 2 + 1 = 3 coins (5 + 5 + 1).',
        narration: 'Using coin 5 from dp 6 equals 2 gives 2 plus 1 equals 3 minimum coins!',
        formula: 'dp[11] = dp[6](2) + 1 = 3 (5+5+1) ✓',
        grid: [['0', '1', '1', '2', '2', '1', '2', '2', '3', '3', '2', '3']],
        colHeaders: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'],
        sourceCells: [{ r: 0, c: 6 }],
        foundCells: [{ r: 0, c: 11 }],
        outputLabel: 'Final Output',
        outputText: 'Min coins for 11: 3',
        vars: { coins: '5+5+1', min: '3 ✓' },
        codeLines: { cpp: [8, 11, 14], java: [7, 10, 13], python: [3, 7, 8] },
        codeWhat: 'Take minimum across all valid coin transitions.',
        codeHow: 'Time O(amount · coins), space O(amount).',
        isFinal: true,
      },
    ],
  },

  'dp-9': {
    id: 'dp-9',
    title: 'Edit Distance · "horse" → "ros"',
    finalOutput: 'Edit distance: 3',
    approach: 'Match copies diagonal; mismatch adds 1 to min(insert left, delete top, replace diagonal).',
    whyItWorks: '3 edits: replace h→r, delete r, delete e → "ros".',
    edgeCases: ['Row 0 and col 0 store pure insert/delete counts.'],
    steps: [
      {
        label: 'Fill 2D table → dp[5][3] = 3',
        explanation: 'At bottom-right (e, s), min(delete 3, insert 3, replace 2) + 1 = 3!',
        narration: 'At the bottom right cell, minimum edits from horse to ros equals 3!',
        formula: 'dp[5][3] = 1 + min(2, 3, 3) = 3 ✓',
        grid: [
          ['0', '1', '2', '3'],
          ['1', '1', '2', '3'],
          ['2', '2', '1', '2'],
          ['3', '2', '2', '2'],
          ['4', '3', '3', '2'],
          ['5', '4', '4', '3'],
        ],
        rowHeaders: ['""', 'h', 'o', 'r', 's', 'e'],
        colHeaders: ['""', 'r', 'o', 's'],
        sourceCells: [{ r: 4, c: 2 }, { r: 4, c: 3 }, { r: 5, c: 2 }],
        foundCells: [{ r: 5, c: 3 }],
        outputLabel: 'Final Output',
        outputText: 'Edit distance: 3',
        vars: { edits: '3 ✓' },
        codeLines: { cpp: [13, 14, 17], java: [8, 9, 10, 13], python: [9, 10, 12, 13] },
        codeWhat: 'dp[i][j] = 1 + min(top, left, diag) on mismatch.',
        codeHow: 'Time O(m·n), space O(m·n).',
        isFinal: true,
      },
    ],
  },

  'dp-10': {
    id: 'dp-10',
    title: 'Max Non-Adjacent Sum · [2, 7, 9, 3, 1]',
    finalOutput: 'Max non-adjacent sum: 12',
    approach: 'At each element x, either skip (keep prev1) or take (prev2 + x): cur = max(prev1, prev2 + x).',
    whyItWorks: 'Taking 2 + 9 + 1 = 12 beats every other non-adjacent combination!',
    edgeCases: ['Rolling prev2/prev1 uses only O(1) extra space.'],
    steps: [
      {
        label: 'Best sum picks [2, 9, 1] → 12 ✓',
        explanation: 'dp values across array: [2, 7, 11, 11, 12] → max is 12!',
        narration: 'Choosing 2, 9, and 1 gives the maximum non-adjacent sum of 12!',
        formula: 'cur = max(11, 11 + 1) = 12 (2 + 9 + 1) ✓',
        grid: [['2', '7', '11', '11', '12']],
        colHeaders: ['2', '7', '9', '3', '1'],
        sourceCells: [{ r: 0, c: 2 }, { r: 0, c: 3 }],
        foundCells: [{ r: 0, c: 4 }],
        outputLabel: 'Final Output',
        outputText: 'Max non-adjacent sum: 12',
        vars: { maxSum: '12 ✓' },
        codeLines: { cpp: [8, 9, 10, 12], java: [4, 5, 6, 8], python: [3, 4] },
        codeWhat: 'cur = max(prev1, prev2 + x).',
        codeHow: 'Time O(n), space O(1).',
        isFinal: true,
      },
    ],
  },
};

export function getDpVisualPreset(questionId: string): DpVisualPreset | null {
  return DP_VISUAL_PRESETS[questionId] ?? null;
}
