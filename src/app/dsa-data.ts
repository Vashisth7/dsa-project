import { getProblemCode } from './problem-solutions';
import { addCodeLineExplanations } from './problem-solutions';
import { TOPIC_WORKED_EXAMPLES, WorkedExample } from './topic-examples';
import { JAVA_WORKED_EXAMPLES } from './java-worked-examples';

export type { WorkedExample };

export interface Problem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  approach: string;
  explanation: string;
  explanationSteps: Array<{ title: string; detail: string }>;
  complexity: string;
  code: string;
}

export interface TopicLearningGuide {
  scenario: string;
  intuition: string;
  aha: string;
  traceIntro: string;
  traceSteps: Array<{ title: string; detail: string }>;
  realWorldTitle: string;
  realWorldSteps: Array<{ title: string; detail: string }>;
}

export interface Topic {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  lesson: string;
  pattern: string;
  simpleExplanation: string;
  realWorldExample: string;
  learningGuide: TopicLearningGuide;
  exampleTitle: string;
  exampleExplanation: string;
  exampleCode: string;
  examples: WorkedExample[];
  problems: Problem[];
}

type ProblemSeed = [string, string, string];

const topicSeeds: Array<
  Omit<
    Topic,
    | 'problems'
    | 'exampleTitle'
    | 'exampleExplanation'
    | 'exampleCode'
    | 'examples'
    | 'simpleExplanation'
    | 'realWorldExample'
    | 'learningGuide'
  > & {
    seeds: ProblemSeed[];
  }
