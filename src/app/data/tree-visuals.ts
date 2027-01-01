export interface TreeNodeSpec {
  id: string;
  label: string;
  /** 0..100 normalized X inside the SVG viewBox */
  x: number;
  /** 0..100 normalized Y inside the SVG viewBox */
  y: number;
  /** Optional tiny note below/beside node (e.g. "leaf", "h=2", "d=0") */
  note?: string;
}

export interface TreeEdgeSpec {
  from: string;
  to: string;
}

export interface TreePanelSpec {
  label?: string;
  nodes: TreeNodeSpec[];
  edges: TreeEdgeSpec[];
}

export interface TreeVisualStep {
  label: string;
  explanation: string;
  narration: string;
  formula: string;
  /** Active/current node IDs (highlighted amber) */
  activeNodes?: string[];
  /** Already visited node IDs (soft indigo/blue) */
  visitedNodes?: string[];
  /** Final/result/answer node IDs (green) */
  foundNodes?: string[];
  /** Error/mismatch/unbalanced node IDs (rose) */
  errorNodes?: string[];
  /** Highlighted edges as "from->to" keys */
  activeEdges?: string[];
  /** Optional node annotations overriding/adding to static node.note */
  notes?: Record<string, string>;
  /** For dual-tree panels: optional per-panel active/visited/found/error/edges (index 0 or 1) */
  panelStates?: Array<{
    activeNodes?: string[];
    visitedNodes?: string[];
    foundNodes?: string[];
    errorNodes?: string[];
    activeEdges?: string[];
    notes?: Record<string, string>;
  }>;
  /** Live variable state chips */
  vars: Record<string, string | number>;
  /** Optional auxiliary queue/output list strip (e.g. BFS queue or traversal order) */
  auxLabel?: string;
  auxItems?: string[];
  /** Exact 0-indexed code lines for C++, Java, Python */
  codeLines: {
    cpp: number[];
    java: number[];
    python: number[];
  };
  codeWhat: string;
  codeHow: string;
  isFinal?: boolean;
}

export interface TreeVisualPreset {
  id: string;
  title: string;
  panels: TreePanelSpec[];
  steps: TreeVisualStep[];
  finalOutput: string;
  approach: string;
  whyItWorks: string;
  edgeCases: string[];
}

/** Reusable trees matching the exact sample inputs in t15-16.ts */
const TREE_123: TreePanelSpec = {
  nodes: [
    { id: '1', label: '1', x: 50, y: 26 },
    { id: '2', label: '2', x: 28, y: 74 },
    { id: '3', label: '3', x: 72, y: 74 },
  ],
  edges: [
    { from: '1', to: '2' },
    { from: '1', to: '3' },
  ],
};

const TREE_12345: TreePanelSpec = {
  nodes: [
    { id: '1', label: '1', x: 50, y: 18 },
    { id: '2', label: '2', x: 28, y: 50 },
    { id: '3', label: '3', x: 72, y: 50 },
    { id: '4', label: '4', x: 16, y: 82 },
    { id: '5', label: '5', x: 40, y: 82 },
  ],
  edges: [
    { from: '1', to: '2' },
    { from: '1', to: '3' },
    { from: '2', to: '4' },
    { from: '2', to: '5' },
  ],
};

const TREE_12345N6: TreePanelSpec = {
  nodes: [
    { id: '1', label: '1', x: 50, y: 18 },
    { id: '2', label: '2', x: 28, y: 50 },
    { id: '3', label: '3', x: 72, y: 50 },
    { id: '4', label: '4', x: 16, y: 82 },
    { id: '5', label: '5', x: 40, y: 82 },
    { id: '6', label: '6', x: 84, y: 82 },
  ],
  edges: [
    { from: '1', to: '2' },
    { from: '1', to: '3' },
    { from: '2', to: '4' },
    { from: '2', to: '5' },
    { from: '3', to: '6' },
  ],
};

const TREE_1234: TreePanelSpec = {
  nodes: [
    { id: '1', label: '1', x: 50, y: 18 },
    { id: '2', label: '2', x: 28, y: 50 },
    { id: '3', label: '3', x: 72, y: 50 },
    { id: '4', label: '4', x: 16, y: 82 },
  ],
  edges: [
    { from: '1', to: '2' },
    { from: '1', to: '3' },
    { from: '2', to: '4' },
  ],
};

const TREE_UNBALANCED: TreePanelSpec = {
  label: 'Unbalanced [1, 2, null, 3]',
  nodes: [
    { id: '1', label: '1', x: 60, y: 18 },
    { id: '2', label: '2', x: 40, y: 50 },
    { id: '3', label: '3', x: 20, y: 82 },
  ],
  edges: [
    { from: '1', to: '2' },
    { from: '2', to: '3' },
  ],
};

const TREE_MIN_MAX: TreePanelSpec = {
  nodes: [
    { id: '9', label: '9', x: 50, y: 18 },
    { id: '-4', label: '-4', x: 28, y: 50 },
    { id: '15', label: '15', x: 72, y: 50 },
    { id: '7', label: '7', x: 16, y: 82 },
    { id: '2', label: '2', x: 40, y: 82 },
  ],
  edges: [
    { from: '9', to: '-4' },
    { from: '9', to: '15' },
    { from: '-4', to: '7' },
    { from: '-4', to: '2' },
  ],
};

