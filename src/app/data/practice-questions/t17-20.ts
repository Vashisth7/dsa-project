import { PracticeTopicGroup } from './types';

export const TOPICS_17_20: PracticeTopicGroup[] = [
  {
    id: 'graphs',
    order: 17,
    title: 'Graph Basics (Intro)',
    icon: '◎',
    description: 'Representations, BFS/DFS, cycles, components, bipartite, and shortest path.',
    questions: [
      {
        id: 'gr-1',
        title: 'What is a graph? Types (directed, undirected, weighted).',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'A graph G = (V, E) consists of vertices (nodes) connected by edges. Edges can be undirected (two-way) or directed (one-way), and weighted (carrying a cost) or unweighted.',
        sampleInput: 'edge = (0, 1), weight = 5',
        sampleOutput: 'Undirected: 0<->1, Directed: 0->1, Weighted: 0->(1, w=5)',
        timeComplexity: 'O(V + E) typical traversal',
        spaceComplexity: 'O(V + E) adjacency list',
        solutions: {
          cpp: `#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    int n = 4;
    // Undirected unweighted, directed unweighted, weighted edge {neighbor, weight}
    vector<vector<int>> undirected(n);
    vector<vector<int>> directed(n);
    vector<vector<pair<int, int>>> weighted(n);

    undirected[0].push_back(1);
    undirected[1].push_back(0);
    directed[0].push_back(1);
    weighted[0].push_back({1, 5});

    cout << "Undirected 0 -> " << undirected[0][0] << ", 1 -> " << undirected[1][0] << endl;
    cout << "Directed 0 -> " << directed[0][0] << " (out-deg of 1: " << directed[1].size() << ")" << endl;
    cout << "Weighted 0 -> (" << weighted[0][0].first << ", w=" << weighted[0][0].second << ")" << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int n = 4;
        // Undirected unweighted, directed unweighted, weighted edge [neighbor, weight]
        List<List<Integer>> undirected = new ArrayList<>();
        List<List<Integer>> directed = new ArrayList<>();
        List<List<int[]>> weighted = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            undirected.add(new ArrayList<>());
            directed.add(new ArrayList<>());
            weighted.add(new ArrayList<>());
        }

        undirected.get(0).add(1);
        undirected.get(1).add(0);
        directed.get(0).add(1);
        weighted.get(0).add(new int[]{1, 5});

        System.out.println("Undirected 0 -> " + undirected.get(0) + ", 1 -> " + undirected.get(1));
        System.out.println("Directed 0 -> " + directed.get(0) + ", 1 -> " + directed.get(1));
        System.out.println("Weighted 0 -> " + Arrays.toString(weighted.get(0).get(0)));
    }
}`,
          python: `if __name__ == "__main__":
    # Undirected unweighted, directed unweighted, weighted edge (neighbor, weight)
    undirected = {0: [1], 1: [0]}
    directed = {0: [1], 1: []}
    weighted = {0: [(1, 5)], 1: [(0, 5)]}

    print("Undirected:", undirected)
    print("Directed:", directed)
    print("Weighted:", weighted)`,
        },
      },
      {
        id: 'gr-2',
        title: 'Represent a graph using an adjacency matrix.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Use a V×V matrix where cell [u][v] stores 1 (or the edge weight) if edge u→v exists, and 0 otherwise. Edge lookup is O(1), making it ideal for dense graphs.',
        sampleInput: 'n = 4, edges = [(0, 1), (0, 2), (1, 2), (2, 3)]',
        sampleOutput: '[[0, 1, 1, 0], [1, 0, 1, 0], [1, 1, 0, 1], [0, 0, 1, 0]]',
        timeComplexity: 'O(1) edge lookup, O(V) neighbors',
        spaceComplexity: 'O(V^2)',
        solutions: {
          cpp: `#include <iostream>
#include <utility>
#include <vector>
using namespace std;

vector<vector<int>> buildMatrix(int n, const vector<pair<int, int>>& edges) {
    vector<vector<int>> mat(n, vector<int>(n, 0));
    for (auto [u, v] : edges) {
        mat[u][v] = 1;
        mat[v][u] = 1; // omit for directed graph
    }
    return mat;
}

int main() {
    int n = 4;
    vector<pair<int, int>> edges = {{0, 1}, {0, 2}, {1, 2}, {2, 3}};
    vector<vector<int>> mat = buildMatrix(n, edges);
    for (const auto& row : mat) {
        for (int val : row) cout << val << " ";
        cout << endl;
    }
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int[][] buildMatrix(int n, int[][] edges) {
        int[][] mat = new int[n][n];
        for (int[] e : edges) {
            mat[e[0]][e[1]] = 1;
            mat[e[1]][e[0]] = 1; // omit for directed graph
        }
        return mat;
    }

    public static void main(String[] args) {
        int n = 4;
        int[][] edges = {{0, 1}, {0, 2}, {1, 2}, {2, 3}};
        int[][] mat = buildMatrix(n, edges);
        for (int[] row : mat) {
            System.out.println(Arrays.toString(row));
        }
    }
}`,
          python: `def build_matrix(n: int, edges: list[tuple[int, int]]) -> list[list[int]]:
    mat = [[0] * n for _ in range(n)]
    for u, v in edges:
        mat[u][v] = 1
        mat[v][u] = 1  # omit for directed graph
    return mat

if __name__ == "__main__":
    edges = [(0, 1), (0, 2), (1, 2), (2, 3)]
    for row in build_matrix(4, edges):
        print(row)`,
        },
      },
      {
        id: 'gr-3',
        title: 'Represent a graph using an adjacency list.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Maintain a list of neighbors for each vertex. It uses space proportional to V + E, making it the standard representation for sparse graphs.',
        sampleInput: 'n = 4, edges = [(0, 1), (0, 2), (1, 2), (2, 3)]',
        sampleOutput: '0: [1, 2], 1: [0, 2], 2: [0, 1, 3], 3: [2]',
        timeComplexity: 'O(deg(u)) neighbors',
        spaceComplexity: 'O(V + E)',
        solutions: {
          cpp: `#include <iostream>
#include <utility>
#include <vector>
using namespace std;

vector<vector<int>> buildAdjList(int n, const vector<pair<int, int>>& edges) {
    vector<vector<int>> adj(n);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        adj[v].push_back(u); // omit for directed graph
    }
    return adj;
}

int main() {
    int n = 4;
    vector<pair<int, int>> edges = {{0, 1}, {0, 2}, {1, 2}, {2, 3}};
    vector<vector<int>> adj = buildAdjList(n, edges);
    for (int i = 0; i < n; ++i) {
        cout << i << ": ";
        for (int v : adj[i]) cout << v << " ";
        cout << endl;
    }
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static List<List<Integer>> buildAdjList(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]); // omit for directed graph
        }
        return adj;
    }

    public static void main(String[] args) {
        int n = 4;
        int[][] edges = {{0, 1}, {0, 2}, {1, 2}, {2, 3}};
        List<List<Integer>> adj = buildAdjList(n, edges);
        for (int i = 0; i < n; i++) {
            System.out.println(i + ": " + adj.get(i));
        }
    }
}`,
          python: `def build_adj_list(n: int, edges: list[tuple[int, int]]) -> list[list[int]]:
    adj: list[list[int]] = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)  # omit for directed graph
    return adj

if __name__ == "__main__":
    edges = [(0, 1), (0, 2), (1, 2), (2, 3)]
    for i, neighbors in enumerate(build_adj_list(4, edges)):
        print(f"{i}: {neighbors}")`,
        },
      },
      {
        id: 'gr-4',
        title: 'Implement BFS traversal.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Explore nodes level by level using a queue. Mark each neighbor as visited when enqueueing so no vertex is pushed or processed multiple times.',
        sampleInput: 'start = 0, adj = [[1, 2], [0, 3], [0, 4], [1], [2]]',
        sampleOutput: 'BFS order: [0, 1, 2, 3, 4]',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        solutions: {
          cpp: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

vector<int> bfs(int start, const vector<vector<int>>& adj) {
    vector<bool> visited(adj.size(), false);
    vector<int> order;
    queue<int> q;
    visited[start] = true;
    q.push(start);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (!visited[v]) {
                visited[v] = true;
                q.push(v);
            }
        }
    }
    return order;
}

int main() {
    vector<vector<int>> adj = {
        {1, 2},
        {0, 3},
        {0, 4},
        {1},
        {2}
    };
    vector<int> order = bfs(0, adj);
    cout << "BFS order: ";
    for (int u : order) cout << u << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static List<Integer> bfs(int start, List<List<Integer>> adj) {
        boolean[] visited = new boolean[adj.size()];
        List<Integer> order = new ArrayList<>();
        Queue<Integer> q = new ArrayDeque<>();
        visited[start] = true;
        q.offer(start);
        while (!q.isEmpty()) {
            int u = q.poll();
            order.add(u);
            for (int v : adj.get(u)) {
                if (!visited[v]) {
                    visited[v] = true;
                    q.offer(v);
                }
            }
        }
        return order;
    }

    public static void main(String[] args) {
        List<List<Integer>> adj = List.of(
            List.of(1, 2),
            List.of(0, 3),
            List.of(0, 4),
            List.of(1),
            List.of(2)
        );
        System.out.println("BFS order: " + bfs(0, adj));
    }
}`,
          python: `from collections import deque

def bfs(start: int, adj: list[list[int]]) -> list[int]:
    visited = {start}
    order, q = [], deque([start])
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            if v not in visited:
                visited.add(v)
                q.append(v)
    return order

if __name__ == "__main__":
    adj = [[1, 2], [0, 3], [0, 4], [1], [2]]
    print("BFS order:", bfs(0, adj))`,
        },
      },
      {
        id: 'gr-5',
        title: 'Implement DFS traversal.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Go as deep as possible along each branch before backtracking, using recursion (or an explicit stack) and a visited array to avoid revisiting vertices.',
        sampleInput: 'start = 0, adj = [[1, 2], [0, 3], [0, 4], [1], [2]]',
        sampleOutput: 'DFS order: [0, 1, 3, 2, 4]',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

void dfsHelper(int u, const vector<vector<int>>& adj, vector<bool>& visited, vector<int>& order) {
    visited[u] = true;
    order.push_back(u);
    for (int v : adj[u]) {
        if (!visited[v]) dfsHelper(v, adj, visited, order);
    }
}

vector<int> dfs(int start, const vector<vector<int>>& adj) {
    vector<bool> visited(adj.size(), false);
    vector<int> order;
    dfsHelper(start, adj, visited, order);
    return order;
}

int main() {
    vector<vector<int>> adj = {
        {1, 2},
        {0, 3},
        {0, 4},
        {1},
        {2}
    };
    vector<int> order = dfs(0, adj);
    cout << "DFS order: ";
    for (int u : order) cout << u << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static void dfsHelper(int u, List<List<Integer>> adj, boolean[] visited, List<Integer> order) {
        visited[u] = true;
        order.add(u);
        for (int v : adj.get(u)) {
            if (!visited[v]) dfsHelper(v, adj, visited, order);
        }
    }

    static List<Integer> dfs(int start, List<List<Integer>> adj) {
        boolean[] visited = new boolean[adj.size()];
        List<Integer> order = new ArrayList<>();
        dfsHelper(start, adj, visited, order);
        return order;
    }

    public static void main(String[] args) {
        List<List<Integer>> adj = List.of(
            List.of(1, 2),
            List.of(0, 3),
            List.of(0, 4),
            List.of(1),
            List.of(2)
        );
        System.out.println("DFS order: " + dfs(0, adj));
    }
}`,
          python: `def dfs(start: int, adj: list[list[int]]) -> list[int]:
    visited: set[int] = set()
    order: list[int] = []

    def go(u: int) -> None:
        visited.add(u)
        order.append(u)
        for v in adj[u]:
            if v not in visited:
                go(v)

    go(start)
    return order

if __name__ == "__main__":
    adj = [[1, 2], [0, 3], [0, 4], [1], [2]]
    print("DFS order:", dfs(0, adj))`,
        },
      },
      {
        id: 'gr-6',
        title: 'Detect a cycle in an undirected graph.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Run DFS tracking each node’s parent. If we encounter an already visited neighbor that is not the direct parent, the graph contains a cycle.',
        sampleInput: 'cyclic = [[1, 2], [0, 2], [0, 1]], tree = [[1, 2], [0], [0]]',
        sampleOutput: 'Cyclic graph has cycle: true, Tree has cycle: false',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

bool dfsCycle(int u, int parent, const vector<vector<int>>& adj, vector<bool>& visited) {
    visited[u] = true;
    for (int v : adj[u]) {
        if (!visited[v]) {
            if (dfsCycle(v, u, adj, visited)) return true;
        } else if (v != parent) {
            return true;
        }
    }
    return false;
}

bool hasCycleUndirected(int n, const vector<vector<int>>& adj) {
    vector<bool> visited(n, false);
    for (int i = 0; i < n; ++i) {
        if (!visited[i] && dfsCycle(i, -1, adj, visited)) return true;
    }
    return false;
}

int main() {
    vector<vector<int>> cyclic = {{1, 2}, {0, 2}, {0, 1}};
    vector<vector<int>> tree = {{1, 2}, {0}, {0}};
    cout << boolalpha;
    cout << "Cyclic graph has cycle: " << hasCycleUndirected(3, cyclic) << endl;
    cout << "Tree has cycle: " << hasCycleUndirected(3, tree) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static boolean dfsCycle(int u, int parent, List<List<Integer>> adj, boolean[] visited) {
        visited[u] = true;
        for (int v : adj.get(u)) {
            if (!visited[v]) {
                if (dfsCycle(v, u, adj, visited)) return true;
            } else if (v != parent) {
                return true;
            }
        }
        return false;
    }

    static boolean hasCycleUndirected(int n, List<List<Integer>> adj) {
        boolean[] visited = new boolean[n];
        for (int i = 0; i < n; i++) {
            if (!visited[i] && dfsCycle(i, -1, adj, visited)) return true;
        }
        return false;
    }

    public static void main(String[] args) {
        List<List<Integer>> cyclic = List.of(List.of(1, 2), List.of(0, 2), List.of(0, 1));
        List<List<Integer>> tree = List.of(List.of(1, 2), List.of(0), List.of(0));
        System.out.println("Cyclic graph has cycle: " + hasCycleUndirected(3, cyclic));
        System.out.println("Tree has cycle: " + hasCycleUndirected(3, tree));
    }
}`,
          python: `def has_cycle_undirected(n: int, adj: list[list[int]]) -> bool:
    visited = [False] * n

    def dfs(u: int, parent: int) -> bool:
        visited[u] = True
        for v in adj[u]:
            if not visited[v]:
                if dfs(v, u):
                    return True
            elif v != parent:
                return True
        return False

    return any(not visited[i] and dfs(i, -1) for i in range(n))

if __name__ == "__main__":
    cyclic = [[1, 2], [0, 2], [0, 1]]
    tree = [[1, 2], [0], [0]]
    print("Cyclic graph has cycle:", has_cycle_undirected(3, cyclic))
    print("Tree has cycle:", has_cycle_undirected(3, tree))`,
        },
      },
      {
        id: 'gr-7',
        title: 'Detect a cycle in a directed graph.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Use 3-color DFS: 0 = unvisited, 1 = currently in recursion stack, 2 = finished. Seeing an edge to a state-1 node proves a back edge and therefore a cycle.',
        sampleInput: 'cyclic = [[1], [2], [0]], dag = [[1], [2], []]',
        sampleOutput: 'Cyclic directed graph: true, DAG: false',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

bool dfsDir(int u, const vector<vector<int>>& adj, vector<int>& state) {
    state[u] = 1; // visiting
    for (int v : adj[u]) {
        if (state[v] == 1) return true;
        if (state[v] == 0 && dfsDir(v, adj, state)) return true;
    }
    state[u] = 2; // done
    return false;
}

bool hasCycleDirected(int n, const vector<vector<int>>& adj) {
    vector<int> state(n, 0);
    for (int i = 0; i < n; ++i) {
        if (state[i] == 0 && dfsDir(i, adj, state)) return true;
    }
    return false;
}

int main() {
    vector<vector<int>> cyclic = {{1}, {2}, {0}};
    vector<vector<int>> dag = {{1}, {2}, {}};
    cout << boolalpha;
    cout << "Cyclic directed graph: " << hasCycleDirected(3, cyclic) << endl;
    cout << "DAG: " << hasCycleDirected(3, dag) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static boolean dfsDir(int u, List<List<Integer>> adj, int[] state) {
        state[u] = 1; // visiting
        for (int v : adj.get(u)) {
            if (state[v] == 1) return true;
            if (state[v] == 0 && dfsDir(v, adj, state)) return true;
        }
        state[u] = 2; // done
        return false;
    }

    static boolean hasCycleDirected(int n, List<List<Integer>> adj) {
        int[] state = new int[n];
        for (int i = 0; i < n; i++) {
            if (state[i] == 0 && dfsDir(i, adj, state)) return true;
        }
        return false;
    }

    public static void main(String[] args) {
        List<List<Integer>> cyclic = List.of(List.of(1), List.of(2), List.of(0));
        List<List<Integer>> dag = List.of(List.of(1), List.of(2), List.of());
        System.out.println("Cyclic directed graph: " + hasCycleDirected(3, cyclic));
        System.out.println("DAG: " + hasCycleDirected(3, dag));
    }
}`,
          python: `def has_cycle_directed(n: int, adj: list[list[int]]) -> bool:
    state = [0] * n  # 0=unvisited, 1=visiting, 2=done

    def dfs(u: int) -> bool:
        state[u] = 1
        for v in adj[u]:
            if state[v] == 1:
                return True
            if state[v] == 0 and dfs(v):
                return True
        state[u] = 2
        return False

    return any(state[i] == 0 and dfs(i) for i in range(n))

if __name__ == "__main__":
    cyclic = [[1], [2], [0]]
    dag = [[1], [2], []]
    print("Cyclic directed graph:", has_cycle_directed(3, cyclic))
    print("DAG:", has_cycle_directed(3, dag))`,
        },
      },
      {
        id: 'gr-8',
        title: 'Find connected components in a graph.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Iterate through all vertices; each unvisited vertex starts a new DFS/BFS that marks and collects its entire connected component.',
        sampleInput: 'n = 6, adj = [[1], [0, 2], [1], [4], [3], []]',
        sampleOutput: 'Components (3): [[0, 1, 2], [3, 4], [5]]',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

void collect(int u, const vector<vector<int>>& adj, vector<bool>& visited, vector<int>& comp) {
    visited[u] = true;
    comp.push_back(u);
    for (int v : adj[u]) {
        if (!visited[v]) collect(v, adj, visited, comp);
    }
}

vector<vector<int>> connectedComponents(int n, const vector<vector<int>>& adj) {
    vector<bool> visited(n, false);
    vector<vector<int>> comps;
    for (int i = 0; i < n; ++i) {
        if (!visited[i]) {
            comps.emplace_back();
            collect(i, adj, visited, comps.back());
        }
    }
    return comps;
}

int main() {
    vector<vector<int>> adj = {
        {1},
        {0, 2},
        {1},
        {4},
        {3},
        {}
    };
    vector<vector<int>> comps = connectedComponents(6, adj);
    cout << "Components (" << comps.size() << "):" << endl;
    for (const auto& comp : comps) {
        cout << "[";
        for (size_t i = 0; i < comp.size(); ++i) {
            cout << comp[i] << (i + 1 < comp.size() ? ", " : "");
        }
        cout << "]" << endl;
    }
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static void collect(int u, List<List<Integer>> adj, boolean[] visited, List<Integer> comp) {
        visited[u] = true;
        comp.add(u);
        for (int v : adj.get(u)) {
            if (!visited[v]) collect(v, adj, visited, comp);
        }
    }

    static List<List<Integer>> connectedComponents(int n, List<List<Integer>> adj) {
        boolean[] visited = new boolean[n];
        List<List<Integer>> comps = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if (!visited[i]) {
                List<Integer> comp = new ArrayList<>();
                collect(i, adj, visited, comp);
                comps.add(comp);
            }
        }
        return comps;
    }

    public static void main(String[] args) {
        List<List<Integer>> adj = List.of(
            List.of(1),
            List.of(0, 2),
            List.of(1),
            List.of(4),
            List.of(3),
            List.of()
        );
        System.out.println("Components: " + connectedComponents(6, adj));
    }
}`,
          python: `def connected_components(n: int, adj: list[list[int]]) -> list[list[int]]:
    visited = [False] * n
    comps: list[list[int]] = []

    def dfs(u: int, comp: list[int]) -> None:
        visited[u] = True
        comp.append(u)
        for v in adj[u]:
            if not visited[v]:
                dfs(v, comp)

    for i in range(n):
        if not visited[i]:
            comp: list[int] = []
            dfs(i, comp)
            comps.append(comp)
    return comps