> = [
  {
    id: 'arrays',
    name: 'Arrays',
    icon: '▤',
    color: 'violet',
    description:
      'The foundation of problem solving: indexing, in-place updates, prefix sums, and subarray patterns.',
    lesson:
      'Arrays store values in contiguous memory, so index access is O(1). Most interview questions ask you to trade extra space for fewer passes, or to preserve an invariant while scanning.',
    pattern: 'Scan once, keep the useful state, and update the answer as you go.',
    seeds: [
      [
        'Two Sum',
        'Store each value’s index; for every number, look up its complement before inserting it.',
        'O(n) time · O(n) space',
      ],
      [
        'Best Time to Buy and Sell Stock',
        'Track the lowest price seen so far and the best profit at each later day.',
        'O(n) time · O(1) space',
      ],
      [
        'Maximum Subarray',
        'Use Kadane’s invariant: extend the current run only when it improves on starting fresh.',
        'O(n) time · O(1) space',
      ],
      [
        'Product of Array Except Self',
        'Build prefix products in the result, then multiply by a running suffix product.',
        'O(n) time · O(1) extra space',
      ],
      [
        'Move Zeroes',
        'Compact non-zero values with a write pointer, then fill the remaining slots with zeroes.',
        'O(n) time · O(1) space',
      ],
      [
        'Contains Duplicate',
        'Insert values into a set and stop when an insertion finds an existing value.',
        'O(n) time · O(n) space',
      ],
      [
        'Majority Element',
        'Use Boyer–Moore voting to cancel different values; verify the candidate if needed.',
        'O(n) time · O(1) space',
      ],
      [
        'Missing Number',
        'Compare the expected arithmetic sum with the sum of the values.',
        'O(n) time · O(1) space',
      ],
      [
        'Rotate Array',
        'Normalize k, then reverse the whole array and each of the two resulting sections.',
        'O(n) time · O(1) space',
      ],
      [
        'Merge Intervals',
        'Sort by start; merge each interval into the last output interval when they overlap.',
        'O(n log n) time · O(n) space',
      ],
      [
        '3Sum',
        'Sort, fix one value, then use inward-moving pointers while skipping duplicate values.',
        'O(n²) time · O(1) extra space',
      ],
      [
        'Container With Most Water',
        'Evaluate the shorter wall and move that pointer inward, since the taller wall cannot help it.',
        'O(n) time · O(1) space',
      ],
      [
        'Subarray Sum Equals K',
        'Maintain a prefix sum and count earlier prefixes equal to currentSum minus k.',
        'O(n) time · O(n) space',
      ],
      [
        'Longest Consecutive Sequence',
        'Start counting only at values without a predecessor, using a set for constant-time checks.',
        'O(n) time · O(n) space',
      ],
      [
        'Largest Element',
        'Start with the smallest possible integer and scan once, updating the answer whenever a larger value appears.',
        'O(n) time · O(1) space',
      ],
    ],
  },
  {
    id: 'strings',
    name: 'Strings',
    icon: 'Aa',
    color: 'pink',
    description:
      'Work with characters, substrings, palindromes, and the details of string parsing.',
    lesson:
      'Strings are immutable in many languages, so avoid repeatedly rebuilding them. Use character counts, two pointers, and carefully chosen boundaries to keep operations linear.',
    pattern:
      'Choose a character-level invariant, then move through the string without rechecking old work.',
    seeds: [
      [
        'Valid Palindrome',
        'Compare alphanumeric characters from both ends, skipping punctuation and ignoring case.',
        'O(n) time · O(1) space',
      ],
      [
        'Valid Anagram',
        'Count characters in one string and decrement with the other, checking the length first.',
        'O(n) time · O(1) space',
      ],
      [
        'First Unique Character',
        'Count each character, then scan again to find the first count of one.',
        'O(n) time · O(1) space',
      ],
      [
        'Longest Common Prefix',
        'Shrink a candidate prefix against each string until every character matches.',
        'O(total characters) time',
      ],
      [
        'Reverse Words in a String',
        'Trim, split on whitespace, reverse the word order, and join with one space.',
        'O(n) time · O(n) space',
      ],
      [
        'String Compression',
        'Use read and write indices to output each character and its run length in place.',
        'O(n) time · O(1) extra space',
      ],
      [
        'Longest Palindromic Substring',
        'Expand around each character and gap; keep the longest successful expansion.',
        'O(n²) time · O(1) space',
      ],
      [
        'Group Anagrams',
        'Map each word by a canonical key, such as its sorted characters or frequency signature.',
        'O(n · k log k) time',
      ],
      [
        'Isomorphic Strings',
        'Maintain forward and reverse character mappings to enforce a one-to-one correspondence.',
        'O(n) time · O(1) space',
      ],
      [
        'Roman to Integer',
        'Add each numeral, subtracting it when its value is smaller than the next numeral.',
        'O(n) time · O(1) space',
      ],
      [
        'Implement strStr()',
        'Use KMP prefix lengths so a mismatch reuses matched-prefix work rather than restarting.',
        'O(n + m) time · O(m) space',
      ],
      [
        'Longest Repeating Character Replacement',
        'Use a sliding window and the most frequent character count to bound replacements.',
        'O(n) time · O(1) space',
      ],
      [
        'Minimum Window Substring',
        'Expand until all required counts are met, then shrink while the window remains valid.',
        'O(n + m) time · O(Σ) space',
      ],
      [
        'Decode String',
        'Use stacks for repeat counts and partial strings when opening and closing brackets are read.',
        'O(n · output length) time',
      ],
      [
        'Add Strings',
        'Add digits from right to left with a carry, appending each result digit once.',
        'O(max(n,m)) time · O(n) space',
      ],
    ],
  },
  {
    id: 'hashing',
    name: 'Hashing',
    icon: '#',
    color: 'blue',
    description:
      'Use hash maps and sets for fast lookup, counting, grouping, and prefix-state tracking.',
    lesson:
      'A hash table typically provides average O(1) lookup. The key skill is choosing what the key represents: a value, a frequency signature, or a prefix state.',
    pattern: 'Convert a repeated search into a lookup by recording information as you scan.',
    seeds: [
      [
        'Two Sum',
        'Look up target minus current value before recording the current value and its index.',
        'O(n) time · O(n) space',
      ],
      [
        'Contains Duplicate',
        'Compare the set size with the input size, or return as soon as insertion repeats.',
        'O(n) time · O(n) space',
      ],
      [
        'Valid Anagram',
        'Compare frequency maps for both strings, or count and decrement in a single map.',
        'O(n) time · O(Σ) space',
      ],
      [
        'Group Anagrams',
        'Use a sorted-word key or fixed-size letter-count key to group matching signatures.',
        'O(n · k log k) time',
      ],
      [
        'Top K Frequent Elements',
        'Count values, then use buckets by frequency or a size-k heap.',
        'O(n) average time',
      ],
      [
        'Longest Consecutive Sequence',
        'Use a set and extend only from sequence starts so values are visited once.',
        'O(n) average time',
      ],
      [
        'Subarray Sum Equals K',
        'Count prior prefix sums whose difference from the current sum equals k.',
        'O(n) average time',
      ],
      [
        'Intersection of Two Arrays',
        'Build a set from one input and test membership while scanning the other.',
        'O(n + m) average time',
      ],
      [
        'Isomorphic Strings',
        'Use paired maps to prevent two source characters mapping to one target character.',
        'O(n) time · O(Σ) space',
      ],
      [
        'Word Pattern',
        'Map pattern symbols to words and use a reverse map to enforce a bijection.',
        'O(n) time · O(n) space',
      ],
      [
        'Happy Number',
        'Track visited digit-square sums; a repeated sum proves the process is cycling.',
        'O(log n) per step',
      ],
      [
        'Find All Anagrams in a String',
        'Slide a fixed-size window while maintaining character counts and a match count.',
        'O(n) time · O(Σ) space',
      ],
      [
        'First Unique Character',
        'Count once, then return the first index whose frequency is one.',
        'O(n) time · O(Σ) space',
      ],
      [
        'Nearby Duplicate',
        'Keep only the last k indices in a set as the window advances.',
        'O(n) time · O(k) space',
      ],
      [
        'Ransom Note',
        'Count available letters and consume one for each letter required by the note.',
        'O(n + m) time · O(Σ) space',
      ],
    ],
  },
  {
    id: 'two-pointers',
    name: 'Two Pointers',
    icon: '↔',
    color: 'cyan',
    description:
      'Coordinate two indices to solve sorted-array, partitioning, and in-place problems efficiently.',
    lesson:
      'Two pointers reduce nested scans when input order or a monotonic condition tells you which pointer can safely move.',
    pattern:
      'State what each pointer represents; move only the pointer whose current position cannot improve the answer.',
    seeds: [
      [
        'Valid Palindrome',
        'Compare normalized characters from both ends and advance inward after each match.',
        'O(n) time · O(1) space',
      ],
      [
        'Two Sum II',
        'On a sorted array, move left up when the sum is small and right down when it is large.',
        'O(n) time · O(1) space',
      ],
      [
        '3Sum',
        'Sort, fix one element, and search the remaining suffix with two pointers.',
        'O(n²) time · O(1) extra space',
      ],
      [
        'Container With Most Water',
        'Move the pointer at the shorter boundary after each area calculation.',
        'O(n) time · O(1) space',
      ],
      [
        'Remove Duplicates from Sorted Array',
        'Write each new distinct value at the next available output position.',
        'O(n) time · O(1) space',
      ],
      [
        'Move Zeroes',
        'Move non-zero items forward while preserving their relative order.',
        'O(n) time · O(1) space',
      ],
      [
        'Sort Colors',
        'Use low, scan, and high pointers to partition zeroes, ones, and twos in one pass.',
        'O(n) time · O(1) space',
      ],
      [
        'Squares of a Sorted Array',
        'Compare absolute values at both ends and fill the result from right to left.',
        'O(n) time · O(n) space',
      ],
      [
        'Remove Element',
        'Overwrite kept elements with a write pointer and return the final write index.',
        'O(n) time · O(1) space',
      ],
      [
        'Backspace String Compare',
        'Walk backward while skipping erased characters, then compare visible characters.',
        'O(n + m) time · O(1) space',
      ],
      [
        'Trapping Rain Water',
        'Track left and right maxima; process the side with the smaller known boundary.',
        'O(n) time · O(1) space',
      ],
      [
        'Minimum Size Subarray Sum',
        'Expand the right edge and shrink the left edge whenever the sum reaches target.',
        'O(n) time · O(1) space',
      ],
      [
        'Partition Labels',
        'Record each character’s last index and close a partition once the scan reaches it.',
        'O(n) time · O(Σ) space',
      ],
      [
        'Is Subsequence',
        'Advance the candidate pointer only when the current source character matches.',
        'O(n) time · O(1) space',
      ],
      [
        'Merge Sorted Array',
        'Fill from the back, choosing the larger remaining value from either input.',
        'O(n + m) time · O(1) extra space',
      ],
    ],
  },
  {
    id: 'sliding-window',
    name: 'Sliding Window',
    icon: '▣',
    color: 'green',
    description:
      'Maintain a moving range to solve contiguous substring and subarray questions in linear time.',
    lesson:
      'A window has left and right boundaries plus maintained state. Expand to gather enough information; shrink when the constraint becomes invalid or the answer can improve.',
    pattern: 'Maintain the window invariant incrementally instead of recomputing each range.',
    seeds: [
      [
        'Longest Substring Without Repeating Characters',
        'Move the left edge past the last occurrence whenever a duplicate enters.',
        'O(n) time · O(Σ) space',
      ],
      [
        'Minimum Window Substring',
        'Expand until requirements are met; contract while recording the smallest valid window.',
        'O(n + m) time · O(Σ) space',
      ],
      [
        'Longest Repeating Character Replacement',
        'Keep the most frequent count in the window and shrink when replacements exceed k.',
        'O(n) time · O(Σ) space',
      ],
      [
        'Permutation in String',
        'Compare character counts in a fixed-size window against the required permutation counts.',
        'O(n) time · O(Σ) space',
      ],
      [
        'Find All Anagrams in a String',
        'Slide a window of pattern length and update only the entering and leaving counts.',
        'O(n) time · O(Σ) space',
      ],
      [
        'Maximum Average Subarray I',
        'Maintain the sum of a fixed-size window by adding one value and removing one.',
        'O(n) time · O(1) space',
      ],
      [
        'Max Consecutive Ones III',
        'Allow at most k zeroes in the window and shrink when the zero count grows too large.',
        'O(n) time · O(1) space',
      ],
      [
        'Minimum Size Subarray Sum',
        'Shrink the left boundary while the positive-number window still meets the target.',
        'O(n) time · O(1) space',
      ],
      [
        'Fruit Into Baskets',
        'Track at most two distinct values in the window and shrink when a third appears.',
        'O(n) time · O(1) space',
      ],
      [
        'Sliding Window Maximum',
        'Maintain a decreasing deque of indices so its front is each window maximum.',
        'O(n) time · O(k) space',
      ],
      [
        'Subarrays with K Different Integers',
        'Compute exactly k as atMost(k) minus atMost(k - 1) distinct values.',
        'O(n) time · O(n) space',
      ],
      [
        'Longest Ones After Replacement',
        'Track zeroes in the window and move left until no more than k remain.',
        'O(n) time · O(1) space',
      ],
      [
        'Maximum Sum of Distinct Subarrays',
        'Maintain frequencies and a rolling sum; update the best when the window has k unique values.',
        'O(n) time · O(k) space',
      ],
      [
        'Repeated DNA Sequences',
        'Encode each fixed-length sequence and count occurrences as the window moves.',
        'O(n) time · O(1) alphabet state',
      ],
      [
        'Minimum Operations to Reduce X to Zero',
        'Find the longest middle subarray summing to total minus x with a sliding window.',
        'O(n) time · O(1) space',
      ],
    ],
  },
  {
    id: 'linked-lists',
    name: 'Linked Lists',
    icon: '⛓',
    color: 'orange',
    description: 'Master pointer updates, fast and slow traversal, and safe list transformations.',
    lesson:
      'Linked lists trade O(1) insertion at a known node for O(n) indexing. Draw the links before changing them, and use a dummy node to simplify head updates.',
    pattern: 'Save the next pointer before rewiring; use a dummy node when the head may change.',
    seeds: [
      [
        'Reverse Linked List',
        'Iteratively redirect each next pointer toward the previous node.',
        'O(n) time · O(1) space',
      ],
      [
        'Merge Two Sorted Lists',
        'Use a dummy head and repeatedly attach the smaller current node.',
        'O(n + m) time · O(1) space',
      ],
      [
        'Linked List Cycle',
        'Move slow by one and fast by two; if they meet, a cycle exists.',
        'O(n) time · O(1) space',
      ],
      [
        'Linked List Cycle II',
        'After the pointers meet, reset one to the head; advance both by one to find the entrance.',
        'O(n) time · O(1) space',
      ],
      [
        'Remove Nth Node From End',
        'Keep a fast pointer n nodes ahead, then move both until fast reaches the end.',
        'O(n) time · O(1) space',
      ],
      [
        'Middle of the Linked List',
        'Advance slow by one and fast by two; slow finishes at the middle.',
        'O(n) time · O(1) space',
      ],
      [
        'Palindrome Linked List',
        'Find the middle, reverse the second half, then compare both halves.',
        'O(n) time · O(1) space',
      ],
      [
        'Intersection of Two Linked Lists',
        'Switch each pointer to the other head after reaching null so path lengths align.',
        'O(n + m) time · O(1) space',
      ],
      [
        'Add Two Numbers',
        'Add corresponding digits with a carry and continue while either list or carry remains.',
        'O(max(n,m)) time',
      ],
      [
        'Reorder List',
        'Split at the middle, reverse the second half, and weave the two halves together.',
        'O(n) time · O(1) space',
      ],
      [
        'Swap Nodes in Pairs',
        'Use a dummy predecessor and rewire each adjacent pair without changing node values.',
        'O(n) time · O(1) space',
      ],
      [
        'Rotate List',
        'Find the new tail at length minus k modulo length, then break and reconnect the list.',
        'O(n) time · O(1) space',
      ],
      [
        'Remove Duplicates from Sorted List',
        'Skip forward over equal adjacent values while preserving one node per value.',
        'O(n) time · O(1) space',
      ],
      [
        'Sort List',
        'Use merge sort: split with fast/slow pointers, sort each half, and merge.',
        'O(n log n) time · O(log n) space',
      ],
      [
        'Reverse Nodes in k-Group',
        'Reverse complete groups only after confirming k nodes remain; connect group boundaries.',
        'O(n) time · O(1) space',
      ],
    ],
  },
  {
    id: 'stacks-queues',
    name: 'Stacks & Queues',
    icon: '▤',
    color: 'yellow',
    description:
      'Use LIFO and FIFO structures for parsing, traversal, and next-greater-element patterns.',
    lesson:
      'A stack is ideal when the most recent unresolved item is handled first. A queue is ideal for level-order or arrival-order processing. Monotonic stacks preserve an ordered frontier.',
    pattern:
      'Push unresolved items; pop them exactly when the current value resolves their condition.',
    seeds: [
      [
        'Valid Parentheses',
        'Push opening brackets and require each closing bracket to match the stack top.',
        'O(n) time · O(n) space',
      ],
      [
        'Min Stack',
        'Store each value with the minimum so far, or maintain a second stack of minima.',
        'O(1) per operation',
      ],
      [
        'Implement Queue using Stacks',
        'Use an input stack and an output stack; transfer only when output is empty.',
        'Amortized O(1) per operation',
      ],
      [
        'Daily Temperatures',
        'Keep indices of unresolved days in a decreasing stack and resolve them on warmer days.',
        'O(n) time · O(n) space',
      ],
      [
        'Next Greater Element I',
        'Build next-greater answers with a decreasing monotonic stack, then look up requested values.',
        'O(n + m) time',
      ],
      [
        'Evaluate Reverse Polish Notation',
        'Pop two operands for each operator, apply it in left/right order, and push the result.',
        'O(n) time · O(n) space',
      ],
      [
        'Generate Parentheses',
        'Backtrack while open < n and close < open, adding only valid prefixes.',
        'O(4ⁿ / √n) output-sensitive',
      ],
      [
        'Asteroid Collision',
        'Use a stack; resolve only opposing directions and compare magnitudes.',
        'O(n) time · O(n) space',
      ],
      [
        'Decode String',
        'Push the current prefix and repeat count at each opening bracket; restore them at closing brackets.',
        'O(n · output length) time',
      ],
      [
        'Largest Rectangle in Histogram',
        'Use a monotonic stack to find the first smaller bar on either side of each height.',
        'O(n) time · O(n) space',
      ],
      [
        'Sliding Window Maximum',
        'Maintain candidate indices in a decreasing deque and evict expired indices.',
        'O(n) time · O(k) space',
      ],
      [
        'Implement Stack using Queues',
        'Rotate the queue after each push so its front always represents the stack top.',
        'O(n) push · O(1) pop',
      ],
      [
        'Simplify Path',
        'Split on slashes and use a stack to apply ordinary names, dot, and dot-dot components.',
        'O(n) time · O(n) space',
      ],
      [
        'Remove K Digits',
        'Use a monotonic increasing digit stack and remove larger preceding digits while k remains.',
        'O(n) time · O(n) space',
      ],
      [
        'Online Stock Span',
        'Store price and accumulated span; pop prior prices no greater than today’s price.',
        'Amortized O(1) per day',
      ],
    ],
  },
  {
    id: 'binary-search',
    name: 'Binary Search',
    icon: '⌕',
    color: 'blue',
    description:
      'Search sorted data and answer monotonic feasibility questions in logarithmic time.',
    lesson:
      'Binary search works when the search space is ordered by a monotonic condition. Define the interval precisely and ensure each iteration strictly reduces it.',
    pattern: 'Find the first point where a monotonic predicate changes from false to true.',
    seeds: [
      [
        'Binary Search',
        'Compare the middle value with the target and discard the impossible half.',
        'O(log n) time · O(1) space',
      ],
      [
        'Search Insert Position',
        'Find the lower bound: the first index whose value is not less than target.',
        'O(log n) time · O(1) space',
      ],
      [
        'First and Last Position',
        'Run lower-bound and upper-bound searches to locate both target boundaries.',
        'O(log n) time · O(1) space',
      ],
      [
        'Search in Rotated Sorted Array',
        'At each step, identify the sorted half and decide whether the target lies inside it.',
        'O(log n) time · O(1) space',
      ],
      [
        'Find Minimum in Rotated Array',
        'Compare the middle value with the right endpoint to keep the half containing the pivot.',
        'O(log n) time · O(1) space',
      ],
      [
        'Search a 2D Matrix',
        'Treat the row-major matrix as one sorted array and map indices back to row and column.',
        'O(log(mn)) time',
      ],
      [
        'Find Peak Element',
        'Compare adjacent values; move toward the rising side until a peak remains.',
        'O(log n) time · O(1) space',
      ],
      [
        'Sqrt(x)',
        'Binary-search the largest integer whose square does not exceed x.',
        'O(log x) time · O(1) space',
      ],
      [
        'Koko Eating Bananas',
        'Binary-search eating speed; greedily calculate hours and test feasibility.',
        'O(n log M) time',
      ],
      [
        'Capacity to Ship Packages',
        'Binary-search capacity and greedily count days needed for each candidate.',
        'O(n log S) time',
      ],
      [
        'Median of Two Sorted Arrays',
        'Binary-search a partition in the smaller array so left values do not exceed right values.',
        'O(log min(n,m)) time',
      ],
      [
        'Time Based Key-Value Store',
        'Binary-search the latest timestamp not greater than the requested timestamp.',
        'O(log n) per query',
      ],
      [
        'Search in Rotated Array II',
        'Use rotated-array search; when endpoints are equal, safely shrink the ambiguous boundary.',
        'O(log n) average time',
      ],
      [
        'Kth Smallest in a Sorted Matrix',
        'Binary-search the value range and count entries no greater than the midpoint.',
        'O(n log range) time',
      ],
      [
        'Split Array Largest Sum',
        'Binary-search the maximum allowed sum and greedily count required subarrays.',
        'O(n log S) time',
      ],
    ],
  },
  {
    id: 'trees',
    name: 'Trees & BSTs',
    icon: '⑂',
    color: 'green',
    description:
      'Practice recursive structure, tree traversals, search-tree invariants, and level-order BFS.',
    lesson:
      'A tree problem usually becomes simpler when you define what a recursive call returns. For a BST, use its ordering invariant; for levels, use a queue.',
    pattern:
      'Decide whether the answer is built top-down from bounds or bottom-up from child results.',
    seeds: [
      [
        'Maximum Depth of Binary Tree',
        'Return one plus the larger depth of the left and right child subtrees.',
        'O(n) time · O(h) stack',
      ],
      [
        'Same Tree',
        'Recursively compare values and both corresponding child pairs.',
        'O(n) time · O(h) stack',
      ],
      [
        'Invert Binary Tree',
        'Swap each node’s children and recursively invert both subtrees.',
        'O(n) time · O(h) stack',
      ],
      [
        'Binary Tree Level Order Traversal',
        'Use BFS and process the queue size captured at the start of each level.',
        'O(n) time · O(n) space',
      ],
      [
        'Validate Binary Search Tree',
        'Carry exclusive lower and upper bounds down the tree for every node.',
        'O(n) time · O(h) stack',
      ],
      [
        'Lowest Common Ancestor of a BST',
        'Walk left or right while both targets lie on the same side; otherwise current is the split.',
        'O(h) time · O(1) space',
      ],
      [
        'Lowest Common Ancestor of a Binary Tree',
        'Return a target found in each subtree; the first node receiving both sides is the answer.',
        'O(n) time · O(h) stack',
      ],
      [
        'Balanced Binary Tree',
        'Return subtree heights, using a sentinel to propagate an imbalance upward immediately.',
        'O(n) time · O(h) stack',
      ],
      [
        'Diameter of Binary Tree',
        'At each node update left height plus right height while returning the taller height.',
        'O(n) time · O(h) stack',
      ],
      [
        'Path Sum',
        'Subtract each node value from the remaining target and check leaf nodes.',
        'O(n) time · O(h) stack',
      ],
      [
        'Construct Tree from Traversals',
        'Use the preorder root and an inorder-index map to split left and right subtrees.',
        'O(n) time · O(n) space',
      ],
      [
        'Kth Smallest in a BST',
        'Inorder traversal visits BST values in ascending order; stop at the kth visit.',
        'O(h + k) time',
      ],
      [
        'Serialize and Deserialize Tree',
        'Use preorder with explicit null markers so the structure can be reconstructed uniquely.',
        'O(n) time · O(n) space',
      ],
      [
        'Binary Tree Right Side View',
        'Take the last node visited at each BFS level, or visit right children first in DFS.',
        'O(n) time · O(h) space',
      ],
      [
        'Flatten Binary Tree to Linked List',
        'Rewire nodes in preorder, connecting each left subtree tail to the original right subtree.',
        'O(n) time · O(h) stack',
      ],
    ],
  },
  {
    id: 'graphs',
    name: 'Graphs',
    icon: '◉',
    color: 'pink',
    description:
      'Model relationships with adjacency lists and solve reachability, components, and shortest paths.',
    lesson:
      'Choose BFS for unweighted shortest paths and level distances; choose DFS for reachability and components. Track visited state when a node is enqueued or entered to avoid repeated work.',
    pattern: 'Represent neighbors explicitly and mark each vertex visited exactly once.',
    seeds: [
      [
        'Number of Islands',
        'Start DFS or BFS from each unseen land cell and mark the full connected component.',
        'O(rows × cols) time',
      ],
      [
        'Flood Fill',
        'Traverse from the start cell, recoloring matching neighbors as they are discovered.',
        'O(rows × cols) time',
      ],
      [
        'Clone Graph',
        'Use a map from original nodes to clones while traversing each neighbor list.',
        'O(V + E) time · O(V) space',
      ],
      [
        'Course Schedule',
        'Detect a cycle in prerequisite edges using DFS states or Kahn’s indegree queue.',
        'O(V + E) time',
      ],
      [
        'Course Schedule II',
        'Use topological ordering with indegrees; return the order only if every node is processed.',
        'O(V + E) time',
      ],
      [
        'Rotting Oranges',
        'Run multi-source BFS from all rotten cells and count minutes until fresh cells are reached.',
        'O(rows × cols) time',
      ],
      [
        'Pacific Atlantic Water Flow',
        'Search backward from both oceans, moving only to equal or higher neighboring cells.',
        'O(rows × cols) time',
      ],
      [
        'Graph Valid Tree',
        'Check connectivity and absence of cycles, or verify exactly n - 1 edges plus connectivity.',
        'O(V + E) time',
      ],
      [
        'Redundant Connection',
        'Use disjoint-set union; the first edge joining already-connected vertices closes a cycle.',
        'Near O(E) time',
      ],
      [
        'Network Delay Time',
        'Run Dijkstra with a min-priority queue and relax each outgoing weighted edge.',
        'O((V + E) log V)',
      ],
      [
        'Word Ladder',
        'Use BFS over one-letter transformations and stop when the end word is first reached.',
        'O(N × L × 26) time',
      ],
      [
        'Accounts Merge',
        'Union accounts sharing an email, then group and sort emails by their representative.',
        'Near O(N α(N))',
      ],
      [
        'Shortest Path in Binary Matrix',
        'Run BFS through valid neighboring cells; the first visit to the destination is shortest.',
        'O(rows × cols) time',
      ],
      [
        'Surrounded Regions',
        'Mark open cells reachable from the border, then flip only unmarked interior open cells.',
        'O(rows × cols) time',
      ],
      [
        'Evaluate Division',
        'Build a weighted graph and search for a path, multiplying edge ratios along the way.',
        'O(V + E) per query',
      ],
    ],
  },
  {
    id: 'backtracking',
    name: 'Recursion & Backtracking',
    icon: '⤴',
    color: 'orange',
    description:
      'Explore decision trees, generate combinations, and prune invalid partial answers early.',
    lesson:
      'Backtracking builds a partial answer, explores one choice, then undoes that choice. Define the state, choices, stopping condition, and pruning rule before coding.',
    pattern: 'Choose → recurse → unchoose; prune branches that cannot produce a valid answer.',
    seeds: [
      [
        'Subsets',
        'At each index, branch into excluding or including the current value.',
        'O(n · 2ⁿ) output time',
      ],
      [
        'Subsets II',
        'Sort first and skip equal values at the same recursion depth to avoid duplicate subsets.',
        'O(n · 2ⁿ) output time',
      ],
      [
        'Permutations',
        'Track used indices and add each unused choice until the path contains n values.',
        'O(n · n!) time',
      ],
      [
        'Combination Sum',
        'Try candidates from the current index and reuse a candidate while the remainder permits it.',
        'Exponential output time',
      ],
      [
        'Combination Sum II',
        'Sort candidates, advance after choosing, and skip duplicates at the same depth.',
        'Exponential output time',
      ],
      [
        'Letter Combinations of a Phone Number',
        'Map each digit to letters and append one choice before recursing to the next digit.',
        'O(4ⁿ) output time',
      ],
      [
        'Generate Parentheses',
        'Add an opening bracket while available; add a closing one only when it stays balanced.',
        'O(4ⁿ / √n) output time',
      ],
      [
        'Word Search',
        'DFS from each cell, mark the current path, and restore the cell after exploring neighbors.',
        'O(rows × cols × 4ᴸ)',
      ],
      [
        'Palindrome Partitioning',
        'Try every palindromic prefix, recurse on the remaining suffix, and backtrack.',
        'O(n · 2ⁿ) time',
      ],
      [
        'N-Queens',
        'Place one queen per row and track occupied columns and diagonals for constant-time safety checks.',
        'O(n!) time',
      ],
      [
        'Restore IP Addresses',
        'Choose one to three digits per segment, pruning leading zeroes and values above 255.',
        'O(1) bounded search',
      ],
      [
        'Combination Sum III',
        'Choose increasing digits, pruning when too few digits remain or the target is impossible.',
        'O(C(9,k)) time',
      ],
      [
        'Sudoku Solver',
        'Choose an empty cell, try valid digits, and undo a placement when it leads to a dead end.',
        'Exponential worst case',
      ],
      [
        'Matchsticks to Square',
        'Sort lengths descending and assign each stick to a side without exceeding the target.',
        'O(4ⁿ) worst case',
      ],
      [
        'Partition to K Equal Sum Subsets',
        'Backtrack assignments into k target buckets, skipping equivalent empty bucket states.',
        'O(kⁿ) worst case',
      ],
    ],
  },
  {
    id: 'dynamic-programming',
    name: 'Dynamic Programming',
    icon: '▦',
    color: 'violet',
    description:
      'Break overlapping subproblems into states and transitions, then memoize or tabulate the result.',
    lesson:
      'Define the state in plain language first. Write the recurrence, base cases, and iteration order; then reduce memory only if dependencies allow it.',
    pattern: 'State → transition → base case → evaluation order.',
    seeds: [
      [
        'Climbing Stairs',
        'Ways to reach step n equal ways to reach n - 1 plus ways to reach n - 2.',
        'O(n) time · O(1) space',
      ],
      [
        'House Robber',
        'For each house choose between skipping it and taking it plus the best non-adjacent total.',
        'O(n) time · O(1) space',
      ],
      [
        'House Robber II',
        'Solve two linear ranges: exclude the first house or exclude the last house.',
        'O(n) time · O(1) space',
      ],
      [
        'Coin Change',
        'For each amount, take the minimum of one plus the answer after using each available coin.',
        'O(amount × coins) time',
      ],
      [
        'Longest Increasing Subsequence',
        'Use patience-style tails and binary search to maintain the smallest tail per length.',
        'O(n log n) time · O(n) space',
      ],
      [
        'Word Break',
        'Let dp[i] mean the prefix ending at i is segmentable; test dictionary words before i.',
        'O(n²) time · O(n) space',
      ],
      [
        'Unique Paths',
        'Count ways to each cell as the sum of the ways from above and from the left.',
        'O(rows × cols) time',
      ],
      [
        'Minimum Path Sum',
        'Update each cell with its value plus the cheaper reachable predecessor.',
        'O(rows × cols) time',
      ],
      [
        'Longest Common Subsequence',
        'Use a two-string table; match characters diagonally, otherwise take the best neighboring state.',
        'O(nm) time · O(nm) space',
      ],
      [
        'Edit Distance',
        'Build prefix states for insert, delete, and replace operations between two strings.',
        'O(nm) time · O(nm) space',
      ],
      [
        '0/1 Knapsack',
        'For each item, update capacities downward so the same item is not reused.',
        'O(items × capacity) time',
      ],
      [
        'Partition Equal Subset Sum',
        'Track achievable sums up to half the total, iterating sums downward per number.',
        'O(n × target) time',
      ],
      [
        'Decode Ways',
        'Combine one-digit and valid two-digit decoding counts for each prefix.',
        'O(n) time · O(1) space',
      ],
      [
        'Maximum Product Subarray',
        'Track both maximum and minimum products because a negative can swap their roles.',
        'O(n) time · O(1) space',
      ],
      [
        'Best Time to Buy and Sell Stock with Cooldown',
        'Track holding, sold, and resting states and transition them day by day.',
        'O(n) time · O(1) space',
      ],
    ],
  },
];