export const TREE_VISUAL_PRESETS: Record<string, TreeVisualPreset> = {
  'tree-1': {
    id: 'tree-1',
    title: 'Tree Terminology · root=1, left=2, right=3',
    panels: [TREE_123],
    finalOutput: 'Root (1) is leaf: false, Left (2) is leaf: true, Right (3) is leaf: true',
    approach: 'A node is a leaf only when both left and right child pointers are null. The root sits at the top (depth 0).',
    whyItWorks: 'Checking node != null && node.left == null && node.right == null takes O(1) time per node.',
    edgeCases: [
      'A single-node tree is both the root AND a leaf.',
      'A null node returns false because it is not a node.',
    ],
    steps: [
      {
        label: 'Build tree [1, 2, 3]',
        explanation: 'Node 1 is the root at depth 0, connected to left child 2 and right child 3.',
        narration: 'Start with root node 1 at depth 0, pointing to left child 2 and right child 3.',
        formula: 'root = 1 · height = 2 nodes · depth(1) = 0',
        activeNodes: ['1'],
        activeEdges: ['1->2', '1->3'],
        notes: { '1': 'root (d=0)', '2': 'd=1', '3': 'd=1' },
        vars: { root: 1, height: 2, depth: 0 },
        codeLines: { cpp: [16, 17, 18, 19, 20], java: [13, 14, 15], python: [13] },
        codeWhat: 'Create root (1) and link left child (2) and right child (3).',
        codeHow: 'Each TreeNode stores a value plus left and right child pointers.',
      },
      {
        label: 'Check root (1): isLeaf?',
        explanation: 'Node 1 has two children (2 and 3), so it is NOT a leaf.',
        narration: 'Check node 1. Because it has both left and right children, isLeaf returns false.',
        formula: 'isLeaf(1): left=2, right=3 → false',
        activeNodes: ['1'],
        activeEdges: ['1->2', '1->3'],
        notes: { '1': 'not leaf', '2': 'child', '3': 'child' },
        vars: { node: 1, isLeaf: 'false' },
        codeLines: { cpp: [11, 12, 23], java: [8, 9, 17], python: [8, 9, 14] },
        codeWhat: 'Test isLeaf(root) — fails because left and right are non-null.',
        codeHow: 'A leaf must have zero children.',
      },
      {
        label: 'Check left child (2): isLeaf?',
        explanation: 'Node 2 has no left or right child, so it IS a leaf.',
        narration: 'Move to node 2. Both left and right are null, so node 2 is a leaf.',
        formula: 'isLeaf(2): left=null, right=null → true',
        activeNodes: ['2'],
        foundNodes: ['2'],
        notes: { '1': 'root', '2': 'leaf ✓', '3': 'd=1' },
        vars: { node: 2, isLeaf: 'true' },
        codeLines: { cpp: [12, 24], java: [9, 18], python: [9, 15] },
        codeWhat: 'Test isLeaf(left) — both children are null, so true.',
        codeHow: 'Leaves sit at the bottom of a branch with no outgoing edges.',
      },
      {
        label: 'Check right child (3): isLeaf?',
        explanation: 'Node 3 also has no children, so it IS a leaf. Done!',
        narration: 'Finally check node 3. With no children, node 3 is also a leaf.',
        formula: 'Root: false · Left (2): true · Right (3): true',
        foundNodes: ['2', '3'],
        visitedNodes: ['1'],
        notes: { '1': 'false', '2': 'true ✓', '3': 'true ✓' },
        vars: { root: 'false', left: 'true', right: 'true' },
        codeLines: { cpp: [25], java: [19], python: [16] },
        codeWhat: 'Test isLeaf(right) → true and finish.',
        codeHow: 'Every check runs in O(1) time and O(1) space.',
        isFinal: true,
      },
    ],
  },

  'tree-2': {
    id: 'tree-2',
    title: 'Binary Tree Insert · insert(1, 2, 3, 4, 5)',
    panels: [TREE_12345],
    finalOutput: 'Level order: [1, 2, 3, 4, 5]',
    approach: 'Insert each new value at the first open left or right child found using a BFS queue.',
    whyItWorks: 'Scanning level by level fills the tree top-to-bottom, left-to-right, keeping it complete.',
    edgeCases: [
      'Empty tree → the first inserted value becomes root.',
      'Complete fill ensures height stays O(log n).',
    ],
    steps: [
      {
        label: 'insert(1) → becomes root',
        explanation: 'The tree is empty, so node 1 becomes the root.',
        narration: 'First insert 1. Since root is empty, 1 becomes the root node.',
        formula: 'root = 1',
        activeNodes: ['1'],
        notes: { '1': 'root' },
        vars: { insert: 1, queue: '[]' },
        auxLabel: 'Level order',
        auxItems: ['1'],
        codeLines: { cpp: [21, 22, 23], java: [13, 14, 15], python: [14, 15, 16, 17, 18] },
        codeWhat: 'Assign node(1) directly to root.',
        codeHow: 'When the tree is empty, no queue scan is needed.',
      },
      {
        label: 'insert(2) → left child of 1',
        explanation: 'Pop 1 from queue; its left child is empty, so attach 2.',
        narration: 'Insert 2. Check node 1: its left slot is empty, so attach 2 as left child.',
        formula: '1.left = 2',
        visitedNodes: ['1'],
        activeNodes: ['2'],
        activeEdges: ['1->2'],
        notes: { '1': 'root', '2': 'new' },
        vars: { insert: 2, cur: 1 },
        auxLabel: 'Level order',
        auxItems: ['1', '2'],
        codeLines: { cpp: [27, 28], java: [18, 19], python: [21, 22, 23, 24] },
        codeWhat: 'Attach node(2) at cur.left.',
        codeHow: 'BFS checks left before right so every level fills cleanly.',
      },
      {
        label: 'insert(3) → right child of 1',
        explanation: 'Pop 1 again; left is full (2), right is empty, so attach 3.',
        narration: 'Insert 3. Node 1 already has left child 2, so attach 3 on the right.',
        formula: '1.right = 3',
        visitedNodes: ['1', '2'],
        activeNodes: ['3'],
        activeEdges: ['1->3'],
        notes: { '3': 'new' },
        vars: { insert: 3, cur: 1 },
        auxLabel: 'Level order',
        auxItems: ['1', '2', '3'],
        codeLines: { cpp: [27, 29], java: [18, 20], python: [21, 25, 26, 27] },
        codeWhat: 'Attach node(3) at cur.right.',
        codeHow: 'Now level 1 is completely full (2 and 3).',
      },
      {
        label: 'insert(4) → left child of 2',
        explanation: '1 is full, so queue moves to 2; attach 4 as 2.left.',
        narration: 'Insert 4. Node 1 is full, so BFS pops node 2 and puts 4 on its left.',
        formula: '2.left = 4',
        visitedNodes: ['1', '2', '3'],
        activeNodes: ['4'],
        activeEdges: ['2->4'],
        notes: { '4': 'new' },
        vars: { insert: 4, cur: 2 },
        auxLabel: 'Level order',
        auxItems: ['1', '2', '3', '4'],
        codeLines: { cpp: [28, 30, 31], java: [19, 21, 22], python: [22, 23, 28, 29] },
        codeWhat: 'Enqueue 2 and 3, then attach node(4) at 2.left.',
        codeHow: 'A FIFO queue guarantees the shallowest open slot is chosen first.',
      },
      {
        label: 'insert(5) → right child of 2',
        explanation: 'Node 2 has left child 4, right is empty, so attach 5. Level order is [1, 2, 3, 4, 5].',
        narration: 'Insert 5 into the right slot of node 2. The completed level order is 1, 2, 3, 4, 5.',
        formula: 'Level order: [1, 2, 3, 4, 5]',
        foundNodes: ['1', '2', '3', '4', '5'],
        activeEdges: ['1->2', '1->3', '2->4', '2->5'],
        vars: { insert: 5, cur: 2, result: '[1,2,3,4,5]' },
        auxLabel: 'Final level order',
        auxItems: ['1', '2', '3', '4', '5'],
        codeLines: { cpp: [29, 35], java: [20, 44], python: [25, 26, 49] },
        codeWhat: 'Attach node(5) at 2.right and print level order.',
        codeHow: 'Each insertion runs in O(n) time in a plain linked binary tree.',
        isFinal: true,
      },
    ],
  },

  'tree-3': {
    id: 'tree-3',
    title: 'DFS Traversals · Pre, In & Postorder on [1, 2, 3, 4, 5]',
    panels: [TREE_12345],
    finalOutput: 'Preorder: [1, 2, 4, 5, 3], Inorder: [4, 2, 5, 1, 3], Postorder: [4, 5, 2, 3, 1]',
    approach: 'All three DFS traversals recurse left then right — only WHEN you record root.val changes.',
    whyItWorks: 'Pre = Root→L→R, In = L→Root→R, Post = L→R→Root. Every node is visited once (O(n)).',
    edgeCases: ['Empty tree returns [].', 'On a BST, Inorder always yields sorted values.'],
    steps: [
      {
        label: 'Preorder (Root → L → R): start at 1',
        explanation: 'Visit root 1 first, then dive left into 2, then 4.',
        narration: 'In preorder, record the root first: visit 1, then go left to 2, then 4.',
        formula: 'Preorder so far: [1, 2, 4]',
        activeNodes: ['4'],
        visitedNodes: ['1', '2'],
        activeEdges: ['1->2', '2->4'],
        vars: { order: 'Preorder', cur: 4 },
        auxLabel: 'Preorder',
        auxItems: ['1', '2', '4'],
        codeLines: { cpp: [12, 14, 15], java: [14, 16, 17], python: [7, 10, 11] },
        codeWhat: 'Append root.val BEFORE recursing into left and right subtrees.',
        codeHow: 'Recording on entry gives Root → Left → Right order.',
      },
      {
        label: 'Preorder complete: [1, 2, 4, 5, 3]',
        explanation: 'Backtrack to 2’s right child (5), then 1’s right child (3).',
        narration: 'Next visit 5 on the right of 2, then jump to 3. Preorder is 1, 2, 4, 5, 3.',
        formula: 'Preorder = [1, 2, 4, 5, 3]',
        foundNodes: ['1', '2', '4', '5', '3'],
        activeEdges: ['1->2', '2->4', '2->5', '1->3'],
        vars: { order: 'Preorder ✓' },
        auxLabel: 'Preorder',
        auxItems: ['1', '2', '4', '5', '3'],
        codeLines: { cpp: [16, 45], java: [18, 47], python: [12, 37] },
        codeWhat: 'Recurse right after finishing the left subtree.',
        codeHow: 'Preorder is useful for copying/serializing a tree.',
      },
      {
        label: 'Inorder (L → Root → R): [4, 2, 5, 1, 3]',
        explanation: 'Go all the way left (4), then parent (2), right (5), root (1), right (3).',
        narration: 'In inorder, go left first: 4, then parent 2, then 5, then root 1, finally 3.',
        formula: 'Inorder = [4, 2, 5, 1, 3]',
        visitedNodes: ['4', '2', '5', '3'],
        activeNodes: ['1'],
        notes: { '4': '#1', '2': '#2', '5': '#3', '1': '#4', '3': '#5' },
        vars: { order: 'Inorder ✓' },
        auxLabel: 'Inorder',
        auxItems: ['4', '2', '5', '1', '3'],
        codeLines: { cpp: [19, 21, 22, 23], java: [21, 23, 24, 25], python: [15, 18, 19, 20] },
        codeWhat: 'Append root.val BETWEEN left and right recursive calls.',
        codeHow: 'Left → Root → Right produces sorted order on any BST.',
      },
      {
        label: 'Postorder (L → R → Root): [4, 5, 2, 3, 1]',
        explanation: 'Visit both children before the parent, so root 1 is recorded last.',
        narration: 'In postorder, finish both children before the parent: 4, 5, 2, 3, and root 1 last.',
        formula: 'Postorder = [4, 5, 2, 3, 1]',
        foundNodes: ['4', '5', '2', '3', '1'],
        notes: { '4': '#1', '5': '#2', '2': '#3', '3': '#4', '1': '#5' },
        vars: { order: 'Postorder ✓', rootLast: 1 },
        auxLabel: 'Postorder',
        auxItems: ['4', '5', '2', '3', '1'],
        codeLines: { cpp: [26, 28, 29, 30, 47], java: [28, 30, 31, 32, 49], python: [23, 26, 27, 28, 39] },
        codeWhat: 'Append root.val AFTER both left and right calls return.',
        codeHow: 'Useful for safely freeing/deleting nodes bottom-up.',
        isFinal: true,
      },
    ],
  },

  'tree-4': {
    id: 'tree-4',
    title: 'Level Order (BFS) · [1, 2, 3, 4, 5, null, 6]',
    panels: [TREE_12345N6],
    finalOutput: '[[1], [2, 3], [4, 5, 6]]',
    approach: 'Use a FIFO queue. Snapshot sz = queue.size() before each level loop so nodes stay grouped by depth.',
    whyItWorks: 'Every node is enqueued at the rear and dequeued from the front exactly once → O(n) time.',
    edgeCases: ['Empty tree returns [].', 'Missing left child of 3 (null) is skipped cleanly.'],
    steps: [
      {
        label: 'Init queue with root (1)',
        explanation: 'Push root node 1 onto the rear of the queue.',
        narration: 'Start BFS by placing root node 1 into the queue.',
        formula: 'queue = [1]  ·  res = []',
        activeNodes: ['1'],
        vars: { queue: '[1]', level: 0 },
        auxLabel: 'Queue (front → rear)',
        auxItems: ['1'],
        codeLines: { cpp: [15, 16], java: [17, 18], python: [13] },
        codeWhat: 'Create queue q and enqueue root.',
        codeHow: 'FIFO ensures shallower levels finish before deeper ones.',
      },
      {
        label: 'Level 0: pop 1, push 2 & 3',
        explanation: 'Dequeue 1 into level [1], then enqueue its children 2 and 3 at the rear.',
        narration: 'Pop 1 for level 0, then enqueue children 2 and 3 at the rear of the queue.',
        formula: 'level 0 = [1]  ·  queue = [2, 3]',
        visitedNodes: ['1'],
        activeNodes: ['2', '3'],
        activeEdges: ['1->2', '1->3'],
        vars: { sz: 1, queue: '[2, 3]' },
        auxLabel: 'Queue (front → rear)',
        auxItems: ['2', '3'],
        codeLines: { cpp: [18, 21, 22, 23, 24], java: [20, 23, 24, 25, 26], python: [16, 17, 18, 19, 21] },
        codeWhat: 'Pop front node 1 and push non-null children 2 and 3.',
        codeHow: 'Capturing sz = queue.size() isolates this level cleanly.',
      },
      {
        label: 'Level 1: pop 2 & 3, push 4, 5, 6',
        explanation: 'Dequeue 2 (push 4, 5) and 3 (skip null left, push 6).',
        narration: 'For level 1, pop 2 and push 4 and 5. Then pop 3, skip null left, and push 6.',
        formula: 'level 1 = [2, 3]  ·  queue = [4, 5, 6]',
        visitedNodes: ['1', '2', '3'],
        activeNodes: ['4', '5', '6'],
        activeEdges: ['2->4', '2->5', '3->6'],
        vars: { sz: 2, queue: '[4, 5, 6]' },
        auxLabel: 'Queue (front → rear)',
        auxItems: ['4', '5', '6'],
        codeLines: { cpp: [20, 21, 23, 24], java: [22, 23, 25, 26], python: [16, 17, 19, 21] },
        codeWhat: 'Loop exactly sz=2 times to finish level 1.',
        codeHow: 'New children wait at the rear for level 2.',
      },
      {
        label: 'Level 2: pop 4, 5, 6 → done!',
        explanation: 'Dequeue 4, 5, and 6 (no children). Queue is empty — return [[1], [2, 3], [4, 5, 6]].',
        narration: 'Pop 4, 5, and 6 for level 2. The queue is now empty, giving levels 1, then 2 and 3, then 4, 5, 6.',
        formula: 'Result = [[1], [2, 3], [4, 5, 6]]',
        foundNodes: ['1', '2', '3', '4', '5', '6'],
        notes: { '1': 'L0', '2': 'L1', '3': 'L1', '4': 'L2', '5': 'L2', '6': 'L2' },
        vars: { queue: '[]', levels: 3 },
        auxLabel: 'Levels',
        auxItems: ['[1]', '[2, 3]', '[4, 5, 6]'],
        codeLines: { cpp: [26, 28, 33], java: [28, 30, 39], python: [23, 24, 33] },
        codeWhat: 'Append final level and return res.',
        codeHow: 'Time O(n), space O(w) where w is max tree width.',
        isFinal: true,
      },
    ],
  },

  'tree-5': {
    id: 'tree-5',
    title: 'Height of Binary Tree · [1, 2, 3, 4]',
    panels: [TREE_1234],
    finalOutput: 'Height (nodes): 3',
    approach: 'Recursively compute height = 1 + max(height(left), height(right)), with null returning 0.',
    whyItWorks: 'The deepest path determines the tree height, built cleanly bottom-up from the leaves.',
    edgeCases: ['Empty tree returns 0 (nodes convention).', 'Single node returns 1.'],
    steps: [
      {
        label: 'Base case at leaf 4',
        explanation: 'Both children of 4 are null (height 0), so height(4) = 1.',
        narration: 'Dive to leaf 4. Both children return 0, so node 4 has height 1.',
        formula: 'height(4) = 1 + max(0, 0) = 1',
        activeNodes: ['4'],
        notes: { '4': 'h=1' },
        vars: { node: 4, lh: 0, rh: 0, ret: 1 },
        codeLines: { cpp: [11, 12, 13], java: [12, 13, 14], python: [7, 8, 9, 10] },
        codeWhat: 'Null returns 0; leaf computes 1 + max(0, 0) = 1.',
        codeHow: 'Heights accumulate bottom-up as recursion unwinds.',
      },
      {
        label: 'Unwind to node 2',
        explanation: 'Left height is 1 (from 4), right is 0 (null), so height(2) = 2.',
        narration: 'Return to node 2. Its left height is 1 and right is 0, so height of 2 becomes 2.',
        formula: 'height(2) = 1 + max(1, 0) = 2',
        visitedNodes: ['4'],
        activeNodes: ['2'],
        activeEdges: ['2->4'],
        notes: { '4': 'h=1', '2': 'h=2' },
        vars: { node: 2, lh: 1, rh: 0, ret: 2 },
        codeLines: { cpp: [13], java: [14], python: [10] },
        codeWhat: 'Combine left=1 and right=0 at node 2.',
        codeHow: 'max picks the deeper subtree.',
      },
      {
        label: 'Evaluate right child 3',
        explanation: 'Node 3 is a leaf, so height(3) = 1.',
        narration: 'Check node 3 on the right side. As a leaf, its height is 1.',
        formula: 'height(3) = 1 + max(0, 0) = 1',
        visitedNodes: ['4', '2'],
        activeNodes: ['3'],
        notes: { '4': 'h=1', '2': 'h=2', '3': 'h=1' },
        vars: { node: 3, lh: 0, rh: 0, ret: 1 },
        codeLines: { cpp: [13], java: [14], python: [10] },
        codeWhat: 'Compute height(root.right) = 1.',
        codeHow: 'Every subtree is measured independently.',
      },
      {
        label: 'Root (1) → Height = 3',
        explanation: '1 + max(2, 1) = 3 along the path 1 → 2 → 4.',
        narration: 'At root 1, 1 plus max of 2 and 1 gives height 3 along path 1, 2, 4.',
        formula: 'height(1) = 1 + max(2, 1) = 3',
        foundNodes: ['1', '2', '4'],
        visitedNodes: ['3'],
        activeEdges: ['1->2', '2->4'],
        notes: { '1': 'h=3 ✓', '2': 'h=2', '3': 'h=1', '4': 'h=1' },
        vars: { lh: 2, rh: 1, height: '3 ✓' },
        codeLines: { cpp: [13, 18], java: [14, 23], python: [10, 15] },
        codeWhat: 'Return 1 + max(2, 1) = 3.',
        codeHow: 'Time O(n), space O(h) recursion stack.',
        isFinal: true,
      },
    ],
  },

  'tree-6': {
    id: 'tree-6',
    title: 'Count Nodes · [1, 2, 3, 4, 5]',
    panels: [TREE_12345],
    finalOutput: 'Node count: 5',
    approach: 'Return 1 + count(left) + count(right), with null returning 0.',
    whyItWorks: 'Every node contributes exactly 1 to its parent’s total, summing all nodes in O(n) time.',
    edgeCases: ['Empty tree returns 0.', 'Single node returns 1.'],
    steps: [
      {
        label: 'Count leaves 4 & 5',
        explanation: 'Both 4 and 5 are leaves, so each returns 1.',
        narration: 'Leaves 4 and 5 each have null children, so each returns a count of 1.',
        formula: 'count(4) = 1 · count(5) = 1',
        activeNodes: ['4', '5'],
        notes: { '4': 'cnt=1', '5': 'cnt=1' },
        vars: { count4: 1, count5: 1 },
        codeLines: { cpp: [10, 11, 12], java: [12, 13, 14], python: [7, 8, 9, 10] },
        codeWhat: 'Base case returns 0 for null, so each leaf returns 1.',
        codeHow: 'Counts bubble upward from leaves to root.',
      },
      {
        label: 'Subtree at 2 = 3',
        explanation: 'Node 2 adds itself (1) + left (1) + right (1) = 3.',
        narration: 'At node 2, add 1 for itself plus 1 from 4 and 1 from 5 to get 3.',
        formula: 'count(2) = 1 + 1 + 1 = 3',
        visitedNodes: ['4', '5'],
        activeNodes: ['2'],
        activeEdges: ['2->4', '2->5'],
        notes: { '4': '1', '5': '1', '2': 'cnt=3' },
        vars: { node: 2, left: 1, right: 1, ret: 3 },
        codeLines: { cpp: [12], java: [14], python: [10] },
        codeWhat: 'Sum 1 + count(4) + count(5) = 3.',
        codeHow: 'Every subtree knows its exact node count.',
      },
      {
        label: 'Right leaf 3 = 1',
        explanation: 'Node 3 is a leaf, so count(3) = 1.',
        narration: 'The right subtree at node 3 is just one leaf, returning count 1.',
        formula: 'count(3) = 1 + 0 + 0 = 1',
        visitedNodes: ['4', '5', '2'],
        activeNodes: ['3'],
        notes: { '2': '3', '3': 'cnt=1' },
        vars: { node: 3, ret: 1 },
        codeLines: { cpp: [12], java: [14], python: [10] },
        codeWhat: 'Compute count(root.right) = 1.',
        codeHow: 'Leaf nodes always return 1.',
      },
      {
        label: 'Root (1) → Total = 5',
        explanation: '1 + 3 + 1 = 5 nodes total.',
        narration: 'At root 1, 1 plus 3 from the left plus 1 from the right equals 5 nodes total.',
        formula: 'count(1) = 1 + 3 + 1 = 5',
        foundNodes: ['1', '2', '3', '4', '5'],
        notes: { '1': '5 ✓', '2': '3', '3': '1', '4': '1', '5': '1' },
        vars: { left: 3, right: 1, total: '5 ✓' },
        codeLines: { cpp: [12, 17], java: [14, 23], python: [10, 15] },
        codeWhat: 'Return 1 + 3 + 1 = 5.',
        codeHow: 'Time O(n), space O(h) recursion stack.',
        isFinal: true,
      },
    ],
  },

  'tree-7': {
    id: 'tree-7',
    title: 'Balanced Binary Tree · Two Test Cases',
    panels: [
      { ...TREE_1234, label: 'Balanced [1, 2, 3, 4]' },
      TREE_UNBALANCED,
    ],
    finalOutput: 'Balanced tree: true, Unbalanced tree: false',
    approach: 'Return height bottom-up, or -1 immediately when any node has |lh - rh| > 1.',
    whyItWorks: 'Propagating -1 avoids recomputing heights from scratch, turning O(n²) into O(n).',
    edgeCases: ['Empty tree is balanced (true).', 'Check balance at EVERY node, not just root.'],
    steps: [
      {
        label: 'Balanced tree: check node 2',
        explanation: 'Node 2 has lh=1 (node 4) and rh=0 (null): |1-0| = 1 ≤ 1 ✓.',
        narration: 'On the balanced tree, node 2 has left height 1 and right height 0, difference 1 — balanced so far.',
        formula: 'node 2: |lh(1) − rh(0)| = 1 ≤ 1  ✓',
        panelStates: [
          { activeNodes: ['2'], visitedNodes: ['4'], activeEdges: ['2->4'], notes: { '4': 'h=1', '2': 'lh=1 rh=0' } },
          {},
        ],
        vars: { tree: 'balanced', diff: 1, ok: 'true' },
        codeLines: { cpp: [14, 16, 17, 18], java: [14, 16, 17, 18], python: [11, 14, 15, 17] },
        codeWhat: 'Verify |lh - rh| <= 1 and return height 2.',
        codeHow: 'Early -1 sentinel propagates imbalance immediately.',
      },
      {
        label: 'Balanced tree: root 1 → true',
        explanation: 'At root 1, lh=2 and rh=1: |2-1| = 1 ≤ 1 → balanced = true!',
        narration: 'At root 1, left height is 2 and right height is 1, so the first tree is balanced.',
        formula: 'balanced: |2 − 1| = 1 ≤ 1  →  true',
        panelStates: [
          { foundNodes: ['1', '2', '3', '4'], notes: { '1': '✓', '2': 'h=2', '3': 'h=1', '4': 'h=1' } },
          {},
        ],
        vars: { balanced: 'true ✓' },
        codeLines: { cpp: [21, 22, 29], java: [21, 22, 36], python: [19, 25] },
        codeWhat: 'heightOrUnbalanced(balanced) returns 3 (!= -1) → true.',
        codeHow: 'Every subtree satisfied |lh - rh| <= 1.',
      },
      {
        label: 'Unbalanced tree: check node 2',
        explanation: 'Node 2 has lh=1 (node 3), rh=0 → returns height 2.',
        narration: 'Now check the second tree. Node 2 has height 2, still fine locally.',
        formula: 'unbalanced node 2: |1 − 0| = 1  →  h=2',
        panelStates: [
          { foundNodes: ['1', '2', '3', '4'] },
          { activeNodes: ['2'], visitedNodes: ['3'], activeEdges: ['2->3'], notes: { '3': 'h=1', '2': 'h=2' } },
        ],
        vars: { tree: 'unbalanced', node2: 'h=2' },
        codeLines: { cpp: [18], java: [18], python: [17] },
        codeWhat: 'Node 2 itself is valid and returns 2 to root 1.',
        codeHow: 'Imbalance shows up when root 1 compares its two sides.',
      },
      {
        label: 'Unbalanced tree: root 1 fails → false',
        explanation: 'Root 1 has lh=2, rh=0: |2-0| = 2 > 1 → returns -1 (false)!',
        narration: 'At root 1, left height is 2 while right height is 0. Difference 2 exceeds 1, returning false.',
        formula: 'unbalanced: |2 − 0| = 2 > 1  →  -1 (false)',
        panelStates: [
          { foundNodes: ['1', '2', '3', '4'] },
          { errorNodes: ['1'], visitedNodes: ['2', '3'], activeEdges: ['1->2', '2->3'], notes: { '1': 'diff=2 ✗', '2': 'h=2', '3': 'h=1' } },
        ],
        vars: { balanced: 'true ✓', unbalanced: 'false ✗' },
        codeLines: { cpp: [17, 22, 30], java: [17, 22, 37], python: [15, 16, 19, 26] },
        codeWhat: 'abs(lh - rh) > 1 triggers return -1 → isBalanced returns false.',
        codeHow: 'Single bottom-up pass runs in O(n) time, O(h) space.',
        isFinal: true,
      },
    ],
  },

  'tree-8': {
    id: 'tree-8',
    title: 'Max & Min in Binary Tree · [9, -4, 15, 7, 2]',
    panels: [TREE_MIN_MAX],
    finalOutput: 'Max: 15, Min: -4',
    approach: 'Recursively return max(node.val, leftMax, rightMax) for maximum, and min(...) for minimum.',
    whyItWorks: 'Because this is a general binary tree (not a BST), every node must be visited → O(n).',
    edgeCases: ['Use -∞ / +∞ sentinels at null so negative values like -4 work accurately.'],
    steps: [
      {
        label: 'Check root (9)',
        explanation: 'Start at 9; recurse into left subtree (-4) and right subtree (15).',
        narration: 'Start at root 9. Since the tree is unsorted, we must check both left and right subtrees.',
        formula: 'root = 9 · explore left (-4) & right (15)',
        activeNodes: ['9'],
        activeEdges: ['9->-4', '9->15'],
        vars: { cur: 9, bestMax: 9, bestMin: 9 },
        codeLines: { cpp: [12, 14, 17, 19], java: [12, 14, 17, 19], python: [7, 10, 13, 16] },
        codeWhat: 'Recurse into both children with INT_MIN / INT_MAX base cases.',
        codeHow: 'General binary trees have no ordering rule like BSTs.',
      },
      {
        label: 'Left subtree: -4, 7, 2',
        explanation: 'At -4: max(-4, 7, 2) = 7, min(-4, 7, 2) = -4!',
        narration: 'In the left subtree, 7 is the max and minus 4 is the min.',
        formula: 'subtree(-4): max=7 · min=-4',
        activeNodes: ['-4'],
        visitedNodes: ['7', '2'],
        activeEdges: ['-4->7', '-4->2'],
        notes: { '-4': 'min=-4!', '7': '7', '2': '2' },
        vars: { leftMax: 7, leftMin: -4 },
        codeLines: { cpp: [14, 19], java: [14, 19], python: [10, 16] },
        codeWhat: 'Compare -4 with children 7 and 2.',
        codeHow: 'Notice negative -4 wins the minimum comparison cleanly.',
      },
      {
        label: 'Right leaf: 15',
        explanation: 'Node 15 returns max=15 and min=15.',
        narration: 'Check the right child 15, which returns 15 for both max and min.',
        formula: 'subtree(15): max=15 · min=15',
        activeNodes: ['15'],
        visitedNodes: ['-4', '7', '2'],
        notes: { '15': 'max=15!' },
        vars: { rightMax: 15, rightMin: 15 },
        codeLines: { cpp: [14, 19], java: [14, 19], python: [10, 16] },
        codeWhat: 'Evaluate right child 15.',
        codeHow: 'Leaves return their own value.',
      },
      {
        label: 'Combine at root → Max=15, Min=-4',
        explanation: 'max(9, 7, 15) = 15 and min(9, -4, 15) = -4.',
        narration: 'Combine at root 9: maximum is 15 and minimum is minus 4.',
        formula: 'Max = 15  ·  Min = -4',
        foundNodes: ['15', '-4'],
        visitedNodes: ['9', '7', '2'],
        notes: { '15': 'Max ✓', '-4': 'Min ✓' },
        vars: { max: '15 ✓', min: '-4 ✓' },
        codeLines: { cpp: [24, 25], java: [28, 29], python: [21, 22] },
        codeWhat: 'Return Max: 15 and Min: -4.',
        codeHow: 'Time O(n), space O(h) stack depth.',
        isFinal: true,
      },
    ],
  },

  'tree-9': {
    id: 'tree-9',
    title: 'Identical Trees · a==b (true) vs a==c (false)',
    panels: [
      { ...TREE_123, label: 'Tree a [1, 2, 3]' },
      { ...TREE_123, label: 'Tree b [1, 2, 3] → c [1, 2]' },
    ],
    finalOutput: 'a == b: true, a == c: false',
    approach: 'Compare both trees in lockstep: both null → true; one null or different values → false; recurse left && right.',
    whyItWorks: 'Checks both structure and values simultaneously in O(min(n, m)) time.',
    edgeCases: ['Two empty trees are identical (true).', 'Same values with different structure return false.'],
    steps: [
      {
        label: 'Compare a vs b: roots (1 == 1)',
        explanation: 'Both roots hold value 1 — match! Now recurse into left and right.',
        narration: 'First compare trees a and b. Both roots hold 1, so recurse into both subtrees.',
        formula: 'a.root(1) == b.root(1)  ✓',
        panelStates: [
          { activeNodes: ['1'] },
          { activeNodes: ['1'] },
        ],
        vars: { pair: 'a vs b', match: 'checking' },
        codeLines: { cpp: [10, 11, 12, 13], java: [12, 13, 14, 15], python: [7, 8, 10, 12] },
        codeWhat: 'Check both roots non-null and equal, then recurse.',
        codeHow: 'If either value differed, recursion would stop immediately.',
      },
      {
        label: 'Compare a vs b: 2==2 & 3==3 → true',
        explanation: 'Both left (2==2) and right (3==3) match identically → a == b is true!',
        narration: 'Both left children are 2 and both right children are 3. So a equals b is true.',
        formula: 'a == b  →  true ✓',
        panelStates: [
          { foundNodes: ['1', '2', '3'] },
          { foundNodes: ['1', '2', '3'] },
        ],
        vars: { 'a==b': 'true ✓' },
        codeLines: { cpp: [13], java: [15], python: [12] },
        codeWhat: 'Return true && true → true.',
        codeHow: 'Both structure and node values match everywhere.',
      },
      {
        label: 'Compare a vs c: right child missing!',
        explanation: 'Tree c has NO right child (null) while tree a has node 3 → mismatch!',
        narration: 'Now compare a with c, which is missing right child 3. Null versus 3 immediately fails.',
        formula: 'a.right(3) vs c.right(null)  →  false',
        panelStates: [
          { visitedNodes: ['1', '2'], errorNodes: ['3'], notes: { '3': 'exists' } },
          { visitedNodes: ['1', '2'], errorNodes: ['3'], notes: { '3': 'null ✗' } },
        ],
        vars: { pair: 'a vs c', 'a.right': 3, 'c.right': 'null' },
        codeLines: { cpp: [12], java: [14], python: [10, 11] },
        codeWhat: 'p == null || q == null triggers immediate return false.',
        codeHow: 'Structure must match — not just shared nodes.',
      },
      {
        label: 'Final: a==b true, a==c false',
        explanation: 'Confirmed both comparisons in O(n) time.',
        narration: 'Done! a equals b is true, and a equals c is false.',
        formula: 'a == b: true  ·  a == c: false',
        panelStates: [
          { foundNodes: ['1', '2'], errorNodes: ['3'] },
          { foundNodes: ['1', '2'], errorNodes: ['3'] },
        ],
        vars: { 'a==b': 'true ✓', 'a==c': 'false ✗' },
        codeLines: { cpp: [12, 13], java: [22, 23], python: [19, 20] },
        codeWhat: 'Print true for (a, b) and false for (a, c).',
        codeHow: 'Time O(min(n, m)), space O(min(h1, h2)).',
        isFinal: true,
      },
    ],
  },

  'tree-10': {
    id: 'tree-10',
    title: 'Diameter of Binary Tree · [1, 2, 3, 4, 5]',
    panels: [TREE_12345],
    finalOutput: 'Diameter (edges): 3',
    approach: 'Compute subtree heights bottom-up while updating best = max(best, lh + rh) at every node.',
    whyItWorks: 'The longest path in edges through any node equals its left height + right height. Checking every node finds the global maximum in O(n).',
    edgeCases: [
      'Diameter might NOT pass through the root (e.g., deep left subtree).',
      'Counting edges (not nodes): path 4-2-1-3 has 4 nodes and 3 edges.',
    ],
    steps: [
      {
        label: 'Leaves 4 & 5: lh=0, rh=0',
        explanation: 'Each leaf returns height 1 to its parent (node 2).',
        narration: 'Start bottom-up at leaves 4 and 5. Each returns height 1 to node 2.',
        formula: 'h(4)=1 · h(5)=1 · best=0',
        activeNodes: ['4', '5'],
        notes: { '4': 'h=1', '5': 'h=1' },
        vars: { best: 0, h4: 1, h5: 1 },
        codeLines: { cpp: [11, 12, 16], java: [20, 21, 25], python: [10, 12, 17] },
        codeWhat: 'Base case returns 0, so leaves return height 1.',
        codeHow: 'lh + rh counts edges passing through each node.',
      },
      {
        label: 'Node 2: lh + rh = 1 + 1 = 2',
        explanation: 'Path 4 — 2 — 5 has 2 edges! Update best = 2; return h(2) = 2.',
        narration: 'At node 2, left height plus right height is 2 along path 4, 2, 5. Update best to 2.',
        formula: 'node 2: 1 + 1 = 2 → best = 2',
        activeNodes: ['2'],
        visitedNodes: ['4', '5'],
        activeEdges: ['2->4', '2->5'],
        notes: { '2': 'lh+rh=2', '4': 'h=1', '5': 'h=1' },
        vars: { node: 2, lh: 1, rh: 1, best: 2 },
        codeLines: { cpp: [15, 16], java: [24, 25], python: [16, 17] },
        codeWhat: 'best = max(0, 1 + 1) = 2; return 1 + max(1, 1) = 2.',
        codeHow: 'Even if root had no right child, this path would win!',
      },
      {
        label: 'Right leaf 3: h(3) = 1',
        explanation: 'Leaf 3 has height 1; local path is 0.',
        narration: 'Right child 3 is a leaf with height 1.',
        formula: 'h(3) = 1 · best = 2',
        activeNodes: ['3'],
        visitedNodes: ['2', '4', '5'],
        notes: { '2': 'h=2', '3': 'h=1' },
        vars: { node: 3, h3: 1, best: 2 },
        codeLines: { cpp: [14], java: [23], python: [15] },
        codeWhat: 'Compute right height rh = 1 at root 1.',
        codeHow: 'Root now compares lh=2 and rh=1.',
      },
      {
        label: 'Root 1: 2 + 1 = 3 edges ✓',
        explanation: 'Longest path is 4 → 2 → 1 → 3 (or 5 → 2 → 1 → 3), length 3 edges!',
        narration: 'At root 1, left height 2 plus right height 1 equals 3 edges along 4, 2, 1, 3. That is the diameter!',
        formula: 'Diameter = 2 + 1 = 3 edges (4—2—1—3)',
        foundNodes: ['4', '2', '1', '3'],
        visitedNodes: ['5'],
        activeEdges: ['2->4', '1->2', '1->3'],
        notes: { '1': 'best=3 ✓', '2': 'h=2', '3': 'h=1', '4': 'h=1' },
        vars: { lh: 2, rh: 1, diameter: '3 ✓' },
        codeLines: { cpp: [15, 22, 27], java: [24, 17, 34], python: [16, 20, 25] },
        codeWhat: 'Update best = max(2, 2 + 1) = 3 and return 3.',
        codeHow: 'Single DFS computes both height and diameter in O(n) time.',
        isFinal: true,
      },
    ],
  },
};

export function getTreeVisualPreset(questionId: string): TreeVisualPreset | null {
  return TREE_VISUAL_PRESETS[questionId] ?? null;
}
