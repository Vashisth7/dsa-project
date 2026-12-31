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

export const TOPIC_CONCEPTS: Record<string, TopicConcept> = {
  arrays: {
    topicId: 'arrays',
    visualType: 'arrays',
    headline: 'Arrays — Contiguous Indexed Memory',
    animLabel: 'Example: Find Max in [7, 2, 9, -3]',
    pills: ['O(1) read by index', 'O(n) middle insert', 'Indices 0..n−1'],
    bulletsEn: [
      { lead: 'Contiguous slots:', text: 'Values sit side by side in memory, so jumping to arr[i] takes constant O(1) time (address = base + i × size).' },
      { lead: 'Cost of shifting:', text: 'Inserting or deleting in the middle shifts neighbors, costing O(n) time.' },
      { lead: 'Core problem pattern:', text: 'Walk once from index 0 to n − 1 while tracking state like maxVal, minVal, or running sum.' },
    ],
    bulletsHinglish: [
      { lead: 'Lagataar memory:', text: 'Sab values ek ke baad ek memory mein rakhi hoti hain, isliye arr[i] padhna hamesha instant O(1) hota hai.' },
      { lead: 'Shift ka cost:', text: 'Beech mein insert ya delete karne par baaki elements shift hote hain — ismein O(n) time lagta hai.' },
      { lead: 'Main pattern:', text: 'Index 0 se n − 1 tak ek pass chalao aur maxVal, minVal ya running sum update karte raho.' },
    ],
    example: {
      input: 'arr = [7, 2, 9, -3]',
      steps: 'Start max = 7 → see 2 (keep 7) → see 9 (update 9) → see -3 (keep 9)',
      stepsHinglish: 'max = 7 se start karo → 2 aaya (7 rakho) → 9 aaya (update 9) → -3 aaya (9 rakho)',
      output: 'max = 9 (O(n) time, O(1) space)',
    },
    takeawayEn: 'Instant access by index; scan once and keep only the state you need.',
    takeawayHinglish: 'Index se direct jump karo — aur ek hi loop mein sirf zaroori state track karo.',
    voiceEn: 'Let us understand Arrays with a quick example. Arrays store values side by side so reading any index takes O of 1 time. To find the maximum of 7, 2, 9, and minus 3, start with max equal to 7, skip 2, update max to 9, skip minus 3, and return 9.',
    voiceHinglish: 'Arrays ko ek example se samajhte hain. Array mein values line se rakhi hoti hain, toh arr[i] padhna O of 1 hota hai. Jaise 7, 2, 9, minus 3 mein max nikaalna ho: max 7 se shuru karo, 2 chhota hai, 9 bada mila toh max 9 karo, minus 3 chhota hai — final answer 9!',
  },

  strings: {
    topicId: 'strings',
    visualType: 'strings',
    headline: 'Strings — Connected Character Boxes',
    animLabel: 'Example: Palindrome Check "radar"',
    pills: ['Boxes 0, 1, 2…', 'Read by index', 'Immutable (Java/Py)'],
    bulletsEn: [
      { lead: 'Connected boxes:', text: 'A string is text in numbered boxes 0, 1, 2, like a letter train.' },
      { lead: 'Pick any letter:', text: 'Grab any character by its box number, like s[0] for the first letter.' },
      { lead: 'Two easy tricks:', text: 'Match outer ends for palindromes, or count letters to compare anagrams.' },
      { lead: 'Later note:', text: 'Java and Python strings are immutable, so use StringBuilder or join() for edits.' },
    ],
    bulletsHinglish: [
      { lead: 'Jude hue dibbe:', text: 'String matlab train ke dibbon ki tarah 0, 1, 2 numbered letters.' },
      { lead: 'Koi bhi letter lo:', text: 'Index number se direct character padho, jaise s[0] pehla letter deta hai.' },
      { lead: 'Do aasaan tricks:', text: 'Palindrome mein dono corners milao; anagram mein har letter count karo.' },
      { lead: 'Baad ki baat:', text: 'Java/Python mein string immutable hai — badalne ke liye StringBuilder ya join() use karo.' },
    ],
    example: {
      input: 's = "radar"',
      steps: "L=0 ('r') == R=4 ('r') ✓ → L=1 ('a') == R=3 ('a') ✓ → L=2 == R=2 (stop)",
      stepsHinglish: "L=0 ('r') == R=4 ('r') ✓ → L=1 ('a') == R=3 ('a') ✓ → beech mein mil gaye",
      output: 'true (it is a palindrome)',
    },
    takeawayEn: 'Think of a string as a numbered train of letter boxes.',
    takeawayHinglish: 'String ko numbered letter-dibbon ki ek train samjho.',
    voiceEn: 'Think of a string like a train of connected boxes numbered 0, 1, 2, each holding one letter. You can grab any letter directly by its box number. For radar, box 0 and box 4 both hold r, box 1 and box 3 both hold a, and they meet at d — so radar is a palindrome! In Java and Python, strings cannot be changed directly, so use StringBuilder or join when building new text.',
    voiceHinglish: 'String ko ek train samjho jismein 0, 1, 2 numbered dibbe hain aur har dibbe mein ek letter hai. Number se koi bhi letter turant mil jata hai. Radar mein dibba 0 aur 4 dono r hain, dibba 1 aur 3 dono a hain — toh radar palindrome hai! Baad mein yaad rakhna: Java aur Python mein string immutable hai, isliye naya text StringBuilder ya join se banao.',
  },

  recursion: {
    topicId: 'recursion',
    visualType: 'recursion',
    headline: 'Recursion — Break Down & Unwind Stack',
    animLabel: 'Example: factorial(3) = 6',
    pills: ['Base case stops', 'Call stack LIFO', 'Combine on return'],
    bulletsEn: [
      { lead: 'Two required parts:', text: 'A base case (when to stop immediately) and a recursive step that strictly shrinks the input toward that base case.' },
      { lead: 'Call stack behavior:', text: 'Each call pauses and waits on the call stack until the smaller call returns its value.' },
      { lead: 'Unwind computes result:', text: 'Final answers are built on the way back up—without a valid base case, you get Stack Overflow.' },
    ],
    bulletsHinglish: [
      { lead: 'Do zaroori hisse:', text: 'Ek base case (kab rukna hai) aur ek recursive step jo input ko chhota karke base case ki taraf le jaye.' },
      { lead: 'Call stack ka kaam:', text: 'Har call stack par ruk kar chhoti call ke answer ka wait karti hai.' },
      { lead: 'Return par answer banta hai:', text: 'Base case milne ke baad upar aate waqt answer multiply/add hota hai — base case na ho toh Stack Overflow!' },
    ],
    example: {
      input: 'factorial(3)',
      steps: 'f(3)→3×f(2) → f(2)→2×f(1) → f(1)=1 (base) → unwind: 2×1=2 → 3×2=6',
      stepsHinglish: 'f(3)=3×f(2) → f(2)=2×f(1) → f(1)=1 (base case) → wapas: 2×1=2 → 3×2=6',
      output: '6 (O(n) time, O(n) call stack)',
    },
    takeawayEn: 'Push down toward the base case, then combine results while unwinding.',
    takeawayHinglish: 'Neeche base case tak jao, aur return aate waqt results jodte/multiply karte jao.',
    voiceEn: 'Let us trace Recursion using factorial of 3. Every recursion needs a base case to stop. Call f of 3 waits for 3 times f of 2. Call f of 2 waits for 2 times f of 1. Base case f of 1 returns 1. Now the stack unwinds: 2 times 1 is 2, and 3 times 2 gives 6.',
    voiceHinglish: 'Recursion ko factorial 3 se samajho. Har recursion mein base case zaroori hai. f(3) wait karta hai f(2) ka, aur f(2) wait karta hai f(1) ka. Base case f(1) ne 1 return kiya — ab stack wapas khulega: 2 guna 1 hua 2, aur 3 guna 2 hua 6!',
  },

  searching: {
    topicId: 'searching',
    visualType: 'searching',
    headline: 'Binary Search — Halve a Sorted Range',
    animLabel: 'Example: Find 23 in [2,5,8,12,16,23,38]',
    pills: ['Must be sorted!', 'mid = low+(high−low)/2', 'O(log n) time'],
    bulletsEn: [
      { lead: 'Strict precondition:', text: 'Binary Search only works when the array is sorted (or the answer condition is monotonic: false…false, true…true).' },
      { lead: 'Check mid, cut half:', text: 'Compute mid = low + (high − low) / 2. If nums[mid] < target, set low = mid + 1; if larger, set high = mid − 1.' },
      { lead: 'Why it is so fast:', text: 'Throwing away half each step searches 1,000,000 sorted elements in at most 20 comparisons.' },
    ],
    bulletsHinglish: [
      { lead: 'Zaroori shart:', text: 'Binary Search sirf sorted array (ya monotonic condition) par hi kaam karta hai!' },
      { lead: 'Middle check, aadha chhod:', text: 'mid = low + (high − low) / 2 nikalo. nums[mid] chhota ho toh low = mid + 1, bada ho toh high = mid − 1.' },
      { lead: 'Speed ka raaz:', text: 'Har step mein aadhi range khatam — 10 lakh sorted items mein bhi sirf 20 checks lagte hain!' },
    ],
    example: {
      input: 'nums = [2, 5, 8, 12, 16, 23, 38], target = 23',
      steps: 'low=0,high=6 → mid=3 (12 < 23) → low=4 → mid=5 (23 == 23) ✓',
      stepsHinglish: 'mid=3 par 12 chhota hai → left half chhodo, low=4 → mid=5 par 23 mil gaya ✓',
      output: 'index 5 (only 2 checks!)',
    },
    takeawayEn: 'Precondition: sorted data. Every compare safely eliminates half the array.',
    takeawayHinglish: 'Shart: array sorted ho. Har compare aadhe array ko ek saath khatam kar deta hai.',
    voiceEn: 'Here is Binary Search with a real example. It requires a sorted array. Search for 23 in 2, 5, 8, 12, 16, 23, 38. Start with low 0 and high 6, so mid is 3 with value 12. Since 12 is less than 23, discard the left half and set low to 4. Next mid is 5, which holds 23. Found in just 2 checks!',
    voiceHinglish: 'Binary Search ko example se samajho — pehli shart, array sorted hona chahiye. Array 2, 5, 8, 12, 16, 23, 38 mein 23 dhoondhna hai. Pehla mid index 3 par 12 mila, jo 23 se chhota hai. Toh left half chhod kar low 4 kar diya. Agla mid 5 par seedha 23 mil gaya — sirf 2 checks mein!',
  },

  sorting: {
    topicId: 'sorting',
    visualType: 'sorting',
    headline: 'Sorting — Order Data to Unlock Patterns',
    animLabel: 'Example: [5, 1, 4, 2] → [1, 2, 4, 5]',
    pills: ['O(n²) simple', 'O(n log n) Merge/Quick', 'Stability check'],
    bulletsEn: [
      { lead: 'Order exposes structure:', text: 'Once sorted, duplicates sit next to each other, closest pairs are adjacent, and binary search works immediately.' },
      { lead: 'Know key trade-offs:', text: 'Bubble/Selection/Insertion take O(n²); Merge Sort is stable O(n log n) with O(n) space; Quick Sort is avg O(n log n) in-place.' },
      { lead: 'Stability defined:', text: 'A stable sort keeps equal keys in their original left-to-right order (critical for multi-column sorting).' },
    ],
    bulletsHinglish: [
      { lead: 'Order se patterns khulte hain:', text: 'Sort karne ke baad duplicates bagal mein aa jaate hain aur binary search seedha lag jaati hai.' },
      { lead: 'Main trade-offs:', text: 'Bubble/Insertion/Selection O(n²) hain. Merge Sort stable O(n log n) hai (O(n) space); Quick Sort avg O(n log n) in-place hai.' },
      { lead: 'Stability ka matlab:', text: 'Equal values apna original order na khoyein — jaise same marks wale students.' },
    ],
    example: {
      input: 'arr = [5, 1, 4, 2]',
      steps: 'Split [5,1] & [4,2] → sort halves [1,5] & [2,4] → merge in order',
      stepsHinglish: 'Do halves mein todo [5,1] aur [4,2] → sort karo [1,5] aur [2,4] → merge karo',
      output: '[1, 2, 4, 5] (Merge Sort: O(n log n))',
    },
    takeawayEn: 'Pick Merge Sort for guaranteed O(n log n) & stability; Quick Sort for in-place speed.',
    takeawayHinglish: 'Guaranteed O(n log n) aur stability chahiye toh Merge Sort; in-place speed ke liye Quick Sort.',
    voiceEn: 'Let us look at Sorting with an example. To sort 5, 1, 4, 2 using Merge Sort, split into 5, 1 and 4, 2. Sort each half to get 1, 5 and 2, 4. Then merge the smaller front element each time to get 1, 2, 4, 5 in guaranteed O of n log n time.',
    voiceHinglish: 'Sorting ko Merge Sort example se samajho. 5, 1, 4, 2 ko do halves mein todo: 5, 1 aur 4, 2. Dono ko sort karke 1, 5 aur 2, 4 banao. Phir chhota element uthate hue merge karo — answer 1, 2, 4, 5 guaranteed O of n log n mein!',
  },

  hashing: {
    topicId: 'hashing',
    visualType: 'hashing',
    headline: 'Hashing — O(1) Key → Value Lookup',
    animLabel: 'Example: Two Sum [2, 7, 11], target = 9',
    pills: ['Key → Value map', 'O(1) avg lookup', 'Collision worst O(n)'],
    bulletsEn: [
      { lead: 'Fast memory notebook:', text: 'A Hash Map converts each key via a hash function into a bucket index, enabling O(1) average insert and lookup.' },
      { lead: 'Check before insert:', text: 'In pair problems like Two Sum, check if target − num is already in seen BEFORE saving the current value (avoids reusing itself).' },
      { lead: 'Honest complexity:', text: 'Average lookup is O(1); rare hash collisions can degrade a single bucket to O(n), costing O(n) extra space.' },
    ],
    bulletsHinglish: [
      { lead: 'Tez memory notebook:', text: 'Hash Map key ko hash karke direct bucket mein rakhta hai, isliye search average O(1) mein ho jata hai.' },
      { lead: 'Save se pehle check:', text: 'Two Sum jaise questions mein pehle check karo ki need pehle se seen mein hai ya nahi — tabhi current value save karo.' },
      { lead: 'Space & collisions:', text: 'Extra space O(n) lagta hai. Average lookup O(1) hai, par rare collision par worst-case O(n) ho sakta hai.' },
    ],
    example: {
      input: 'nums = [2, 7, 11], target = 9',
      steps: 'i=0: num=2, need=7 (miss) → save 2→0 | i=1: num=7, need=2 (HIT at 0!)',
      stepsHinglish: 'i=0: 2 mila, need=7 nahi hai → 2→0 save | i=1: 7 mila, need=2 index 0 par mil gaya!',
      output: '[0, 1] (O(n) time, O(n) space)',
    },
    takeawayEn: 'Check the map first, then insert — turns O(n²) scans into a single O(n) pass.',
    takeawayHinglish: 'Pehle map mein check karo phir save karo — O(n²) loop seedha O(n) ban jata hai.',
    voiceEn: 'Here is Hashing with Two Sum on 2, 7, 11 and target 9. At index 0, value is 2 so we need 7. Not in seen yet, so store 2 pointing to 0. At index 1, value is 7 so we need 2. Found 2 at index 0 immediately! Return 0 and 1 in one single pass.',
    voiceHinglish: 'Hashing ko Two Sum se samajho: array 2, 7, 11 aur target 9. Index 0 par 2 hai, humein need hai 7 — seen mein nahi hai, toh 2→0 save karo. Index 1 par 7 mila, ab need hai 2 — arre, 2 toh index 0 par mil gaya! Seedha answer 0, 1!',
  },

  'two-pointers': {
    topicId: 'two-pointers',
    visualType: 'two-pointers',
    headline: 'Two Pointers — Coordinated Dual Scan',
    animLabel: 'Example: Reverse "hello" → "olleh"',
    pills: ['Opposite or same dir', 'In-place O(1) space', 'Single linear pass'],
    bulletsEn: [
      { lead: 'Two pointer flavors:', text: 'Opposite-ends (L=0, R=n−1) for reversing or sorted pair sums; slow/fast (both left) for deduplicating or cycle detection.' },
      { lead: 'Decisive move rule:', text: 'Every step must move L forward, R backward, or both—ensuring each element is visited at most once in O(n).' },
      { lead: 'Memory win:', text: 'Solves tasks in-place without allocating a second copy array, keeping extra space at O(1).' },
    ],
    bulletsHinglish: [
      { lead: 'Do tarah ke pointers:', text: 'Start-end (L=0, R=n−1) reverse ya sorted pairs ke liye; slow-fast duplicate hatane ya cycle dhoondhne ke liye.' },
      { lead: 'Clear move rule:', text: 'Har step mein L aage ya R peeche aana chahiye — isse poora kaam O(n) mein khatam hota hai.' },
      { lead: 'Memory ki bachat:', text: 'Naya array banaye bina in-place kaam hota hai, toh extra space sirf O(1) rehta hai.' },
    ],
    example: {
      input: 's = "hello"',
      steps: "Swap h↔o → 'oellh' | Swap e↔l → 'olleh' | L=2 == R=2 → stop",
      stepsHinglish: "h↔o swap → 'oellh' | e↔l swap → 'olleh' | L=2, R=2 beech mein mil gaye → stop",
      output: '"olleh" (2 swaps, O(1) space)',
    },
    takeawayEn: 'Shrink both ends together when order or symmetry lets you decide cleanly.',
    takeawayHinglish: 'Dono corners ko ek saath chalao jab symmetry ya sorted order rule saaf kar de.',
    voiceEn: 'Let us see Two Pointers on reversing hello. Start with left at index 0 holding h and right at index 4 holding o. Swap them to get oellh. Move inward to indices 1 and 3, swap e and l to get olleh. Left and right meet at index 2, so stop!',
    voiceHinglish: 'Two Pointers ko hello reverse karke samajho. left index 0 par h aur right index 4 par o — swap kiya toh bana oellh. Ab andar aaye index 1 aur 3 par: e aur l swap kiya toh bana olleh. Index 2 par dono mil gaye — kaam khatam!',
  },

  'sliding-window': {
    topicId: 'sliding-window',
    visualType: 'sliding-window',
    headline: 'Sliding Window — Reuse Overlapping Sums',
    animLabel: 'Example: Max Sum k=3 in [2,1,5,1,3]',
    pills: ['Contiguous only', 'Fixed or variable', 'Add right · drop left'],
    bulletsEn: [
      { lead: 'Contiguous ranges only:', text: 'Use Sliding Window for subarrays or substrings where elements must stay adjacent (not subsequences).' },
      { lead: 'Reuse previous work:', text: 'Instead of re-summing k elements each time, add the incoming right item and subtract the outgoing left item.' },
      { lead: 'Variable window rule:', text: 'Expand right to explore; whenever a constraint breaks (e.g. duplicate char or sum > k), shrink left until valid again.' },
    ],
    bulletsHinglish: [
      { lead: 'Sirf lagataar range:', text: 'Sliding Window tab lagao jab elements continuous (subarray / substring) hon.' },
      { lead: 'Purana sum reuse karo:', text: 'Har baar poora k items dobara mat jodo — sirf naya right element add karo aur chhoota hua left minus karo.' },
      { lead: 'Variable window rule:', text: 'Right se badhao; jab koi condition toote toh left se shrink karke phir valid banao.' },
    ],
    example: {
      input: 'arr = [2, 1, 5, 1, 3], k = 3',
      steps: '[2,1,5]=8 → slide: 8−2+1=7 → slide: 7−1+3=9',
      stepsHinglish: 'Pehla window [2,1,5]=8 → aage badho: 8−2+1=7 → phir: 7−1+3=9',
      output: 'max sum = 9 (O(n) instead of O(n×k))',
    },
    takeawayEn: 'Each item enters the window once and leaves once → strictly O(n).',
    takeawayHinglish: 'Har element window mein ek baar aata hai aur ek baar nikalta hai — total O(n)!',
    voiceEn: 'Here is Sliding Window with k equal to 3 on 2, 1, 5, 1, 3. First window sum of 2, 1, 5 is 8. Slide right by subtracting 2 and adding 1 to get 7. Slide again by subtracting 1 and adding 3 to get 9. The maximum sum is 9 without recalculating the whole window!',
    voiceHinglish: 'Sliding Window ko example se samajho: 2, 1, 5, 1, 3 aur k = 3. Pehli window 2, 1, 5 ka sum 8. Aage khiskao: purana 2 hatao aur naya 1 jodo — sum 7. Phir 1 hatao aur 3 jodo — sum 9! Maximum answer 9, bina dobara jode!',
  },

  'prefix-sum': {
    topicId: 'prefix-sum',
    visualType: 'prefix-sum',
    headline: 'Prefix Sum — Answer Any Range in O(1)',
    animLabel: 'Example: sum(1..3) on [2, 3, 1, 4]',
    pills: ['P[i] = sum(0..i)', 'P[R] − P[L−1]', 'Works with negatives'],
    bulletsEn: [
      { lead: 'Build running totals:', text: 'Store prefix[i] = prefix[i − 1] + nums[i] once from left to right in O(n) time.' },
      { lead: 'Instant range query:', text: 'Sum of any subarray [L..R] is prefix[R] − (L > 0 ? prefix[L − 1] : 0) in constant O(1) time.' },
      { lead: 'Beats sliding window for negatives:', text: 'Unlike positive-only sliding windows, prefix sum + Hash Map handles negative numbers seamlessly.' },
    ],
    bulletsHinglish: [
      { lead: 'Cumulative sum banao:', text: 'Ek baar left se right chal kar prefix[i] = prefix[i − 1] + nums[i] save kar lo.' },
      { lead: 'Instant range sum:', text: 'Kisi bhi range L se R ka sum sirf prefix[R] minus prefix[L − 1] karke O(1) mein milta hai.' },
      { lead: 'Negative numbers safe:', text: 'Jahan negative numbers ki wajah se sliding window fail hoti hai, wahan prefix sum + Hash Map easily chalta hai.' },
    ],
    example: {
      input: 'nums = [2, 3, 1, 4], query L=1..R=3',
      steps: 'prefix = [2, 5, 6, 10] → P[3] − P[0] = 10 − 2 = 8 (check: 3+1+4=8)',
      stepsHinglish: 'prefix = [2, 5, 6, 10] → P[3] minus P[0] = 10 − 2 = 8 (verify: 3+1+4=8)',
      output: '8 (O(1) per query)',
    },
    takeawayEn: 'Precompute once in O(n), then answer thousands of range sums in O(1) each.',
    takeawayHinglish: 'Ek baar O(n) mein total banao, phir har range sum O(1) mein subtraction se nikalo.',
    voiceEn: 'Let us see Prefix Sum on 2, 3, 1, 4. Build running totals: 2, 5, 6, and 10. Now to find the sum from index 1 to 3, just subtract prefix 0 from prefix 3: 10 minus 2 equals 8. Indeed, 3 plus 1 plus 4 is 8!',
    voiceHinglish: 'Prefix Sum ko example se samajho: 2, 3, 1, 4. Running total hua 2, 5, 6, 10. Ab index 1 se 3 ka sum chahiye toh bas prefix 3 minus prefix 0 karo: 10 minus 2 = 8. Check karo: 3 + 1 + 4 bhi 8 hi hai!',
  },

  'bit-manipulation': {
    topicId: 'bit-manipulation',
    visualType: 'bit-manipulation',
    headline: 'Bit Manipulation — Direct Binary Tricks',
    animLabel: 'Example: Find Unique in [4, 1, 2, 1, 2]',
    pills: ['x ^ x = 0', 'n & 1 checks odd', 'n & (n−1) clears bit'],
    bulletsEn: [
      { lead: 'Operate on bits directly:', text: 'Integers live as binary 0s and 1s; &, |, ^, <<, and >> process all bits in a single CPU instruction.' },
      { lead: 'XOR cancellation law:', text: 'x ^ x = 0 and x ^ 0 = x, and XOR order does not matter—so all pairs wipe out leaving the lone element.' },
      { lead: 'Power-of-2 & parity:', text: '(n & 1) checks odd/even; (n & (n − 1)) clears the lowest set 1-bit (0 means power of 2 for n > 0).' },
    ],
    bulletsHinglish: [
      { lead: 'Seedha binary par ops:', text: 'Har number 0 aur 1 bits se bana hai — &, |, ^, <<, >> sab CPU par ultra-fast O(1) mein chalte hain.' },
      { lead: 'XOR cancellation rule:', text: 'x ^ x = 0 aur x ^ 0 = x — order matter nahi karta, toh saare duplicate pairs zero ban kar kat jaate hain.' },
      { lead: 'Daily useful tricks:', text: 'n & 1 se odd/even pata chalta hai; n & (n − 1) sabse right wala 1-bit hata deta hai.' },
    ],
    example: {
      input: 'nums = [4, 1, 2, 1, 2]',
      steps: '4 ^ 1 ^ 2 ^ 1 ^ 2 = 4 ^ (1^1) ^ (2^2) = 4 ^ 0 ^ 0 = 4',
      stepsHinglish: '1^1 = 0, 2^2 = 0 → bacha sirf 4 ^ 0 = 4!',
      output: '4 (O(n) time, O(1) space)',
    },
    takeawayEn: 'Pair duplicates cancel under XOR; masks test or flip single bits in O(1).',
    takeawayHinglish: 'XOR pairs ko kaat deta hai aur bitmask ek bit ko O(1) mein test karta hai.',
    voiceEn: 'Here is Bit Manipulation with the single number example: 4, 1, 2, 1, 2. Under XOR, equal numbers cancel to zero. So 1 XOR 1 is 0, and 2 XOR 2 is 0. Only 4 XOR 0 remains, giving 4 in O of 1 extra space!',
    voiceHinglish: 'Bit Manipulation ko example se samajho: 4, 1, 2, 1, 2 mein akela number kaunsa hai? XOR mein same numbers cancel hokar zero ban jaate hain. 1^1 zero, 2^2 zero — sirf 4 bacha! Extra space bilkul O of 1!',
  },

  'math-basics': {
    topicId: 'math-basics',
    visualType: 'math-basics',
    headline: 'Math Basics — √n, GCD & Sieve Rules',
    animLabel: 'Example: gcd(48, 18) & Primes ≤ 11',
    pills: ['Divisors ≤ √n', 'Euclid GCD', 'Modulo 10⁹ + 7'],
    bulletsEn: [
      { lead: 'Factor symmetry (√n):', text: 'If d divides n, so does n / d—at least one of the pair is ≤ √n, cutting prime checks from O(n) to O(√n).' },
      { lead: 'Euclid GCD & Sieve:', text: 'gcd(a, b) = gcd(b, a % b) runs in O(log min(a,b)); Sieve marks multiples of primes to find all primes in O(n log log n).' },
      { lead: 'Prevent overflow:', text: 'Take modulo (10⁹ + 7) after each addition or multiplication instead of only at the very end.' },
    ],
    bulletsHinglish: [
      { lead: 'Factor pair rule (√n):', text: 'Agar d se n katta hai toh n/d se bhi katega — ek factor hamesha √n se chhota hota hai, isliye O(√n) kaafi hai.' },
      { lead: 'GCD aur Sieve:', text: 'gcd(a, b) = gcd(b, a % b) sirf log steps leta hai; Sieve multiples ko kaat kar saare primes fast nikalta hai.' },
      { lead: 'Overflow se bachav:', text: 'Bade answer mein sirf end mein nahi, har step par modulo 10^9 + 7 lagao.' },
    ],
    example: {
      input: 'gcd(48, 18) | primes ≤ 11',
      steps: 'gcd(48,18) → gcd(18,12) → gcd(12,6) → gcd(6,0) = 6',
      stepsHinglish: '48 % 18 = 12 → 18 % 12 = 6 → 12 % 6 = 0 → GCD = 6!',
      output: 'GCD = 6 · Primes: 2, 3, 5, 7, 11',
    },
    takeawayEn: 'Shrink loops using √n symmetry, remainder chains (GCD), and Sieve marking.',
    takeawayHinglish: 'Loops ko √n, Euclid GCD aur Sieve marking se drastic chhota kar do.',
    voiceEn: 'Let us trace Euclidean GCD on 48 and 18. Replace a and b with b and a mod b. 48 mod 18 is 12. 18 mod 12 is 6. 12 mod 6 is 0. When remainder hits zero, the other number 6 is the GCD!',
    voiceHinglish: 'Math Basics mein Euclid GCD dekho: 48 aur 18 ka GCD. 48 mod 18 hua 12. Ab 18 mod 12 hua 6. Phir 12 mod 6 hua 0. Jaise hi remainder 0 aaya, doosra number 6 hi hamara GCD hai!',
  },

  matrix: {
    topicId: 'matrix',
    visualType: 'matrix',
    headline: 'Matrix — 2D Grids & Boundary Walks',
    animLabel: 'Example: 3×3 Spiral Order',
    pills: ['(row, col) index', 'dr/dc 4-directions', 'Shrink 4 walls'],
    bulletsEn: [
      { lead: 'Row-major grid:', text: 'Every cell sits at (r, c) with 0 ≤ r < rows and 0 ≤ c < cols—always check bounds before reading neighbors.' },
      { lead: '4-direction shortcut:', text: 'Use dr = [-1,1,0,0], dc = [0,0,-1,1] for clean neighbor loops in islands, flood fill, and maze shortest paths.' },
      { lead: 'Layer / spiral pattern:', text: 'Maintain top, bottom, left, right walls and shrink each wall right after traversing its edge.' },
    ],
    bulletsHinglish: [
      { lead: 'Row-col coordinates:', text: 'Har cell (r, c) par hoti hai jahan 0 ≤ r < rows aur 0 ≤ c < cols — neighbor padhne se pehle bounds check karo.' },
      { lead: '4 direction shortcut:', text: 'Up, down, left, right ke liye dr/dc arrays use karo — code clean aur bug-free rehta hai.' },
      { lead: 'Spiral wall rule:', text: 'top, bottom, left, right 4 walls rakho; har edge traverse karne ke baad us wall ko ek step andar lao.' },
    ],
    example: {
      input: '[[1,2,3], [4,5,6], [7,8,9]]',
      steps: 'top row: 1,2,3 → right col: 6,9 → bottom row: 8,7 → left col: 4 → center: 5',
      stepsHinglish: 'upar: 1,2,3 → right: 6,9 → neeche: 8,7 → left: 4 → beech: 5',
      output: '[1, 2, 3, 6, 9, 8, 7, 4, 5]',
    },
    takeawayEn: 'Guard (r, c) bounds first, then track either shrinking walls or a visited grid.',
    takeawayHinglish: 'Pehle (r, c) limit check karo — phir walls shrink karo ya visited mark karo.',
    voiceEn: 'Here is Matrix spiral traversal on a 3 by 3 grid 1 through 9. Walk the top row 1, 2, 3. Walk down the right column 6, 9. Walk back across the bottom 8, 7. Go up the left side 4, and finish at center 5 by shrinking the four wall boundaries.',
    voiceHinglish: 'Matrix ko 3 by 3 spiral se samajho. Pehle top row: 1, 2, 3. Phir right column: 6, 9. Phir bottom ulta: 8, 7. Phir left upar: 4. Aur end mein beech ka 5 — bas charo walls shrink karte jao!',
  },

  'linked-list': {
    topicId: 'linked-list',
    visualType: 'linked-list',
    headline: 'Linked List — Safe Pointer Rewiring',
    animLabel: 'Example: Reverse 1 → 2 → 3 → null',
    pills: ['Save next first!', 'Dummy head trick', 'Slow/fast runners'],
    bulletsEn: [
      { lead: 'Pointers replace indices:', text: 'Nodes can live anywhere in memory; each stores val and a next reference ending at null (no O(1) random access).' },
      { lead: 'Golden rewiring order:', text: 'Always save next = curr.next BEFORE changing curr.next = prev, or you permanently lose the rest of the chain.' },
      { lead: 'Two classic helpers:', text: 'A dummy head simplifies edge deletes/merges; slow (+1) and fast (+2) find middle nodes and cycles.' },
    ],
    bulletsHinglish: [
      { lead: 'Index nahi, links:', text: 'Nodes memory mein kahin bhi ho sakte hain — bas val aur next pointer se chain bani hoti hai.' },
      { lead: 'Golden order:', text: 'curr.next = prev karne se PEHLE next = curr.next save karo, warna baaki list kho jayegi!' },
      { lead: 'Best helpers:', text: 'Edge cases ke liye dummy head, aur middle ya cycle ke liye slow (+1) aur fast (+2) pointers use karo.' },
    ],
    example: {
      input: '1 → 2 → 3 → null',
      steps: 'prev=null, curr=1: save 2, link 1→null | save 3, link 2→1 | link 3→2',
      stepsHinglish: '2 bachao, 1→null | 3 bachao, 2→1 | null bachao, 3→2',
      output: '3 → 2 → 1 → null (O(n) time, O(1) space)',
    },
    takeawayEn: 'Always save curr.next first before redirecting a pointer.',
    takeawayHinglish: 'Pointer ghumane se pehle hamesha curr.next ko save karo.',
    voiceEn: 'Let us reverse the linked list 1, 2, 3. Start with prev as null and curr at 1. First save next as 2 so we do not lose the tail. Then redirect 1 to point to prev null. Repeat for 2 pointing to 1, and 3 pointing to 2. The new head is 3!',
    voiceHinglish: 'Linked List reversal dekho: 1→2→3. Start mein prev null aur curr 1. Pehle next 2 ko save karo taaki list na khoye, phir 1 ka arrow prev null ki taraf ghuma do. Phir 2→1, aur 3→2. Naya head ban gaya 3!',
  },

  'stack-queue': {
    topicId: 'stack-queue',
    visualType: 'stack-queue',
    headline: 'Stack (LIFO) & Queue (FIFO)',
    animLabel: 'Example: Valid Brackets "{[()]}"',
    pills: ['Stack: Last-In First-Out', 'Queue: First-In First-Out', 'O(1) ops'],
    bulletsEn: [
      { lead: 'Stack = pile of plates:', text: 'Push and pop happen at the SAME top end (LIFO)—perfect for nested brackets, undo history, and Next Greater Element.' },
      { lead: 'Queue = waiting line:', text: 'Push at the back and pop from the front (FIFO)—perfect for BFS level-order traversal and task scheduling.' },
      { lead: 'Both run in O(1):', text: 'Push, pop, and peek each run in constant O(1) time (use ArrayDeque in Java or deque in Python for queues).' },
    ],
    bulletsHinglish: [
      { lead: 'Stack = plates ka dher:', text: 'Push aur pop dono TOP par hote hain (LIFO) — brackets matching, undo aur NGE ke liye best.' },
      { lead: 'Queue = ticket line:', text: 'Peeche se aao aur aage se niklo (FIFO) — BFS level order aur scheduling ke liye best.' },
      { lead: 'Constant O(1) ops:', text: 'Dono mein push, pop aur peek O(1) mein chalte hain (Python mein collections.deque use karo).' },
    ],
    example: {
      input: 's = "{[()]}" (Stack check)',
      steps: 'push {, [, ( → see ) pop ( ✓ → see ] pop [ ✓ → see } pop { ✓',
      stepsHinglish: '{, [, ( push karo → ) ne ( nikala ✓ → ] ne [ nikala ✓ → } ne { nikala ✓',
      output: 'valid (stack is empty at end)',
    },
    takeawayEn: 'Most recent item needed first → Stack. Oldest item needed first → Queue.',
    takeawayHinglish: 'Sabse naya pehle chahiye toh Stack; sabse purana pehle chahiye toh Queue.',
    voiceEn: 'Here is Stack versus Queue. A stack removes the newest item first, like checking brackets in curly brace, square bracket, parenthesis. Push open brackets, then each closing bracket pops the exact top match. At the end the stack is empty, so it is valid! A queue instead removes the oldest item first.',
    voiceHinglish: 'Stack aur Queue ka farq example se samajho. Stack last item pehle nikalta hai — jaise brackets { [ ( ) ] } mein open push karo aur har close par top match karke pop karo. End mein stack khaali, toh valid! Queue bilkul ulta, sabse pehle aaya item pehle nikalta hai.',
  },

  trees: {
    topicId: 'trees',
    visualType: 'trees',
    headline: 'Trees — Recursive Subtree Thinking',
    animLabel: 'Example: Traversals on 1(2(4,5), 3)',
    pills: ['No cycles', 'Pre / In / Post DFS', 'BFS = levels'],
    bulletsEn: [
      { lead: 'Root with branches:', text: 'A binary tree starts at root and splits each node into left and right children with no cycles (n nodes → n − 1 edges).' },
      { lead: '3 DFS orders:', text: 'Preorder visits Root-Left-Right; Inorder visits Left-Root-Right (sorted in a BST!); Postorder visits Left-Right-Root.' },
      { lead: 'Base case is null:', text: 'Solve height, diameter, or balance by combining the left and right recursive return values at each node.' },
    ],
    bulletsHinglish: [
      { lead: 'Root se branches:', text: 'Binary tree mein har node ke left aur right child hote hain aur koi cycle nahi hoti (n nodes, n−1 edges).' },
      { lead: '3 DFS orders:', text: 'Preorder: Root-Left-Right. Inorder: Left-Root-Right (BST mein sorted deta hai!). Postorder: Left-Right-Root.' },
      { lead: 'Base case = null:', text: 'Height ya balance jaise questions mein left aur right subtree ka answer nikaal kar root par jod do.' },
    ],
    example: {
      input: 'Tree: root=1, left=2(4,5), right=3',
      steps: 'Pre: [1,2,4,5,3] | In: [4,2,5,1,3] | Post: [4,5,2,3,1]',
      stepsHinglish: 'Pre: root pehle [1,2,4,5,3] | In: root beech [4,2,5,1,3] | Post: root last [4,5,2,3,1]',
      output: 'height = 3 nodes (O(n) traversal)',
    },
    takeawayEn: 'Trust the left call, trust the right call, then combine at the current node.',
    takeawayHinglish: 'Left aur right subtree solve maano — bas current node par dono ko combine karo.',
    voiceEn: 'Here is Tree Basics on a tree with root 1, left child 2 having 4 and 5, and right child 3. In Preorder, visit root first: 1, 2, 4, 5, 3. In Inorder, visit left, root, right: 4, 2, 5, 1, 3. In Postorder, visit root last: 4, 5, 2, 3, 1.',
    voiceHinglish: 'Tree Basics ko example se samajho: root 1, left mein 2 ke niche 4 aur 5, right mein 3. Preorder (root pehle): 1, 2, 4, 5, 3. Inorder (root beech mein): 4, 2, 5, 1, 3. Postorder (root end mein): 4, 5, 2, 3, 1.',
  },

  graphs: {
    topicId: 'graphs',
    visualType: 'graphs',
    headline: 'Graphs — Networks, Layers & Visited',
    animLabel: 'Example: BFS Shortest Path A → D',
    pills: ['Nodes + Edges', 'Visited stops cycles', 'BFS = shortest path'],
    bulletsEn: [
      { lead: 'Arbitrary connections:', text: 'Graphs represent vertices connected by directed or undirected edges—and unlike trees, they can contain cycles.' },
      { lead: 'Visited guard is mandatory:', text: 'Always mark a node visited the instant you enqueue (BFS) or enter (DFS) it to avoid infinite loops and duplicate work.' },
      { lead: 'BFS vs DFS choice:', text: 'BFS uses a queue to explore layer by layer (guaranteed shortest path in unweighted graphs); DFS dives deep recursively.' },
    ],
    bulletsHinglish: [
      { lead: 'Nodes aur edges:', text: 'Graph mein vertices edges se jude hote hain (directed ya undirected) — aur ismein cycles bhi ho sakte hain.' },
      { lead: 'Visited zaroori hai:', text: 'Queue mein daalte hi (BFS) ya enter karte hi (DFS) visited mark karo, warna cycle mein loop atak jayega.' },
      { lead: 'BFS ya DFS:', text: 'Unweighted shortest path ke liye BFS queue (layer-by-layer); path/component exploration ke liye DFS.' },
    ],
    example: {
      input: 'Edges: A–B, A–C, B–D, C–D (start A)',
      steps: 'Layer 0: [A] → Layer 1: [B, C] → Layer 2: [D] (distance = 2)',
      stepsHinglish: 'Layer 0: [A] → Layer 1: [B, C] → Layer 2: [D] (shortest distance = 2)',
      output: 'Shortest A→D = 2 edges (O(V + E))',
    },
    takeawayEn: 'Mark visited on enqueue, not on dequeue — keeps BFS strictly O(V + E).',
    takeawayHinglish: 'Visited ko dequeue par nahi, queue mein daalte waqt hi mark karo — BFS O(V+E) rahega.',
    voiceEn: 'Let us trace Graph BFS starting at A with edges A-B, A-C, B-D, and C-D. Mark A visited at layer 0. Visit its neighbors B and C at layer 1, marking both visited immediately. Next layer reaches D at distance 2. Because visited blocks repeats, BFS finds the shortest unweighted path!',
    voiceHinglish: 'Graph BFS dekho: start A se edges hain A-B, A-C, B-D, C-D. Layer 0 par A visit karo. Layer 1 par B aur C queue mein daalte hi visited mark karo. Layer 2 par D mil gaya distance 2 par. Visited ki wajah se cycle mein nahi phanste!',
  },

  dp: {
    topicId: 'dp',
    visualType: 'dp',
    headline: 'Dynamic Programming — Cache & Reuse',
    animLabel: 'Example: Fibonacci Table dp[0..5]',
    pills: ['Repeating subproblems', 'Memo vs Tabulation', 'O(2ⁿ) → O(n)'],
    bulletsEn: [
      { lead: 'Why DP beats plain recursion:', text: 'Plain recursion recomputes subproblems exponentially (O(2ⁿ)). DP saves each state once and looks it up in O(1).' },
      { lead: '3-step recipe:', text: 'Always write down (1) State meaning (what dp[i] holds), (2) Base case(s), and (3) Transition formula.' },
      { lead: 'Top-down vs Bottom-up:', text: 'Memoization adds a cache to recursion; Tabulation fills an array iteratively from base cases upward.' },
    ],
    bulletsHinglish: [
      { lead: 'Repeat kaam khatam:', text: 'Plain recursion same chhoti problem baar-baar solve karke O(2ⁿ) leta hai. DP har answer ek baar save karke O(1) mein reuse karta hai.' },
      { lead: '3-step formula:', text: 'Hamesha likho: (1) State (dp[i] kya hai), (2) Base case, aur (3) Transition rule.' },
      { lead: 'Do styles:', text: 'Memoization = recursion + cache. Tabulation = loop se base case se aage table bharo.' },
    ],
    example: {
      input: 'fib(5) using dp[i] = dp[i−1] + dp[i−2]',
      steps: 'dp[0]=0, dp[1]=1 → dp[2]=1 → dp[3]=2 → dp[4]=3 → dp[5]=5',
      stepsHinglish: 'base: 0, 1 → 0+1=1 → 1+1=2 → 1+2=3 → 2+3=5',
      output: 'fib(5) = 5 (O(n) time vs O(2ⁿ) recursion)',
    },
    takeawayEn: 'If your recursion tree draws the same node twice, add DP to remember it.',
    takeawayHinglish: 'Agar recursion mein same call dobara dikhe, toh DP table ya cache laga do.',
    voiceEn: 'Here is Dynamic Programming with Fibonacci of 5. Plain recursion takes exponential time repeating fib 2 and fib 3. With tabulation, start with dp 0 equals 0 and dp 1 equals 1. Each cell adds the previous two: 1, 2, 3, and finally dp 5 equals 5 in just O of n time!',
    voiceHinglish: 'Dynamic Programming ko Fibonacci 5 se samajho. Plain recursion mein same calls baar-baar hoti hain. DP table mein dp[0]=0 aur dp[1]=1 se shuru karo. Har agla box pichhle do ko jodta hai: 1, 2, 3, aur dp[5] = 5 — sirf O of n time mein!',
  },

  greedy: {
    topicId: 'greedy',
    visualType: 'greedy',
    headline: 'Greedy — Lock Best Valid Local Choice',
    animLabel: 'Example: Activity Selection (Max Non-Overlap)',
    pills: ['Sort by right key', 'Pick & lock in', 'No backtracking'],
    bulletsEn: [
      { lead: 'Sort reveals the rule:', text: 'Most greedy problems sort first—by earliest finish time, highest value/weight ratio, or smallest cost.' },
      { lead: 'Commit without backtracking:', text: 'Pick the best valid item right now and move forward—never revisit old decisions.' },
      { lead: 'Greedy is NOT always right:', text: 'Example: coins [1,3,4] for target 6 → greedy picks 4+1+1 (3 coins), while optimal DP picks 3+3 (2 coins)!' },
    ],
    bulletsHinglish: [
      { lead: 'Sort se rule milta hai:', text: 'Zyadatar greedy questions pehle sort karte hain — earliest finish time, value/weight ratio ya min cost par.' },
      { lead: 'Peeche mudkar mat dekho:', text: 'Abhi ka best valid option lock karo aur seedha aage badh jao.' },
      { lead: 'Important warning:', text: 'Greedy hamesha sahi nahi hota! Jaise coins [1,3,4] se 6 banana: greedy 4+1+1 (3) deta hai, jabki DP 3+3 (2) deta hai.' },
    ],
    example: {
      input: 'A(1–3), B(2–5), C(3–6), D(5–7) sorted by end',
      steps: 'Pick A(1–3) ✓ → skip B(2–5) overlaps → pick C(3–6) ✓ → skip D(5–7) overlaps',
      stepsHinglish: 'A(1–3) lo ✓ → B(2–5) takrata hai skip → C(3–6) lo ✓ → D(5–7) takrata hai skip',
      output: '2 activities: A and C',
    },
    takeawayEn: 'Always check if the greedy choice property holds—if not, switch to DP.',
    takeawayHinglish: 'Pehle verify karo ki greedy rule global best dega ya nahi — warna DP lagao.',
    voiceEn: 'Here is Greedy with Activity Selection. Sort meetings by finish time: A ends at 3, B at 5, C at 6, D at 7. Pick A from 1 to 3 because it frees the room earliest. Skip B since it overlaps. Pick C from 3 to 6. Skip D since it overlaps. Total: 2 activities!',
    voiceHinglish: 'Greedy ko Activity Selection se samajho. End time se sort karo: A(1–3), B(2–5), C(3–6), D(5–7). A sabse jaldi khatam hota hai toh A lo. B takra raha hai skip. C 3 par shuru hota hai toh C lo. D takra raha hai skip. Answer: 2 activities!',
  },

  heap: {
    topicId: 'heap',
    visualType: 'heap',
    headline: 'Heap / Priority Queue — Min or Max on Top',
    animLabel: 'Example: Min-Heap [8, 5, 1, 6] → Top = 1',
    pills: ['O(1) peek min/max', 'O(log n) push/pop', 'Size-K for Top-K'],
    bulletsEn: [
      { lead: 'Complete binary tree rule:', text: 'In a Min-Heap every parent is ≤ its children (so the smallest item is always at root). Max-Heap flips the rule.' },
      { lead: 'Fast logarithmic updates:', text: 'Inserting bubbles up and popping sifts down along the height of the tree—only O(log n) time.' },
      { lead: 'Top-K efficiency:', text: 'To find the K largest items in N numbers, keep a Min-Heap of size K: O(N log K) beats full O(N log N) sorting.' },
    ],
    bulletsHinglish: [
      { lead: 'Parent ≤ Children rule:', text: 'Min-Heap mein har parent chhota hota hai apne children se — isliye sabse chhota item hamesha top par rehta hai.' },
      { lead: 'Fast push / pop:', text: 'Insert par upar bubble hota hai aur pop par neeche sift — sirf O(log n) time!' },
      { lead: 'Top-K shortcut:', text: 'N items mein K largest nikaalne ke liye size K ka Min-Heap rakho — poora array sort karne ki zaroorat nahi.' },
    ],
    example: {
      input: 'Push 8, 5, 1, 6 into Min-Heap',
      steps: 'push 8→[8] | push 5→top 5 | push 1→top 1 | push 6→top 1 | pop()→1 (5 rises)',
      stepsHinglish: '8→top 8 | 5→top 5 | 1→top 1 | 6→top 1 | pop() par 1 nikla aur 5 top aa gaya',
      output: 'peek()=1, next after pop=5',
    },
    takeawayEn: 'Think Heap whenever you repeatedly ask for the smallest, largest, or Top-K item.',
    takeawayHinglish: 'Jab bhi baar-baar min, max ya Top-K chahiye — seedha Heap use karo.',
    voiceEn: 'Here is Heap with a Min-Heap example. Push 8, then 5 bubbles to the top, then 1 bubbles to the top, then push 6 while 1 stays on top. Peeking returns 1 in O of 1 time. When you pop 1, the next smallest value 5 automatically rises to the top in O of log n time!',
    voiceHinglish: 'Heap ko Min-Heap example se samajho. 8 daala, phir 5 upar aaya, phir 1 sabse upar aaya, 6 daalne par bhi 1 hi top par raha. Peek karne par turant O(1) mein 1 milta hai. Pop karne par 1 niklega aur 5 apne aap top par aa jayega!',
  },
};

export function getTopicConcept(topicId: string): TopicConcept {
  return TOPIC_CONCEPTS[topicId] ?? TOPIC_CONCEPTS['arrays'];
}