const topicExamples: Record<
  string,
  Pick<Topic, 'exampleTitle' | 'exampleExplanation' | 'exampleCode'>
> = {
  arrays: {
    exampleTitle: 'Find the largest array element',
    exampleExplanation:
      'Initialize the answer to the smallest integer, then visit every element once. Each comparison keeps the largest value seen so far. Starting with INT_MIN also handles arrays containing only negative numbers.',
    exampleCode: String.raw`#include <iostream>
#include <climits>
using namespace std;

int main() {
    int arr[] = {3, 7, 2, 9, 4};
    int n = 5;
    int maxVal = INT_MIN;          // start at smallest possible
    for (int i = 0; i < n; i++) {  // check each element once
        if (arr[i] > maxVal)
            maxVal = arr[i];       // update if bigger found
    }
    cout << "Largest: " << maxVal;
    return 0;
}
// Time: O(n)  Space: O(1)`,
  },
  strings: {
    exampleTitle: 'Check whether a string is a palindrome',
    exampleExplanation:
      'Move two indices inward, skipping non-alphanumeric characters. Compare the remaining characters without regard to case. A mismatch means the normalized string is not a palindrome.',
    exampleCode: String.raw`#include <cctype>
#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "A man, a plan, a canal: Panama";
    int left = 0;
    int right = static_cast<int>(text.size()) - 1;
    bool isPalindrome = true;

    while (left < right) {
        while (left < right &&
               !isalnum(static_cast<unsigned char>(text[left]))) {
            left++;
        }
        while (left < right &&
               !isalnum(static_cast<unsigned char>(text[right]))) {
            right--;
        }
        if (tolower(static_cast<unsigned char>(text[left])) !=
            tolower(static_cast<unsigned char>(text[right]))) {
            isPalindrome = false;
            break;
        }
        left++;
        right--;
    }

    cout << (isPalindrome ? "Palindrome" : "Not a palindrome");
    return 0;
}
// Time: O(n)  Space: O(1)`,
  },
  hashing: {
    exampleTitle: 'Find two numbers that add to a target',
    exampleExplanation:
      'For each number, look for its complement in a hash map of earlier values. Check before inserting the current number so the same array element cannot be used twice.',
    exampleCode: String.raw`#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {2, 7, 11, 15};
    int target = 9;
    unordered_map<int, int> seen;

    for (int i = 0; i < static_cast<int>(nums.size()); i++) {
        int complement = target - nums[i];
        if (seen.count(complement)) {
            cout << "Indices: " << seen[complement] << ", " << i;
            return 0;
        }
        seen[nums[i]] = i;
    }

    cout << "No pair found";
    return 0;
}
// Average time: O(n)  Space: O(n)`,
  },
  'two-pointers': {
    exampleTitle: 'Find a pair in a sorted array',
    exampleExplanation:
      'Because the values are sorted, the sum changes predictably: move the left pointer right to increase a small sum, or move the right pointer left to decrease a large sum.',
    exampleCode: String.raw`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {1, 2, 4, 6, 10};
    int target = 8;
    int left = 0;
    int right = static_cast<int>(nums.size()) - 1;

    while (left < right) {
        int sum = nums[left] + nums[right];
        if (sum == target) {
            cout << "Pair: " << nums[left] << ", " << nums[right];
            return 0;
        }
        if (sum < target)
            left++;
        else
            right--;
    }

    cout << "No pair found";
    return 0;
}
// Time: O(n)  Space: O(1)`,
  },
  'sliding-window': {
    exampleTitle: 'Find the maximum sum of a fixed-size window',
    exampleExplanation:
      'Calculate the first k-element sum. Slide the window by adding the entering value and subtracting the value that leaves; each move takes constant time.',
    exampleCode: String.raw`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {2, 1, 5, 1, 3, 2};
    int k = 3;
    int windowSum = 0;

    for (int i = 0; i < k; i++)
        windowSum += nums[i];

    int bestSum = windowSum;
    for (int right = k; right < static_cast<int>(nums.size()); right++) {
        windowSum += nums[right] - nums[right - k];
        if (windowSum > bestSum)
            bestSum = windowSum;
    }

    cout << "Maximum window sum: " << bestSum;
    return 0;
}
// Time: O(n)  Space: O(1)`,
  },
  'linked-lists': {
    exampleTitle: 'Reverse a singly linked list',
    exampleExplanation:
      'Keep the previous node, current node, and next node. Save next before changing the link; then point current back to previous and advance. The old tail becomes the new head.',
    exampleCode: String.raw`#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* next;
    explicit Node(int val) : value(val), next(nullptr) {}
};

Node* reverseList(Node* head) {
    Node* previous = nullptr;
    Node* current = head;
    while (current != nullptr) {
        Node* nextNode = current->next;
        current->next = previous;
        previous = current;
        current = nextNode;
    }
    return previous;
}

int main() {
    Node* head = new Node(1);
    head->next = new Node(2);
    head->next->next = new Node(3);

    head = reverseList(head);
    for (Node* node = head; node != nullptr; node = node->next)
        cout << node->value << " ";

    while (head != nullptr) {
        Node* nextNode = head->next;
        delete head;
        head = nextNode;
    }
    return 0;
}
// Time: O(n)  Space: O(1)`,
  },
  'stacks-queues': {
    exampleTitle: 'Validate balanced brackets with a stack',
    exampleExplanation:
      'Push each opening bracket. When a closing bracket appears, it must match the most recent unmatched opener at the top of the stack. The input is valid only if no mismatch occurs and the stack ends empty.',
    exampleCode: String.raw`#include <iostream>
#include <stack>
#include <string>
using namespace std;

bool isValid(const string& text) {
    stack<char> open;
    for (char ch : text) {
        if (ch == '(' || ch == '[' || ch == '{') {
            open.push(ch);
        } else {
            if (open.empty())
                return false;
            char last = open.top();
            open.pop();
            if ((ch == ')' && last != '(') ||
                (ch == ']' && last != '[') ||
                (ch == '}' && last != '{'))
                return false;
        }
    }
    return open.empty();
}

int main() {
    string input = "{[()]}";
    cout << (isValid(input) ? "Valid" : "Invalid");
    return 0;
}
// Time: O(n)  Space: O(n)`,
  },
  'binary-search': {
    exampleTitle: 'Search a sorted array with binary search',
    exampleExplanation:
      'At each step, compare the middle value with the target and discard the half that cannot contain it. This halves the remaining search range on every iteration.',
    exampleCode: String.raw`#include <iostream>
#include <vector>
using namespace std;

int binarySearch(const vector<int>& nums, int target) {
    int left = 0;
    int right = static_cast<int>(nums.size()) - 1;
    while (left <= right) {
        int middle = left + (right - left) / 2;
        if (nums[middle] == target)
            return middle;
        if (nums[middle] < target)
            left = middle + 1;
        else
            right = middle - 1;
    }
    return -1;
}

int main() {
    vector<int> nums = {1, 3, 5, 7, 9, 11};
    int index = binarySearch(nums, 7);
    cout << "Index: " << index;
    return 0;
}
// Time: O(log n)  Space: O(1)`,
  },
  trees: {
    exampleTitle: 'Find the maximum depth of a binary tree',
    exampleExplanation:
      'The depth of an empty tree is zero. For every other node, the deepest path is one plus the larger depth of its left and right subtrees.',
    exampleCode: String.raw`#include <algorithm>
#include <iostream>
using namespace std;

struct Node {
    int value;
    Node* left;
    Node* right;
    explicit Node(int val) : value(val), left(nullptr), right(nullptr) {}
};

int maxDepth(Node* root) {
    if (root == nullptr)
        return 0;
    return 1 + max(maxDepth(root->left), maxDepth(root->right));
}

int main() {
    Node* root = new Node(1);
    root->left = new Node(2);
    root->right = new Node(3);
    root->left->left = new Node(4);

    cout << "Maximum depth: " << maxDepth(root);
    delete root->left->left;
    delete root->left;
    delete root->right;
    delete root;
    return 0;
}
// Time: O(n)  Space: O(h) recursion`,
  },
  graphs: {
    exampleTitle: 'Count islands in a grid',
    exampleExplanation:
      'Scan every cell. When unvisited land is found, count one island and run DFS to mark all connected land in its four directions. Each cell is visited at most once.',
    exampleCode: String.raw`#include <iostream>
#include <vector>
using namespace std;

void visitIsland(vector<vector<char>>& grid, int row, int col) {
    int rows = static_cast<int>(grid.size());
    int cols = static_cast<int>(grid[0].size());
    if (row < 0 || row >= rows || col < 0 || col >= cols ||
        grid[row][col] != '1')
        return;

    grid[row][col] = '0';
    visitIsland(grid, row + 1, col);
    visitIsland(grid, row - 1, col);
    visitIsland(grid, row, col + 1);
    visitIsland(grid, row, col - 1);
}

int main() {
    vector<vector<char>> grid = {
        {'1', '1', '0', '0'},
        {'1', '0', '0', '1'},
        {'0', '0', '1', '1'}
    };
    int islands = 0;
    for (int row = 0; row < static_cast<int>(grid.size()); row++) {
        for (int col = 0; col < static_cast<int>(grid[row].size()); col++) {
            if (grid[row][col] == '1') {
                islands++;
                visitIsland(grid, row, col);
            }
        }
    }
    cout << "Number of islands: " << islands;
    return 0;
}
// Time: O(rows * cols)  Space: O(rows * cols) worst-case recursion`,
  },
  backtracking: {
    exampleTitle: 'Generate all subsets',
    exampleExplanation:
      'At each index there are two choices: leave the value out or include it. Once every index has been considered, the current path is one complete subset.',
    exampleCode: String.raw`#include <iostream>
#include <vector>
using namespace std;

void generateSubsets(const vector<int>& nums, int index,
                     vector<int>& current) {
    if (index == static_cast<int>(nums.size())) {
        cout << "{ ";
        for (int value : current)
            cout << value << " ";
        cout << "}\n";
        return;
    }

    generateSubsets(nums, index + 1, current);
    current.push_back(nums[index]);
    generateSubsets(nums, index + 1, current);
    current.pop_back();
}

int main() {
    vector<int> nums = {1, 2, 3};
    vector<int> current;
    generateSubsets(nums, 0, current);
    return 0;
}
// Time: O(n * 2^n) including output  Space: O(n) recursion`,
  },
  'dynamic-programming': {
    exampleTitle: 'Count ways to climb stairs',
    exampleExplanation:
      'To reach step n, the final move must come from step n - 1 or n - 2. Keep the previous two answers as the loop advances instead of storing the full table.',
    exampleCode: String.raw`#include <iostream>
using namespace std;

int main() {
    int n = 5;
    int oneStepBefore = 1;
    int twoStepsBefore = 1;

    for (int step = 2; step <= n; step++) {
        int ways = oneStepBefore + twoStepsBefore;
        twoStepsBefore = oneStepBefore;
        oneStepBefore = ways;
    }

    cout << "Ways to climb " << n << " stairs: " << oneStepBefore;
    return 0;
}
// Time: O(n)  Space: O(1)`,
  },
};