if __name__ == "__main__":
    adj = [[1], [0, 2], [1], [4], [3], []]
    print("Components:", connected_components(6, adj))`,
        },
      },
      {
        id: 'gr-9',
        title: 'Check if a graph is bipartite.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Attempt to 2-color every component using BFS. If any edge connects two vertices with the same color, the graph contains an odd cycle and is not bipartite.',
        sampleInput: '4-cycle = [[1, 3], [0, 2], [1, 3], [0, 2]], triangle = [[1, 2], [0, 2], [0, 1]]',
        sampleOutput: '4-cycle is bipartite: true, Triangle is bipartite: false',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        solutions: {
          cpp: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

bool isBipartite(const vector<vector<int>>& adj) {
    int n = static_cast<int>(adj.size());
    vector<int> color(n, -1);
    for (int i = 0; i < n; ++i) {
        if (color[i] != -1) continue;
        queue<int> q;
        color[i] = 0;
        q.push(i);
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (int v : adj[u]) {
                if (color[v] == -1) {
                    color[v] = 1 - color[u];
                    q.push(v);
                } else if (color[v] == color[u]) {
                    return false;
                }
            }
        }
    }
    return true;
}

int main() {
    vector<vector<int>> evenCycle = {{1, 3}, {0, 2}, {1, 3}, {0, 2}};
    vector<vector<int>> triangle = {{1, 2}, {0, 2}, {0, 1}};
    cout << boolalpha;
    cout << "4-cycle is bipartite: " << isBipartite(evenCycle) << endl;
    cout << "Triangle is bipartite: " << isBipartite(triangle) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static boolean isBipartite(List<List<Integer>> adj) {
        int n = adj.size();
        int[] color = new int[n];
        Arrays.fill(color, -1);
        for (int i = 0; i < n; i++) {
            if (color[i] != -1) continue;
            Queue<Integer> q = new ArrayDeque<>();
            color[i] = 0;
            q.offer(i);
            while (!q.isEmpty()) {
                int u = q.poll();
                for (int v : adj.get(u)) {
                    if (color[v] == -1) {
                        color[v] = 1 - color[u];
                        q.offer(v);
                    } else if (color[v] == color[u]) {
                        return false;
                    }
                }
            }
        }
        return true;
    }

    public static void main(String[] args) {
        List<List<Integer>> evenCycle = List.of(
            List.of(1, 3), List.of(0, 2), List.of(1, 3), List.of(0, 2)
        );
        List<List<Integer>> triangle = List.of(
            List.of(1, 2), List.of(0, 2), List.of(0, 1)
        );
        System.out.println("4-cycle is bipartite: " + isBipartite(evenCycle));
        System.out.println("Triangle is bipartite: " + isBipartite(triangle));
    }
}`,
          python: `from collections import deque

def is_bipartite(adj: list[list[int]]) -> bool:
    color = [-1] * len(adj)
    for i in range(len(adj)):
        if color[i] != -1:
            continue
        color[i] = 0
        q = deque([i])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if color[v] == -1:
                    color[v] = 1 - color[u]
                    q.append(v)
                elif color[v] == color[u]:
                    return False
    return True

if __name__ == "__main__":
    even_cycle = [[1, 3], [0, 2], [1, 3], [0, 2]]
    triangle = [[1, 2], [0, 2], [0, 1]]
    print("4-cycle is bipartite:", is_bipartite(even_cycle))
    print("Triangle is bipartite:", is_bipartite(triangle))`,
        },
      },
      {
        id: 'gr-10',
        title: 'Find the shortest path in an unweighted graph (BFS).',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Because BFS visits nodes in increasing order of edge count from the source, the first time a vertex is reached yields its shortest distance.',
        sampleInput: 'src = 0, adj = [[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]',
        sampleOutput: 'Distances from 0: [0, 1, 1, 2, 2, 3]',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        solutions: {
          cpp: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

vector<int> shortestDistances(int src, const vector<vector<int>>& adj) {
    vector<int> dist(adj.size(), -1);
    queue<int> q;
    dist[src] = 0;
    q.push(src);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int v : adj[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
    return dist;
}

int main() {
    vector<vector<int>> adj = {
        {1, 2},
        {0, 3},
        {0, 3, 4},
        {1, 2, 5},
        {2},
        {3}
    };
    vector<int> dist = shortestDistances(0, adj);
    cout << "Distances from 0: ";
    for (int d : dist) cout << d << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int[] shortestDistances(int src, List<List<Integer>> adj) {
        int[] dist = new int[adj.size()];
        Arrays.fill(dist, -1);
        Queue<Integer> q = new ArrayDeque<>();
        dist[src] = 0;
        q.offer(src);
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : adj.get(u)) {
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    q.offer(v);
                }
            }
        }
        return dist;
    }

    public static void main(String[] args) {
        List<List<Integer>> adj = List.of(
            List.of(1, 2),
            List.of(0, 3),
            List.of(0, 3, 4),
            List.of(1, 2, 5),
            List.of(2),
            List.of(3)
        );
        System.out.println("Distances from 0: " + Arrays.toString(shortestDistances(0, adj)));
    }
}`,
          python: `from collections import deque

