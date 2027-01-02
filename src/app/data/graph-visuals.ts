export interface GraphNodeSpec {
  id: string;
  label: string;
  x: number;
  y: number;
}

export interface GraphEdgeSpec {
  from: string;
  to: string;
  directed?: boolean;
  weight?: number;
}

export interface GraphVisualStep {
  label: string;
  explanation: string;
  narration: string;
  formula: string;
  nodes?: GraphNodeSpec[];
  edges?: GraphEdgeSpec[];
  activeNodes?: string[];
  visitedNodes?: string[];
  foundNodes?: string[];
  errorNodes?: string[];
  colorA?: string[];
  colorB?: string[];
  activeEdges?: string[];
  notes?: Record<string, string>;
  auxLabel?: string;
  auxItems?: string[];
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

export interface GraphVisualPreset {
  id: string;
  title: string;
  nodes: GraphNodeSpec[];
  edges: GraphEdgeSpec[];
  finalOutput: string;
  approach: string;
  whyItWorks: string;
  edgeCases: string[];
  steps: GraphVisualStep[];
}

const G_5TREE: GraphNodeSpec[] = [
  { id: '0', label: '0', x: 100, y: 20 },
  { id: '1', label: '1', x: 56, y: 54 },
  { id: '2', label: '2', x: 144, y: 54 },
  { id: '3', label: '3', x: 40, y: 92 },
  { id: '4', label: '4', x: 160, y: 92 },
];
const E_5TREE: GraphEdgeSpec[] = [
  { from: '0', to: '1' },
  { from: '0', to: '2' },
  { from: '1', to: '3' },
  { from: '2', to: '4' },
];

const G_4MAT: GraphNodeSpec[] = [
  { id: '0', label: '0', x: 64, y: 26 },
  { id: '1', label: '1', x: 136, y: 26 },
  { id: '2', label: '2', x: 100, y: 68 },
  { id: '3', label: '3', x: 156, y: 96 },
];
const E_4MAT: GraphEdgeSpec[] = [
  { from: '0', to: '1' },
  { from: '0', to: '2' },
  { from: '1', to: '2' },
  { from: '2', to: '3' },
];

const G_6DIST: GraphNodeSpec[] = [
  { id: '0', label: '0', x: 34, y: 56 },
  { id: '1', label: '1', x: 78, y: 26 },
  { id: '2', label: '2', x: 78, y: 86 },
  { id: '3', label: '3', x: 126, y: 46 },
  { id: '4', label: '4', x: 126, y: 92 },
  { id: '5', label: '5', x: 168, y: 46 },
];
const E_6DIST: GraphEdgeSpec[] = [
  { from: '0', to: '1' }, { from: '0', to: '2' },
  { from: '1', to: '3' }, { from: '2', to: '3' },
  { from: '2', to: '4' }, { from: '3', to: '5' },
];

export const GRAPH_VISUAL_PRESETS: Record<string, GraphVisualPreset> = {
  'gr-1': {
    id: 'gr-1',
    title: 'Graph Types · Undirected, Directed & Weighted',
    nodes: [{ id: '0', label: '0', x: 64, y: 56 }, { id: '1', label: '1', x: 136, y: 56 }],
    edges: [{ from: '0', to: '1' }],
    finalOutput: 'Undirected: 0<->1, Directed: 0->1, Weighted: 0->(1, w=5)',
    approach: 'Store edges as pairs/tuples: symmetric for undirected, one-way for directed, and (neighbor, weight) for weighted graphs.',
    whyItWorks: 'Every graph algorithm builds directly on top of these three edge definitions.',
    edgeCases: ['Drag any node below to rearrange the graph!'],
    steps: [
      {
        label: 'Undirected: 0 ↔ 1',
        explanation: 'Both directions are stored so you can travel from 0 to 1 and 1 to 0.',
        narration: 'In an undirected graph, adding edge 0 and 1 connects both directions.',
        formula: '0 ↔ 1 (both adj[0] & adj[1])',
        edges: [{ from: '0', to: '1', directed: false }],
        activeNodes: ['0', '1'],
        activeEdges: ['0->1'],
        vars: { type: 'Undirected' },
        codeLines: { cpp: [12, 13], java: [16, 17], python: [2] },
        codeWhat: 'Add 1 to adj[0] and 0 to adj[1].',
        codeHow: 'Symmetric edge list represents two-way roads.',
      },
      {
        label: 'Directed: 0 → 1',
        explanation: 'Only 0 → 1 is stored; out-degree of 1 is 0.',
        narration: 'In a directed graph, the arrow goes strictly one way from 0 to 1.',
        formula: '0 → 1 (one-way arrow)',
        edges: [{ from: '0', to: '1', directed: true }],
        activeNodes: ['0'],
        visitedNodes: ['1'],
        activeEdges: ['0->1'],
        vars: { type: 'Directed' },
        codeLines: { cpp: [14], java: [18], python: [3] },
        codeWhat: 'Add 1 to adj[0] only.',
        codeHow: 'Used for prerequisites, links, and flows.',
      },
      {
        label: 'Weighted: 0 → (1, w=5)',
        explanation: 'Each edge carries a numeric cost/weight (w = 5).',
        narration: 'In a weighted graph, every edge stores a weight — here cost 5.',
        formula: '0 → (1, w = 5)',
        edges: [{ from: '0', to: '1', directed: true, weight: 5 }],
        foundNodes: ['0', '1'],
        activeEdges: ['0->1'],
        outputLabel: 'Final Output',
        outputText: 'Undirected: 0<->1, Directed: 0->1, Weighted: 0->(1, w=5)',
        vars: { weight: '5 ✓' },
        codeLines: { cpp: [15, 19], java: [19, 23], python: [4, 8] },
        codeWhat: 'Store {neighbor, weight} = {1, 5}.',
        codeHow: 'Used by Dijkstra, Prim, and Kruskal.',
        isFinal: true,
      },
    ],
  },

  'gr-2': {
    id: 'gr-2',
    title: 'Adjacency Matrix · 4 Nodes, 4 Edges',
    nodes: G_4MAT,
    edges: E_4MAT,
    finalOutput: '[[0, 1, 1, 0], [1, 0, 1, 0], [1, 1, 0, 1], [0, 0, 1, 0]]',
    approach: 'Create an n×n grid initialized to 0. For each undirected edge (u, v), set mat[u][v] = 1 and mat[v][u] = 1.',
    whyItWorks: 'Edge lookup mat[u][v] is O(1), at the cost of O(n²) memory.',
    edgeCases: ['Diagonal stays 0 when there are no self-loops.'],
    steps: [
      {
        label: 'Set 1s for (0,1), (0,2), (1,2), (2,3)',
        explanation: 'Every edge flips both mat[u][v] and mat[v][u] to 1.',
        narration: 'Mark 1 in both directions for every edge in the graph.',
        formula: 'row 0:[0,1,1,0] · row 2:[1,1,0,1]',
        foundNodes: ['0', '1', '2', '3'],
        activeEdges: ['0->1', '0->2', '1->2', '2->3'],
        auxLabel: 'Matrix rows',
        auxItems: ['[0,1,1,0]', '[1,0,1,0]', '[1,1,0,1]', '[0,0,1,0]'],
        outputLabel: 'Final Output',
        outputText: '[[0,1,1,0], [1,0,1,0], [1,1,0,1], [0,0,1,0]]',
        vars: { n: 4, edges: 4, lookup: 'O(1)' },
        codeLines: { cpp: [6, 7, 8, 9], java: [4, 5, 6, 7], python: [1, 2, 3, 4] },
        codeWhat: 'Fill symmetric 4×4 adjacency matrix.',
        codeHow: 'Best for dense graphs where E ≈ V².',
        isFinal: true,
      },
    ],
  },

  'gr-3': {
    id: 'gr-3',
    title: 'Adjacency List · 4 Nodes, 4 Edges',
    nodes: G_4MAT,
    edges: E_4MAT,
    finalOutput: '0: [1, 2], 1: [0, 2], 2: [0, 1, 3], 3: [2]',
    approach: 'Store a list of neighbors for each vertex. Uses O(V + E) space — ideal for sparse graphs.',
    whyItWorks: 'Iterating neighbors of node u only touches its real edges, never empty 0s.',
    edgeCases: ['Drag nodes to explore the exact neighbor relationships.'],
    steps: [
      {
        label: 'Populate neighbor lists',
        explanation: 'Node 2 connects to 0, 1, and 3; node 3 connects only to 2.',
        narration: 'Each vertex stores only its connected neighbors, giving space O of V plus E.',
        formula: '0:[1,2] · 1:[0,2] · 2:[0,1,3] · 3:[2]',
        foundNodes: ['2'],
        visitedNodes: ['0', '1', '3'],
        activeEdges: ['0->2', '1->2', '2->3'],
        auxLabel: 'Adj List',
        auxItems: ['0:[1,2]', '1:[0,2]', '2:[0,1,3]', '3:[2]'],
        outputLabel: 'Final Output',
        outputText: '0: [1, 2], 1: [0, 2], 2: [0, 1, 3], 3: [2]',
        vars: { space: 'O(V+E)' },
        codeLines: { cpp: [6, 7, 8, 9], java: [4, 6, 7, 8], python: [1, 2, 3, 4] },
        codeWhat: 'Append both directions for each edge.',
        codeHow: 'Preferred representation for most interview problems.',
        isFinal: true,
      },
    ],
  },

  'gr-4': {
    id: 'gr-4',
    title: 'BFS Traversal · Start at Node 0',
    nodes: G_5TREE,
    edges: E_5TREE,
    finalOutput: 'BFS order: [0, 1, 2, 3, 4]',
    approach: 'Use a FIFO queue and mark each node visited WHEN enqueuing so nodes are explored layer by layer.',
    whyItWorks: 'Layer-order expansion guarantees every node at distance d finishes before distance d+1.',
    edgeCases: ['Mark visited on enqueue (not dequeue) to prevent duplicate pushes.'],
    steps: [
      {
        label: 'Enqueue start node 0',
        explanation: 'Mark 0 visited and push into queue.',
        narration: 'Start BFS by marking node 0 visited and pushing it onto the queue.',
        formula: 'queue = [0] · order = []',
        activeNodes: ['0'],
        auxLabel: 'Queue (front → rear)',
        auxItems: ['0'],
        vars: { layer: 0, queue: '[0]' },
        codeLines: { cpp: [9, 10], java: [7, 8], python: [3, 4] },
        codeWhat: 'Seed queue with start node 0.',
        codeHow: 'FIFO explores nearest neighbors first.',
      },
      {
        label: 'Pop 0 → enqueue 1 & 2',
        explanation: 'Record 0, then enqueue distance-1 neighbors 1 and 2.',
        narration: 'Pop 0 into order, then enqueue neighbors 1 and 2.',
        formula: 'order = [0] · queue = [1, 2]',
        visitedNodes: ['0'],
        activeNodes: ['1', '2'],
        activeEdges: ['0->1', '0->2'],
        auxLabel: 'Queue',
        auxItems: ['1', '2'],
        vars: { layer: 1, order: '[0]' },
        codeLines: { cpp: [12, 13, 14, 17, 18], java: [10, 11, 14, 15], python: [6, 7, 10, 11] },
        codeWhat: 'Pop u=0, push unvisited neighbors 1, 2.',
        codeHow: 'Both neighbors sit 1 edge from 0.',
      },
      {
        label: 'Pop 1, 2 → enqueue 3, 4 → finish!',
        explanation: 'Process 1 (push 3), 2 (push 4), then 3 and 4 → [0, 1, 2, 3, 4].',
        narration: 'Process 1 and 2 to discover 3 and 4. Final BFS order is 0, 1, 2, 3, 4.',
        formula: 'BFS order: [0, 1, 2, 3, 4]',
        foundNodes: ['0', '1', '2', '3', '4'],
        activeEdges: ['0->1', '0->2', '1->3', '2->4'],
        auxLabel: 'BFS Order',
        auxItems: ['0', '1', '2', '3', '4'],
        outputLabel: 'Final Output',
        outputText: 'BFS order: [0, 1, 2, 3, 4]',
        vars: { order: '[0,1,2,3,4] ✓' },
        codeLines: { cpp: [22, 33], java: [19, 30], python: [12, 16] },
        codeWhat: 'Return final BFS traversal order.',
        codeHow: 'Time O(V + E), space O(V).',
        isFinal: true,
      },
    ],
  },

  'gr-5': {
    id: 'gr-5',
    title: 'DFS Traversal · Start at Node 0',
    nodes: G_5TREE,
    edges: E_5TREE,
    finalOutput: 'DFS order: [0, 1, 3, 2, 4]',
    approach: 'Dive as deep as possible down each branch recursively (or with a stack), backtracking only when stuck.',
    whyItWorks: 'Explores path 0→1→3 completely before visiting 2→4.',
    edgeCases: ['Track visited set to avoid infinite recursion on cyclic graphs.'],
    steps: [
      {
        label: 'Dive left: 0 → 1 → 3',
        explanation: 'Recurse deeply from 0 to 1 to 3 before touching 2!',
        narration: 'DFS dives straight down the first branch: 0, then 1, then 3.',
        formula: 'DFS so far: [0, 1, 3]',
        visitedNodes: ['0', '1'],
        activeNodes: ['3'],
        activeEdges: ['0->1', '1->3'],
        auxLabel: 'DFS Order',
        auxItems: ['0', '1', '3'],
        vars: { cur: 3, branch: 'left' },
        codeLines: { cpp: [4, 5, 6, 8], java: [3, 4, 5, 7], python: [4, 5, 6, 9] },
        codeWhat: 'Visit u and immediately recurse on its first unvisited neighbor.',
        codeHow: 'Call stack remembers where to backtrack.',
      },
      {
        label: 'Backtrack to 0 → visit 2 → 4!',
        explanation: 'No more neighbors from 3 or 1, so backtrack to 0 and explore 2 → 4.',
        narration: 'Backtrack to 0, then dive down 2 to 4. Final DFS order is 0, 1, 3, 2, 4.',
        formula: 'DFS order: [0, 1, 3, 2, 4]',
        foundNodes: ['0', '1', '3', '2', '4'],
        activeEdges: ['0->1', '1->3', '0->2', '2->4'],
        auxLabel: 'DFS Order',
        auxItems: ['0', '1', '3', '2', '4'],
        outputLabel: 'Final Output',
        outputText: 'DFS order: [0, 1, 3, 2, 4]',
        vars: { order: '[0,1,3,2,4] ✓' },
        codeLines: { cpp: [16, 27], java: [15, 26], python: [12, 16] },
        codeWhat: 'Return final DFS order.',
        codeHow: 'Time O(V + E), space O(V).',
        isFinal: true,
      },
    ],
  },

  'gr-6': {
    id: 'gr-6',
    title: 'Cycle in Undirected Graph · Triangle vs Tree',
    nodes: [{ id: '0', label: '0', x: 100, y: 24 }, { id: '1', label: '1', x: 56, y: 92 }, { id: '2', label: '2', x: 144, y: 92 }],
    edges: [{ from: '0', to: '1' }, { from: '1', to: '2' }, { from: '2', to: '0' }],
    finalOutput: 'Cyclic graph has cycle: true, Tree has cycle: false',
    approach: 'During DFS, pass parent. Seeing a visited neighbor v where v != parent proves a cycle exists.',
    whyItWorks: 'The immediate parent edge is just the road we arrived on — any OTHER visited neighbor closes a loop.',
    edgeCases: ['Loop over all vertices 0..n-1 to catch cycles in disconnected components.'],
    steps: [
      {
        label: 'Triangle: 0→1→2 sees visited 0 != parent(1) → true!',
        explanation: 'Edge (2, 0) leads back to visited node 0 (not parent 1) → cycle found!',
        narration: 'In the triangle, node 2 sees visited neighbor 0 which is not its parent 1. Cycle detected!',
        formula: 'v(0) != parent(1)  →  cycle = true ✓',
        errorNodes: ['0', '1', '2'],
        activeEdges: ['0->1', '1->2', '2->0'],
        vars: { triangle: 'true ✓' },
        codeLines: { cpp: [9, 10, 28], java: [8, 9, 26], python: [9, 10, 18] },
        codeWhat: 'Return true when a visited neighbor is not parent.',
        codeHow: 'Proves a back-edge closing a cycle.',
      },
      {
        label: 'Tree (no 1—2 edge): no cycle → false',
        explanation: 'Removing edge (1, 2) leaves a tree — DFS finishes with false.',
        narration: 'In the tree with no extra edge, DFS never hits a non-parent visited node, returning false.',
        formula: 'Tree: no back-edge  →  false',
        edges: [{ from: '0', to: '1' }, { from: '0', to: '2' }],
        foundNodes: ['0', '1', '2'],
        outputLabel: 'Final Output',
        outputText: 'Cyclic: true · Tree: false',
        vars: { cyclic: 'true ✓', tree: 'false ✓' },
        codeLines: { cpp: [13, 29], java: [12, 27], python: [11, 19] },
        codeWhat: 'Return false for acyclic tree.',
        codeHow: 'Time O(V + E), space O(V).',
        isFinal: true,
      },
    ],
  },

  'gr-7': {
    id: 'gr-7',
    title: 'Cycle in Directed Graph · 3-Color State DFS',
    nodes: [{ id: '0', label: '0', x: 100, y: 24 }, { id: '1', label: '1', x: 56, y: 92 }, { id: '2', label: '2', x: 144, y: 92 }],
    edges: [{ from: '0', to: '1', directed: true }, { from: '1', to: '2', directed: true }, { from: '2', to: '0', directed: true }],
    finalOutput: 'Cyclic directed graph: true, DAG: false',
    approach: 'Use 3 states: 0 = unvisited, 1 = visiting (on current recursion stack), 2 = done. Hitting state 1 proves a directed cycle.',
    whyItWorks: 'Only an edge to an ancestor still on the active call stack forms a directed cycle.',
    edgeCases: ['Reaching a state-2 (done) node is safe in a DAG!'],
    steps: [
      {
        label: 'Cyclic: 0→1→2→0 hits state[0]==1!',
        explanation: 'Edge 2 → 0 reaches node 0 while it is still visiting (state 1) → cycle = true!',
        narration: 'In the cyclic graph, edge 2 to 0 points back to an active visiting node. Cycle found!',
        formula: 'state[0] == 1 (on stack) → true',
        errorNodes: ['0', '1', '2'],
        activeEdges: ['0->1', '1->2', '2->0'],
        notes: { '0': 's=1', '1': 's=1', '2': 's=1' },
        vars: { cyclic: 'true ✓' },
        codeLines: { cpp: [5, 7, 26], java: [4, 6, 24], python: [4, 6, 7, 18] },
        codeWhat: 'if (state[v] == 1) return true;',
        codeHow: 'Detects a back-edge inside the active DFS path.',
      },
      {
        label: 'DAG: 0 → 1 → 2 (no back-edge) → false',
        explanation: 'Nodes mark state=2 (done) cleanly with no cycle → false.',
        narration: 'In the DAG 0 to 1 to 2, every node finishes cleanly with state 2, returning false.',
        formula: 'DAG: all state=2 → false',
        edges: [{ from: '0', to: '1', directed: true }, { from: '1', to: '2', directed: true }],
        foundNodes: ['0', '1', '2'],
        notes: { '0': 's=2', '1': 's=2', '2': 's=2' },
        outputLabel: 'Final Output',
        outputText: 'Cyclic: true · DAG: false',
        vars: { cyclic: 'true ✓', dag: 'false ✓' },
        codeLines: { cpp: [10, 11, 27], java: [9, 10, 25], python: [10, 11, 19] },
        codeWhat: 'Mark state[u]=2 when done; return false.',
        codeHow: 'Time O(V + E), space O(V).',
        isFinal: true,
      },
    ],
  },

  'gr-8': {
    id: 'gr-8',
    title: 'Connected Components · 6 Nodes, 3 Islands',
    nodes: [
      { id: '0', label: '0', x: 32, y: 36 }, { id: '1', label: '1', x: 64, y: 74 }, { id: '2', label: '2', x: 96, y: 36 },
      { id: '3', label: '3', x: 132, y: 36 }, { id: '4', label: '4', x: 132, y: 84 },
      { id: '5', label: '5', x: 170, y: 60 },
    ],
    edges: [{ from: '0', to: '1' }, { from: '1', to: '2' }, { from: '3', to: '4' }],
    finalOutput: 'Components (3): [[0, 1, 2], [3, 4], [5]]',
    approach: 'Loop i = 0..n-1; whenever !visited[i], run DFS to gather that entire component.',
    whyItWorks: 'Each unvisited seed starts a brand-new connected island, counting all components in O(V + E).',
    edgeCases: ['Isolated node 5 forms its own component [5].'],
    steps: [
      {
        label: '3 separate components found!',
        explanation: 'Island 1: [0, 1, 2] · Island 2: [3, 4] · Island 3: [5].',
        narration: 'Three DFS launches discover three separate components: 0 1 2, 3 4, and isolated node 5.',
        formula: 'Components (3): [[0,1,2], [3,4], [5]]',
        foundNodes: ['0', '1', '2'],
        activeNodes: ['3', '4'],
        visitedNodes: ['5'],
        auxLabel: 'Components',
        auxItems: ['[0, 1, 2]', '[3, 4]', '[5]'],
        outputLabel: 'Final Output',
        outputText: 'Components (3): [[0, 1, 2], [3, 4], [5]]',
        vars: { count: '3 ✓' },
        codeLines: { cpp: [15, 16, 18, 21], java: [14, 15, 17, 21], python: [11, 12, 14, 16] },
        codeWhat: 'Launch DFS from every unvisited vertex.',
        codeHow: 'Time O(V + E), space O(V).',
        isFinal: true,
      },
    ],
  },

  'gr-9': {
    id: 'gr-9',
    title: 'Bipartite Check · 4-Cycle vs Triangle',
    nodes: [{ id: '0', label: '0', x: 64, y: 28 }, { id: '1', label: '1', x: 136, y: 28 }, { id: '2', label: '2', x: 136, y: 88 }, { id: '3', label: '3', x: 64, y: 88 }],
    edges: [{ from: '0', to: '1' }, { from: '1', to: '2' }, { from: '2', to: '3' }, { from: '3', to: '0' }],
    finalOutput: '4-cycle is bipartite: true, Triangle is bipartite: false',
    approach: '2-color the graph with BFS (0 and 1). If any edge connects two same-colored nodes, it is NOT bipartite.',
    whyItWorks: 'Even cycles alternate colors cleanly; odd cycles (triangles) always collide.',
    edgeCases: ['Check disconnected components by looping over every uncolored node.'],
    steps: [
      {
        label: '4-cycle: alternates colors cleanly → true',
        explanation: 'Nodes 0 & 2 get color A; nodes 1 & 3 get color B. Zero conflicts!',
        narration: 'Coloring the 4-cycle alternates cleanly between two colors with zero conflicts — bipartite is true.',
        formula: '0,2 = color 0 · 1,3 = color 1 → true',
        colorA: ['0', '2'],
        colorB: ['1', '3'],
        notes: { '0': 'c=0', '1': 'c=1', '2': 'c=0', '3': 'c=1' },
        vars: { '4-cycle': 'true ✓' },
        codeLines: { cpp: [17, 18, 26], java: [15, 16, 24], python: [12, 13, 17] },
        codeWhat: 'Assign opposite color 1 - color[u] to unvisited neighbors.',
        codeHow: 'Even-length cycles are always 2-colorable.',
      },
      {
        label: 'Triangle: 1 and 2 share same color → false',
        explanation: 'Odd cycle forces adjacent vertices (1, 2) to match colors → return false!',
        narration: 'In a triangle, nodes 1 and 2 collide on the same color, so return false!',
        formula: 'color[1] == color[2] → false ✗',
        nodes: [{ id: '0', label: '0', x: 100, y: 24 }, { id: '1', label: '1', x: 56, y: 92 }, { id: '2', label: '2', x: 144, y: 92 }],
        edges: [{ from: '0', to: '1' }, { from: '1', to: '2' }, { from: '2', to: '0' }],
        colorA: ['0'],
        errorNodes: ['1', '2'],
        activeEdges: ['1->2'],
        outputLabel: 'Final Output',
        outputText: '4-cycle: true · Triangle: false',
        vars: { triangle: 'false ✗' },
        codeLines: { cpp: [20, 21, 34], java: [18, 19, 35], python: [15, 16, 23] },
        codeWhat: 'Return false when neighbor has same color.',
        codeHow: 'Time O(V + E), space O(V).',
        isFinal: true,
      },
    ],
  },

  'gr-10': {
    id: 'gr-10',
    title: 'Shortest Path (Unweighted BFS) · src = 0',
    nodes: G_6DIST,
    edges: E_6DIST,
    finalOutput: 'Distances from 0: [0, 1, 1, 2, 2, 3]',
    approach: 'Initialize dist = -1, set dist[0] = 0, and run BFS. The first time you reach any node v, dist[v] = dist[u] + 1 is guaranteed shortest.',
    whyItWorks: 'Because every edge has weight 1, BFS visits nodes in exact non-decreasing distance order.',
    edgeCases: ['Unreachable nodes stay at -1.'],
    steps: [
      {
        label: 'Layer 0 & 1: dist[0]=0, dist[1]=dist[2]=1',
        explanation: 'Start at 0 (dist 0); its neighbors 1 and 2 are 1 hop away.',
        narration: 'From node 0 at distance 0, neighbors 1 and 2 are reached at distance 1.',
        formula: 'dist = [0, 1, 1, -1, -1, -1]',
        activeNodes: ['1', '2'],
        visitedNodes: ['0'],
        activeEdges: ['0->1', '0->2'],
        notes: { '0': 'd=0', '1': 'd=1', '2': 'd=1' },
        auxLabel: 'Queue',
        auxItems: ['1', '2'],
        vars: { layer: 1 },
        codeLines: { cpp: [8, 9, 14, 15, 16], java: [7, 8, 12, 13, 14], python: [4, 5, 9, 10, 11] },
        codeWhat: 'Update dist[v] = dist[u] + 1 on first visit.',
        codeHow: 'Unweighted BFS guarantees shortest paths.',
      },
      {
        label: 'Layer 2 & 3 → [0, 1, 1, 2, 2, 3] ✓',
        explanation: 'Nodes 3 & 4 are at distance 2; node 5 is at distance 3 (0→1→3→5).',
        narration: 'Next layer discovers 3 and 4 at distance 2, and node 5 at distance 3!',
        formula: 'Distances: [0, 1, 1, 2, 2, 3]',
        foundNodes: ['0', '1', '2', '3', '4', '5'],
        activeEdges: ['0->1', '1->3', '3->5'],
        notes: { '0': 'd=0', '1': 'd=1', '2': 'd=1', '3': 'd=2', '4': 'd=2', '5': 'd=3' },
        auxLabel: 'Distances',
        auxItems: ['0:0', '1:1', '2:1', '3:2', '4:2', '5:3'],
        outputLabel: 'Final Output',
        outputText: 'Distances from 0: [0, 1, 1, 2, 2, 3]',
        vars: { dist5: '3 ✓' },
        codeLines: { cpp: [20, 32], java: [18, 30], python: [12, 16] },
        codeWhat: 'Return final distances array.',
        codeHow: 'Time O(V + E), space O(V).',
        isFinal: true,
      },
    ],
  },
};

export function getGraphVisualPreset(questionId: string): GraphVisualPreset | null {
  return GRAPH_VISUAL_PRESETS[questionId] ?? null;
}
