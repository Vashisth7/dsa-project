import { ConceptPreset } from '../core/services/cue-engine';

/**
 * Declarative English-only cue timelines for Topic Visual Concepts.
 * Topics without a preset automatically keep their existing <dsa-topic-concept-visual />.
 */
export const CONCEPT_PRESETS: Record<string, ConceptPreset> = {
  arrays: {
    id: 'arrays',
    title: 'Find Max in [7, 2, 9, -3]',
    duration: 13.0,
    data: {
      array: [7, 2, 9, -3],
      pointers: { i: 0, max: 0 },
      vars: { max: 7, i: 0 },
      bars: true,
    },
    cues: [
      {
        t: 0.0,
        end: 2.8,
        action: 'highlight',
        target: 0,
        color: 'blue',
        label: 'Start with max = 7',
        pointers: { i: 0, max: 0 },
        vars: { max: 7, i: 0 },
        narration:
          'We begin at the very first element, index 0, which holds 7. Without seeing anything else yet, 7 is our best guess for the maximum.',
      },
      {
        t: 2.8,
        end: 5.5,
        action: 'compare',
        targets: [0, 1],
        dimNonActive: true,
        arrow: { from: 0, to: 1, label: '2 < 7' },
        equation: 'arr[1]=2 < max=7',
        label: '2 is smaller — keep max at 7',
        pointers: { i: 1, max: 0 },
        vars: { max: 7, i: 1 },
        narration:
          'Next, we look at index 1 and see 2. Since 2 is smaller than our current maximum of 7, we leave max untouched.',
      },
      {
        t: 5.5,
        end: 8.5,
        action: 'compare',
        targets: [0, 2],
        dimNonActive: true,
        arrow: { from: 0, to: 2, label: '9 > 7' },
        equation: 'arr[2]=9 > max=7',
        label: 'New maximum found: 9',
        pointers: { i: 2, max: 2 },
        vars: { max: 9, i: 2 },
        narration:
          'Now we reach index 2 and find 9. Because 9 beats 7, we immediately update our maximum to 9.',
      },
      {
        t: 8.5,
        end: 10.8,
        action: 'pulse',
        target: 3,
        color: 'amber',
        equation: 'arr[3]=-3 < max=9',
        label: '-3 is smaller — keep max at 9',
        pointers: { i: 3, max: 2 },
        vars: { max: 9, i: 3 },
        narration:
          'The last element at index 3 is minus 3, which is clearly below 9, so our maximum stays right where it is.',
      },
      {
        t: 10.8,
        end: 13.0,
        action: 'showFinal',
        target: 2,
        color: 'green',
        label: 'Max = 9',
        pointers: { max: 2 },
        vars: { max: '9 ✓', i: 'done' },
        reveal: 'One linear scan: O(n) time, O(1) extra space',
        narration:
          'And that is it. After scanning each element just once, the largest value is 9 at index 2.',
      },
    ],
  },

  strings: {
    id: 'strings',
    title: 'Palindrome Check: "radar"',
    duration: 12.0,
    data: {
      array: ['r', 'a', 'd', 'a', 'r'],
      pointers: { lo: 0, hi: 4 },
      vars: { lo: 0, hi: 4, match: '—' },
      bars: false,
    },
    cues: [
      {
        t: 0.0,
        end: 3.0,
        action: 'compare',
        targets: [0, 4],
        dimNonActive: true,
        arrow: { from: 0, to: 4, label: 'r == r' },
        equation: "s[0]='r' == s[4]='r'",
        label: 'Outer pair matches',
        pointers: { lo: 0, hi: 4 },
        vars: { lo: 0, hi: 4, match: 'yes' },
        narration:
          'To check if radar reads the same backwards, compare the first and last letters. Both are r, so we are off to a good start.',
      },
      {
        t: 3.0,
        end: 6.2,
        action: 'compare',
        targets: [1, 3],
        dimNonActive: true,
        arrow: { from: 1, to: 3, label: 'a == a' },
        equation: "s[1]='a' == s[3]='a'",
        label: 'Inner pair matches',
        pointers: { lo: 1, hi: 3 },
        vars: { lo: 1, hi: 3, match: 'yes' },
        narration:
          'Move both pointers one step closer toward the middle. Index 1 and index 3 both hold a, another exact match.',
      },
      {
        t: 6.2,
        end: 9.2,
        action: 'highlight',
        target: 2,
        color: 'blue',
        label: "Pointers meet at 'd'",
        pointers: { lo: 2, hi: 2 },
        vars: { lo: 2, hi: 2, match: 'center' },
        narration:
          'Both pointers now land on the single middle letter d, which always matches itself, so we can stop checking.',
      },
      {
        t: 9.2,
        end: 12.0,
        action: 'showFinal',
        target: 2,
        color: 'green',
        label: 'Palindrome = true',
        pointers: { lo: 2, hi: 2 },
        vars: { lo: 2, hi: 2, match: 'true ✓' },
        reveal: 'Every mirror pair matched in O(n) time, O(1) space',
        narration:
          'Confirmed! Radar is a palindrome because every pair mirrored cleanly from both ends.',
      },
    ],
  },

  searching: {
    id: 'searching',
    title: 'Binary Search: Find 23',
    duration: 12.2,
    data: {
      array: [3, 8, 12, 17, 23, 31],
      pointers: { lo: 0, mid: 2, hi: 5 },
      vars: { lo: 0, mid: 2, hi: 5 },
      bars: true,
    },
    cues: [
      {
        t: 0.0,
        end: 3.2,
        action: 'highlight',
        target: 2,
        color: 'blue',
        equation: 'arr[2]=12 < 23',
        label: 'Check middle value 12',
        pointers: { lo: 0, mid: 2, hi: 5 },
        vars: { lo: 0, mid: 2, hi: 5 },
        narration:
          'We want to find 23 inside a sorted array. Looking at the middle index 2 gives 12, which is smaller than 23.',
      },
      {
        t: 3.2,
        end: 6.4,
        action: 'compare',
        targets: [3, 5],
        dimNonActive: true,
        arrow: { from: 3, to: 5, label: 'right half' },
        equation: 'lo = mid + 1 = 3',
        label: 'Eliminate left half',
        pointers: { lo: 3, mid: 4, hi: 5 },
        vars: { lo: 3, mid: 4, hi: 5 },
        narration:
          'Because the array is sorted, nothing on the left can be 23. We slide lo to index 3 and cut the search space in half.',
      },
      {
        t: 6.4,
        end: 9.4,
        action: 'highlight',
        target: 4,
        color: 'blue',
        equation: 'arr[4]=23 == 23',
        label: 'Middle matches target 23',
        pointers: { lo: 3, mid: 4, hi: 5 },
        vars: { lo: 3, mid: 4, hi: 5 },
        narration:
          'Our new middle index is 4, and it holds exactly 23. We found our target in only two steps.',
      },
      {
        t: 9.4,
        end: 12.2,
        action: 'showFinal',
        target: 4,
        color: 'green',
        label: 'Found at index 4',
        pointers: { mid: 4 },
        vars: { lo: 3, mid: 4, hi: 5 },
        reveal: 'Halved the range each check → O(log n)',
        narration:
          'Binary search finishes at index 4. Cutting the problem in half every turn gives logarithmic O of log n speed.',
      },
    ],
  },

  sorting: {
    id: 'sorting',
    title: 'In-Place Swap: [5, 1, 4, 2]',
    duration: 12.0,
    data: {
      array: [5, 1, 4, 2],
      pointers: { i: 0, j: 1 },
      vars: { swaps: 0, status: 'unsorted' },
      bars: true,
    },
    cues: [
      {
        t: 0.0,
        end: 3.0,
        action: 'compare',
        targets: [0, 1],
        dimNonActive: true,
        arrow: { from: 0, to: 1, label: '5 > 1' },
        equation: 'arr[0]=5 > arr[1]=1',
        label: 'Out of order — swap needed',
        pointers: { i: 0, j: 1 },
        vars: { swaps: 0, status: 'compare' },
        narration:
          'Look at the first two numbers: 5 sits before 1, which breaks ascending order. They need to trade places.',
      },
      {
        t: 3.0,
        end: 6.0,
        action: 'swap',
        targets: [0, 1],
        arrow: { from: 0, to: 1, label: 'swap(0, 1)' },
        label: 'Swapped 5 and 1',
        pointers: { i: 0, j: 1 },
        vars: { swaps: 1, status: 'swapping' },
        narration:
          'Swapping index 0 and index 1 puts 1 neatly at the front of the array.',
      },
      {
        t: 6.0,
        end: 9.0,
        action: 'swap',
        targets: [1, 3],
        arrow: { from: 1, to: 3, label: 'swap(1, 3)' },
        label: 'Swapped 5 and 2',
        pointers: { i: 1, j: 3 },
        vars: { swaps: 2, status: 'swapping' },
        narration:
          'Next, trading 5 with 2 moves 2 toward the front and places 5 securely at the end.',
      },
      {
        t: 9.0,
        end: 12.0,
        action: 'showFinal',
        targets: [0, 1, 2, 3],
        color: 'green',
        label: 'Sorted: [1, 2, 4, 5]',
        pointers: { i: 0, j: 3 },
        vars: { swaps: 2, status: 'sorted ✓' },
        reveal: 'Array ordered in place using just two swaps',
        narration:
          'Every element is now in ascending order: 1, 2, 4, and 5.',
      },
    ],
  },

  'two-pointers': {
    id: 'two-pointers',
    title: 'Two Pointers: Pair Sum = 9',
    duration: 12.0,
    data: {
      array: [1, 3, 4, 6, 8],
      pointers: { lo: 0, hi: 4 },
      vars: { target: 9, sum: '—' },
      bars: true,
    },
    cues: [
      {
        t: 0.0,
        end: 3.0,
        action: 'compare',
        targets: [0, 4],
        dimNonActive: true,
        arrow: { from: 0, to: 4, label: '1 + 8 = 9' },
        equation: 'arr[0]+arr[4] = 9',
        label: 'Check both outer ends',
        pointers: { lo: 0, hi: 4 },
        vars: { target: 9, sum: 9 },
        narration:
          'With a sorted array, start one pointer on the smallest number and another on the largest number.',
      },
      {
        t: 3.0,
        end: 6.0,
        action: 'compare',
        targets: [1, 4],
        dimNonActive: true,
        arrow: { from: 1, to: 4, label: '3 + 8 = 11' },
        equation: '3 + 8 = 11 > 9 → hi--',
        label: 'Too big — move right pointer in',
        pointers: { lo: 1, hi: 4 },
        vars: { target: 9, sum: 11 },
        narration:
          'Whenever the sum overshoots our target of 9, moving the right pointer inward always lowers the sum.',
      },
      {
        t: 6.0,
        end: 9.0,
        action: 'compare',
        targets: [1, 3],
        dimNonActive: true,
        arrow: { from: 1, to: 3, label: '3 + 6 = 9' },
        equation: 'arr[1]+arr[3] = 9 ✓',
        label: 'Exact pair found!',
        pointers: { lo: 1, hi: 3 },
        vars: { target: 9, sum: '9 ✓' },
        narration:
          'At indices 1 and 3, 3 plus 6 equals exactly 9. We found a valid pair without checking every combination.',
      },
      {
        t: 9.0,
        end: 12.0,
        action: 'showFinal',
        targets: [1, 3],
        color: 'green',
        label: 'Pair = [1, 3]',
        pointers: { lo: 1, hi: 3 },
        vars: { target: 9, sum: '9 ✓' },
        reveal: 'Linear scan O(n) time, O(1) extra space',
        narration:
          'Return indices 1 and 3. Two converging pointers turn a slow nested loop into a clean single pass.',
      },
    ],
  },

  'sliding-window': {
    id: 'sliding-window',
    title: 'Sliding Window (k = 3)',
    duration: 12.0,
    data: {
      array: [2, 1, 5, 1, 3, 2],
      pointers: { lo: 0, hi: 2 },
      vars: { k: 3, sum: 8, best: 8 },
      bars: true,
    },
    cues: [
      {
        t: 0.0,
        end: 3.2,
        action: 'compare',
        targets: [0, 2],
        arrow: { from: 0, to: 2, label: 'sum = 8' },
        equation: '2 + 1 + 5 = 8',
        label: 'Initial window sum is 8',
        pointers: { lo: 0, hi: 2 },
        vars: { k: 3, sum: 8, best: 8 },
        narration:
          'First, add up the opening window of three numbers: 2, 1, and 5 give us a sum of 8.',
      },
      {
        t: 3.2,
        end: 6.4,
        action: 'compare',
        targets: [1, 3],
        arrow: { from: 1, to: 3, label: '-2 + 1 = 7' },
        equation: '8 - 2 + 1 = 7',
        label: 'Slide right one step',
        pointers: { lo: 1, hi: 3 },
        vars: { k: 3, sum: 7, best: 8 },
        narration:
          'Instead of re-adding everything, simply subtract the outgoing 2 and add the incoming 1. The new sum is 7.',
      },
      {
        t: 6.4,
        end: 9.4,
        action: 'compare',
        targets: [2, 4],
        arrow: { from: 2, to: 4, label: '-1 + 3 = 9' },
        equation: '7 - 1 + 3 = 9',
        label: 'New best window sum: 9',
        pointers: { lo: 2, hi: 4 },
        vars: { k: 3, sum: 9, best: 9 },
        narration:
          'Slide one more slot to drop 1 and welcome 3. Our sum climbs to 9, becoming our new best.',
      },
      {
        t: 9.4,
        end: 12.0,
        action: 'showFinal',
        targets: [2, 3, 4],
        color: 'green',
        label: 'Best sum = 9',
        pointers: { lo: 2, hi: 4 },
        vars: { k: 3, sum: 9, best: '9 ✓' },
        reveal: 'Subarray [5, 1, 3] → O(n) without re-summing',
        narration:
          'The highest three-element window is 5, 1, and 3, giving a maximum sum of 9 in linear time.',
      },
    ],
  },

  'prefix-sum': {
    id: 'prefix-sum',
    title: 'Prefix Sum Build',
    duration: 12.0,
    data: {
      array: [2, 4, 1, 3],
      pointers: { i: 0 },
      vars: { run: 2, prefix: '[2]' },
      bars: true,
    },
    cues: [
      {
        t: 0.0,
        end: 3.0,
        action: 'highlight',
        target: 0,
        color: 'blue',
        equation: 'run = 0 + 2 = 2',
        label: 'First running sum is 2',
        pointers: { i: 0 },
        vars: { run: 2, prefix: '[2]' },
        narration:
          'Start a running total at index 0. With only the first value included, our prefix sum is 2.',
      },
      {
        t: 3.0,
        end: 6.0,
        action: 'highlight',
        target: 1,
        color: 'blue',
        arrow: { from: 0, to: 1, label: '+4 → 6' },
        equation: '2 + 4 = 6',
        label: 'Add arr[1] to running sum',
        pointers: { i: 1 },
        vars: { run: 6, prefix: '[2, 6]' },
        narration:
          'Now add index 1, which is 4, onto our running total of 2 to store 6.',
      },
      {
        t: 6.0,
        end: 9.0,
        action: 'highlight',
        target: 2,
        color: 'blue',
        arrow: { from: 1, to: 2, label: '+1 → 7' },
        equation: '6 + 1 = 7',
        label: 'Add arr[2] to running sum',
        pointers: { i: 2 },
        vars: { run: 7, prefix: '[2, 6, 7]' },
        narration:
          'Add index 2, value 1, to bring our cumulative total up to 7.',
      },
      {
        t: 9.0,
        end: 12.0,
        action: 'showFinal',
        target: 3,
        color: 'green',
        arrow: { from: 2, to: 3, label: '+3 → 10' },
        equation: '7 + 3 = 10',
        label: 'prefix = [2, 6, 7, 10]',
        pointers: { i: 3 },
        vars: { run: '10 ✓', prefix: '[2,6,7,10]' },
        reveal: 'Every range sum query now runs in O(1)',
        narration:
          'Our prefix array is complete. With these totals saved, any subarray sum query takes constant O of 1 time.',
      },
    ],
  },

  recursion: {
    id: 'recursion',
    title: 'Recursion Stack: factorial(3)',
    duration: 12.0,
    data: { array: ['f(3)', 'f(2)', 'f(1)'], pointers: { top: 0 }, vars: { result: '—' }, bars: false },
    cues: [
      { t: 0.0, end: 3.0, action: 'highlight', target: 0, color: 'amber', equation: 'f(3) = 3 × f(2)', label: 'Push f(3) onto stack', pointers: { top: 0 }, vars: { result: 'wait' }, narration: 'Call factorial of 3. It pauses on the stack waiting for factorial of 2.' },
      { t: 3.0, end: 6.0, action: 'highlight', target: 1, color: 'amber', equation: 'f(2) = 2 × f(1)', label: 'Push f(2) onto stack', pointers: { top: 1 }, vars: { result: 'wait' }, narration: 'Factorial of 2 also pauses, waiting for factorial of 1.' },
      { t: 6.0, end: 9.0, action: 'highlight', target: 2, color: 'green', equation: 'f(1) = 1 (base case)', label: 'Base case stops recursion', pointers: { top: 2 }, vars: { result: 1 }, narration: 'Factorial of 1 hits the base case and immediately returns 1.' },
      { t: 9.0, end: 12.0, action: 'showFinal', target: 0, color: 'green', equation: '2×1=2 → 3×2=6', label: 'Unwind returns 6', pointers: { top: 0 }, vars: { result: '6 ✓' }, narration: 'As the stack unwinds, 2 times 1 is 2, and 3 times 2 gives 6.' },
    ],
  },

  hashing: {
    id: 'hashing',
    title: 'Two Sum Map: [2, 7, 11], target=9',
    duration: 12.0,
    data: { array: [2, 7, 11], pointers: { i: 0 }, vars: { target: 9, seen: '{}' }, bars: false },
    cues: [
      { t: 0.0, end: 3.2, action: 'highlight', target: 0, color: 'amber', equation: 'need = 9 − 2 = 7 (miss)', label: 'Save 2 → 0 in map', pointers: { i: 0 }, vars: { target: 9, seen: '{2:0}' }, narration: 'At index 0, value is 2 so we need 7. Not found yet, so save 2 pointing to index 0.' },
      { t: 3.2, end: 6.6, action: 'compare', targets: [0, 1], dimNonActive: true, equation: 'need = 9 − 7 = 2 (HIT!)', label: 'Found 2 at index 0!', pointers: { i: 1 }, vars: { target: 9, seen: '{2:0}' }, narration: 'At index 1, value is 7 so we need 2. Checking the map finds 2 instantly at index 0!' },
      { t: 6.6, end: 9.5, action: 'highlight', target: 2, color: 'amber', equation: '11 not needed', label: 'Stop early — pair found', pointers: { i: 1 }, vars: { target: 9, seen: 'HIT' }, narration: 'We never even need to inspect 11 because our answer pair is already complete.' },
      { t: 9.5, end: 12.0, action: 'showFinal', targets: [0, 1], color: 'green', equation: 'return [0, 1]', label: 'O(n) time · O(n) space', pointers: { i: 1 }, vars: { target: 9, seen: '[0,1] ✓' }, narration: 'Return indices 0 and 1 in one single linear pass.' },
    ],
  },

  'bit-manipulation': {
    id: 'bit-manipulation',
    title: 'XOR Single Number: [4, 1, 2, 1, 2]',
    duration: 12.0,
    data: { array: [4, 1, 2, 1, 2], pointers: { i: 0 }, vars: { xor: 0 }, bars: false },
    cues: [
      { t: 0.0, end: 3.0, action: 'highlight', target: 0, color: 'amber', equation: '0 ^ 4 = 4', label: 'Start xor = 4', pointers: { i: 0 }, vars: { xor: 4 }, narration: 'Start with xor equal to 0 and apply the first element 4.' },
      { t: 3.0, end: 6.0, action: 'compare', targets: [1, 3], dimNonActive: true, equation: '1 ^ 1 = 0', label: 'Pair of 1s cancels to 0', pointers: { i: 3 }, vars: { xor: '4' }, narration: 'Both ones cancel each other out because any number XOR itself equals zero.' },
      { t: 6.0, end: 9.0, action: 'compare', targets: [2, 4], dimNonActive: true, equation: '2 ^ 2 = 0', label: 'Pair of 2s cancels to 0', pointers: { i: 4 }, vars: { xor: '4' }, narration: 'Both twos cancel out to zero as well, leaving only the unique number.' },
      { t: 9.0, end: 12.0, action: 'showFinal', target: 0, color: 'green', equation: '4 ^ 0 = 4', label: 'Unique = 4', pointers: { i: 0 }, vars: { xor: '4 ✓' }, narration: 'Only 4 remains! Solved in O of n time and O of 1 extra space.' },
    ],
  },

  'math-basics': {
    id: 'math-basics',
    title: 'Euclid GCD: (48, 18)',
    duration: 12.0,
    data: { array: [48, 18, 12, 6, 0], pointers: { a: 0, b: 1 }, vars: { gcd: '—' }, bars: false },
    cues: [
      { t: 0.0, end: 3.0, action: 'compare', targets: [0, 1], dimNonActive: true, equation: '48 % 18 = 12', label: 'Replace (48, 18) → (18, 12)', pointers: { a: 0, b: 1 }, vars: { gcd: '12' }, narration: 'Compute 48 modulo 18, which leaves a remainder of 12.' },
      { t: 3.0, end: 6.0, action: 'compare', targets: [1, 2], dimNonActive: true, equation: '18 % 12 = 6', label: 'Replace (18, 12) → (12, 6)', pointers: { a: 1, b: 2 }, vars: { gcd: '6' }, narration: 'Next compute 18 modulo 12, leaving a remainder of 6.' },
      { t: 6.0, end: 9.0, action: 'compare', targets: [2, 3], dimNonActive: true, equation: '12 % 6 = 0', label: 'Remainder hits 0!', pointers: { a: 2, b: 3 }, vars: { gcd: '6' }, narration: 'Now 12 modulo 6 equals zero, so the chain stops right here.' },
      { t: 9.0, end: 12.0, action: 'showFinal', target: 3, color: 'green', equation: 'gcd(48, 18) = 6', label: 'GCD = 6', pointers: { a: 3 }, vars: { gcd: '6 ✓' }, narration: 'The previous non-zero divisor 6 is the greatest common divisor!' },
    ],
  },

  matrix: {
    id: 'matrix',
    title: 'Spiral Order Walk (3×3 Grid)',
    duration: 12.0,
    data: { array: [1, 2, 3, 6, 9, 8, 7, 4, 5], pointers: { i: 0 }, vars: { wall: 'top' }, bars: false },
    cues: [
      { t: 0.0, end: 3.0, action: 'compare', targets: [0, 1, 2], dimNonActive: true, equation: 'top row: 1, 2, 3', label: 'Sweep top boundary', pointers: { i: 2 }, vars: { wall: 'top' }, narration: 'Walk across the top row first: 1, 2, 3, then push the top wall down.' },
      { t: 3.0, end: 6.0, action: 'compare', targets: [3, 4], dimNonActive: true, equation: 'right col: 6, 9', label: 'Sweep right boundary', pointers: { i: 4 }, vars: { wall: 'right' }, narration: 'Walk down the right column: 6 and 9, then pull the right wall inward.' },
      { t: 6.0, end: 9.0, action: 'compare', targets: [5, 6, 7], dimNonActive: true, equation: 'bottom & left: 8, 7, 4', label: 'Sweep bottom & left', pointers: { i: 7 }, vars: { wall: 'left' }, narration: 'Walk back across the bottom row 8 and 7, then climb up index 4.' },
      { t: 9.0, end: 12.0, action: 'showFinal', target: 8, color: 'green', equation: 'center = 5', label: 'Spiral complete', pointers: { i: 8 }, vars: { wall: 'done ✓' }, narration: 'Finish right at the center cell 5. Every cell visited exactly once!' },
    ],
  },

  'linked-list': {
    id: 'linked-list',
    title: 'Reverse Linked List: 1 → 2 → 3',
    duration: 12.0,
    data: { array: ['null', 1, 2, 3], pointers: { prev: 0, curr: 1 }, vars: { next: 2 }, bars: false },
    cues: [
      { t: 0.0, end: 3.0, action: 'compare', targets: [0, 1], dimNonActive: true, equation: 'save next=2 · 1 → null', label: 'Reverse node 1 link', pointers: { prev: 0, curr: 1 }, vars: { next: 2 }, narration: 'First save next as node 2 so we never lose the tail, then point node 1 back to null.' },
      { t: 3.0, end: 6.0, action: 'compare', targets: [1, 2], dimNonActive: true, equation: 'save next=3 · 2 → 1', label: 'Reverse node 2 link', pointers: { prev: 1, curr: 2 }, vars: { next: 3 }, narration: 'Advance both pointers. Save node 3, then point node 2 back to node 1.' },
      { t: 6.0, end: 9.0, action: 'compare', targets: [2, 3], dimNonActive: true, equation: 'save null · 3 → 2', label: 'Reverse node 3 link', pointers: { prev: 2, curr: 3 }, vars: { next: 'null' }, narration: 'Save null, then point node 3 back to node 2. Rewiring is complete.' },
      { t: 9.0, end: 12.0, action: 'showFinal', target: 3, color: 'green', equation: '3 → 2 → 1 → null', label: 'New head = 3', pointers: { prev: 3 }, vars: { next: 'done ✓' }, narration: 'Return prev, which sits on the new head node 3. Done in O of 1 space!' },
    ],
  },

  'stack-queue': {
    id: 'stack-queue',
    title: 'Stack Bracket Match: "{[()]}"',
    duration: 12.0,
    data: { array: ['{', '[', '(', ')', ']', '}'], pointers: { i: 0 }, vars: { stack: 'empty' }, bars: false },
    cues: [
      { t: 0.0, end: 3.2, action: 'compare', targets: [0, 1, 2], dimNonActive: true, equation: 'push {, [, (', label: 'Push openers onto stack', pointers: { i: 2 }, vars: { stack: '{[(' }, narration: 'Push each opening bracket onto the stack so the newest one waits right on top.' },
      { t: 3.2, end: 6.2, action: 'compare', targets: [2, 3], dimNonActive: true, equation: ') pops ( ✓', label: 'Innermost pair matches', pointers: { i: 3 }, vars: { stack: '{[' }, narration: 'Closing parenthesis arrives and pops its matching open parenthesis off the top.' },
      { t: 6.2, end: 9.2, action: 'compare', targets: [1, 4], dimNonActive: true, equation: '] pops [ ✓ · } pops { ✓', label: 'Remaining pairs pop', pointers: { i: 5 }, vars: { stack: 'empty' }, narration: 'Square bracket pops square bracket, then curly brace pops curly brace.' },
      { t: 9.2, end: 12.0, action: 'showFinal', targets: [0, 5], color: 'green', equation: 'stack empty → valid ✓', label: 'Valid brackets!', pointers: { i: 5 }, vars: { stack: '0 ✓' }, narration: 'The stack is completely empty at the end, confirming valid nested brackets.' },
    ],
  },

  trees: {
    id: 'trees',
    title: 'Tree Inorder (Left → Root → Right)',
    duration: 12.0,
    data: { array: [4, 2, 5, 1, 3], pointers: { i: 0 }, vars: { order: 'inorder' }, bars: false },
    cues: [
      { t: 0.0, end: 3.0, action: 'compare', targets: [0, 1, 2], dimNonActive: true, equation: 'left subtree: 4, 2, 5', label: 'Visit left subtree first', pointers: { i: 1 }, vars: { order: 'L' }, narration: 'Inorder traversal dives all the way left first, producing 4, 2, and 5.' },
      { t: 3.0, end: 6.0, action: 'highlight', target: 3, color: 'amber', equation: 'visit root: 1', label: 'Visit root node 1', pointers: { i: 3 }, vars: { order: 'Root' }, narration: 'Once the entire left subtree finishes, visit the root node 1.' },
      { t: 6.0, end: 9.0, action: 'highlight', target: 4, color: 'amber', equation: 'right subtree: 3', label: 'Visit right child 3', pointers: { i: 4 }, vars: { order: 'R' }, narration: 'Finally traverse the right child node 3 to finish the tree walk.' },
      { t: 9.0, end: 12.0, action: 'showFinal', targets: [0, 1, 2, 3, 4], color: 'green', equation: '[4, 2, 5, 1, 3]', label: 'O(n) traversal done', pointers: { i: 4 }, vars: { order: 'done ✓' }, narration: 'On a binary search tree, this exact inorder visit produces perfectly sorted output!' },
    ],
  },

  graphs: {
    id: 'graphs',
    title: 'Graph BFS Layers: A → D',
    duration: 12.0,
    data: { array: ['A', 'B', 'C', 'D'], pointers: { q: 0 }, vars: { layer: 0 }, bars: false },
    cues: [
      { t: 0.0, end: 3.0, action: 'highlight', target: 0, color: 'amber', equation: 'layer 0: [A]', label: 'Start & mark A visited', pointers: { q: 0 }, vars: { layer: 0 }, narration: 'Push start node A into the queue and mark it visited immediately at distance 0.' },
      { t: 3.0, end: 6.0, action: 'compare', targets: [1, 2], dimNonActive: true, equation: 'layer 1: [B, C]', label: 'Discover distance-1 neighbors', pointers: { q: 1 }, vars: { layer: 1 }, narration: 'Enqueue neighbors B and C, marking both visited right away to avoid duplicates.' },
      { t: 6.0, end: 9.0, action: 'highlight', target: 3, color: 'amber', equation: 'layer 2: [D] (dist=2)', label: 'Reach target D', pointers: { q: 3 }, vars: { layer: 2 }, narration: 'Next layer discovers node D at distance 2 — guaranteed shortest unweighted path!' },
      { t: 9.0, end: 12.0, action: 'showFinal', target: 3, color: 'green', equation: 'shortest = 2 edges', label: 'O(V + E) BFS complete', pointers: { q: 3 }, vars: { layer: '2 ✓' }, narration: 'BFS ends cleanly with shortest path distance 2 in O of V plus E time.' },
    ],
  },

  dp: {
    id: 'dp',
    title: 'DP Tabulation: Fibonacci (0..5)',
    duration: 12.0,
    data: { array: [0, 1, 1, 2, 3, 5], pointers: { i: 0 }, vars: { dp: 'base' }, bars: false },
    cues: [
      { t: 0.0, end: 3.0, action: 'compare', targets: [0, 1], dimNonActive: true, equation: 'dp[0]=0, dp[1]=1', label: 'Fill base cases first', pointers: { i: 1 }, vars: { dp: '0, 1' }, narration: 'Start the table with our two known base cases: dp 0 is 0 and dp 1 is 1.' },
      { t: 3.0, end: 6.0, action: 'compare', targets: [2, 3], dimNonActive: true, equation: 'dp[2]=1 · dp[3]=2', label: 'Reuse previous two cells', pointers: { i: 3 }, vars: { dp: '1, 2' }, narration: 'Each slot adds the two cells right before it, avoiding repeated recursive calls.' },
      { t: 6.0, end: 9.0, action: 'highlight', target: 4, color: 'amber', equation: 'dp[4] = 1 + 2 = 3', label: 'Compute dp[4] = 3', pointers: { i: 4 }, vars: { dp: 3 }, narration: 'Add dp 2 and dp 3 to store 3 at index 4.' },
      { t: 9.0, end: 12.0, action: 'showFinal', target: 5, color: 'green', equation: 'dp[5] = 2 + 3 = 5', label: 'O(n) instead of O(2ⁿ)', pointers: { i: 5 }, vars: { dp: '5 ✓' }, narration: 'Finally dp 5 equals 5! Dynamic programming shrinks exponential time down to linear O of n.' },
    ],
  },

  greedy: {
    id: 'greedy',
    title: 'Greedy Activity Selection',
    duration: 12.0,
    data: { array: ['1-3', '2-5', '3-6', '5-7'], pointers: { i: 0 }, vars: { count: 0 }, bars: false },
    cues: [
      { t: 0.0, end: 3.0, action: 'highlight', target: 0, color: 'green', equation: 'pick 1–3 (end = 3)', label: 'Pick earliest finish time', pointers: { i: 0 }, vars: { count: 1 }, narration: 'Sort by finish time and pick 1 to 3 first because it frees the room earliest.' },
      { t: 3.0, end: 6.0, action: 'compare', targets: [0, 1], dimNonActive: true, equation: '2 < 3 (overlap → skip)', label: 'Skip overlapping 2–5', pointers: { i: 1 }, vars: { count: 1 }, narration: 'Meeting 2 to 5 starts before 3, so it overlaps and must be skipped.' },
      { t: 6.0, end: 9.0, action: 'highlight', target: 2, color: 'green', equation: '3 >= 3 (pick 3–6!)', label: 'Pick compatible 3–6', pointers: { i: 2 }, vars: { count: 2 }, narration: 'Meeting 3 to 6 starts right when the first finishes, so lock it in!' },
      { t: 9.0, end: 12.0, action: 'showFinal', targets: [0, 2], color: 'green', equation: 'skip 5–7 · max = 2', label: 'Best = 2 activities', pointers: { i: 3 }, vars: { count: '2 ✓' }, narration: 'Meeting 5 to 7 overlaps with 6, giving a maximum of 2 non-overlapping activities.' },
    ],
  },

  heap: {
    id: 'heap',
    title: 'Min-Heap Top: [1, 5, 6, 8]',
    duration: 12.0,
    data: { array: [8, 5, 1, 6], pointers: { top: 0 }, vars: { min: 8 }, bars: false },
    cues: [
      { t: 0.0, end: 3.0, action: 'highlight', target: 0, color: 'amber', equation: 'push 8 → top = 8', label: 'First push sits on top', pointers: { top: 0 }, vars: { min: 8 }, narration: 'Push 8 into the min-heap. With one item, 8 sits right at the root.' },
      { t: 3.0, end: 6.0, action: 'swap', targets: [0, 1], equation: 'push 5 → bubbles up', label: '5 < 8 so 5 becomes top', pointers: { top: 0 }, vars: { min: 5 }, narration: 'Push 5. Because 5 is smaller than 8, it bubbles up to become the new minimum!' },
      { t: 6.0, end: 9.0, action: 'swap', targets: [0, 2], equation: 'push 1 → bubbles up', label: '1 < 5 so 1 becomes top', pointers: { top: 0 }, vars: { min: 1 }, narration: 'Push 1. It bubbles right past 5 straight to the top in logarithmic O of log n time.' },
      { t: 9.0, end: 12.0, action: 'showFinal', target: 0, color: 'green', equation: 'peek() = 1 in O(1)', label: 'Min-Heap ready', pointers: { top: 0 }, vars: { min: '1 ✓' }, narration: 'Now peeking the smallest element always returns 1 in constant O of 1 time!' },
    ],
  },
};