def shortest_distances(src: int, adj: list[list[int]]) -> list[int]:
    dist = [-1] * len(adj)
    dist[src] = 0
    q = deque([src])
    while q:
        u = q.popleft()
        for v in adj[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                q.append(v)
    return dist

if __name__ == "__main__":
    adj = [[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2], [3]]
    print("Distances from 0:", shortest_distances(0, adj))`,
        },
      },
    ],
  },
  {
    id: 'dp',
    order: 18,
    title: 'Dynamic Programming Basics (Intro)',
    icon: 'DP',
    description: 'Memoization vs tabulation, knapsack, LCS, LIS, coins, and edit distance.',
    questions: [
      {
        id: 'dp-1',
        title: 'What is dynamic programming? When to use it?',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'Dynamic programming solves optimization or counting problems by caching results of overlapping subproblems. Use it when a problem exhibits both optimal substructure and overlapping subproblems.',
        sampleInput: 'n = 5',
        sampleOutput: 'Ways for n=5: 8',
        timeComplexity: 'O(states × transition)',
        spaceComplexity: 'O(states)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

// Optimal substructure: f(n) depends on f(n-1) and f(n-2)
// Overlapping subproblems: cached in dp[] instead of recomputed
int countWays(int n) {
    if (n <= 1) return 1;
    vector<int> dp(n + 1, 0);
    dp[0] = dp[1] = 1;
    for (int i = 2; i <= n; ++i) dp[i] = dp[i - 1] + dp[i - 2];
    return dp[n];
}

int main() {
    int n = 5;
    cout << "Ways for n=" << n << ": " << countWays(n) << endl;
    return 0;
}`,
          java: `public class Main {
    // Optimal substructure + overlapping subproblems
    static int countWays(int n) {
        if (n <= 1) return 1;
        int[] dp = new int[n + 1];
        dp[0] = dp[1] = 1;
        for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
        return dp[n];
    }

    public static void main(String[] args) {
        int n = 5;
        System.out.println("Ways for n=" + n + ": " + countWays(n));
    }
}`,
          python: `# Optimal substructure + overlapping subproblems
def count_ways(n: int) -> int:
    if n <= 1:
        return 1
    dp = [0] * (n + 1)
    dp[0] = dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]

if __name__ == "__main__":
    n = 5
    print(f"Ways for n={n}:", count_ways(n))`,
        },
      },
      {
        id: 'dp-2',
        title: 'Explain memoization vs tabulation.',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'Memoization is top-down recursion that caches results on demand, computing only reachable states. Tabulation is bottom-up iteration that fills a DP table in dependency order, avoiding recursion stack overhead.',
        sampleInput: 'n = 10',
        sampleOutput: 'fibMemo(10) = 55, fibTab(10) = 55',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int fibMemo(int n, vector<int>& memo) {
    if (n <= 1) return n;
    if (memo[n] != -1) return memo[n];
    return memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
}

int fibTab(int n) {
    if (n <= 1) return n;
    vector<int> dp(n + 1, 0);
    dp[1] = 1;
    for (int i = 2; i <= n; ++i) dp[i] = dp[i - 1] + dp[i - 2];
    return dp[n];
}

int main() {
    int n = 10;
    vector<int> memo(n + 1, -1);
    cout << "fibMemo(" << n << ") = " << fibMemo(n, memo) << endl;
    cout << "fibTab(" << n << ") = " << fibTab(n) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int fibMemo(int n, int[] memo) {
        if (n <= 1) return n;
        if (memo[n] != -1) return memo[n];
        return memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
    }

    static int fibTab(int n) {
        if (n <= 1) return n;
        int[] dp = new int[n + 1];
        dp[1] = 1;
        for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
        return dp[n];
    }

    public static void main(String[] args) {
        int n = 10;
        int[] memo = new int[n + 1];
        Arrays.fill(memo, -1);
        System.out.println("fibMemo(" + n + ") = " + fibMemo(n, memo));
        System.out.println("fibTab(" + n + ") = " + fibTab(n));
    }
}`,
          python: `from functools import lru_cache

@lru_cache(maxsize=None)
def fib_memo(n: int) -> int:
    return n if n <= 1 else fib_memo(n - 1) + fib_memo(n - 2)

def fib_tab(n: int) -> int:
    if n <= 1:
        return n
    dp = [0] * (n + 1)
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]