const topicGuides: Record<
  string,
  Pick<Topic, 'simpleExplanation' | 'realWorldExample' | 'learningGuide'>
> = {
  arrays: {
    simpleExplanation:
      'An array keeps values in order. Check each value once and remember only the information you need.',
    realWorldExample:
      'Stock prices across six days are [7, 1, 5, 3, 6, 4]. You may buy once and sell on a later day. Keep the lowest price seen so far; for each day, subtract that price from today’s price and update the best profit. This one-pass scan solves Best Time to Buy and Sell Stock without comparing every possible buy day with every sell day.',
    learningGuide: {
      scenario:
        'Imagine a row of numbered lockers in a school hallway. Each locker holds one item and has a position number. An array works the same way: it is a line of values, and each value can be reached by its index.',
      intuition:
        'If you know a locker’s number, you can go straight to it instead of opening every locker before it. Arrays provide this direct access, so reading or replacing an item at a known index takes constant time.',
      aha: 'Array positions usually start at 0, not 1. The first value is at index 0, the next is at index 1, and the last value in an array of length n is at index n - 1.',
      traceIntro: 'Here is a small fruit array: ["Apple", "Banana", "Cherry", "Date"].',
      traceSteps: [
        { title: 'Index 0', detail: 'Apple is the first value: fruit[0].' },
        { title: 'Index 1', detail: 'Banana is next: fruit[1].' },
        { title: 'Index 2', detail: 'Cherry is at fruit[2].' },
        { title: 'Index 3', detail: 'Date is last: fruit[3]. The array length is 4.' },
      ],
      realWorldTitle: 'Best Time to Buy and Sell Stock',
      realWorldSteps: [
        { title: 'Day 1 · $7', detail: 'Set the lowest price so far to $7. No profit yet.' },
        { title: 'Day 2 · $1', detail: 'A new low: update the buy price to $1.' },
        { title: 'Day 3 · $5', detail: 'Selling today earns $5 - $1 = $4. Best profit is $4.' },
        { title: 'Day 4 · $3', detail: 'Profit would be $2, so keep the best profit at $4.' },
        { title: 'Day 5 · $6', detail: 'Profit would be $5. Update the best profit to $5.' },
        {
          title: 'Day 6 · $4',
          detail: 'Profit would be $3. The best trade remains buy at $1, sell at $6.',
        },
      ],
    },
  },
  strings: {
    simpleExplanation:
      'A string is a row of characters. Compare, count, or track characters as you move through the row.',
    realWorldExample:
      'Imagine checking whether a word reads the same forwards and backwards. For “level,” compare the first and last letters: both are “l.” Move one place inward and compare “e” with “e,” then the middle letter needs no partner. A palindrome checker uses the same process, moving two positions toward the center and stopping as soon as a pair does not match. For longer string problems, the same character-by-character scan can count letters or keep track of a useful range without repeatedly starting over.',
    learningGuide: {
      scenario:
        'Picture a word written on separate tiles in a row. Each tile has a character and a position, so you can inspect one letter, compare two letters, or count how often a letter appears.',
      intuition:
        'Many string problems become simpler when you decide what to remember while scanning: a pair of boundary positions, a character count, or the start and end of a useful substring.',
      aha: 'A substring must stay contiguous. Keep its boundaries and update them as you scan; do not rebuild and recheck every possible substring.',
      traceIntro: 'Check whether “level” reads the same in both directions:',
      traceSteps: [
        { title: 'Compare ends', detail: 'l at index 0 matches l at index 4.' },
        { title: 'Move inward', detail: 'e at index 1 matches e at index 3.' },
        { title: 'Finish', detail: 'The center v has no partner, so “level” is a palindrome.' },
      ],
      realWorldTitle: 'Checking a phrase palindrome',
      realWorldSteps: [
        {
          title: 'Normalize',
          detail:
            'For “A man, a plan, a canal: Panama”, ignore spaces, punctuation, and letter case.',
        },
        {
          title: 'Compare boundaries',
          detail:
            'Compare the first and last remaining letters; move both positions inward when they match.',
        },
        {
          title: 'Decide',
          detail: 'If every pair matches before the positions cross, the phrase is a palindrome.',
        },
      ],
    },
  },
  hashing: {
    simpleExplanation:
      'A hash map lets you quickly find information you saved earlier, such as a number or word you have already seen.',
    realWorldExample:
      'Think of the index in a library: instead of walking past every book to find one title, look up the title and go directly to its shelf. A hash map works like a fast lookup list: it saves a key and the information connected to it. For example, when grouping anagrams, sort each word’s letters to make a key. “eat,” “tea,” and “ate” all become “aet,” so they go into the same group. The original words remain unchanged; only the lookup key is sorted.',
    learningGuide: {
      scenario:
        'Imagine a school check-in desk that records each student ID beside the time they arrived. When an ID appears again, the desk can look up the earlier entry instead of scanning the whole attendance sheet.',
      intuition:
        'A hash map stores a key with its associated value, such as a number with its index. A set stores keys when you only need to know whether something has appeared.',
      aha: 'Before scanning, ask what information would make a future decision immediate. Save that under a useful key, then look it up when you need it.',
      traceIntro: 'Group words that contain the same letters:',
      traceSteps: [
        {
          title: 'Read “eat”',
          detail: 'Sort its letters to make the key “aet”; start that group.',
        },
        { title: 'Read “tea”', detail: 'Its key is also “aet”, so add it to the existing group.' },
        { title: 'Read “tan”', detail: 'Its key is “ant”, so create a separate group.' },
        { title: 'Read “ate”', detail: 'The key “aet” already exists; add “ate” to that group.' },
      ],
      realWorldTitle: 'Finding duplicate inventory IDs',
      realWorldSteps: [
        { title: 'Start empty', detail: 'Create a set for serial numbers already checked.' },
        {
          title: 'Check each item',
          detail: 'If its serial number is in the set, flag a duplicate; otherwise add it.',
        },
        {
          title: 'Finish once',
          detail:
            'Each item is checked once, without repeatedly searching the full inventory list.',
        },
      ],
    },
  },
  'two-pointers': {
    simpleExplanation:
      'Use two positions and move one or both based on what you learn at each step.',
    realWorldExample:
      'Picture two people standing at opposite ends of a row of sorted numbers, each pointing at one number. They want to find two numbers that add to a target. If their sum is too small, the person at the left moves right to try a larger number; if it is too large, the person at the right moves left to try a smaller number. Because the row is sorted, each move rules out choices that cannot work. This is why two pointers can solve some problems in one pass instead of checking every possible pair.',
    learningGuide: {
      scenario:
        'Place two markers at opposite ends of a sorted row of numbers. Together, the two marked values either reach a target or tell you which marker should move.',
      intuition:
        'Because the row is sorted, moving the left marker makes its value larger and moving the right marker makes its value smaller. Use the current sum to choose a move.',
      aha: 'A pointer move is safe only when the ordering lets you rule out every pair that uses the old position. Sorting supplies that proof for pair-sum searches.',
      traceIntro: 'Find two values that sum to 10 in [1, 2, 4, 6, 8]:',
      traceSteps: [
        {
          title: 'Start at both ends',
          detail: '1 + 8 = 9, which is too small; move the left pointer right.',
        },
        {
          title: 'Try the new pair',
          detail: '2 + 8 = 10, so the values at indices 1 and 4 are the answer.',
        },
      ],
      realWorldTitle: 'Pairing cargo to a weight limit',
      realWorldSteps: [
        {
          title: 'Sort the weights',
          detail: 'Put crate weights in ascending order and point to the lightest and heaviest.',
        },
        {
          title: 'Compare with the limit',
          detail:
            'If the pair is too light, replace the light crate with a heavier one; if too heavy, replace the heaviest.',
        },
        {
          title: 'Stop with evidence',
          detail:
            'Each move discards impossible pairs, so you do not need to test every combination.',
        },
      ],
    },
  },
  'sliding-window': {
    simpleExplanation:
      'Keep a small range of items, grow it when needed, and move its start forward when it gets too large.',
    realWorldExample:
      'Imagine watching a six-day stretch of weather and wanting the warmest average across any three consecutive days. Add the first three temperatures. To move the window forward one day, subtract the temperature that left and add the new day’s temperature. You do not need to total all three days again. The same moving-window idea works on words, where you extend the range to include characters and move its start when a rule is broken.',
    learningGuide: {
      scenario:
        'Imagine a frame that covers a short, consecutive part of a long row. Slide the frame along one position at a time instead of rebuilding its contents from scratch.',
      intuition:
        'Keep the state for the current range. When the range grows, add the new item; when its start moves, remove the item that left.',
      aha: 'A sliding window is useful when the problem asks about a contiguous range and its rule can be updated as the boundaries move.',
      traceIntro: 'Find the largest sum of three consecutive values in [2, 1, 5, 1, 3, 2]:',
      traceSteps: [
        { title: 'First window', detail: '2 + 1 + 5 = 8. Save 8 as the best sum.' },
        { title: 'Slide one place', detail: 'Remove 2 and add 1: the new sum is 1 + 5 + 1 = 7.' },
        {
          title: 'Slide again',
          detail: 'Remove 1 and add 3: the sum is 5 + 1 + 3 = 9. Update the best to 9.',
        },
      ],
      realWorldTitle: 'Comparing short-term temperatures',
      realWorldSteps: [
        { title: 'Choose a range', detail: 'Use three consecutive days as the current window.' },
        {
          title: 'Move forward',
          detail: 'Subtract yesterday’s outgoing temperature and add the incoming day.',
        },
        {
          title: 'Track the best',
          detail: 'Compare each updated total to the warmest window seen so far.',
        },
      ],
    },
  },
  'linked-lists': {
    simpleExplanation:
      'A linked list is a chain. Each item points to the next one, so keep track of the links when moving or changing items.',
    realWorldExample:
      'Imagine train cars connected in a line, where each car knows only which car comes next. To reverse the train, take the first car, point it backward to the previous car, and repeat while remembering which car is still ahead. When all links are changed, the old last car becomes the new first car. This is how reversing a linked list works: the cars are the nodes and their couplings are the next links.',
    learningGuide: {
      scenario:
        'Picture train cars connected one after another. Each car knows which car comes next, but it does not have a direct position number for every other car.',
      intuition:
        'Start from the head and follow one link at a time. When changing links, save the next car before redirecting the current connection.',
      aha: 'A node is not its position in the chain. Preserve a reference to the next node before changing a link, or the rest of the list can become unreachable.',
      traceIntro: 'Reverse the linked list 1 → 2 → 3:',
      traceSteps: [
        {
          title: 'Begin',
          detail: 'Set previous to null and current to node 1; remember node 2 as next.',
        },
        {
          title: 'Reverse one link',
          detail: 'Point node 1 back to null, then advance previous to 1 and current to 2.',
        },
        { title: 'Continue', detail: 'Reverse 2 → 1, then 3 → 2. Node 3 becomes the new head.' },
      ],
      realWorldTitle: 'Reordering a music playlist',
      realWorldSteps: [
        {
          title: 'Follow the next track',
          detail: 'A playlist node stores the next track rather than a fixed array position.',
        },
        {
          title: 'Change the order',
          detail: 'Reconnect the next-track links to move or reverse a section.',
        },
        {
          title: 'Keep the chain',
          detail:
            'Save the next track before changing a link so every remaining song stays reachable.',
        },
      ],
    },
  },
  'stacks-queues': {
    simpleExplanation: 'A stack uses the newest item first; a queue uses the oldest item first.',
    realWorldExample:
      'A stack is like a pile of plates: you add a plate to the top and take the top plate first. This “last in, first out” rule makes it easy to check whether the most recently opened bracket is the one being closed. A queue is different, like a checkout line: the first person who arrives is served first. Problems use these structures to remember items in the order that makes the next decision simple.',
    learningGuide: {
      scenario:
        'A stack is a pile of plates: take the top plate first. A queue is a checkout line: serve the person who arrived first.',
      intuition:
        'Choose the structure based on the order the next item must be processed: newest-first for a stack, oldest-first for a queue.',
      aha: 'The data structure controls the order of work. Matching that order to the problem often removes complicated bookkeeping.',
      traceIntro: 'Check whether the brackets in “{[()]}” are balanced with a stack:',
      traceSteps: [
        {
          title: 'Read opening brackets',
          detail: 'Push {, [, and ( onto the stack as they appear.',
        },
        {
          title: 'Read closing brackets',
          detail: ') matches the top (, then ] matches [, and } matches {.',
        },
        {
          title: 'Finish',
          detail: 'The stack is empty and every pair matched, so the sequence is valid.',
        },
      ],
      realWorldTitle: 'Browser back button and print queue',
      realWorldSteps: [
        {
          title: 'Browser history',
          detail:
            'Visited pages form a stack: the most recently opened page is the first one you return to.',
        },
        {
          title: 'Print jobs',
          detail: 'A printer queue usually processes the oldest waiting job first.',
        },
        {
          title: 'Pick the order',
          detail: 'Use a stack for newest-first work and a queue for first-in, first-out work.',
        },
      ],
    },
  },
  'binary-search': {
    simpleExplanation:
      'On sorted data, check the middle item and keep only the half where the answer could still be.',
    realWorldExample:
      'Suppose you are looking for a name in an alphabetized phone book. Open it near the middle: if the page starts with a later name, you know the target must be in the first half, so you can ignore the second half. Open the remaining pages near their middle and repeat. Each check removes about half of the remaining pages, which is much faster than turning every page one by one.',
    learningGuide: {
      scenario:
        'You are searching for a name in an alphabetized phone book. Opening near the middle tells you which half could contain the name.',
      intuition:
        'Compare the middle item with the target. If the target is smaller, discard the right half; if it is larger, discard the left half.',
      aha: 'Binary search is correct only when the remaining answer space is ordered or has a monotonic yes/no rule.',
      traceIntro: 'Find 13 in the sorted values [2, 4, 7, 9, 13, 18, 21]:',
      traceSteps: [
        {
          title: 'Check the middle',
          detail: 'The middle value is 9. Since 13 is larger, keep the right half.',
        },
        {
          title: 'Check the remaining middle',
          detail: 'The middle of [13, 18, 21] is 18. Since 13 is smaller, keep the left part.',
        },
        { title: 'Find the target', detail: 'The remaining value is 13, so the search succeeds.' },
      ],
      realWorldTitle: 'Finding a numbered seat',
      realWorldSteps: [
        {
          title: 'Check a middle row',
          detail: 'Compare the seat number at the middle of the sorted range with your ticket.',
        },
        {
          title: 'Choose a half',
          detail: 'Use the number order to rule out every seat on one side.',
        },
        {
          title: 'Repeat',
          detail: 'Each comparison halves the remaining search, even in a very large seating list.',
        },
      ],
    },
  },
  trees: {
    simpleExplanation:
      'A tree branches from a starting point. Visit each branch in a consistent order to find or update values.',
    realWorldExample:
      'A family tree starts with one person, then branches into children and grandchildren. To find the depth of the tree, count how many people are on the longest path from the first ancestor to a leaf. For example, a path with a grandparent, parent, and child has depth three. A tree algorithm follows each branch and combines the results from the left and right sides to find that longest path.',
    learningGuide: {
      scenario:
        'Imagine an organization chart: one leader branches into teams, and each team can branch into smaller teams. Every item has one parent, except the root.',
      intuition:
        'Start at the root and apply the same question to each child. A traversal determines whether you visit a node before, between, or after its subtrees.',
      aha: 'A tree problem often becomes “solve it for each child, then combine the child results” (recursion) or “visit nodes in a chosen order” (traversal).',
      traceIntro:
        'Find the maximum depth of this tree: root 3, with children 9 and 20; node 20 has children 15 and 7.',
      traceSteps: [
        { title: 'Visit the root', detail: 'Node 3 is depth 1.' },
        {
          title: 'Check both branches',
          detail: 'Node 9 ends at depth 2; node 20 continues to children 15 and 7 at depth 3.',
        },
        {
          title: 'Combine results',
          detail: 'The deeper branch has depth 3, so the tree’s maximum depth is 3.',
        },
      ],
      realWorldTitle: 'Finding a file in nested folders',
      realWorldSteps: [
        {
          title: 'Start at the root folder',
          detail:
            'Each folder can contain files and more folders, just like a tree node has children.',
        },
        {
          title: 'Explore child folders',
          detail:
            'Use depth-first search to inspect one branch fully, or breadth-first search to inspect by level.',
        },
        {
          title: 'Report the path',
          detail: 'Keep each parent path so a found file can be traced back to the root.',
        },
      ],
    },
  },
  graphs: {
    simpleExplanation:
      'A graph shows things and the connections between them. Follow connections to find paths or groups.',
    realWorldExample:
      'A map is a graph: places are points and roads are connections between them. To deliver a message from one place to every other place, start at the sender and follow the available roads, keeping track of the total travel time. If two routes reach the same place, keep the quicker one. This is the basic idea behind shortest-path algorithms, and the same model can represent flights, computer networks, or friendships.',
    learningGuide: {
      scenario:
        'Think of a city map. Places are vertices and roads are edges; a road may have a travel cost, a direction, or no weight at all.',
      intuition:
        'To explore connections, keep track of which places you have visited. Use a queue for level-by-level exploration or a stack/recursion to follow one path deeply.',
      aha: 'Unlike a tree, a graph can contain cycles and multiple routes. Mark visited vertices so you do not revisit them forever.',
      traceIntro:
        'Use breadth-first search from A in this graph: A connects to B and C; B connects to D; C connects to E.',
      traceSteps: [
        { title: 'Start at A', detail: 'Mark A visited and add it to the queue.' },
        {
          title: 'Visit neighbors',
          detail: 'Remove A; discover B and C and add them to the queue.',
        },
        {
          title: 'Continue by distance',
          detail: 'Visit B and C next, then discover D and E. Order: A, B, C, D, E.',
        },
      ],
      realWorldTitle: 'Planning a route through connected stations',
      realWorldSteps: [
        {
          title: 'Model the network',
          detail: 'Represent each station as a vertex and each direct connection as an edge.',
        },
        {
          title: 'Explore reachable stops',
          detail: 'Use breadth-first search when every connection has equal cost.',
        },
        {
          title: 'Include travel time',
          detail:
            'For weighted routes, use a shortest-path algorithm and keep the best known time per station.',
        },
      ],
    },
  },
  backtracking: {
    simpleExplanation:
      'Try one choice, continue from it, and undo it when it cannot lead to a solution.',
    realWorldExample:
      'Think about solving a maze. Choose one turn and keep walking while that path is still possible. If it ends at a wall, return to the last junction, undo that choice, and try the next turn. A backtracking algorithm does the same thing with candidate answers: it makes a choice, explores the result, and removes that choice before trying another. This lets it explore possibilities without keeping failed choices in the final answer.',
    learningGuide: {
      scenario:
        'Imagine reaching a maze junction with several possible turns. Try one route; if it reaches a dead end, return to the junction and try another.',
      intuition:
        'Build a candidate one decision at a time. Explore the next decision recursively, then undo the last choice so a sibling option can be tested.',
      aha: 'Backtracking is systematic trial and error: make a choice, reject it early if it breaks a rule, and restore the state before trying another.',
      traceIntro: 'Generate every subset of [1, 2]:',
      traceSteps: [
        {
          title: 'Choose for 1',
          detail: 'First leave 1 out, then explore both choices for 2: {} and {2}.',
        },
        { title: 'Backtrack', detail: 'Return to the first decision and undo “leave 1 out.”' },
        {
          title: 'Choose 1',
          detail: 'Include 1, then explore 2: {1} and {1, 2}. All four subsets are generated.',
        },
      ],
      realWorldTitle: 'Solving a maze with dead ends',
      realWorldSteps: [
        {
          title: 'Choose a valid turn',
          detail: 'Add the turn to the current path and move to the next junction.',
        },
        {
          title: 'Check constraints',
          detail:
            'If the route hits a wall or repeats a forbidden cell, stop exploring that branch.',
        },
        {
          title: 'Undo and retry',
          detail: 'Remove the failed turn from the path and take the next available route.',
        },
      ],
    },
  },
  'dynamic-programming': {
    simpleExplanation:
      'Break a big problem into smaller questions, save their answers, and reuse them instead of solving them again.',
    realWorldExample:
      'Imagine climbing stairs where you can take one or two steps at a time. To reach step five, your last move must have come from step four or step three. If you already know the number of ways to reach those two steps, add those answers to get the number for step five. Save each result as you go, so you never recount the same routes. Dynamic programming uses this same reuse of smaller answers to solve larger problems efficiently.',
    learningGuide: {
      scenario:
        'You can climb a staircase by taking either one step or two steps at a time. Many different routes reach the same step along the way.',
      intuition:
        'To count routes to step n, look at the last move: it came from step n - 1 or n - 2. Add the saved route counts for those smaller steps.',
      aha: 'Write down the state, the recurrence that builds it, and the base cases. Save each answer so overlapping subproblems are solved once.',
      traceIntro: 'Count ways to reach step 5 when each move is one or two steps:',
      traceSteps: [
        {
          title: 'Base cases',
          detail: 'There is 1 way to reach step 0 and 1 way to reach step 1.',
        },
        {
          title: 'Build upward',
          detail: 'ways[2] = 2, ways[3] = 3, and ways[4] = 5 by adding the previous two counts.',
        },
        { title: 'Reach step 5', detail: 'ways[5] = ways[4] + ways[3] = 5 + 3 = 8 routes.' },
      ],
      realWorldTitle: 'Counting routes up a staircase',
      realWorldSteps: [
        {
          title: 'Define a smaller question',
          detail: 'Let ways[i] be the number of routes that reach step i.',
        },
        {
          title: 'Reuse prior results',
          detail:
            'The final move comes from i - 1 or i - 2, so ways[i] = ways[i - 1] + ways[i - 2].',
        },
        {
          title: 'Avoid recounting',
          detail:
            'Store each answer as you move upward instead of expanding the same routes repeatedly.',
        },
      ],
    },
  },
};

