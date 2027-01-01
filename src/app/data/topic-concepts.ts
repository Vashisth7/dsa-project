export type ConceptVisualType =
  | 'arrays'
  | 'strings'
  | 'recursion'
  | 'searching'
  | 'sorting'
  | 'hashing'
  | 'two-pointers'
  | 'sliding-window'
  | 'prefix-sum'
  | 'bit-manipulation'
  | 'math-basics'
  | 'matrix'
  | 'linked-list'
  | 'stack-queue'
  | 'trees'
  | 'graphs'
  | 'dp'
  | 'greedy'
  | 'heap';

export interface ConceptBullet {
  lead: string;
  text: string;
}

export interface ConceptExample {
  input: string;
  steps: string;
  output: string;
  stepsHinglish: string;
}

export interface TopicConcept {
  topicId: string;
  visualType: ConceptVisualType;
  headline: string;
  animLabel: string;
  pills: string[];
  bulletsEn: ConceptBullet[];
  bulletsHinglish: ConceptBullet[];
  example: ConceptExample;
  takeawayEn: string;
  takeawayHinglish: string;
  voiceEn: string;
  voiceHinglish: string;
}

function enOnly(raw: Omit<TopicConcept, 'bulletsHinglish' | 'takeawayHinglish' | 'voiceHinglish' | 'example'> & {
  example: { input: string; steps: string; output: string };
}): TopicConcept {
  return {
    ...raw,
    bulletsHinglish: raw.bulletsEn,
    takeawayHinglish: raw.takeawayEn,
    voiceHinglish: raw.voiceEn,
    example: { ...raw.example, stepsHinglish: raw.example.steps },
  };
}