if __name__ == "__main__":
    n = 10
    print(f"fib_memo({n}) =", fib_memo(n))
    print(f"fib_tab({n}) =", fib_tab(n))`,
        },
      },
      {
        id: 'dp-3',
        title: 'Compute the nth Fibonacci number using DP.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'Since each state depends only on the previous two values, keep two rolling variables instead of a full array to compute F(n) in O(n) time and O(1) space.',
        sampleInput: 'n = 10',
        sampleOutput: 'fib(10) = 55',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

int fib(int n) {
    if (n <= 1) return n;
    int a = 0, b = 1;
    for (int i = 2; i <= n; ++i) {
        int c = a + b;
        a = b;
        b = c;
    }
    return b;
}

int main() {
    int n = 10;
    cout << "fib(" << n << ") = " << fib(n) << endl;
    return 0;
}`,
          java: `public class Main {
    static int fib(int n) {
        if (n <= 1) return n;
        int a = 0, b = 1;
        for (int i = 2; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }
        return b;
    }

    public static void main(String[] args) {
        int n = 10;
        System.out.println("fib(" + n + ") = " + fib(n));
    }
}`,
          python: `def fib(n: int) -> int:
    if n <= 1:
        return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b

if __name__ == "__main__":
    n = 10
    print(f"fib({n}) =", fib(n))`,
        },
      },
      {
        id: 'dp-4',
        title: 'Climbing stairs problem using DP.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'You can reach step i from either step i-1 (1-step hop) or step i-2 (2-step hop), so ways[i] = ways[i-1] + ways[i-2].',
        sampleInput: 'n = 5',
        sampleOutput: 'Ways to climb 5 stairs: 8',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <iostream>
using namespace std;

int climbStairs(int n) {
    if (n <= 2) return n;
    int prev2 = 1, prev1 = 2;
    for (int i = 3; i <= n; ++i) {
        int cur = prev1 + prev2;
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}

int main() {
    int n = 5;
    cout << "Ways to climb " << n << " stairs: " << climbStairs(n) << endl;
    return 0;
}`,
          java: `public class Main {
    static int climbStairs(int n) {
        if (n <= 2) return n;
        int prev2 = 1, prev1 = 2;
        for (int i = 3; i <= n; i++) {
            int cur = prev1 + prev2;
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }

    public static void main(String[] args) {
        int n = 5;
        System.out.println("Ways to climb " + n + " stairs: " + climbStairs(n));
    }
}`,
          python: `def climb_stairs(n: int) -> int:
    if n <= 2:
        return n
    prev2, prev1 = 1, 2
    for _ in range(3, n + 1):
        prev2, prev1 = prev1, prev1 + prev2
    return prev1

if __name__ == "__main__":
    n = 5
    print(f"Ways to climb {n} stairs:", climb_stairs(n))`,
        },
      },
      {
        id: 'dp-5',
        title: '0/1 Knapsack problem.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Use a 1D DP array where dp[w] holds the maximum value achievable with capacity w. Iterate capacities backwards for each item so every item is considered at most once.',
        sampleInput: 'W = 50, wt = [10, 20, 30], val = [60, 100, 120]',
        sampleOutput: 'Max value: 220',
        timeComplexity: 'O(n × W)',
        spaceComplexity: 'O(W)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int knapsack01(int W, const vector<int>& wt, const vector<int>& val) {
    vector<int> dp(W + 1, 0);
    for (size_t i = 0; i < wt.size(); ++i) {
        for (int w = W; w >= wt[i]; --w) {
            dp[w] = max(dp[w], dp[w - wt[i]] + val[i]);
        }
    }
    return dp[W];
}

int main() {
    vector<int> wt = {10, 20, 30};
    vector<int> val = {60, 100, 120};
    int W = 50;
    cout << "Max value: " << knapsack01(W, wt, val) << endl;
    return 0;
}`,
          java: `public class Main {
    static int knapsack01(int W, int[] wt, int[] val) {
        int[] dp = new int[W + 1];
        for (int i = 0; i < wt.length; i++) {
            for (int w = W; w >= wt[i]; w--) {
                dp[w] = Math.max(dp[w], dp[w - wt[i]] + val[i]);
            }
        }
        return dp[W];
    }

    public static void main(String[] args) {
        int[] wt = {10, 20, 30};
        int[] val = {60, 100, 120};
        int W = 50;
        System.out.println("Max value: " + knapsack01(W, wt, val));
    }
}`,
          python: `def knapsack_01(cap: int, wt: list[int], val: list[int]) -> int:
    dp = [0] * (cap + 1)
    for weight, value in zip(wt, val):
        for w in range(cap, weight - 1, -1):
            dp[w] = max(dp[w], dp[w - weight] + value)
    return dp[cap]

if __name__ == "__main__":
    wt = [10, 20, 30]
    val = [60, 100, 120]
    print("Max value:", knapsack_01(50, wt, val))`,
        },
      },
      {
        id: 'dp-6',
        title: 'Longest Common Subsequence (LCS).',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Build a 2D table where dp[i][j] is the LCS length of prefixes s1[0..i) and s2[0..j). Matching characters extend dp[i-1][j-1] by 1; otherwise take max(dp[i-1][j], dp[i][j-1]).',
        sampleInput: 'a = "abcde", b = "ace"',
        sampleOutput: 'LCS length: 3',
        timeComplexity: 'O(m × n)',
        spaceComplexity: 'O(m × n)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int lcs(const string& a, const string& b) {
    int m = static_cast<int>(a.size()), n = static_cast<int>(b.size());
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
    for (int i = 1; i <= m; ++i) {
        for (int j = 1; j <= n; ++j) {
            if (a[i - 1] == b[j - 1]) dp[i][j] = 1 + dp[i - 1][j - 1];
            else dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
        }
    }
    return dp[m][n];
}

int main() {
    string a = "abcde", b = "ace";
    cout << "LCS length: " << lcs(a, b) << endl;
    return 0;
}`,
          java: `public class Main {
    static int lcs(String a, String b) {
        int m = a.length(), n = b.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (a.charAt(i - 1) == b.charAt(j - 1)) dp[i][j] = 1 + dp[i - 1][j - 1];
                else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
        return dp[m][n];
    }

    public static void main(String[] args) {
        System.out.println("LCS length: " + lcs("abcde", "ace"));
    }
}`,
          python: `def lcs(a: str, b: str) -> int:
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = 1 + dp[i - 1][j - 1]
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]