/**
 * Per-question cue-driven visual timelines for Question Visual Animation.
 * Keyed by PracticeQuestion.id (e.g. 'srch-5' = Find the peak element in an array).
 */
export const QUESTION_CUE_PRESETS: Record<string, ConceptPreset> = {
  'srch-5': {
    id: 'peak-element',
    title: 'Find Peak Element in [1, 2, 1, 3, 5, 6, 4]',
    duration: 42.0,
    approach:
      'Treat the array like a mountain range where both outer ends drop to −∞. Even though it is unsorted, checking the slope at mid always points you uphill toward a guaranteed peak in O(log n) time.',
    whyItWorks:
      'Going uphill (arr[mid] < arr[mid+1]) guarantees a peak on the right (either before a drop or at the end). Going downhill (arr[mid] > arr[mid+1]) guarantees a peak on the left — or at mid itself, which is why we keep mid using hi = mid.',
    edgeCases: [
      'Single element [5] → returns index 0 immediately (lo == hi).',
      'Strictly increasing [1, 2, 3] → last index is a peak.',
      'Strictly decreasing [3, 2, 1] → first index is a peak.',
      'Multiple peaks exist → any valid peak index is accepted.',
    ],
    data: {
      array: [1, 2, 1, 3, 5, 6, 4],
      pointers: { lo: 0, hi: 6 },
      vars: { lo: 0, mid: '—', hi: 6 },
      bars: true,
    },
    cues: [
      {
        t: 0.0,
        end: 5.5,
        action: 'highlight',
        target: 5,
        color: 'amber',
        label: 'Intuition: Imagine a mountain range',
        equation: '−∞  [1, 2, 1, 3, 5, 6, 4]  −∞',
        pointers: { lo: 0, hi: 6 },
        vars: { lo: 0, mid: '—', hi: 6 },
        codeLines: { cpp: [4], java: [1], python: [0] },
        codeWhat: 'Define a binary search function that returns a peak index.',
        codeHow:
          'Scanning every index takes O(n). Treating both edges as −∞ guarantees a peak exists, so we can follow the uphill slope to cut the array in half each step.',
        narration:
          'First, picture these numbers as heights on a mountain trail, with negative infinity beyond both edges. Brute force checks every element in O of n time. Instead, we can use a smarter uphill rule to find a peak in O of log n — even though this array is not sorted.',
      },
      {
        t: 5.5,
        end: 10.5,
        action: 'highlight',
        target: 3,
        color: 'blue',
        label: 'Setup: lo = 0, hi = 6, mid = 3',
        equation: 'mid = 0 + (6 − 0) / 2 = 3',
        pointers: { lo: 0, mid: 3, hi: 6 },
        vars: { lo: 0, mid: 3, hi: 6 },
        codeLines: { cpp: [5, 7], java: [2, 4], python: [1, 3] },
        codeWhat: 'Initialize search bounds [0..6] and pick the middle index 3.',
        codeHow:
          'Using low + (high - low) / 2 computes the exact same midpoint as (low + high) / 2 while safely preventing integer overflow on huge arrays.',
        narration:
          'We place lo at index 0 and hi at index 6, then calculate mid using lo plus hi minus lo divided by 2. That avoids integer overflow and lands right at index 3, where the height is 3.',
      },
      {
        t: 10.5,
        end: 16.5,
        action: 'compare',
        targets: [3, 4],
        dimNonActive: true,
        arrow: { from: 3, to: 4, label: '3 < 5 ↑' },
        equation: 'arr[3]=3 < arr[4]=5 (rising slope)',
        label: 'Iter 1: Compare mid with mid + 1',
        pointers: { lo: 0, mid: 3, hi: 6 },
        vars: { lo: 0, mid: 3, hi: 6 },
        codeLines: { cpp: [8], java: [5], python: [4] },
        codeWhat: 'Check whether the slope rises from arr[mid] to arr[mid + 1].',
        codeHow:
          'Here 3 is less than 5. If you keep walking right uphill, you must either hit a drop (creating a peak before it) or reach the right edge (which beats −∞). Either way, a peak is guaranteed on the right.',
        narration:
          'Now compare index 3 with its right neighbor at index 4. Since 3 is smaller than 5, the trail is climbing uphill to the right. That guarantees a peak must exist somewhere on the right side.',
      },
      {
        t: 16.5,
        end: 21.5,
        action: 'highlight',
        target: 4,
        color: 'blue',
        arrow: { from: 3, to: 4, label: 'lo = mid + 1' },
        equation: 'lo = 3 + 1 = 4  →  window [4..6]',
        label: 'Slide lo = mid + 1 = 4',
        pointers: { lo: 4, hi: 6 },
        vars: { lo: 4, mid: '—', hi: 6 },
        codeLines: { cpp: [8], java: [5], python: [5] },
        codeWhat: 'Move lo forward past mid to index 4.',
        codeHow:
          'We safely use mid + 1 because arr[3] = 3 already lost to its neighbor 5 — so index 3 can never be a peak. Indices 0 through 3 are gone in one move.',
        narration:
          'Because 3 is already beaten by its neighbor 5, index 3 can never be a peak. That is why it is safe to discard the entire left side and jump lo forward to mid plus 1, index 4.',
      },
      {
        t: 21.5,
        end: 26.8,
        action: 'compare',
        targets: [5, 6],
        dimNonActive: true,
        arrow: { from: 5, to: 6, label: '6 > 4 ↓' },
        equation: 'arr[5]=6 > arr[6]=4 (falling slope)',
        label: 'Iter 2: mid = 5, compare with 6',
        pointers: { lo: 4, mid: 5, hi: 6 },
        vars: { lo: 4, mid: 5, hi: 6 },
        codeLines: { cpp: [7, 8], java: [4, 5], python: [3, 4] },
        codeWhat: 'Recompute mid = 5 and check arr[5] against arr[6].',
        codeHow:
          'Now arr[5] = 6 is greater than arr[6] = 4, so the slope falls to the right. The if condition is false, sending us into the else branch.',
        narration:
          'In our second iteration, the new middle between 4 and 6 is index 5. Comparing 6 with its right neighbor 4 shows the trail dropping downward, so we take the else branch.',
      },
      {
        t: 26.8,
        end: 32.2,
        action: 'highlight',
        target: 5,
        color: 'amber',
        arrow: { from: 6, to: 5, label: 'hi = mid (keep 5!)' },
        equation: 'hi = mid = 5  (NOT mid − 1!)',
        label: 'Key Trap: Why hi = mid, not mid − 1',
        pointers: { lo: 4, hi: 5 },
        vars: { lo: 4, mid: 5, hi: 5 },
        codeLines: { cpp: [9], java: [6], python: [7] },
        codeWhat: 'Pull hi inward to mid (index 5) while keeping index 5 inside the window.',
        codeHow:
          'This is the #1 interview trap! If we wrote high = mid - 1, we would throw away index 5 — the actual peak (6). Keeping high = mid ensures we never skip a peak.',
        narration:
          'Watch this crucial detail that interviewers love to ask. We set hi equal to mid, not mid minus 1. Why? Because index 5 itself holds 6 and could be our peak — subtracting 1 would throw away the exact answer!',
      },
      {
        t: 32.2,
        end: 37.0,
        action: 'compare',
        targets: [4, 5],
        dimNonActive: true,
        arrow: { from: 4, to: 5, label: '5 < 6 ↑' },
        equation: 'arr[4]=5 < arr[5]=6 → lo = 5',
        label: 'Iter 3: Final check converges lo & hi',
        pointers: { lo: 4, mid: 4, hi: 5 },
        vars: { lo: 4, mid: 4, hi: 5 },
        codeLines: { cpp: [6, 8], java: [3, 5], python: [2, 5] },
        codeWhat: 'Check mid = 4 in [4..5]: 5 < 6, so set lo = mid + 1 = 5.',
        codeHow:
          'Notice the loop runs while (low < high) — NOT <= — because when low == high only one candidate remains, and checking mid + 1 when low == high could go out of bounds or loop forever.',
        narration:
          'On the final check inside window 4 to 5, mid is 4. Since 5 is smaller than 6, lo moves forward to index 5. Now lo and hi meet at the exact same index, so the while lo less than hi loop cleanly stops.',
      },
      {
        t: 37.0,
        end: 42.0,
        action: 'showFinal',
        target: 5,
        color: 'green',
        equation: 'lo == hi == 5  →  Peak = 6',
        label: 'Peak = 6',
        pointers: { lo: 5, hi: 5 },
        vars: { lo: 5, mid: 5, hi: 5 },
        codeLines: { cpp: [11], java: [8], python: [8] },
        codeWhat: 'Return index 5 (value 6) as the guaranteed peak.',
        codeHow:
          'Index 5 holds 6, strictly greater than both neighbors (5 on the left, 4 on the right). Total checks: just 3 — O(log n) time and O(1) extra space.',
        reveal: 'Peak found at index 5 (value 6) in 3 checks · O(log n) time, O(1) space',
        narration:
          'Return low, which is index 5 with value 6 — taller than both 5 on its left and 4 on its right. Even on a million elements, this exact loop takes only about 20 steps!',
      },
    ],
  },
};

export function getConceptPreset(topicId: string): ConceptPreset | null {
  return CONCEPT_PRESETS[topicId] ?? null;
}

export function getQuestionCuePreset(questionId: string): ConceptPreset | null {
  return QUESTION_CUE_PRESETS[questionId] ?? null;
}