export const TOPIC_CONCEPTS: Record<string, TopicConcept> = {
  arrays: enOnly({
    topicId: 'arrays',
    visualType: 'arrays',
    headline: 'Arrays — Contiguous Indexed Memory',
    animLabel: 'Example: Find Max in [7, 2, 9, -3]',
    pills: ['O(1) random read', 'O(n) middle shift', 'Indices 0..n−1'],
    bulletsEn: [
      { lead: 'Contiguous memory:', text: 'Elements sit directly next to each other in memory like numbered lockers. Because every slot has the same width, jumping to arr[i] computes one formula (base + i × size) in constant O(1) time.' },
      { lead: 'Cost of shifting:', text: 'Appending at the end is usually O(1) amortized, but inserting or deleting in the middle forces every following element to shift one slot — costing O(n) time.' },
      { lead: 'Single-pass state pattern:', text: 'Most array problems avoid nested O(n²) loops by walking left to right once and tracking only a tiny summary such as maxVal, minVal, or a running sum.' },
      { lead: 'Common interview trap:', text: 'Always guard against empty arrays, negative-only values (initialize max to arr[0], never 0!), and off-by-one errors at index n − 1.' },
    ],
    example: {
      input: 'arr = [7, 2, 9, -3]',
      steps: 'Start max = arr[0] = 7 → check 2 (2 < 7, keep 7) → check 9 (9 > 7, update max = 9) → check -3 (-3 < 9, keep 9) → loop ends',
      output: 'max = 9 (O(n) time, O(1) space)',
    },
    takeawayEn: 'Index access is instant O(1); initialize trackers from the first element and solve in one clean scan.',
    voiceEn: 'Think of an array like a neat row of numbered lockers sitting right beside each other. Because every locker has the exact same size, jumping directly to any index takes just one calculation, which is instant O of 1 time. The tradeoff is insertion and deletion in the middle: squeezing a new item in forces all neighbors to shift over, costing O of n time. Let us trace finding the maximum in 7, 2, 9, and minus 3. Always initialize max to the first element, 7 — never zero, because an array can contain only negative numbers. Next, 2 is smaller than 7, so keep 7. Then 9 beats 7, so update max to 9. Finally, minus 3 is smaller than 9, so leave max unchanged and return 9.',
  }),

  strings: enOnly({
    topicId: 'strings',
    visualType: 'strings',
    headline: 'Strings — Indexed Character Sequences',
    animLabel: 'Example: Palindrome Check "radar"',
    pills: ['0-based indexing', 'Immutability trap', '2-pointer & freq map'],
    bulletsEn: [
      { lead: 'Indexed letters:', text: 'A string stores characters in order from index 0 to n − 1, letting you read s[i] directly just like an array.' },
      { lead: 'Immutability in Java & Python:', text: 'Concatenating inside a loop copies the entire string each time (O(n²)). Always build modified strings with StringBuilder (Java) or a list + join() (Python).' },
      { lead: 'Two classic patterns:', text: 'Use opposite-end two pointers for palindromes and reversals, or a 26-slot frequency array / hash map for anagrams and character counts.' },
      { lead: 'Common interview trap:', text: 'Ask whether uppercase/lowercase, spaces, punctuation, or Unicode characters should be ignored before writing code.' },
    ],
    example: {
      input: 's = "radar"',
      steps: "Start L=0 ('r'), R=4 ('r') → match ✓ → L=1 ('a'), R=3 ('a') → match ✓ → pointers meet at L=2, R=2 ('d') → stop",
      output: 'true (O(n) time, O(1) space)',
    },
    takeawayEn: 'Strings are immutable character arrays — compare from both ends or count frequencies, and avoid repeated concatenation in loops.',
    voiceEn: 'A string is simply an ordered sequence of characters indexed from zero to n minus 1, so reading any letter is instant O of 1. The biggest rule to remember is immutability: in Java and Python, you cannot edit a string in place. Adding characters with plus inside a loop quietly rebuilds the whole string each time, turning linear work into O of n squared. Use StringBuilder in Java or a list with join in Python. To check if radar is a palindrome, put a left pointer on index 0 and a right pointer on index 4. Both hold r, so move inward. Index 1 and index 3 both hold a, another match. Once the pointers meet at the middle letter d, every mirror pair matched, so return true.',
  }),

  recursion: enOnly({
    topicId: 'recursion',
    visualType: 'recursion',
    headline: 'Recursion — Break Down & Unwind the Call Stack',
    animLabel: 'Example: factorial(3) = 6',
    pills: ['Base case stops', 'LIFO call stack', 'Combine on unwind'],
    bulletsEn: [
      { lead: 'Every recursion needs two parts:', text: 'A base case that answers the smallest input immediately, and a recursive step that strictly shrinks the input toward that base case.' },
      { lead: 'How the call stack works:', text: 'Each function call pauses right at the recursive line and waits on a stack frame (holding its local variables) until the smaller call returns.' },
      { lead: 'Answers build on the way back up:', text: 'Nothing finishes until the base case returns. Then each paused frame receives its child result, combines it, and pops off the stack.' },
      { lead: 'Common interview trap:', text: 'Missing or unreachable base cases cause infinite recursion and Stack Overflow. Always verify memory cost is O(depth) for the call stack.' },
    ],
    example: {
      input: 'factorial(3)',
      steps: 'Push f(3)=3×f(2) → push f(2)=2×f(1) → base f(1)=1 returns 1 → unwind f(2)=2×1=2 → unwind f(3)=3×2=6',
      output: '6 (O(n) time, O(n) call stack space)',
    },
    takeawayEn: 'Write the base case first, trust the smaller call to return the right answer, and focus only on combining it at the current step.',
    voiceEn: 'Recursion solves a big problem by asking the exact same function to solve a slightly smaller version of it. Every valid recursion needs two pieces: a base case that stops immediately, and a recursive step that moves closer to that base case. Let us trace factorial of 3. First, f of 3 pauses on the call stack waiting for f of 2. Next, f of 2 pauses waiting for f of 1. When f of 1 hits the base case, it immediately returns 1. Now the magic happens as the stack unwinds: f of 2 multiplies 2 times 1 and returns 2, and f of 3 multiplies 3 times 2 to give 6. Always remember the hidden space cost — each waiting call occupies stack memory.',
  }),

  searching: enOnly({
    topicId: 'searching',
    visualType: 'searching',
    headline: 'Binary Search — Cut the Search Space in Half',
    animLabel: 'Example: Find 23 in [2, 5, 8, 12, 16, 23, 38]',
    pills: ['Sorted / monotonic', 'Overflow-safe mid', 'O(log n) speed'],
    bulletsEn: [
      { lead: 'Strict precondition:', text: 'Binary search works whenever data is sorted OR any condition flips monotonically from false to true (or uphill/downhill slopes like Peak Element).' },
      { lead: 'Overflow-safe midpoint:', text: 'Always write mid = low + (high − low) / 2 instead of (low + high) / 2 so large 32-bit indices never overflow.' },
      { lead: 'Exponential speedup:', text: 'Eliminating half the remaining range on every check lets you search 1,000,000 sorted elements in at most 20 comparisons.' },
      { lead: 'Common interview trap:', text: 'Know when to write low <= high (exact match, discard mid with mid ± 1) versus low < high (boundary/peak search, keep mid with high = mid).' },
    ],
    example: {
      input: 'nums = [2, 5, 8, 12, 16, 23, 38], target = 23',
      steps: 'low=0, high=6 → mid=3 (nums[3]=12 < 23) → discard 0..3, low=4 → mid=5 (nums[5]=23 == 23) ✓',
      output: 'index 5 (found in just 2 checks!)',
    },
    takeawayEn: 'Ask one question per step: which half can I prove cannot hold the answer? Discard it safely and repeat.',
    voiceEn: 'Binary search is one of the highest-leverage tools in interviews because throwing away half of the remaining items each turn reduces one million items down to just twenty checks. Its only rule is that you need a sorted array or a monotonic true-false condition so you can safely eliminate one half. Always compute mid as low plus high minus low divided by 2 to avoid integer overflow. Searching for 23 in 2, 5, 8, 12, 16, 23, and 38 starts with mid at index 3, holding 12. Since 12 is smaller than 23, everything on the left is too small, so jump low to index 4. The very next mid is index 5, holding 23 — found in just two checks! Watch your boundary rule carefully: use mid minus 1 when mid is ruled out, and keep high equal to mid when mid itself could still be the answer.',
  }),

  sorting: enOnly({
    topicId: 'sorting',
    visualType: 'sorting',
    headline: 'Sorting — Create Order to Unlock Faster Algorithms',
    animLabel: 'Example: Merge Sort [5, 1, 4, 2]',
    pills: ['O(n²) basics', 'O(n log n) Merge/Quick', 'Stability matters'],
    bulletsEn: [
      { lead: 'Why sorting unlocks problems:', text: 'Once sorted, duplicates sit side by side, min/max sit at both ends, and two pointers or binary search work immediately.' },
      { lead: 'Key algorithm tradeoffs:', text: 'Insertion/Selection/Bubble are O(n²) and best only for tiny arrays. Merge Sort is guaranteed O(n log n) and stable (O(n) extra space). Quick Sort is avg O(n log n) in-place, though worst-case O(n²).' },
      { lead: 'What stability means:', text: 'A stable sort preserves the original relative order of equal keys — essential when sorting records by multiple columns.' },
      { lead: 'Common interview trap:', text: 'Never forget that sorting modifies input order and costs O(n log n) — ask whether original indices must be preserved before calling sort().' },
    ],
    example: {
      input: 'arr = [5, 1, 4, 2]',
      steps: 'Split into [5, 1] and [4, 2] → split to singles → merge [1, 5] and [2, 4] → pick smaller front each step: 1, 2, 4, 5',
      output: '[1, 2, 4, 5] (O(n log n) time, O(n) space)',
    },
    takeawayEn: 'Pick Merge Sort for guaranteed speed and stability, Quick Sort for in-place speed, and remember sorting changes original indices.',
    voiceEn: 'Sorting is often the hidden first step that makes a hard problem effortless, because ordered data places duplicates next to each other and immediately unlocks two pointers and binary search. Simple algorithms like bubble, selection, and insertion sort take O of n squared time, which gets slow quickly. For interviews, know the two divide-and-conquer giants: Merge Sort guarantees O of n log n time and keeps equal elements in their original order, called stability, at the cost of O of n extra memory. Quick Sort runs in place with great cache speed on average, though bad pivots can hit O of n squared. Tracing Merge Sort on 5, 1, 4, 2 splits the array into 5, 1 and 4, 2, sorts each half into 1, 5 and 2, 4, and merges the smaller front item each step to produce 1, 2, 4, 5.',
  }),

  hashing: enOnly({
    topicId: 'hashing',
    visualType: 'hashing',
    headline: 'Hashing — Trade Memory for Instant O(1) Lookup',
    animLabel: 'Example: Two Sum [2, 7, 11], target = 9',
    pills: ['Key → Value map', 'O(1) avg lookup', 'Check before insert'],
    bulletsEn: [
      { lead: 'Instant lookup notebook:', text: 'A hash function turns any key into a bucket index, letting Hash Maps and Hash Sets insert, check, and count in average O(1) time.' },
      { lead: 'Check BEFORE inserting:', text: 'In pair problems like Two Sum, always check whether target − num already exists before saving num, so an element never pairs with itself.' },
      { lead: 'Classic hashing patterns:', text: 'Use a Set for duplicate detection or consecutive streaks; use a Map for frequency counts, grouping keys (anagrams), and prefix-sum lookup.' },
      { lead: 'Common interview trap:', text: 'Always state the tradeoff honestly: average O(1) lookup uses O(n) extra space, and extreme hash collisions can degrade a single bucket to O(n).' },
    ],
    example: {
      input: 'nums = [2, 7, 11], target = 9',
      steps: 'i=0: val=2, need=7 (not in map) → store 2→0 | i=1: val=7, need=2 (HIT at index 0!) → return [0, 1]',
      output: '[0, 1] (O(n) time, O(n) space)',
    },
    takeawayEn: 'When a brute-force loop asks "have I seen this before?", a Hash Map or Set turns O(n²) into O(n).',
    voiceEn: 'Whenever your brute force solution repeats a search asking, have I already seen this value, hashing is almost always the upgrade. A hash map converts any key into a bucket address so lookups and inserts take constant O of 1 time on average. The tradeoff is O of n extra memory. Let us walk through Two Sum on 2, 7, 11 with target 9. At index 0, the value is 2, so we need 7. Is 7 in our map? No — so save 2 pointing to index 0. At index 1, the value is 7, so we need 2. Checking the map first finds 2 sitting at index 0! Return 0 and 1 immediately. Always check before inserting so you never accidentally pair a number with itself.',
  }),

  'two-pointers': enOnly({
    topicId: 'two-pointers',
    visualType: 'two-pointers',
    headline: 'Two Pointers — Coordinated In-Place Scanning',
    animLabel: 'Example: Reverse "hello" → "olleh"',
    pills: ['Opposite or slow/fast', 'O(1) extra space', 'Single O(n) pass'],
    bulletsEn: [
      { lead: 'Two major flavors:', text: 'Opposite-end pointers (L=0, R=n−1) work for reversing, palindromes, and sorted pair sums. Slow/fast pointers (same direction) work for removing duplicates, moving zeroes, and linked-list cycles.' },
      { lead: 'Clear movement rule:', text: 'At every iteration, you must be able to prove why advancing L, retreating R, or advancing both cannot miss the valid answer.' },
      { lead: 'Why interviewers love it:', text: 'Replaces extra copy arrays and nested loops with one linear O(n) scan in constant O(1) extra space.' },
      { lead: 'Common interview trap:', text: 'Watch loop bounds closely: use L < R when swapping elements (never swap middle with itself) and verify sorting preconditions first.' },
    ],
    example: {
      input: 's = "hello"',
      steps: "L=0 ('h'), R=4 ('o') → swap → 'oellh' | L=1 ('e'), R=3 ('l') → swap → 'olleh' | L=2 == R=2 → stop",
      output: '"olleh" (2 swaps, O(1) space)',
    },
    takeawayEn: 'When symmetry or sorted order tells you which pointer to move, two pointers solve it in O(n) time and O(1) space.',
    voiceEn: 'Two pointers replaces clumsy nested loops and extra arrays with two indices moving cleanly across the data together. It comes in two flavors: opposite-end pointers start at zero and n minus 1 for palindromes, reversing, and sorted pair sums; slow and fast pointers start on the same side for in-place filtering or cycle detection. Watch reversing hello: left starts on h and right starts on o. Swap them to get oellh, then step both inward. Swap e and l to get olleh. Because left and right meet at index 2, stop — the middle letter never needs swapping. Every element is touched at most once, keeping time O of n and extra space strictly O of 1.',
  }),

  'sliding-window': enOnly({
    topicId: 'sliding-window',
    visualType: 'sliding-window',
    headline: 'Sliding Window — Reuse Overlapping Subarrays',
    animLabel: 'Example: Max Sum k=3 in [2, 1, 5, 1, 3]',
    pills: ['Contiguous only', 'Fixed or variable', 'Add right · drop left'],
    bulletsEn: [
      { lead: 'Contiguous ranges only:', text: 'Reach for Sliding Window whenever a prompt asks for the longest, shortest, or best contiguous subarray or substring.' },
      { lead: 'Reuse overlapping work:', text: 'Instead of re-summing k elements every step (O(n×k)), slide one slot by adding the new right element and subtracting the outgoing left element.' },
      { lead: 'Variable window template:', text: 'Expand right in a loop to include elements. While the window breaks your constraint (duplicate char or sum > target), shrink from left.' },
      { lead: 'Common interview trap:', text: 'Standard sum-shrinking windows fail if negative numbers exist — switching to Prefix Sum + Hash Map solves negative arrays safely.' },
    ],
    example: {
      input: 'arr = [2, 1, 5, 1, 3], k = 3',
      steps: 'Window [2,1,5] sum=8 → slide right: 8 − 2 + 1 = 7 → slide right: 7 − 1 + 3 = 9 (best!)',
      output: 'max sum = 9 (O(n) time, O(1) space)',
    },
    takeawayEn: 'Each item enters the window once and leaves once — turning O(n×k) or O(n²) into strictly O(n).',
    voiceEn: 'Whenever an interview problem asks about the best contiguous subarray or substring, think Sliding Window. The core insight is refusing to redo overlapping work. Suppose you want the maximum sum of three adjacent numbers in 2, 1, 5, 1, and 3. The first window, 2, 1, 5, sums to 8. To move one step right, do not add all three numbers again — simply drop the outgoing 2 and add the incoming 1, getting 7. Slide once more by dropping 1 and adding 3 to get 9, our best answer. Every element enters once and leaves once, guaranteeing linear O of n time. Just remember the classic trap: shrinking on sum breaks when negative numbers appear, where prefix sums take over.',
  }),

  'prefix-sum': enOnly({
    topicId: 'prefix-sum',
    visualType: 'prefix-sum',
    headline: 'Prefix Sum — Instant O(1) Range Queries',
    animLabel: 'Example: sum(1..3) on [2, 3, 1, 4]',
    pills: ['P[i] = sum(0..i)', 'P[R] − P[L−1]', 'Handles negatives'],
    bulletsEn: [
      { lead: 'Precompute running totals:', text: 'Build prefix[i] = prefix[i − 1] + nums[i] once in O(n) time. Each slot stores the sum from index 0 through i.' },
      { lead: 'Subtraction unlocks O(1) queries:', text: 'To sum any range [L..R], subtract everything before L: prefix[R] − (L > 0 ? prefix[L − 1] : 0).' },
      { lead: 'Handles negative numbers cleanly:', text: 'Pairing Prefix Sum with a Hash Map (storing count/index of prior prefix sums) solves "subarrays summing to k" even with negative values.' },
      { lead: 'Common interview trap:', text: 'Remember to seed the Hash Map with { 0: 1 } (or index −1) so subarrays starting right at index 0 are counted correctly.' },
    ],
    example: {
      input: 'nums = [2, 3, 1, 4], query L=1..R=3',
      steps: 'prefix = [2, 5, 6, 10] → range(1..3) = P[3] − P[0] = 10 − 2 = 8 (verify: 3 + 1 + 4 = 8)',
      output: '8 (O(1) query after O(n) build)',
    },
    takeawayEn: 'Precompute once in O(n), then turn repeated range loops into a single O(1) subtraction.',
    voiceEn: 'Prefix sum is a simple idea with huge payoff: build a running total once, then answer any range sum in a single subtraction. On 2, 3, 1, and 4, our prefix sums are 2, 5, 6, and 10. Now if someone asks for the sum from index 1 through index 3, just take prefix 3 minus prefix 0: 10 minus 2 equals 8, matching 3 plus 1 plus 4. Even better, pairing prefix sums with a hash map lets you count subarrays that equal any target k even when negative numbers break sliding window. Always seed the map with zero before the loop so subarrays starting at index 0 count too.',
  }),

  'bit-manipulation': enOnly({
    topicId: 'bit-manipulation',
    visualType: 'bit-manipulation',
    headline: 'Bit Manipulation — Fast Binary Level Operations',
    animLabel: 'Example: Unique Element in [4, 1, 2, 1, 2]',
    pills: ['x ^ x = 0', 'n & 1 checks odd', 'n & (n−1) clears bit'],
    bulletsEn: [
      { lead: 'Direct binary control:', text: 'Integers are stored as bits (0s and 1s). AND (&), OR (|), XOR (^), and shifts (<<, >>) operate on all bits in a single constant-time CPU instruction.' },
      { lead: 'XOR cancellation law:', text: 'Since x ^ x = 0, x ^ 0 = x, and XOR is commutative, every duplicate pair cancels out to zero leaving only the lone element.' },
      { lead: 'Three must-know tricks:', text: '(n & 1) checks odd vs even; (n & (n − 1)) clears the lowest 1-bit (count set bits or test power of 2); (1 << k) builds a mask for bit k.' },
      { lead: 'Common interview trap:', text: 'Operator precedence catches people often — always wrap bitwise expressions in parentheses before comparing with == or !=.' },
    ],
    example: {
      input: 'nums = [4, 1, 2, 1, 2]',
      steps: '4 ^ 1 ^ 2 ^ 1 ^ 2 = 4 ^ (1 ^ 1) ^ (2 ^ 2) = 4 ^ 0 ^ 0 = 4',
      output: '4 (O(n) time, O(1) space)',
    },
    takeawayEn: 'XOR erases pairs in O(1) space; bitmasks test, set, or clear individual bits cleanly.',
    voiceEn: 'Every integer in memory is just a row of binary zeros and ones, and bitwise operators let you manipulate them directly in one fast CPU step. The star trick for interviews is XOR. Any number XORed with itself equals zero, and any number XORed with zero stays unchanged — regardless of order. So in 4, 1, 2, 1, 2, the two ones cancel to zero, the two twos cancel to zero, and only 4 remains, using zero extra memory. Memorize three everyday masks too: n AND 1 checks odd or even, n AND n minus 1 removes the rightmost 1-bit to test powers of two, and 1 shifted left by k targets bit k. Always add parentheses around bitwise checks because equality binds tighter than AND or XOR.',
  }),

  'math-basics': enOnly({
    topicId: 'math-basics',
    visualType: 'math-basics',
    headline: 'Math Basics — √n Symmetry, Euclid GCD & Sieve',
    animLabel: 'Example: gcd(48, 18) = 6',
    pills: ['Divisors ≤ √n', 'gcd(b, a % b)', 'Modulo 10⁹ + 7'],
    bulletsEn: [
      { lead: 'Square-root factor symmetry:', text: 'Divisors always arrive in pairs (d, n/d). At least one value in every pair is ≤ √n, cutting prime and divisor loops from O(n) to O(√n).' },
      { lead: 'Euclidean GCD:', text: 'gcd(a, b) = gcd(b, a % b) shrinks numbers exponentially in O(log min(a, b)) steps. Derive LCM using (a / gcd(a, b)) * b to avoid overflow.' },
      { lead: 'Sieve of Eratosthenes:', text: 'To find all primes up to N, mark multiples starting from p × p in O(n log log n) instead of testing every number individually.' },
      { lead: 'Common interview trap:', text: 'Apply modulo (10⁹ + 7) after every intermediate addition or multiplication — not just once at the return statement.' },
    ],
    example: {
      input: 'gcd(48, 18) & primes ≤ 11',
      steps: '48 % 18 = 12 → 18 % 12 = 6 → 12 % 6 = 0 → stop and return 6',
      output: 'GCD = 6 · Primes: 2, 3, 5, 7, 11',
    },
    takeawayEn: 'Shrink math loops with √n pairs, Euclid remainder chains, and intermediate modulo arithmetic.',
    voiceEn: 'Interview math problems are rarely about memorizing formulas — they are about shrinking loops cleanly. First, divisors always come in pairs, d and n divided by d, so at least one member is at most the square root of n. That slashes prime checks from O of n to square root of n. Second, Euclid’s algorithm finds the greatest common divisor using remainders: for 48 and 18, take 48 mod 18 which is 12; 18 mod 12 which is 6; and 12 mod 6 which is 0. Once the remainder hits zero, the previous divisor 6 is your GCD. Finally, always apply modulo 10 to the 9 plus 7 after each step so big numbers never overflow.',
  }),

  matrix: enOnly({
    topicId: 'matrix',
    visualType: 'matrix',
    headline: 'Matrix — 2D Grids, Direction Arrays & Walls',
    animLabel: 'Example: 3×3 Spiral Traversal',
    pills: ['(row, col) bounds', 'dr/dc directions', 'Shrink 4 boundaries'],
    bulletsEn: [
      { lead: 'Row-major coordinates:', text: 'Every cell sits at (r, c) with 0 ≤ r < rows and 0 ≤ c < cols. Always check bounds before indexing neighbors.' },
      { lead: 'Clean direction arrays:', text: 'Define dr = [-1, 1, 0, 0] and dc = [0, 0, -1, 1] once to loop cleanly through up, down, left, and right neighbors in BFS/DFS grid problems.' },
      { lead: 'Boundary-shrinking walks:', text: 'Spiral traversals track top, bottom, left, and right walls — advancing each wall immediately after sweeping its edge.' },
      { lead: 'Common interview trap:', text: 'On rectangular matrices (rows ≠ cols), check top <= bottom and left <= right before the return passes to avoid duplicating the final row or column.' },
    ],
    example: {
      input: '[[1,2,3], [4,5,6], [7,8,9]]',
      steps: 'Top: 1, 2, 3 → Right: 6, 9 → Bottom: 8, 7 → Left: 4 → Center: 5',
      output: '[1, 2, 3, 6, 9, 8, 7, 4, 5]',
    },
    takeawayEn: 'Always guard (r, c) bounds first, then track either shrinking walls or a visited grid.',
    voiceEn: 'A matrix is simply a two-dimensional grid addressed by row and column, where safe bounds checking comes before every single read. For clean graph-style grid problems like islands or mazes, store four directions in two tiny arrays — dr and dc — so one short loop checks up, down, left, and right without copy-pasting code. For spiral traversal on a 3 by 3 grid 1 through 9, keep four walls: top, bottom, left, and right. Sweep the top row 1, 2, 3 and push top down. Sweep the right column 6, 9 and pull right in. Sweep the bottom backwards 8, 7, climb up 4, and finish at center 5. On non-square grids, double-check the walls have not crossed before the bottom and left sweeps.',
  }),

  'linked-list': enOnly({
    topicId: 'linked-list',
    visualType: 'linked-list',
    headline: 'Linked List — Safe Pointer Rewiring',
    animLabel: 'Example: Reverse 1 → 2 → 3 → null',
    pills: ['Save next first!', 'Dummy head node', 'Slow / fast runners'],
    bulletsEn: [
      { lead: 'Nodes connected by pointers:', text: 'Unlike arrays, nodes live anywhere in memory and store only val plus a next pointer. Inserting at the head is O(1), but finding index i takes O(n).' },
      { lead: 'Golden rewiring rule:', text: 'Always store next = curr.next BEFORE redirecting curr.next = prev — reversing the order permanently disconnects the rest of the list.' },
      { lead: 'Two lifesaving helpers:', text: 'Attach a dummy head before merging or deleting so head-node edge cases vanish. Use slow (+1) and fast (+2) runners for middle nodes and cycle detection.' },
      { lead: 'Common interview trap:', text: 'Before dereferencing fast.next.next, always check both fast != null AND fast.next != null to prevent null pointer crashes.' },
    ],
    example: {
      input: '1 → 2 → 3 → null',
      steps: 'prev=null, curr=1: save 2, link 1→null | curr=2: save 3, link 2→1 | curr=3: save null, link 3→2 → return prev (3)',
      output: '3 → 2 → 1 → null (O(n) time, O(1) space)',
    },
    takeawayEn: 'Save curr.next before you touch a link, use a dummy head for edge cases, and guard null pointers.',
    voiceEn: 'A linked list trades instant index lookup for effortless rewiring: each node holds a value and a pointer to the next node anywhere in memory. When reversing 1, 2, 3, remember one golden rule: always save next before changing curr.next. Starting with prev at null and curr at 1, first hold onto node 2, then swing node 1 backwards to point at null. Advance both pointers: save node 3, swing node 2 to point at 1. Save null, swing node 3 to point at 2. When curr hits null, prev sits right on the new head, node 3! For deletion and merge problems, add a dummy head node so changing the first element requires zero special cases.',
  }),

  'stack-queue': enOnly({
    topicId: 'stack-queue',
    visualType: 'stack-queue',
    headline: 'Stack (LIFO) & Queue (FIFO)',
    animLabel: 'Example: Valid Brackets "{[()]}"',
    pills: ['Stack: LIFO top', 'Queue: FIFO line', 'O(1) push/pop'],
    bulletsEn: [
      { lead: 'Stack = pile of plates (LIFO):', text: 'Push and pop at the same top end. Perfect for nested brackets, undo/redo history, expression evaluation, and monotonic Next Greater Element.' },
      { lead: 'Queue = waiting line (FIFO):', text: 'Add at the rear and remove from the front. Essential for BFS level-order traversal, shortest unweighted paths, and task scheduling.' },
      { lead: 'O(1) core operations:', text: 'Use deque in Python (never list.pop(0), which is O(n)!) and ArrayDeque in Java for fast constant-time queue operations.' },
      { lead: 'Common interview trap:', text: 'Always check whether the stack is empty before calling pop()/peek(), and confirm it is empty at the end of bracket validation.' },
    ],
    example: {
      input: 's = "{[()]}"',
      steps: 'Push { → push [ → push ( → see ) matches top ( → pop | see ] matches [ → pop | see } matches { → pop → empty ✓',
      output: 'valid (O(n) time, O(n) space)',
    },
    takeawayEn: 'Need the most recent item first? Pick a Stack. Need the oldest item first? Pick a Queue.',
    voiceEn: 'Stacks and queues differ by one simple question: which item comes out first? A stack is like a pile of plates — last in, first out. Checking valid brackets like curly, square, parenthesis is a classic stack problem: push every opening bracket, and whenever a closing bracket arrives, pop the top to verify it matches. When the string ends, the stack must be completely empty — otherwise an opener was left unclosed. A queue is like a ticket line — first in, first out — powering breadth-first search and fair scheduling. In Python, always use collections dot deque because popping index zero from a plain list shifts everything and costs O of n.',
  }),

  trees: enOnly({
    topicId: 'trees',
    visualType: 'trees',
    headline: 'Trees — Recursive Subtree Thinking',
    animLabel: 'Example: Traversals on 1(2(4,5), 3)',
    pills: ['Acyclic hierarchy', 'Pre / In / Post DFS', 'BST Inorder = sorted'],
    bulletsEn: [
      { lead: 'Recursive structure:', text: 'A binary tree is just a root node attached to two smaller binary trees (left and right) with no cycles (n nodes always have n − 1 edges).' },
      { lead: 'Three DFS orders:', text: 'Preorder (Root-Left-Right) clones/serializes trees; Inorder (Left-Root-Right) yields sorted values on a BST; Postorder (Left-Right-Root) computes child-first metrics like height.' },
      { lead: 'Level order uses a Queue:', text: 'Snapshot q.size() at the top of each BFS loop so you process exactly one tree depth level at a time.' },
      { lead: 'Common interview trap:', text: 'Never confuse tree height in nodes versus edges — confirm which definition the interviewer expects on a single-node tree.' },
    ],
    example: {
      input: 'root=1, left=2(4, 5), right=3',
      steps: 'Preorder: [1, 2, 4, 5, 3] | Inorder: [4, 2, 5, 1, 3] | Postorder: [4, 5, 2, 3, 1]',
      output: 'height = 3 nodes (O(n) visit time)',
    },
    takeawayEn: 'Trust the recursive left and right subtree answers, handle the null base case, and combine them at the current node.',
    voiceEn: 'The secret to mastering binary trees is thinking one node at a time. Every tree node simply owns a smaller left tree and a smaller right tree, with null as your base case. Depth-first search gives three classic orders depending on when you visit the root. On root 1 with left subtree 2, 4, 5 and right child 3: Preorder visits the root first, giving 1, 2, 4, 5, 3. Inorder visits left, root, right, giving 4, 2, 5, 1, 3 — and on a binary search tree, inorder always prints sorted order! Postorder visits children first and root last, giving 4, 5, 2, 3, 1, which is ideal for heights, diameters, and deleting subtrees safely.',
  }),

  graphs: enOnly({
    topicId: 'graphs',
    visualType: 'graphs',
    headline: 'Graphs — Networks, Shortest Layers & Visited',
    animLabel: 'Example: BFS Shortest Path A → D',
    pills: ['Nodes + Edges', 'Visited stops cycles', 'BFS = unweighted shortest'],
    bulletsEn: [
      { lead: 'General connections:', text: 'Unlike trees, graphs allow cycles, disconnected components, and directed or weighted edges — usually stored as an adjacency list.' },
      { lead: 'Visited guard is mandatory:', text: 'Mark nodes visited the exact moment you enqueue them (BFS) or enter them (DFS) — marking on dequeue causes duplicate pushes and timeouts.' },
      { lead: 'Pick the right traversal:', text: 'Use BFS (queue) for minimum steps / shortest path in unweighted graphs; DFS (recursion/stack) for connectivity, cycles, and topological sort; Dijkstra (min-heap) for positive weights.' },
      { lead: 'Common interview trap:', text: 'Graphs can be disconnected! Wrap your traversal in an outer loop over all vertices 0..V−1 whenever counting islands or components.' },
    ],
    example: {
      input: 'Edges: A–B, A–C, B–D, C–D (start A)',
      steps: 'Layer 0: [A] (d=0) → enqueue neighbors B, C (mark visited!) → Layer 1: [B, C] (d=1) → Layer 2: [D] (d=2)',
      output: 'Shortest A→D = 2 edges (O(V + E))',
    },
    takeawayEn: 'Mark visited when enqueuing, loop all vertices for disconnected graphs, and match traversal to edge weights.',
    voiceEn: 'Graphs generalize trees to real-world networks where cycles and disconnected islands can exist. Because of cycles, tracking a visited set is mandatory. One classic mistake hurts many candidates: mark a node visited the instant you push it into the BFS queue — never wait until you pop it, or neighbors push the same node multiple times. Starting from A with edges A-B, A-C, B-D, and C-D, layer zero holds A. Layer one discovers B and C at distance 1. Layer two reaches D at distance 2. Because BFS explores layer by layer, the very first time it touches any node is guaranteed to be the shortest unweighted path in O of V plus E time.',
  }),

  dp: enOnly({
    topicId: 'dp',
    visualType: 'dp',
    headline: 'Dynamic Programming — Remember & Reuse Subproblems',
    animLabel: 'Example: Fibonacci Table dp[0..5]',
    pills: ['Overlapping states', 'Memo vs Tabulation', 'O(2ⁿ) → O(n)'],
    bulletsEn: [
      { lead: 'Turn exponential into polynomial:', text: 'When recursion repeats the same subproblems over and over (like fib(2) inside fib(5)), saving each answer once collapses O(2ⁿ) down to O(n).' },
      { lead: 'Always write the 3-step recipe:', text: '(1) State: clearly define what dp[i] represents. (2) Base case: smallest known answers. (3) Transition: how dp[i] builds from earlier states.' },
      { lead: 'Top-down vs Bottom-up:', text: 'Memoization caches recursive calls naturally (great when only some states are needed). Tabulation fills a loop iteratively with zero recursion stack overhead.' },
      { lead: 'Common interview trap:', text: 'Always check whether you can compress space from a full dp[] array down to just 2 rolling variables (like prev1 and prev2 in Fibonacci).' },
    ],
    example: {
      input: 'fib(5) using dp[i] = dp[i−1] + dp[i−2]',
      steps: 'Base dp[0]=0, dp[1]=1 → dp[2]=1 → dp[3]=2 → dp[4]=3 → dp[5]=5 (only 5 additions!)',
      output: 'fib(5) = 5 (O(n) time; O(1) with 2 vars)',
    },
    takeawayEn: 'If your recursion tree ever computes the same call twice, define a clear state, base case, and transition — then cache it.',
    voiceEn: 'Dynamic programming sounds intimidating, but it is simply recursion with a memory notebook. Plain recursive Fibonacci recomputes fib 2 and fib 3 over and over, exploding into O of 2 to the n work. To convert any DP problem cleanly, follow three steps: define what state dp of i represents, write the smallest base cases, and write the transition connecting earlier states to the current one. For Fibonacci of 5, start with dp 0 equal to 0 and dp 1 equal to 1. Each next cell simply adds the two before it: 1, 2, 3, and finally 5. That drops runtime to O of n — and since each cell only reads two previous values, you can even compress memory down to two variables!',
  }),

  greedy: enOnly({
    topicId: 'greedy',
    visualType: 'greedy',
    headline: 'Greedy — Lock the Best Valid Local Choice',
    animLabel: 'Example: Activity Selection (Max Non-Overlap)',
    pills: ['Sort by right key', 'No backtracking', 'Prove or use DP'],
    bulletsEn: [
      { lead: 'Sort exposes the best choice:', text: 'Most greedy solutions sort first — by earliest finish time (intervals), best ratio (fractional knapsack), or smallest cost.' },
      { lead: 'Commit and move forward:', text: 'Lock in the locally best valid option and never backtrack to undo it, yielding fast O(n log n) solutions.' },
      { lead: 'Know when Greedy FAILS:', text: 'Example: coins [1, 3, 4] for target 6 — greedy grabs 4 + 1 + 1 (3 coins), whereas DP finds 3 + 3 (2 coins)!' },
      { lead: 'Common interview trap:', text: 'Sorting intervals by START time fails activity selection! Always sort by END time so the room frees up as early as possible.' },
    ],
    example: {
      input: 'A(1–3), B(2–5), C(3–6), D(5–7) sorted by end time',
      steps: 'Pick A(1–3) (frees earliest) → skip B(2–5) overlaps → pick C(3–6) (3 ≥ 3) → skip D(5–7) overlaps',
      output: '2 non-overlapping activities: A and C',
    },
    takeawayEn: 'Always test greedy on a tricky counterexample — if a local choice can block a better global answer, switch to DP.',
    voiceEn: 'A greedy algorithm makes the single best-looking decision right now and never looks back. Because there is no backtracking, greedy solutions are usually super fast and short. For activity selection, always sort meetings by finish time — not start time! Given A 1 to 3, B 2 to 5, C 3 to 6, and D 5 to 7, pick A first because finishing at 3 leaves the maximum remaining time. Skip B since it overlaps. Pick C from 3 to 6, and skip D since it overlaps. Total: 2 activities. Always remember the greedy trap: test a counterexample like coins 1, 3, and 4 for target 6. Greedy picks 4, 1, 1 using three coins, while dynamic programming spots 3 plus 3 using just two.',
  }),

  heap: enOnly({
    topicId: 'heap',
    visualType: 'heap',
    headline: 'Heap / Priority Queue — Instant Min or Max on Top',
    animLabel: 'Example: Min-Heap [8, 5, 1, 6] → Top = 1',
    pills: ['O(1) peek top', 'O(log n) push/pop', 'Size-K for Top-K'],
    bulletsEn: [
      { lead: 'Heap order property:', text: 'A Min-Heap guarantees every parent is smaller than or equal to its children, keeping the smallest value permanently at index 0. A Max-Heap flips the rule.' },
      { lead: 'Fast logarithmic updates:', text: 'Push appends to the bottom and bubbles up; pop removes the root and sifts down — always O(log n) along the tree height.' },
      { lead: 'The Top-K superpower:', text: 'To find the K largest items among N numbers, keep a Min-Heap of size K! Pop whenever size exceeds K for O(N log K) time — much faster than sorting all N items.' },
      { lead: 'Common interview trap:', text: 'Remember: Python heapq is a MIN-heap by default (negate numbers for Max-Heap), and a heap is NOT globally sorted when iterated directly.' },
    ],
    example: {
      input: 'Push 8, 5, 1, 6 into a Min-Heap',
      steps: 'push 8 → top 8 | push 5 → bubbles to top 5 | push 1 → bubbles to top 1 | push 6 → top stays 1 | pop() → returns 1, 5 rises',
      output: 'peek() = 1, next after pop = 5 (O(log n) updates)',
    },
    takeawayEn: 'Whenever you repeatedly need the smallest, largest, or Top-K element from changing data, reach for a Heap.',
    voiceEn: 'Think of a heap as a smart priority line where the smallest or largest item always stays right at the front. In a min-heap, every parent is smaller than its children, so peeking the minimum takes constant O of 1 time. Pushing 8, 5, 1, and 6 bubbles 1 straight to the top in logarithmic O of log n time. When you pop 1, the next smallest item, 5, immediately rises into place. One huge interview trick is Top-K largest elements: maintain a min-heap of size K, pushing each number and popping whenever size exceeds K. The weak items get evicted automatically, beating a full sort whenever K is much smaller than N. In Python, remember heapq is a min-heap, so negate values when you need a max-heap.',
  }),
};

export function getTopicConcept(topicId: string): TopicConcept {
  return TOPIC_CONCEPTS[topicId] ?? TOPIC_CONCEPTS['arrays'];
}