if __name__ == "__main__":
    print("LCS length:", lcs("abcde", "ace"))`,
        },
      },
      {
        id: 'dp-7',
        title: 'Longest Increasing Subsequence (LIS).',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Classic DP sets dp[i] to the longest strictly increasing subsequence ending at index i by checking all earlier j < i with nums[j] < nums[i].',
        sampleInput: '[10, 9, 2, 5, 3, 7, 101, 18]',
        sampleOutput: 'LIS length: 4',
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int lengthOfLIS(const vector<int>& nums) {
    if (nums.empty()) return 0;
    vector<int> dp(nums.size(), 1);
    int best = 1;
    for (int i = 1; i < static_cast<int>(nums.size()); ++i) {
        for (int j = 0; j < i; ++j) {
            if (nums[j] < nums[i]) dp[i] = max(dp[i], dp[j] + 1);
        }
        best = max(best, dp[i]);
    }
    return best;
}

int main() {
    vector<int> nums = {10, 9, 2, 5, 3, 7, 101, 18};
    cout << "LIS length: " << lengthOfLIS(nums) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int lengthOfLIS(int[] nums) {
        if (nums.length == 0) return 0;
        int[] dp = new int[nums.length];
        Arrays.fill(dp, 1);
        int best = 1;
        for (int i = 1; i < nums.length; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
            }
            best = Math.max(best, dp[i]);
        }
        return best;
    }

    public static void main(String[] args) {
        int[] nums = {10, 9, 2, 5, 3, 7, 101, 18};
        System.out.println("LIS length: " + lengthOfLIS(nums));
    }
}`,
          python: `def length_of_lis(nums: list[int]) -> int:
    if not nums:
        return 0
    dp = [1] * len(nums)
    for i in range(1, len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)

if __name__ == "__main__":
    nums = [10, 9, 2, 5, 3, 7, 101, 18]
    print("LIS length:", length_of_lis(nums))`,
        },
      },
      {
        id: 'dp-8',
        title: 'Coin change problem.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Bottom-up DP computes dp[a], the fewest coins needed to make amount a, by taking min(dp[a], 1 + dp[a - coin]) across all coins.',
        sampleInput: 'coins = [1, 2, 5], amount = 11',
        sampleOutput: 'Min coins for 11: 3',
        timeComplexity: 'O(amount × k)',
        spaceComplexity: 'O(amount)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int coinChange(const vector<int>& coins, int amount) {
    const int INF = amount + 1;
    vector<int> dp(amount + 1, INF);
    dp[0] = 0;
    for (int a = 1; a <= amount; ++a) {
        for (int c : coins) {
            if (c <= a) dp[a] = min(dp[a], dp[a - c] + 1);
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}

int main() {
    vector<int> coins = {1, 2, 5};
    int amount = 11;
    cout << "Min coins for " << amount << ": " << coinChange(coins, amount) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int coinChange(int[] coins, int amount) {
        int inf = amount + 1;
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, inf);
        dp[0] = 0;
        for (int a = 1; a <= amount; a++) {
            for (int c : coins) {
                if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }

    public static void main(String[] args) {
        int[] coins = {1, 2, 5};
        int amount = 11;
        System.out.println("Min coins for " + amount + ": " + coinChange(coins, amount));
    }
}`,
          python: `def coin_change(coins: list[int], amount: int) -> int:
    inf = amount + 1
    dp = [inf] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return -1 if dp[amount] > amount else dp[amount]

if __name__ == "__main__":
    print("Min coins for 11:", coin_change([1, 2, 5], 11))`,
        },
      },
      {
        id: 'dp-9',
        title: 'Edit distance problem.',
        difficulty: 'Hard',
        kind: 'code',
        explanation:
          'Define dp[i][j] as the minimum insert, delete, or replace edits to convert a[0..i) into b[0..j). Equal chars copy dp[i-1][j-1]; otherwise take 1 + min of the three neighbor cells.',
        sampleInput: 'a = "horse", b = "ros"',
        sampleOutput: 'Edit distance: 3',
        timeComplexity: 'O(m × n)',
        spaceComplexity: 'O(m × n)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int minDistance(const string& a, const string& b) {
    int m = static_cast<int>(a.size()), n = static_cast<int>(b.size());
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
    for (int i = 0; i <= m; ++i) dp[i][0] = i;
    for (int j = 0; j <= n; ++j) dp[0][j] = j;
    for (int i = 1; i <= m; ++i) {
        for (int j = 1; j <= n; ++j) {
            if (a[i - 1] == b[j - 1]) dp[i][j] = dp[i - 1][j - 1];
            else dp[i][j] = 1 + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]});
        }
    }
    return dp[m][n];
}

int main() {
    string a = "horse", b = "ros";
    cout << "Edit distance: " << minDistance(a, b) << endl;
    return 0;
}`,
          java: `public class Main {
    static int minDistance(String a, String b) {
        int m = a.length(), n = b.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (a.charAt(i - 1) == b.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1];
                else dp[i][j] = 1 + Math.min(dp[i - 1][j - 1],
                                             Math.min(dp[i - 1][j], dp[i][j - 1]));
            }
        }
        return dp[m][n];
    }

    public static void main(String[] args) {
        System.out.println("Edit distance: " + minDistance("horse", "ros"));
    }
}`,
          python: `def min_distance(a: str, b: str) -> int:
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[m][n]

if __name__ == "__main__":
    print("Edit distance:", min_distance("horse", "ros"))`,
        },
      },
      {
        id: 'dp-10',
        title: 'Maximum sum of non-adjacent elements.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'At each index, choose between skipping the element (keep prev1) or taking it (add to prev2). Rolling variables track the best sum in O(1) space (House Robber pattern).',
        sampleInput: '[2, 7, 9, 3, 1]',
        sampleOutput: 'Max non-adjacent sum: 12',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int maxNonAdjacentSum(const vector<int>& nums) {
    int prev2 = 0, prev1 = 0;
    for (int x : nums) {
        int cur = max(prev1, prev2 + x);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}

int main() {
    vector<int> nums = {2, 7, 9, 3, 1};
    cout << "Max non-adjacent sum: " << maxNonAdjacentSum(nums) << endl;
    return 0;
}`,
          java: `public class Main {
    static int maxNonAdjacentSum(int[] nums) {
        int prev2 = 0, prev1 = 0;
        for (int x : nums) {
            int cur = Math.max(prev1, prev2 + x);
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }

    public static void main(String[] args) {
        int[] nums = {2, 7, 9, 3, 1};
        System.out.println("Max non-adjacent sum: " + maxNonAdjacentSum(nums));
    }
}`,
          python: `def max_non_adjacent_sum(nums: list[int]) -> int:
    prev2 = prev1 = 0
    for x in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    return prev1

if __name__ == "__main__":
    print("Max non-adjacent sum:", max_non_adjacent_sum([2, 7, 9, 3, 1]))`,
        },
      },
    ],
  },
  {
    id: 'greedy',
    order: 19,
    title: 'Greedy Basics (Intro)',
    icon: '★',
    description: 'Greedy choice property, activity selection, fractional knapsack, and jumps.',
    questions: [
      {
        id: 'grd-1',
        title: 'What is a greedy algorithm? When does it work?',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'A greedy algorithm makes the locally optimal choice at each step without backtracking. It yields a global optimum only when the problem has both optimal substructure and the greedy-choice property.',
        sampleInput: 'durations = [4, 2, 1, 3], budget = 6',
        sampleOutput: 'Max tasks within budget 6: 3',
        timeComplexity: 'Often O(n log n) due to sorting',
        spaceComplexity: 'O(1) to O(n)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

// Example: maximize tasks completed given a time budget (pick shortest first)
int maxTasks(vector<int>& durations, int budget) {
    sort(durations.begin(), durations.end());
    int count = 0;
    for (int d : durations) {
        if (d > budget) break;
        budget -= d;
        ++count;
    }
    return count;
}

int main() {
    vector<int> durations = {4, 2, 1, 3};
    int budget = 6;
    cout << "Max tasks within budget " << budget << ": " << maxTasks(durations, budget) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    // Example: maximize tasks completed given a time budget (pick shortest first)
    static int maxTasks(int[] durations, int budget) {
        Arrays.sort(durations);
        int count = 0;
        for (int d : durations) {
            if (d > budget) break;
            budget -= d;
            count++;
        }
        return count;
    }

    public static void main(String[] args) {
        int[] durations = {4, 2, 1, 3};
        int budget = 6;
        System.out.println("Max tasks within budget " + budget + ": " + maxTasks(durations, budget));
    }
}`,
          python: `# Example: maximize tasks completed given a time budget (pick shortest first)
def max_tasks(durations: list[int], budget: int) -> int:
    count = 0
    for d in sorted(durations):
        if d > budget:
            break
        budget -= d
        count += 1
    return count

if __name__ == "__main__":
    print("Max tasks within budget 6:", max_tasks([4, 2, 1, 3], 6))`,
        },
      },
      {
        id: 'grd-2',
        title: 'Activity selection problem.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Sort activities by finish time and greedily pick each activity whose start time is at or after the last selected finish time, leaving maximum room for remaining activities.',
        sampleInput: 'acts = [(1, 2), (3, 4), (0, 6), (5, 7), (8, 9), (5, 9)]',
        sampleOutput: 'Max non-overlapping activities: 4',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <climits>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int maxActivities(vector<pair<int, int>>& acts) {
    sort(acts.begin(), acts.end(), [](const pair<int, int>& a, const pair<int, int>& b) {
        return a.second < b.second; // sort by finish time
    });
    int count = 0, lastEnd = INT_MIN;
    for (auto [start, end] : acts) {
        if (start >= lastEnd) {
            ++count;
            lastEnd = end;
        }
    }
    return count;
}

int main() {
    vector<pair<int, int>> acts = {{1, 2}, {3, 4}, {0, 6}, {5, 7}, {8, 9}, {5, 9}};
    cout << "Max non-overlapping activities: " << maxActivities(acts) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int maxActivities(int[][] acts) {
        Arrays.sort(acts, Comparator.comparingInt(a -> a[1])); // sort by finish time
        int count = 0, lastEnd = Integer.MIN_VALUE;
        for (int[] a : acts) {
            if (a[0] >= lastEnd) {
                count++;
                lastEnd = a[1];
            }
        }
        return count;
    }

    public static void main(String[] args) {
        int[][] acts = {{1, 2}, {3, 4}, {0, 6}, {5, 7}, {8, 9}, {5, 9}};
        System.out.println("Max non-overlapping activities: " + maxActivities(acts));
    }
}`,
          python: `def max_activities(acts: list[tuple[int, int]]) -> int:
    acts = sorted(acts, key=lambda x: x[1])  # sort by finish time
    count, last_end = 0, float('-inf')
    for start, end in acts:
        if start >= last_end:
            count += 1
            last_end = end
    return count

if __name__ == "__main__":
    acts = [(1, 2), (3, 4), (0, 6), (5, 7), (8, 9), (5, 9)]
    print("Max non-overlapping activities:", max_activities(acts))`,
        },
      },
      {
        id: 'grd-3',
        title: 'Fractional knapsack problem.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Unlike 0/1 knapsack, items can be split. Sort items by descending value-to-weight ratio and take as much of each as fits until the bag is full.',
        sampleInput: 'W = 50, items (val, wt) = [(60, 10), (100, 20), (120, 30)]',
        sampleOutput: 'Max fractional value: 240',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

struct Item {
    int val, wt;
};

double fractionalKnapsack(int W, vector<Item>& items) {
    sort(items.begin(), items.end(), [](const Item& a, const Item& b) {
        return static_cast<double>(a.val) / a.wt > static_cast<double>(b.val) / b.wt;
    });
    double total = 0.0;
    for (const auto& it : items) {
        if (W == 0) break;
        int take = min(W, it.wt);
        total += take * (static_cast<double>(it.val) / it.wt);
        W -= take;
    }
    return total;
}

int main() {
    vector<Item> items = {{60, 10}, {100, 20}, {120, 30}};
    int W = 50;
    cout << "Max fractional value: " << fractionalKnapsack(W, items) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static double fractionalKnapsack(int W, int[][] items) { // [value, weight]
        Arrays.sort(items, (a, b) -> Double.compare((double) b[0] / b[1], (double) a[0] / a[1]));
        double total = 0.0;
        for (int[] it : items) {
            if (W == 0) break;
            int take = Math.min(W, it[1]);
            total += take * ((double) it[0] / it[1]);
            W -= take;
        }
        return total;
    }

    public static void main(String[] args) {
        int[][] items = {{60, 10}, {100, 20}, {120, 30}};
        int W = 50;
        System.out.println("Max fractional value: " + fractionalKnapsack(W, items));
    }
}`,
          python: `def fractional_knapsack(cap: int, items: list[tuple[int, int]]) -> float:
    # items: (value, weight)
    items = sorted(items, key=lambda x: x[0] / x[1], reverse=True)
    total = 0.0
    for val, wt in items:
        if cap == 0:
            break
        take = min(cap, wt)
        total += take * (val / wt)
        cap -= take
    return total

if __name__ == "__main__":
    items = [(60, 10), (100, 20), (120, 30)]
    print("Max fractional value:", fractional_knapsack(50, items))`,
        },
      },
      {
        id: 'grd-4',
        title: 'Find minimum number of coins.',
        difficulty: 'Easy',
        kind: 'code',
        explanation:
          'For canonical coin systems (e.g. standard currency), greedily pick the largest coin not exceeding the remaining amount. Note: arbitrary coin sets require DP for optimality.',
        sampleInput: 'coins = [1, 5, 10, 25], amount = 63',
        sampleOutput: 'Min coins for 63: 6',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int minCoinsGreedy(vector<int>& coins, int amount) {
    sort(coins.rbegin(), coins.rend());
    int count = 0;
    for (int c : coins) {
        int take = amount / c;
        count += take;
        amount -= take * c;
    }
    return amount == 0 ? count : -1;
}

int main() {
    vector<int> coins = {1, 5, 10, 25};
    int amount = 63;
    cout << "Min coins for " << amount << ": " << minCoinsGreedy(coins, amount) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int minCoinsGreedy(int[] coins, int amount) {
        Arrays.sort(coins);
        int count = 0;
        for (int i = coins.length - 1; i >= 0; i--) {
            int take = amount / coins[i];
            count += take;
            amount -= take * coins[i];
        }
        return amount == 0 ? count : -1;
    }

    public static void main(String[] args) {
        int[] coins = {1, 5, 10, 25};
        int amount = 63;
        System.out.println("Min coins for " + amount + ": " + minCoinsGreedy(coins, amount));
    }
}`,
          python: `def min_coins_greedy(coins: list[int], amount: int) -> int:
    count = 0
    for c in sorted(coins, reverse=True):
        take, amount = divmod(amount, c)
        count += take
    return count if amount == 0 else -1

if __name__ == "__main__":
    print("Min coins for 63:", min_coins_greedy([1, 5, 10, 25], 63))`,
        },
      },
      {
        id: 'grd-5',
        title: 'Jump game problem.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Track the farthest index reachable so far as you scan left to right. If the current index ever exceeds farthest, the end is unreachable.',
        sampleInput: 'a = [2, 3, 1, 1, 4], b = [3, 2, 1, 0, 4]',
        sampleOutput: 'Can jump [2,3,1,1,4]: true, Can jump [3,2,1,0,4]: false',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

bool canJump(const vector<int>& nums) {
    int farthest = 0;
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        if (i > farthest) return false;
        farthest = max(farthest, i + nums[i]);
    }
    return true;
}

int main() {
    vector<int> a = {2, 3, 1, 1, 4};
    vector<int> b = {3, 2, 1, 0, 4};
    cout << boolalpha;
    cout << "Can jump {2,3,1,1,4}: " << canJump(a) << endl;
    cout << "Can jump {3,2,1,0,4}: " << canJump(b) << endl;
    return 0;
}`,
          java: `public class Main {
    static boolean canJump(int[] nums) {
        int farthest = 0;
        for (int i = 0; i < nums.length; i++) {
            if (i > farthest) return false;
            farthest = Math.max(farthest, i + nums[i]);
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println("Can jump [2,3,1,1,4]: " + canJump(new int[]{2, 3, 1, 1, 4}));
        System.out.println("Can jump [3,2,1,0,4]: " + canJump(new int[]{3, 2, 1, 0, 4}));
    }
}`,
          python: `def can_jump(nums: list[int]) -> bool:
    farthest = 0
    for i, jump in enumerate(nums):
        if i > farthest:
            return False
        farthest = max(farthest, i + jump)
    return True

if __name__ == "__main__":
    print("Can jump [2,3,1,1,4]:", can_jump([2, 3, 1, 1, 4]))
    print("Can jump [3,2,1,0,4]:", can_jump([3, 2, 1, 0, 4]))`,
        },
      },
    ],
  },
  {
    id: 'heap',
    order: 20,
    title: 'Heap / Priority Queue Basics (Intro)',
    icon: '△',
    description: 'Min-heap implementation, top-k, merge k sorted, and running median.',
    questions: [
      {
        id: 'hp-1',
        title: 'What is a heap? Min-heap vs max-heap.',
        difficulty: 'Easy',
        kind: 'concept',
        explanation:
          'A binary heap is a complete binary tree stored compactly in an array. In a min-heap every parent is <= its children (smallest at index 0); in a max-heap every parent is >= its children (largest at index 0).',
        sampleInput: '[5, 1, 8, 3]',
        sampleOutput: 'Min-heap top: 1, Max-heap top: 8',
        timeComplexity: 'O(log n) push/pop, O(1) peek',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    priority_queue<int> maxHeap;                            // largest on top
    priority_queue<int, vector<int>, greater<int>> minHeap; // smallest on top

    for (int x : {5, 1, 8, 3}) {
        maxHeap.push(x);
        minHeap.push(x);
    }

    cout << "Max-heap top: " << maxHeap.top() << endl;
    cout << "Min-heap top: " << minHeap.top() << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();                         // smallest on top
        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder()); // largest on top

        for (int x : new int[]{5, 1, 8, 3}) {
            minHeap.offer(x);
            maxHeap.offer(x);
        }

        System.out.println("Min-heap top: " + minHeap.peek());
        System.out.println("Max-heap top: " + maxHeap.peek());
    }
}`,
          python: `import heapq

