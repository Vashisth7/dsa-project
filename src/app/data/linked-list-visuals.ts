export interface LlNodeSpec {
  id: string;
  val: string;
  state?: 'idle' | 'active' | 'visited' | 'found' | 'error';
  /** Pointer tags shown above/below this node, e.g. ['head', 'slow', 'fast'] */
  ptrs?: string[];
  /** Override arrow right after this node */
  arrow?: 'next' | 'doubly' | 'rev' | 'none';
}

export interface LlRowSpec {
  label?: string;
  nodes: LlNodeSpec[];
  /** Show trailing "→ null" */
  endsWithNull?: boolean;
  /** Cycle back-edge target index (0-based inside nodes[]) */
  cycleToIdx?: number;
  /** If true, last node curves back to index 0 (circular list) */
  circular?: boolean;
}

export interface LlVisualStep {
  label: string;
  explanation: string;
  narration: string;
  formula: string;
  rows: LlRowSpec[];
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

export interface LlVisualPreset {
  id: string;
  title: string;
  finalOutput: string;
  approach: string;
  whyItWorks: string;
  edgeCases: string[];
  steps: LlVisualStep[];
}

export const LINKED_LIST_VISUAL_PRESETS: Record<string, LlVisualPreset> = {
  'll-1': {
    id: 'll-1',
    title: 'Linked List Types · Singly, Doubly & Circular',
    finalOutput: 'Singly: 1 2 3 Doubly forward: 10 20 Doubly backward: 20 10 Circular (4 steps): 1 2 3 1',
    approach: 'Connect nodes via pointers: Singly uses next only, Doubly adds prev, and Circular points tail.next back to head.',
    whyItWorks: 'Non-contiguous pointer links allow O(1) insertion/deletion once you have the target node pointer.',
    edgeCases: ['Circular lists never hit null — always guard loops with a step limit or head check.'],
    steps: [
      {
        label: 'Singly: 1 → 2 → 3 → null',
        explanation: 'Each node points only forward via next. Traversal stops at null.',
        narration: 'A singly linked list links nodes forward with next pointers and ends at null.',
        formula: '1 → 2 → 3 → null',
        rows: [{ label: 'Singly', nodes: [{ id: 's1', val: '1', ptrs: ['head'], state: 'active' }, { id: 's2', val: '2' }, { id: 's3', val: '3' }], endsWithNull: true }],
        vars: { type: 'Singly', next: '1-way' },
        codeLines: { cpp: [23, 24, 25, 26, 27, 29], java: [20, 21, 22, 23, 24, 26], python: [21, 22, 24, 27] },
        codeWhat: 'Link s1.next = s2 and s2.next = s3, terminating at null.',
        codeHow: 'Singly lists use the least extra memory per node (1 pointer).',
      },
      {
        label: 'Doubly: 10 ↔ 20',
        explanation: 'Each node holds both prev and next pointers, enabling forward and backward walks.',
        narration: 'A doubly linked list adds a prev pointer so you can walk both forward and backward.',
        formula: 'forward: 10 20 · backward: 20 10',
        rows: [{ label: 'Doubly', nodes: [{ id: 'd1', val: '10', ptrs: ['head'], state: 'active' }, { id: 'd2', val: '20', arrow: 'doubly', state: 'active' }], endsWithNull: true }],
        vars: { type: 'Doubly', links: 'prev & next' },
        codeLines: { cpp: [33, 34, 35, 36, 37, 38], java: [32, 33, 34, 35, 36, 37], python: [30, 31, 32, 33] },
        codeWhat: 'Connect d1.next = d2 and d2.prev = d1.',
        codeHow: 'Lets you delete a node in O(1) when given its pointer directly.',
      },
      {
        label: 'Circular: 1 → 2 → 3 → (back to 1)',
        explanation: 'Pointing tail.next back to head creates a cycle. 4 steps print 1, 2, 3, 1.',
        narration: 'In a circular list, tail points back to head, so four steps visit 1, 2, 3, and 1 again.',
        formula: 'Circular (4 steps): 1 2 3 1',
        rows: [{ label: 'Circular', nodes: [{ id: 'c1', val: '1', ptrs: ['head'], state: 'found' }, { id: 'c2', val: '2', state: 'visited' }, { id: 'c3', val: '3', ptrs: ['tail'], state: 'found' }], circular: true }],
        outputLabel: 'Output',
        outputText: '1 2 3 1',
        vars: { 'tail.next': 'head (1)' },
        codeLines: { cpp: [17, 18, 41, 44, 46], java: [14, 15, 40, 43, 45], python: [13, 16, 36, 38, 41] },
        codeWhat: 'Set tail.next = head and walk 4 steps.',
        codeHow: 'Great for round-robin schedulers and repeating buffers.',
        isFinal: true,
      },
    ],
  },

  'll-2': {
    id: 'll-2',
    title: 'Singly Linked List Ops · [1, 2, 4]',
    finalOutput: 'List: [1, 2, 4]',
    approach: 'Use head insertion (O(1)), tail insertion (O(n)), and a dummy node before head so deleting any value (even head) follows one clean rule.',
    whyItWorks: 'Dummy node removes special-case head deletion logic.',
    edgeCases: ['Deleting a missing value safely does nothing.', 'Inserting into empty list sets head = new node.'],
    steps: [
      {
        label: 'insertHead(2), insertHead(1)',
        explanation: 'Inserting at head puts 1 right in front of 2: 1 → 2 → null.',
        narration: 'Insert 2 at head, then insert 1 at head so 1 becomes the new front node.',
        formula: '1 → 2 → null',
        rows: [{ nodes: [{ id: 'n1', val: '1', ptrs: ['head'], state: 'active' }, { id: 'n2', val: '2' }], endsWithNull: true }],
        vars: { head: 1, size: 2 },
        codeLines: { cpp: [21, 51, 52], java: [12, 38, 39], python: [10, 11, 42, 43] },
        codeWhat: 'head = new Node(val, head).',
        codeHow: 'Head insertion always runs in O(1).',
      },
      {
        label: 'insertTail(3), insertTail(4)',
        explanation: 'Walk to the last node and append 3, then 4.',
        narration: 'Walk to the tail and attach 3, then attach 4.',
        formula: '1 → 2 → 3 → 4 → null',
        rows: [{ nodes: [{ id: 'n1', val: '1', ptrs: ['head'] }, { id: 'n2', val: '2' }, { id: 'n3', val: '3', state: 'active' }, { id: 'n4', val: '4', state: 'active' }], endsWithNull: true }],
        vars: { tail: 4, size: 4 },
        codeLines: { cpp: [23, 27, 28, 53, 54], java: [14, 18, 19, 40, 41], python: [13, 19, 21, 44, 45] },
        codeWhat: 'Find curr.next == null and set curr.next = node.',
        codeHow: 'O(n) without a cached tail pointer.',
      },
      {
        label: 'delete(3): bypass node 3',
        explanation: 'Node 2 rewires 2.next to 4, skipping node 3 completely!',
        narration: 'To delete 3, rewire node 2 directly to node 4, bypassing 3.',
        formula: '2.next = 4  (skips 3)',
        rows: [{ nodes: [{ id: 'n1', val: '1', ptrs: ['head'] }, { id: 'n2', val: '2', ptrs: ['prev'], state: 'active' }, { id: 'n3', val: '3', ptrs: ['del'], state: 'error' }, { id: 'n4', val: '4' }], endsWithNull: true }],
        vars: { prev: 2, delete: 3 },
        codeLines: { cpp: [31, 33, 35, 36, 55], java: [22, 24, 25, 42], python: [23, 26, 29, 46] },
        codeWhat: 'prev.next = prev.next.next removes 3 from the chain.',
        codeHow: 'Using dummy before head handles deleting head cleanly too.',
      },
      {
        label: 'Traverse → [1, 2, 4]',
        explanation: 'Walking from head to null yields [1, 2, 4].',
        narration: 'Traversing the list now produces 1, 2, 4.',
        formula: 'List: [1, 2, 4]',
        rows: [{ nodes: [{ id: 'n1', val: '1', ptrs: ['head'], state: 'found' }, { id: 'n2', val: '2', state: 'found' }, { id: 'n4', val: '4', state: 'found' }], endsWithNull: true }],
        outputLabel: 'Final Output',
        outputText: 'List: [1, 2, 4]',
        vars: { list: '[1,2,4] ✓' },
        codeLines: { cpp: [42, 44, 58], java: [29, 31, 43], python: [32, 35, 47] },
        codeWhat: 'Collect all node values from head to null.',
        codeHow: 'Traversal takes O(n) time, O(1) extra space.',
        isFinal: true,
      },
    ],
  },

  'll-3': {
    id: 'll-3',
    title: 'Reverse Linked List · [1, 2, 3, 4, 5]',
    finalOutput: 'Reversed: [5, 4, 3, 2, 1]',
    approach: 'Use three pointers: prev, curr, and next. Save next first, flip curr.next = prev, then shift prev and curr forward.',
    whyItWorks: 'Rewiring pointers in place reverses the whole chain in one pass and O(1) extra space.',
    edgeCases: ['Empty or single-node list returns immediately.'],
    steps: [
      {
        label: 'Init: prev=null, curr=1',
        explanation: 'Start with prev = null and curr at head node 1.',
        narration: 'Start with prev as null and curr on node 1.',
        formula: 'prev = null · curr = 1 → 2 → 3 → 4 → 5',
        rows: [{ nodes: [{ id: '1', val: '1', ptrs: ['curr'], state: 'active' }, { id: '2', val: '2' }, { id: '3', val: '3' }, { id: '4', val: '4' }, { id: '5', val: '5' }], endsWithNull: true }],
        vars: { prev: 'null', curr: 1 },
        codeLines: { cpp: [11, 12], java: [8], python: [7] },
        codeWhat: 'Initialize prev = null, curr = head.',
        codeHow: 'prev will eventually become the new head (5).',
      },
      {
        label: 'Flip 1→null & 2→1',
        explanation: 'Save next, point 1 back to null, then point 2 back to 1!',
        narration: 'Save next, reverse node 1 back to null, then reverse node 2 back to 1.',
        formula: 'null ← 1 ← 2   |   3 → 4 → 5 → null',
        rows: [
          { label: 'Reversed part', nodes: [{ id: '2', val: '2', ptrs: ['prev'], state: 'visited' }, { id: '1', val: '1', state: 'visited' }], endsWithNull: true },
          { label: 'Remaining', nodes: [{ id: '3', val: '3', ptrs: ['curr'], state: 'active' }, { id: '4', val: '4' }, { id: '5', val: '5' }], endsWithNull: true },
        ],
        vars: { prev: 2, curr: 3 },
        codeLines: { cpp: [13, 14, 15, 16, 17], java: [9, 10, 11, 12, 13], python: [8, 9, 10, 11, 12] },
        codeWhat: 'Save next = curr.next; curr.next = prev; prev = curr; curr = next.',
        codeHow: 'Saving next BEFORE flipping prevents losing the rest of the list.',
      },
      {
        label: 'Flip 3→2, 4→3, 5→4',
        explanation: 'Continue until curr hits null. Now prev sits on 5!',
        narration: 'Keep flipping 3, 4, and 5 backward until curr reaches null.',
        formula: '5 → 4 → 3 → 2 → 1 → null',
        rows: [{ nodes: [{ id: '5', val: '5', ptrs: ['prev (new head)'], state: 'found' }, { id: '4', val: '4', state: 'found' }, { id: '3', val: '3', state: 'found' }, { id: '2', val: '2', state: 'found' }, { id: '1', val: '1', state: 'found' }], endsWithNull: true }],
        outputLabel: 'Final Output',
        outputText: 'Reversed: [5, 4, 3, 2, 1]',
        vars: { prev: '5 (head) ✓', curr: 'null' },
        codeLines: { cpp: [19, 47], java: [15, 34], python: [13, 34] },
        codeWhat: 'Return prev as the new head.',
        codeHow: 'Time O(n), space O(1).',
        isFinal: true,
      },
    ],
  },

  'll-4': {
    id: 'll-4',
    title: 'Middle of Linked List · Slow & Fast Pointers',
    finalOutput: 'Middle of odd list: 3 Middle of even list: 4',
    approach: 'Move slow by 1 step and fast by 2 steps. When fast reaches the end, slow sits right at the middle.',
    whyItWorks: 'Moving at half the speed guarantees slow covers exactly n/2 nodes in a single pass.',
    edgeCases: ['Even-length lists return the second middle node (4 in [1,2,3,4,5,6]).'],
    steps: [
      {
        label: 'Odd list [1..5]: start at 1',
        explanation: 'Both slow and fast start at head node 1.',
        narration: 'Start both slow and fast pointers at node 1.',
        formula: 'slow = 1 · fast = 1',
        rows: [{ label: 'Odd', nodes: [{ id: '1', val: '1', ptrs: ['S/F'], state: 'active' }, { id: '2', val: '2' }, { id: '3', val: '3' }, { id: '4', val: '4' }, { id: '5', val: '5' }], endsWithNull: true }],
        vars: { slow: 1, fast: 1 },
        codeLines: { cpp: [11, 12], java: [8], python: [7] },
        codeWhat: 'Initialize slow = head, fast = head.',
        codeHow: 'One pass finds the middle without counting length first.',
      },
      {
        label: 'Odd list: fast hits 5 → slow = 3',
        explanation: 'After 2 moves, fast is at 5 (fast.next is null), so slow is at 3!',
        narration: 'After two iterations, fast lands on 5 and slow lands right on middle node 3.',
        formula: 'Odd middle = 3 ✓',
        rows: [{ label: 'Odd', nodes: [{ id: '1', val: '1' }, { id: '2', val: '2' }, { id: '3', val: '3', ptrs: ['slow ✓'], state: 'found' }, { id: '4', val: '4' }, { id: '5', val: '5', ptrs: ['fast'], state: 'visited' }], endsWithNull: true }],
        vars: { oddMid: '3 ✓' },
        codeLines: { cpp: [13, 14, 15, 17], java: [9, 10, 11, 13], python: [8, 9, 10, 11] },
        codeWhat: 'Stop when fast == null or fast.next == null; return slow (3).',
        codeHow: 'Single pass O(n) time, O(1) space.',
      },
      {
        label: 'Even list [1..6]: fast hits null → slow = 4',
        explanation: 'On 6 nodes, slow lands on the 2nd middle node: 4.',
        narration: 'On the even list 1 through 6, fast reaches null and slow lands on 4.',
        formula: 'Even middle = 4 ✓',
        rows: [{ label: 'Even', nodes: [{ id: '1', val: '1' }, { id: '2', val: '2' }, { id: '3', val: '3' }, { id: '4', val: '4', ptrs: ['slow ✓'], state: 'found' }, { id: '5', val: '5' }, { id: '6', val: '6' }], endsWithNull: true }],
        outputLabel: 'Final Output',
        outputText: 'Odd: 3 · Even: 4',
        vars: { oddMid: '3 ✓', evenMid: '4 ✓' },
        codeLines: { cpp: [41, 42], java: [28, 29], python: [25, 26] },
        codeWhat: 'Print both middle node values.',
        codeHow: 'Matches LeetCode 876 (second middle for even length).',
        isFinal: true,
      },
    ],
  },

  'll-5': {
    id: 'll-5',
    title: "Floyd's Cycle Detection · 1 → 2 → 3 → 4",
    finalOutput: 'Has cycle (acyclic): false Has cycle (cyclic): true',
    approach: 'Advance slow by 1 and fast by 2. If there is a cycle, fast laps slow inside the loop and slow == fast becomes true.',
    whyItWorks: 'Each step shrinks the gap inside the cycle by 1 node, so they are guaranteed to collide in O(n) time and O(1) space.',
    edgeCases: ['Guard fast && fast.next before reading fast.next.next.'],
    steps: [
      {
        label: 'Acyclic list: fast hits null → false',
        explanation: 'No back-edge exists, so fast walks straight to null and returns false.',
        narration: 'First test the acyclic list. Fast reaches null cleanly, so no cycle exists.',
        formula: '1 → 2 → 3 → 4 → null  →  false',
        rows: [{ label: 'Acyclic', nodes: [{ id: '1', val: '1' }, { id: '2', val: '2' }, { id: '3', val: '3', ptrs: ['slow'], state: 'visited' }, { id: '4', val: '4', ptrs: ['fast'], state: 'visited' }], endsWithNull: true }],
        vars: { acyclic: 'false ✓' },
        codeLines: { cpp: [12, 17, 30], java: [9, 14, 26], python: [8, 13, 19] },
        codeWhat: 'Loop ends cleanly at null and returns false.',
        codeHow: 'O(1) extra space — no HashSet needed.',
      },
      {
        label: 'Add cycle: 4.next = 2',
        explanation: 'Now node 4 loops back to node 2. Start slow & fast at head (1).',
        narration: 'Now point node 4 back to node 2 to create a cycle!',
        formula: '1 → 2 → 3 → 4 ↺ 2',
        rows: [{ label: 'Cyclic', nodes: [{ id: '1', val: '1', ptrs: ['S/F'], state: 'active' }, { id: '2', val: '2', ptrs: ['entry'] }, { id: '3', val: '3' }, { id: '4', val: '4' }], cycleToIdx: 1 }],
        vars: { slow: 1, fast: 1, cycle: '4→2' },
        codeLines: { cpp: [32], java: [28], python: [21] },
        codeWhat: 'Create cycle by setting n4.next = n2.',
        codeHow: 'Notice the cycle loop arrow from node 4 back to node 2.',
      },
      {
        label: 'Move: slow=2→3→4, fast=3→2→4 (MEET!)',
        explanation: 'Both pointers collide on node 4 (slow == fast) → cycle detected (true)!',
        narration: 'Moving slow by 1 and fast by 2, they collide right on node 4! Return true.',
        formula: 'slow == fast == node(4)  →  true ✓',
        rows: [{ label: 'Cyclic', nodes: [{ id: '1', val: '1' }, { id: '2', val: '2', state: 'visited' }, { id: '3', val: '3', state: 'visited' }, { id: '4', val: '4', ptrs: ['S == F ✓'], state: 'found' }], cycleToIdx: 1 }],
        outputLabel: 'Final Output',
        outputText: 'Acyclic: false · Cyclic: true',
        vars: { acyclic: 'false ✓', cyclic: 'true ✓' },
        codeLines: { cpp: [13, 14, 15, 33], java: [10, 11, 12, 29], python: [9, 10, 11, 12, 22] },
        codeWhat: 'Detect slow == fast and return true.',
        codeHow: 'Time O(n), space O(1).',
        isFinal: true,
      },
    ],
  },

  'll-6': {
    id: 'll-6',
    title: 'Nth Node from End · n = 2 on [10..50]',
    finalOutput: '2nd node from end: 40',
    approach: 'Advance fast by n steps first to create an n-node gap. Then move slow and fast together until fast hits null.',
    whyItWorks: 'When fast hits the end, slow trails by exactly n nodes → the nth node from the end!',
    edgeCases: ['If n > list length, fast hits null early → return null.'],
    steps: [
      {
        label: 'Advance fast by n = 2 steps',
        explanation: 'Move fast from 10 to 30 so the gap between slow and fast is 2 nodes.',
        narration: 'Advance fast two steps to 30 while slow stays at 10.',
        formula: 'gap = 2 · slow=10, fast=30',
        rows: [{ nodes: [{ id: '10', val: '10', ptrs: ['slow'], state: 'active' }, { id: '20', val: '20' }, { id: '30', val: '30', ptrs: ['fast'], state: 'active' }, { id: '40', val: '40' }, { id: '50', val: '50' }], endsWithNull: true }],
        vars: { n: 2, slow: 10, fast: 30 },
        codeLines: { cpp: [14, 16], java: [9, 11], python: [8, 11] },
        codeWhat: 'Move fast forward n times.',
        codeHow: 'Maintains a fixed n-node ruler between the two pointers.',
      },
      {
        label: 'Slide both until fast hits null',
        explanation: 'Both advance 3 steps together. When fast reaches null, slow lands on 40!',
        narration: 'Move slow and fast together until fast hits null. Slow lands right on 40!',
        formula: 'slow = 40 (2nd from end) ✓',
        rows: [{ nodes: [{ id: '10', val: '10' }, { id: '20', val: '20' }, { id: '30', val: '30' }, { id: '40', val: '40', ptrs: ['slow ✓'], state: 'found' }, { id: '50', val: '50' }], endsWithNull: true }],
        outputLabel: 'Final Output',
        outputText: '2nd node from end: 40',
        vars: { answer: '40 ✓', fast: 'null' },
        codeLines: { cpp: [18, 19, 20, 22], java: [13, 14, 15, 17], python: [12, 13, 14, 15] },
        codeWhat: 'Return slow (40).',
        codeHow: 'Single pass O(n) time, O(1) space.',
        isFinal: true,
      },
    ],
  },

  'll-7': {
    id: 'll-7',
    title: 'Merge Two Sorted Lists · [1,3,5] & [2,4,6]',
    finalOutput: 'Merged: [1, 2, 3, 4, 5, 6]',
    approach: 'Use a dummy head and tail pointer. Repeatedly attach the smaller front node of l1 or l2 and advance.',
    whyItWorks: 'Reuses existing nodes without allocating new ones → O(n+m) time, O(1) space.',
    edgeCases: ['Attach whichever list still has remaining nodes after the loop.'],
    steps: [
      {
        label: 'Compare fronts: 1 vs 2 → pick 1',
        explanation: '1 ≤ 2, so attach node 1 to tail and advance l1 to 3.',
        narration: 'Compare front nodes 1 and 2. Attach smaller node 1 and advance l1.',
        formula: 'merged: [1] · l1→3, l2→2',
        rows: [
          { label: 'l1', nodes: [{ id: 'a1', val: '1', state: 'found' }, { id: 'a3', val: '3', ptrs: ['l1'], state: 'active' }, { id: 'a5', val: '5' }], endsWithNull: true },
          { label: 'l2', nodes: [{ id: 'b2', val: '2', ptrs: ['l2'], state: 'active' }, { id: 'b4', val: '4' }, { id: 'b6', val: '6' }], endsWithNull: true },
        ],
        vars: { picked: 1, l1: 3, l2: 2 },
        codeLines: { cpp: [13, 14, 15, 16], java: [9, 10, 11, 12], python: [8, 9, 10, 11] },
        codeWhat: 'Attach smaller node (1) to tail.next.',
        codeHow: 'Both input lists are already sorted.',
      },
      {
        label: 'Keep picking smaller: 2, 3, 4, 5, 6',
        explanation: 'Alternates cleanly between l2 and l1 until both are exhausted.',
        narration: 'Continue attaching the smaller front node: 2, 3, 4, 5, and finally 6.',
        formula: 'Merged: 1 → 2 → 3 → 4 → 5 → 6 → null',
        rows: [{ label: 'Merged', nodes: [{ id: 'm1', val: '1', state: 'found' }, { id: 'm2', val: '2', state: 'found' }, { id: 'm3', val: '3', state: 'found' }, { id: 'm4', val: '4', state: 'found' }, { id: 'm5', val: '5', state: 'found' }, { id: 'm6', val: '6', state: 'found' }], endsWithNull: true }],
        outputLabel: 'Final Output',
        outputText: 'Merged: [1, 2, 3, 4, 5, 6]',
        vars: { merged: '[1..6] ✓' },
        codeLines: { cpp: [23, 24], java: [19, 20], python: [16, 17] },
        codeWhat: 'Attach remaining tail and return dummy.next.',
        codeHow: 'Time O(n + m), space O(1).',
        isFinal: true,
      },
    ],
  },

  'll-8': {
    id: 'll-8',
    title: 'Remove Duplicates · [1, 1, 2, 3, 3, 4]',
    finalOutput: 'Deduplicated: [1, 2, 3, 4]',
    approach: 'Because the list is sorted, duplicates are adjacent. If curr.val == curr.next.val, bypass curr.next; else advance curr.',
    whyItWorks: 'Skipping stays on curr so 3+ consecutive duplicates are also removed safely.',
    edgeCases: ['Keep checking curr (do NOT advance) after removing a duplicate.'],
    steps: [
      {
        label: 'At 1: next is also 1 → skip!',
        explanation: 'curr(1) == curr.next(1), so rewire 1.next to 2.',
        narration: 'Node 1 matches its next node 1, so skip the duplicate and link directly to 2.',
        formula: '1.next = 2  (removes duplicate 1)',
        rows: [{ nodes: [{ id: '1a', val: '1', ptrs: ['curr'], state: 'active' }, { id: '1b', val: '1', ptrs: ['dup'], state: 'error' }, { id: '2', val: '2' }, { id: '3a', val: '3' }, { id: '3b', val: '3' }, { id: '4', val: '4' }], endsWithNull: true }],
        vars: { curr: 1, skipped: '1' },
        codeLines: { cpp: [12, 13, 15], java: [9, 10, 11], python: [8, 9, 10] },
        codeWhat: 'Bypass duplicate node via curr.next = curr.next.next.',
        codeHow: 'Sorted order guarantees duplicates sit side-by-side.',
      },
      {
        label: 'At 3: skip 2nd 3 → [1, 2, 3, 4]',
        explanation: 'Advance to 2, then 3; skip duplicate 3 and finish at 4.',
        narration: 'At node 3, skip the duplicate 3. Final list is 1, 2, 3, 4.',
        formula: 'Deduplicated: [1, 2, 3, 4]',
        rows: [{ nodes: [{ id: '1', val: '1', state: 'found' }, { id: '2', val: '2', state: 'found' }, { id: '3', val: '3', state: 'found' }, { id: '4', val: '4', state: 'found' }], endsWithNull: true }],
        outputLabel: 'Final Output',
        outputText: 'Deduplicated: [1, 2, 3, 4]',
        vars: { list: '[1,2,3,4] ✓' },
        codeLines: { cpp: [18, 21], java: [13, 16], python: [12, 13] },
        codeWhat: 'Return head of deduplicated list.',
        codeHow: 'Time O(n), space O(1).',
        isFinal: true,
      },
    ],
  },

  'll-9': {
    id: 'll-9',
    title: 'Palindrome Linked List · [1,2,3,2,1] vs [1,2,3,4]',
    finalOutput: '[1,2,3,2,1] is palindrome: true [1,2,3,4] is palindrome: false',
    approach: 'Find the middle with slow/fast, reverse the second half in place, compare both halves, then restore the list.',
    whyItWorks: 'Avoids copying into an array → O(n) time, O(1) extra space.',
    edgeCases: ['Restoring the reversed half keeps the caller’s list intact.'],
    steps: [
      {
        label: 'List a [1,2,3,2,1]: reverse 2nd half',
        explanation: 'Middle is 3; reverse 3→2→1 to get 1→2→3. Both halves match (1==1, 2==2, 3==3)!',
        narration: 'Reverse the second half of list a. Every mirror pair matches, returning true!',
        formula: 'first: 1→2 · rev second: 1→2  →  true ✓',
        rows: [{ label: 'a', nodes: [{ id: 'a1', val: '1', ptrs: ['p1'], state: 'found' }, { id: 'a2', val: '2', state: 'found' }, { id: 'a3', val: '3', state: 'visited' }, { id: 'a4', val: '2', state: 'found' }, { id: 'a5', val: '1', ptrs: ['p2'], state: 'found' }], endsWithNull: true }],
        vars: { listA: 'true ✓' },
        codeLines: { cpp: [27, 30, 31, 38], java: [24, 27, 28, 35], python: [21, 24, 25, 30] },
        codeWhat: 'Compare first half against reversed second half.',
        codeHow: 'Restores the list afterward for clean behavior.',
      },
      {
        label: 'List b [1,2,3,4]: 1 != 4 → false',
        explanation: 'Reversed second half starts at 4. Since p1(1) != p2(4), return false!',
        narration: 'On list b, first node 1 does not match reversed end 4, so return false.',
        formula: 'p1(1) != p2(4)  →  false ✗',
        rows: [{ label: 'b', nodes: [{ id: 'b1', val: '1', ptrs: ['p1'], state: 'error' }, { id: 'b2', val: '2' }, { id: 'b3', val: '3' }, { id: 'b4', val: '4', ptrs: ['p2'], state: 'error' }], endsWithNull: true }],
        outputLabel: 'Final Output',
        outputText: 'a: true · b: false',
        vars: { listA: 'true ✓', listB: 'false ✗' },
        codeLines: { cpp: [31, 32, 65], java: [29, 30, 52], python: [25, 26, 46] },
        codeWhat: 'Return false on first mismatch.',
        codeHow: 'Time O(n), space O(1).',
        isFinal: true,
      },
    ],
  },

  'll-10': {
    id: 'll-10',
    title: 'Intersection of Two Lists · Shared Tail 8 → 10',
    finalOutput: 'Intersection node value: 8',
    approach: 'Start pointer a at headA and b at headB. When either hits null, redirect it to the other list’s head.',
    whyItWorks: 'Both pointers walk len(A) + len(B) total steps, canceling any length difference so they meet at the exact shared node (8).',
    edgeCases: ['If there is no intersection, both reach null together and return null.'],
    steps: [
      {
        label: 'Two lists share node 8 → 10',
        explanation: 'A = 3→7→8→10, B = 99→1→8→10. Pointer a starts at 3, b at 99.',
        narration: 'Lists A and B merge at shared node 8. Start pointer a on A and pointer b on B.',
        formula: 'A: 3→7→[8→10]  ·  B: 99→1→[8→10]',
        rows: [
          { label: 'List A', nodes: [{ id: 'a3', val: '3', ptrs: ['a'], state: 'active' }, { id: 'a7', val: '7' }, { id: 's8a', val: '8', state: 'visited' }, { id: 's10a', val: '10', state: 'visited' }], endsWithNull: true },
          { label: 'List B', nodes: [{ id: 'b99', val: '99', ptrs: ['b'], state: 'active' }, { id: 'b1', val: '1' }, { id: 's8b', val: '8', state: 'visited' }, { id: 's10b', val: '10', state: 'visited' }], endsWithNull: true },
        ],
        vars: { a: 3, b: 99 },
        codeLines: { cpp: [10, 11, 12], java: [8, 9], python: [7, 8] },
        codeWhat: 'Initialize a = headA and b = headB.',
        codeHow: 'Comparing node identity (pointer address), not just value.',
      },
      {
        label: 'Pointers meet at shared node 8! ✓',
        explanation: 'Both walk forward until a == b at shared node 8 → return 8!',
        narration: 'Pointers a and b collide right at the shared node 8! Return 8.',
        formula: 'a == b == node(8)  ✓',
        rows: [
          { label: 'List A', nodes: [{ id: 'a3', val: '3' }, { id: 'a7', val: '7' }, { id: 's8a', val: '8', ptrs: ['a == b ✓'], state: 'found' }, { id: 's10a', val: '10', state: 'found' }], endsWithNull: true },
          { label: 'List B', nodes: [{ id: 'b99', val: '99' }, { id: 'b1', val: '1' }, { id: 's8b', val: '8', ptrs: ['a == b ✓'], state: 'found' }, { id: 's10b', val: '10', state: 'found' }], endsWithNull: true },
        ],
        outputLabel: 'Final Output',
        outputText: 'Intersection node value: 8',
        vars: { intersection: '8 ✓' },
        codeLines: { cpp: [13, 14, 16], java: [10, 11, 13], python: [9, 10, 11] },
        codeWhat: 'Return shared node a (8).',
        codeHow: 'Time O(n + m), space O(1).',
        isFinal: true,
      },
    ],
  },
};

export function getLlVisualPreset(questionId: string): LlVisualPreset | null {
  return LINKED_LIST_VISUAL_PRESETS[questionId] ?? null;
}
