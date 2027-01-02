export interface HeapPanelStep {
  label: string;
  /** Backing array in heap order (index 0 = root, left=2i+1, right=2i+2) */
  array: number[];
  activeIdxs?: number[];
  foundIdxs?: number[];
}

export interface HeapVisualStep {
  label: string;
  explanation: string;
  narration: string;
  formula: string;
  heaps: HeapPanelStep[];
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

export interface HeapVisualPreset {
  id: string;
  title: string;
  finalOutput: string;
  approach: string;
  whyItWorks: string;
  edgeCases: string[];
  steps: HeapVisualStep[];
}

export const HEAP_VISUAL_PRESETS: Record<string, HeapVisualPreset> = {
  'hp-1': {
    id: 'hp-1',
    title: 'Min-Heap vs Max-Heap · [5, 1, 8, 3]',
    finalOutput: 'Min-heap top: 1, Max-heap top: 8',
    approach: 'Insert all items into a min-heap (smallest at root) and a max-heap (largest at root). Peek top in O(1).',
    whyItWorks: 'Heap property keeps parent ≤ children (min-heap) or parent ≥ children (max-heap) automatically.',
    edgeCases: ['In Python, heapq is min-only — negate numbers to emulate a max-heap.'],
    steps: [
      {
        label: 'Push [5, 1, 8, 3] into both heaps',
        explanation: 'Min-heap bubbles 1 to the root; Max-heap bubbles 8 to the root.',
        narration: 'Push 5, 1, 8, and 3. Min-heap places 1 on top, while max-heap places 8 on top.',
        formula: 'Min-heap root = 1  ·  Max-heap root = 8',
        heaps: [
          { label: 'Min-Heap', array: [1, 3, 8, 5], foundIdxs: [0] },
          { label: 'Max-Heap', array: [8, 3, 5, 1], foundIdxs: [0] },
        ],
        vars: { minTop: 1, maxTop: 8 },
        outputLabel: 'Final Output',
        outputText: 'Min-heap top: 1, Max-heap top: 8',
        codeLines: { cpp: [7, 8, 10, 15, 16], java: [4, 5, 7, 12, 13], python: [3, 4, 6, 10, 11] },
        codeWhat: 'Peek top() / [0] of both heaps in O(1).',
        codeHow: 'Tree index i has children at 2i+1 and 2i+2 inside the backing array.',
        isFinal: true,
      },
    ],
  },

  'hp-2': {
    id: 'hp-2',
    title: 'Min-Heap Implementation · [5, 3, 8, 1, 4]',
    finalOutput: 'Peek: 1, Popped: [1, 3, 4, 5, 8]',
    approach: 'push appends to the end and calls siftUp; pop swaps root with last, removes last, and calls siftDown.',
    whyItWorks: 'Every push/pop travels at most the heap height O(log n).',
    edgeCases: ['Stop siftUp when i == 0; stop siftDown when parent ≤ both children.'],
    steps: [
      {
        label: 'Push 5, 3, 8 → 3 sifts up above 5',
        explanation: 'After inserting 5, 3 swaps up with 5; 8 stays under 3.',
        narration: 'Push 5, 3, and 8. Three swaps above 5 to become the root.',
        formula: 'array = [3, 5, 8]',
        heaps: [{ label: 'Min-Heap', array: [3, 5, 8], activeIdxs: [0] }],
        vars: { top: 3, size: 3 },
        codeLines: { cpp: [8, 9, 10, 28, 30], java: [6, 9, 10], python: [4, 7, 9] },
        codeWhat: 'Append x and siftUp while a[i] < a[parent].',
        codeHow: 'Parent of index i is (i - 1) / 2.',
      },
      {
        label: 'Push 1 & 4 → 1 sifts to root!',
        explanation: '1 swaps past 5, then past 3, landing at index 0. Peek = 1.',
        narration: 'Push 1 and 4. One bubbles all the way to the root! Peek returns 1.',
        formula: 'array = [1, 3, 8, 5, 4] · peek() = 1',
        heaps: [{ label: 'Min-Heap', array: [1, 3, 8, 5, 4], foundIdxs: [0] }],
        vars: { peek: 1, size: 5 },
        outputLabel: 'Peek',
        outputText: '1',
        codeLines: { cpp: [41, 47, 48], java: [33, 39, 40], python: [30, 38, 40] },
        codeWhat: 'Return a[0] = 1.',
        codeHow: 'Smallest value always sits at root index 0.',
      },
      {
        label: 'Pop all → [1, 3, 4, 5, 8]',
        explanation: 'Repeatedly popping root and sifting down produces sorted ascending output.',
        narration: 'Popping all five elements produces 1, 3, 4, 5, and 8 in sorted order!',
        formula: 'Popped: [1, 3, 4, 5, 8]',
        heaps: [{ label: 'Min-Heap (draining)', array: [4, 5, 8], activeIdxs: [0] }],
        outputLabel: 'Final Output',
        outputText: 'Peek: 1, Popped: [1, 3, 4, 5, 8]',
        vars: { popped: '[1,3,4,5,8] ✓' },
        codeLines: { cpp: [15, 33, 37, 50], java: [15, 22, 26, 42], python: [12, 19, 26, 41] },
        codeWhat: 'Swap root with last, pop, and siftDown(0).',
        codeHow: 'Heap sort uses this exact repeated pop pattern.',
        isFinal: true,
      },
    ],
  },

  'hp-3': {
    id: 'hp-3',
    title: 'Kth Largest (k=2) · [3, 2, 1, 5, 6, 4]',
    finalOutput: '2th largest: 5',
    approach: 'Keep a min-heap of size at most k = 2. Whenever size > k, pop the smallest element so only the k largest remain.',
    whyItWorks: 'The root of the k-size min-heap is always the kth largest element!',
    edgeCases: ['Runs in O(n log k) time and O(k) space — much faster than sorting when k ≪ n.'],
    steps: [
      {
        label: 'Push 3, 2, 1 → pop 1 (keep top 2)',
        explanation: 'Heap size exceeds k=2, so smallest (1) is evicted, leaving [2, 3].',
        narration: 'Push 3, 2, and 1. Size exceeds 2, so pop 1 leaving 2 and 3.',
        formula: 'keep top 2: [2, 3]',
        heaps: [{ label: 'Min-Heap (size k=2)', array: [2, 3], activeIdxs: [0] }],
        vars: { k: 2, top: 2 },
        codeLines: { cpp: [8, 9, 10], java: [5, 6, 7], python: [4, 5, 6, 7] },
        codeWhat: 'if (pq.size() > k) pq.pop().',
        codeHow: 'Evicting the smallest keeps only the largest k seen so far.',
      },
      {
        label: 'Push 5, 6, 4 → final [5, 6] → answer = 5',
        explanation: '5 & 6 evict 2, 3, and 4. Min-heap root is 5 (the 2nd largest)!',
        narration: 'After pushing 5, 6, and 4, only 5 and 6 remain. The root 5 is the second largest!',
        formula: 'top([5, 6]) = 5 ✓',
        heaps: [{ label: 'Min-Heap (size k=2)', array: [5, 6], foundIdxs: [0] }],
        outputLabel: 'Final Output',
        outputText: '2th largest: 5',
        vars: { answer: '5 ✓' },
        codeLines: { cpp: [12, 18], java: [9, 15], python: [8, 11] },
        codeWhat: 'Return pq.top() = 5.',
        codeHow: 'Time O(n log k), space O(k).',
        isFinal: true,
      },
    ],
  },

  'hp-4': {
    id: 'hp-4',
    title: 'Merge K Sorted Arrays · Min-Heap',
    finalOutput: 'Merged: [1, 1, 2, 3, 4, 4, 5, 6]',
    approach: 'Seed a min-heap with the first element of each array. Repeatedly pop the minimum and push the next element from that same array.',
    whyItWorks: 'Heap holds at most k candidates, giving O(N log k) total merge time.',
    edgeCases: ['Skip empty input arrays when seeding the heap.'],
    steps: [
      {
        label: 'Seed heap with fronts: [1, 1, 2]',
        explanation: 'Take index 0 from [1,4,5], [1,3,4], and [2,6].',
        narration: 'Seed the min-heap with the first item from each array: 1, 1, and 2.',
        formula: 'heap fronts = [1, 1, 2]',
        heaps: [{ label: 'Min-Heap (fronts)', array: [1, 1, 2], activeIdxs: [0] }],
        vars: { k: 3, out: '[]' },
        codeLines: { cpp: [10, 11], java: [5, 6], python: [3, 4] },
        codeWhat: 'Push (arr[i][0], i, 0) for each non-empty array.',
        codeHow: 'Tracks which array and index each candidate came from.',
      },
      {
        label: 'Pop min → push next until empty',
        explanation: 'Popping smallest and pushing its successor yields [1, 1, 2, 3, 4, 4, 5, 6]!',
        narration: 'Repeatedly pop the smallest value and push the next element from its array to get 1, 1, 2, 3, 4, 4, 5, 6.',
        formula: 'Merged: [1, 1, 2, 3, 4, 4, 5, 6]',
        heaps: [{ label: 'Min-Heap (last 2)', array: [5, 6], foundIdxs: [0, 1] }],
        outputLabel: 'Final Output',
        outputText: 'Merged: [1, 1, 2, 3, 4, 4, 5, 6]',
        vars: { merged: '8 items ✓' },
        codeLines: { cpp: [14, 15, 17, 19, 22], java: [9, 10, 11, 14, 17], python: [6, 7, 8, 10, 11] },
        codeWhat: 'Pop minimum, append to output, push next from same array.',
        codeHow: 'Time O(N log k), space O(k) for the heap.',
        isFinal: true,
      },
    ],
  },

  'hp-5': {
    id: 'hp-5',
    title: 'Median of Data Stream · Two Heaps',
    finalOutput: 'Median after [1, 2]: 1.5, Median after [1, 2, 3]: 2.0',
    approach: 'Split the stream across a max-heap (lower half) and min-heap (upper half), keeping sizes balanced within 1.',
    whyItWorks: 'The median is always right at the tops of the two heaps → O(1) findMedian, O(log n) addNum.',
    edgeCases: ['Even total → average both tops; odd total → top of lowerHalf (the larger heap).'],
    steps: [
      {
        label: 'addNum(1), addNum(2) → median = 1.5',
        explanation: 'lowerHalf (max-heap) holds [1]; upperHalf (min-heap) holds [2]. Average = (1+2)/2 = 1.5.',
        narration: 'After adding 1 and 2, lowerHalf holds 1 and upperHalf holds 2. Their average median is 1.5.',
        formula: 'median = (1 + 2) / 2 = 1.5',
        heaps: [
          { label: 'lowerHalf (Max)', array: [1], foundIdxs: [0] },
          { label: 'upperHalf (Min)', array: [2], foundIdxs: [0] },
        ],
        vars: { median: 1.5 },
        outputLabel: 'Output so far',
        outputText: 'Median after [1, 2]: 1.5',
        codeLines: { cpp: [11, 12, 13, 23, 31], java: [7, 8, 9, 14, 22], python: [7, 8, 9, 16, 22] },
        codeWhat: 'Balance both heaps so tops sit on either side of the median.',
        codeHow: 'Even count averages the two tops.',
      },
      {
        label: 'addNum(3) → median = 2.0 ✓',
        explanation: 'Rebalance puts [2, 1] in lowerHalf and [3] in upperHalf. Odd count → lowerHalf.top() = 2.0!',
        narration: 'Add 3 and rebalance. Lower half now has top 2 and upper half has 3, so median is 2.0!',
        formula: 'lowerHalf.top() = 2.0 ✓',
        heaps: [
          { label: 'lowerHalf (Max)', array: [2, 1], foundIdxs: [0] },
          { label: 'upperHalf (Min)', array: [3], activeIdxs: [0] },
        ],
        outputLabel: 'Final Output',
        outputText: 'Median after [1, 2]: 1.5, Median after [1, 2, 3]: 2.0',
        vars: { median: '2.0 ✓' },
        codeLines: { cpp: [15, 16, 22, 33], java: [10, 14, 24], python: [10, 11, 15, 24] },
        codeWhat: 'Return lowerHalf.top() when lowerHalf has 1 more element.',
        codeHow: 'addNum O(log n), findMedian O(1).',
        isFinal: true,
      },
    ],
  },
};

export function getHeapVisualPreset(questionId: string): HeapVisualPreset | null {
  return HEAP_VISUAL_PRESETS[questionId] ?? null;
}