if __name__ == "__main__":
    min_heap: list[int] = []
    max_heap: list[int] = []  # negate values for max-heap

    for x in (5, 1, 8, 3):
        heapq.heappush(min_heap, x)
        heapq.heappush(max_heap, -x)

    print("Min-heap top:", min_heap[0])
    print("Max-heap top:", -max_heap[0])`,
        },
      },
      {
        id: 'hp-2',
        title: 'Implement a min-heap.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Store nodes in an array where parent(i) = (i - 1) / 2 and children are 2i + 1 and 2i + 2. Sift up after push and sift down from the root after pop.',
        sampleInput: 'push(5, 3, 8, 1, 4), peek(), pop all',
        sampleOutput: 'Peek: 1, Popped: [1, 3, 4, 5, 8]',
        timeComplexity: 'O(log n) push/pop, O(1) peek',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

class MinHeap {
    vector<int> a;

    void siftUp(int i) {
        while (i > 0 && a[i] < a[(i - 1) / 2]) {
            swap(a[i], a[(i - 1) / 2]);
            i = (i - 1) / 2;
        }
    }

    void siftDown(int i) {
        int n = static_cast<int>(a.size());
        while (true) {
            int l = 2 * i + 1, r = 2 * i + 2, s = i;
            if (l < n && a[l] < a[s]) s = l;
            if (r < n && a[r] < a[s]) s = r;
            if (s == i) break;
            swap(a[i], a[s]);
            i = s;
        }
    }

public:
    void push(int x) {
        a.push_back(x);
        siftUp(static_cast<int>(a.size()) - 1);
    }

    int pop() {
        int top = a[0];
        a[0] = a.back();
        a.pop_back();
        if (!a.empty()) siftDown(0);
        return top;
    }

    int peek() const { return a[0]; }
    bool empty() const { return a.empty(); }
};

int main() {
    MinHeap h;
    for (int x : {5, 3, 8, 1, 4}) h.push(x);
    cout << "Peek: " << h.peek() << endl;
    cout << "Popped: ";
    while (!h.empty()) cout << h.pop() << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static class MinHeap {
        private final List<Integer> a = new ArrayList<>();

        public void push(int x) {
            a.add(x);
            int i = a.size() - 1;
            while (i > 0 && a.get(i) < a.get((i - 1) / 2)) {
                Collections.swap(a, i, (i - 1) / 2);
                i = (i - 1) / 2;
            }
        }

        public int pop() {
            int top = a.get(0);
            int last = a.remove(a.size() - 1);
            if (!a.isEmpty()) {
                a.set(0, last);
                int i = 0, n = a.size();
                while (true) {
                    int l = 2 * i + 1, r = 2 * i + 2, s = i;
                    if (l < n && a.get(l) < a.get(s)) s = l;
                    if (r < n && a.get(r) < a.get(s)) s = r;
                    if (s == i) break;
                    Collections.swap(a, i, s);
                    i = s;
                }
            }
            return top;
        }

        public int peek() { return a.get(0); }
        public boolean isEmpty() { return a.isEmpty(); }
    }

    public static void main(String[] args) {
        MinHeap h = new MinHeap();
        for (int x : new int[]{5, 3, 8, 1, 4}) h.push(x);
        System.out.println("Peek: " + h.peek());
        List<Integer> popped = new ArrayList<>();
        while (!h.isEmpty()) popped.add(h.pop());
        System.out.println("Popped: " + popped);
    }
}`,
          python: `class MinHeap:
    def __init__(self):
        self.a: list[int] = []

    def push(self, x: int) -> None:
        self.a.append(x)
        i = len(self.a) - 1
        while i > 0 and self.a[i] < self.a[(i - 1) // 2]:
            p = (i - 1) // 2
            self.a[i], self.a[p] = self.a[p], self.a[i]
            i = p

    def pop(self) -> int:
        top = self.a[0]
        last = self.a.pop()
        if self.a:
            self.a[0] = last
            i, n = 0, len(self.a)
            while True:
                l, r, s = 2 * i + 1, 2 * i + 2, i
                if l < n and self.a[l] < self.a[s]:
                    s = l
                if r < n and self.a[r] < self.a[s]:
                    s = r
                if s == i:
                    break
                self.a[i], self.a[s] = self.a[s], self.a[i]
                i = s
        return top

    def peek(self) -> int:
        return self.a[0]

    def is_empty(self) -> bool:
        return not self.a

if __name__ == "__main__":
    h = MinHeap()
    for x in (5, 3, 8, 1, 4):
        h.push(x)
    print("Peek:", h.peek())
    popped = [h.pop() for _ in range(len(h.a))]
    print("Popped:", popped)`,
        },
      },
      {
        id: 'hp-3',
        title: 'Find the kth largest element using a heap.',
        difficulty: 'Medium',
        kind: 'code',
        explanation:
          'Maintain a min-heap of size k while iterating through the array. Whenever size exceeds k, pop the smallest element; at the end the heap top is the kth largest.',
        sampleInput: 'nums = [3, 2, 1, 5, 6, 4], k = 2',
        sampleOutput: '2th largest: 5',
        timeComplexity: 'O(n log k)',
        spaceComplexity: 'O(k)',
        solutions: {
          cpp: `#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int findKthLargest(const vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> pq;
    for (int x : nums) {
        pq.push(x);
        if (static_cast<int>(pq.size()) > k) pq.pop();
    }
    return pq.top();
}

int main() {
    vector<int> nums = {3, 2, 1, 5, 6, 4};
    int k = 2;
    cout << k << "th largest: " << findKthLargest(nums, k) << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int x : nums) {
            pq.offer(x);
            if (pq.size() > k) pq.poll();
        }
        return pq.peek();
    }

    public static void main(String[] args) {
        int[] nums = {3, 2, 1, 5, 6, 4};
        int k = 2;
        System.out.println(k + "th largest: " + findKthLargest(nums, k));
    }
}`,
          python: `import heapq

def find_kth_largest(nums: list[int], k: int) -> int:
    pq: list[int] = []
    for x in nums:
        heapq.heappush(pq, x)
        if len(pq) > k:
            heapq.heappop(pq)
    return pq[0]

if __name__ == "__main__":
    print("2th largest:", find_kth_largest([3, 2, 1, 5, 6, 4], 2))`,
        },
      },
      {
        id: 'hp-4',
        title: 'Merge k sorted arrays using a heap.',
        difficulty: 'Hard',
        kind: 'code',
        explanation:
          'Push the first element of each non-empty array as (value, arrayIdx, elemIdx) into a min-heap. Repeatedly pop the smallest element, append it to the output, and push the next element from that same array.',
        sampleInput: '[[1, 4, 5], [1, 3, 4], [2, 6]]',
        sampleOutput: 'Merged: [1, 1, 2, 3, 4, 4, 5, 6]',
        timeComplexity: 'O(N log k)',
        spaceComplexity: 'O(k)',
        solutions: {
          cpp: `#include <functional>
#include <iostream>
#include <queue>
#include <tuple>
#include <vector>
using namespace std;

vector<int> mergeKSorted(const vector<vector<int>>& arrays) {
    using Entry = tuple<int, int, int>; // {val, arrIdx, elemIdx}
    priority_queue<Entry, vector<Entry>, greater<Entry>> pq;
    for (int i = 0; i < static_cast<int>(arrays.size()); ++i) {
        if (!arrays[i].empty()) pq.push({arrays[i][0], i, 0});
    }
    vector<int> out;
    while (!pq.empty()) {
        auto [val, ai, ei] = pq.top();
        pq.pop();
        out.push_back(val);
        if (ei + 1 < static_cast<int>(arrays[ai].size())) {
            pq.push({arrays[ai][ei + 1], ai, ei + 1});
        }
    }
    return out;
}

int main() {
    vector<vector<int>> arrays = {{1, 4, 5}, {1, 3, 4}, {2, 6}};
    vector<int> merged = mergeKSorted(arrays);
    cout << "Merged: ";
    for (int x : merged) cout << x << " ";
    cout << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static List<Integer> mergeKSorted(List<List<Integer>> arrays) {
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        for (int i = 0; i < arrays.size(); i++) {
            if (!arrays.get(i).isEmpty()) pq.offer(new int[]{arrays.get(i).get(0), i, 0});
        }
        List<Integer> out = new ArrayList<>();
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            out.add(cur[0]);
            int ai = cur[1], ei = cur[2] + 1;
            if (ei < arrays.get(ai).size()) {
                pq.offer(new int[]{arrays.get(ai).get(ei), ai, ei});
            }
        }
        return out;
    }

    public static void main(String[] args) {
        List<List<Integer>> arrays = List.of(
            List.of(1, 4, 5),
            List.of(1, 3, 4),
            List.of(2, 6)
        );
        System.out.println("Merged: " + mergeKSorted(arrays));
    }
}`,
          python: `import heapq

def merge_k_sorted(arrays: list[list[int]]) -> list[int]:
    pq = [(arr[0], i, 0) for i, arr in enumerate(arrays) if arr]
    heapq.heapify(pq)
    out: list[int] = []
    while pq:
        val, ai, ei = heapq.heappop(pq)
        out.append(val)
        if ei + 1 < len(arrays[ai]):
            heapq.heappush(pq, (arrays[ai][ei + 1], ai, ei + 1))
    return out

if __name__ == "__main__":
    print("Merged:", merge_k_sorted([[1, 4, 5], [1, 3, 4], [2, 6]]))`,
        },
      },
      {
        id: 'hp-5',
        title: 'Find the median of a stream of numbers.',
        difficulty: 'Hard',
        kind: 'code',
        explanation:
          'Split numbers into two balanced heaps: a max-heap for the lower half and a min-heap for the upper half. Keep their sizes differing by at most 1 so the median is always available at the tops in O(1).',
        sampleInput: 'addNum(1), addNum(2), findMedian(), addNum(3), findMedian()',
        sampleOutput: 'Median after [1, 2]: 1.5, Median after [1, 2, 3]: 2.0',
        timeComplexity: 'O(log n) add, O(1) median',
        spaceComplexity: 'O(n)',
        solutions: {
          cpp: `#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

class MedianFinder {
    priority_queue<int> lowerHalf;                            // max-heap (lower half)
    priority_queue<int, vector<int>, greater<int>> upperHalf; // min-heap (upper half)

public:
    void addNum(int num) {
        lowerHalf.push(num);
        upperHalf.push(lowerHalf.top());
        lowerHalf.pop();
        if (upperHalf.size() > lowerHalf.size()) {
            lowerHalf.push(upperHalf.top());
            upperHalf.pop();
        }
    }

    double findMedian() const {
        if (lowerHalf.size() > upperHalf.size()) return lowerHalf.top();
        return (lowerHalf.top() + upperHalf.top()) / 2.0;
    }
};

int main() {
    MedianFinder mf;
    mf.addNum(1);
    mf.addNum(2);
    cout << "Median after [1, 2]: " << mf.findMedian() << endl;
    mf.addNum(3);
    cout << "Median after [1, 2, 3]: " << mf.findMedian() << endl;
    return 0;
}`,
          java: `import java.util.*;

public class Main {
    static class MedianFinder {
        private final PriorityQueue<Integer> lowerHalf = new PriorityQueue<>(Collections.reverseOrder());
        private final PriorityQueue<Integer> upperHalf = new PriorityQueue<>();

        public void addNum(int num) {
            lowerHalf.offer(num);
            upperHalf.offer(lowerHalf.poll());
            if (upperHalf.size() > lowerHalf.size()) lowerHalf.offer(upperHalf.poll());
        }

        public double findMedian() {
            return lowerHalf.size() > upperHalf.size() ? lowerHalf.peek() : (lowerHalf.peek() + upperHalf.peek()) / 2.0;
        }
    }

    public static void main(String[] args) {
        MedianFinder mf = new MedianFinder();
        mf.addNum(1);
        mf.addNum(2);
        System.out.println("Median after [1, 2]: " + mf.findMedian());
        mf.addNum(3);
        System.out.println("Median after [1, 2, 3]: " + mf.findMedian());
    }
}`,
          python: `import heapq

class MedianFinder:
    def __init__(self):
        self.lower_half: list[int] = []  # max-heap via negation
        self.upper_half: list[int] = []  # min-heap

    def add_num(self, num: int) -> None:
        heapq.heappush(self.lower_half, -num)
        heapq.heappush(self.upper_half, -heapq.heappop(self.lower_half))
        if len(self.upper_half) > len(self.lower_half):
            heapq.heappush(self.lower_half, -heapq.heappop(self.upper_half))

    def find_median(self) -> float:
        if len(self.lower_half) > len(self.upper_half):
            return float(-self.lower_half[0])
        return (-self.lower_half[0] + self.upper_half[0]) / 2.0

if __name__ == "__main__":
    mf = MedianFinder()
    mf.add_num(1)
    mf.add_num(2)
    print("Median after [1, 2]:", mf.find_median())
    mf.add_num(3)
    print("Median after [1, 2, 3]:", mf.find_median())`,
        },
      },
    ],
  },
];