const pythonExampleRuns: Record<string, [string, string, string]> = {
  arrays: [
    'two_sum([2, 7, 11, 15], 9)',
    'print(max_sub_array([-2, 1, -3, 4, -1, 2, 1, -5, 4]))',
    'print(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]))',
  ],
  strings: [
    'print(is_palindrome("A man, a plan, a canal: Panama"))',
    'print(length_of_longest_substring("abcabcbb"))',
    'print(min_window("ADOBECODEBANC", "ABC"))',
  ],
  hashing: [
    'print(contains_duplicate([1, 2, 3, 1]))',
    'print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))',
    'print(subarray_sum([1, 1, 1], 2))',
  ],
  'two-pointers': [
    'values = [0, 0, 1, 1, 2, 2, 3]\ncount = remove_duplicates(values)\nprint(values[:count])',
    'print(three_sum([-1, 0, 1, 2, -1, -4]))',
    'print(max_area([1, 8, 6, 2, 5, 4, 8, 3, 7]))',
  ],
  'sliding-window': [
    'print(find_max_average([1, 12, -5, -6, 50, 3], 4))',
    'print(character_replacement("AABABBA", 1))',
    'print(max_sliding_window([1, 3, -1, -3, 5, 3, 6, 7], 3))',
  ],
  'linked-lists': [
    'first = ListNode(1, ListNode(2, ListNode(3)))\nreversed_head = reverse_list(first)\nvalues = []\nwhile reversed_head:\n    values.append(reversed_head.val)\n    reversed_head = reversed_head.next\nprint(values)',
    'head = ListNode(1, ListNode(2, ListNode(3, ListNode(4))))\nhead = remove_nth_from_end(head, 2)\nvalues = []\nwhile head:\n    values.append(head.val)\n    head = head.next\nprint(values)',
    'head = ListNode(1, ListNode(2, ListNode(3, ListNode(4, ListNode(5)))))\nhead = reverse_k_group(head, 2)\nvalues = []\nwhile head:\n    values.append(head.val)\n    head = head.next\nprint(values)',
  ],
  'stacks-queues': [
    'print(is_valid("{[()]}"))',
    'print(daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73]))',
    'print(largest_rectangle_area([2, 1, 5, 6, 2, 3]))',
  ],
  'binary-search': [
    'print(search([-1, 0, 3, 5, 9, 12], 9))',
    'print(search_rotated([4, 5, 6, 7, 0, 1, 2], 0))',
    'print(min_eating_speed([3, 6, 7, 11], 8))',
  ],
  trees: [
    'root = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))\nprint(max_depth(root))',
    'root = TreeNode(2, TreeNode(1), TreeNode(3))\nprint(is_valid_bst(root))',
    'root = TreeNode(3, TreeNode(5, TreeNode(6), TreeNode(2)), TreeNode(1))\nprint(lowest_common_ancestor(root, root.left, root.left.right).val)',
  ],
  graphs: [
    'print(flood_fill([[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2))',
    'print(num_islands([list("110"), list("100"), list("001")]))',
    'print(network_delay_time([[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2))',
  ],
  backtracking: [
    'print(subsets([1, 2, 3]))',
    'print(combination_sum([2, 3, 6, 7], 7))',
    'print(solve_n_queens(4))',
  ],
  'dynamic-programming': [
    'print(climb_stairs(5))',
    'print(coin_change([1, 2, 5], 11))',
    'print(longest_common_subsequence("abcde", "ace"))',
  ],
};

function removeJavaLineComments(code: string): string {
  return code
    .split('\n')
    .map((line) => line.replace(/\s*\/\/.*$/, '').trimEnd())
    .join('\n');
}

export const TOPICS: Topic[] = topicSeeds.map(({ seeds, ...topic }) => {
  const workedExamples = TOPIC_WORKED_EXAMPLES[topic.id] || [];
  const primaryExample = workedExamples[0];
  const guide = topicGuides[topic.id];
  const sampleRuns = pythonExampleRuns[topic.id];
  if (!guide) throw new Error(`Missing simple explanation for ${topic.id}`);
  if (!guide.learningGuide.traceSteps.length || !guide.learningGuide.realWorldSteps.length) {
    throw new Error(`Incomplete learning guide for ${topic.id}`);
  }
  if (!sampleRuns || sampleRuns.length !== workedExamples.length) {
    throw new Error(`Missing Python example runs for ${topic.id}`);
  }

  const examples = workedExamples.map((example, index) => ({
    ...example,
    cppCode: addCodeLineExplanations(example.cppCode, 'cpp'),
    tsCode: addCodeLineExplanations(example.tsCode, 'ts'),
    pythonCode: `${
      topic.id === 'linked-lists' && index > 0
        ? 'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\n'
        : topic.id === 'trees' && index > 0
          ? 'class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\n'
          : ''
    }${example.pythonCode}\n\n${sampleRuns[index]}`,
    javaCode:
      JAVA_WORKED_EXAMPLES[topic.id as keyof typeof JAVA_WORKED_EXAMPLES]?.[example.difficulty] &&
      removeJavaLineComments(
        JAVA_WORKED_EXAMPLES[topic.id as keyof typeof JAVA_WORKED_EXAMPLES][example.difficulty],
      ),
  }));

  return {
    ...topic,
    ...guide,
    exampleTitle: primaryExample?.title ?? topicExamples[topic.id]?.exampleTitle,
    exampleExplanation: primaryExample?.explanation ?? topicExamples[topic.id]?.exampleExplanation,
    exampleCode: primaryExample?.cppCode ?? topicExamples[topic.id]?.exampleCode,
    examples,
    problems: seeds.map(([title, approach, complexity], index) => ({
      id: `${topic.id}-${index + 1}`,
      title,
      approach,
      explanation: [
        `Goal: find the required result for ${title}.`,
        `Pattern: ${topic.pattern}`,
        `Method: ${approach}`,
        'After each input step, keep the tracked state accurate so the next decision can be made without repeating earlier work.',
        `Check a small example and boundary cases. Expected complexity: ${complexity}.`,
      ].join(' '),
      explanationSteps: [
        {
          title: 'Understand the goal',
          detail: `For ${title}, identify the exact value, index, group, or decision the answer must provide.`,
        },
        {
          title: 'Choose the pattern',
          detail: topic.pattern,
        },
        {
          title: 'Process the input',
          detail: approach,
        },
        {
          title: 'Check correctness and edge cases',
          detail: `Trace a small input by hand. Check empty or smallest inputs, duplicates when relevant, and cases with no valid answer. The expected cost is ${complexity}.`,
        },
      ],
      complexity,
      code: getProblemCode(topic.id, index),
      difficulty:
        title === 'Largest Element' || index < 5 ? 'Easy' : index < 12 ? 'Medium' : 'Hard',
    })),
  };
});
