// Graphs (6) + Advanced Algorithms (6) visualizer scenarios

function makeStep(base) {
  return {
    highlighted: [],
    eliminated: [],
    sorted: [],
    pointers: {},
    foundIndex: null,
    variables: {},
    codeLine: 1,
    codeExplanation: base.what,
    stateChange: '',
    next: '',
    ...base,
  };
}

const GRAPH_NODES = [0, 1, 2, 3, 4];
const GRAPH_EDGES = ['0-1', '0-2', '1-3', '2-4', '3-4'];

export const GRAPHS_AND_ADVANCED_ALGORITHMS = {
  'graph-representation': {
    id: 'graph-representation',
    androidId: 'graph_representation',
    name: 'Graph Adjacency List Structure',
    category: 'Graphs',
    vizType: 'GRAPH',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V + E)',
    defaultArray: '0, 1, 2, 3, 4',
    hasTarget: false,
    supportsCustomInput: false,
    code: `val adj = List(5) { mutableListOf<Int>() }\nadj[0].addAll(listOf(1, 2))`,
    templates: {
      Kotlin: { code: `val adj = List(5) { mutableListOf<Int>() }\nfun addEdge(u: Int, v: Int) {\n    adj[u].add(v); adj[v].add(u)\n}`, lines: { INIT: 1, BUILD: 3, COMPLETE: 3 } },
      Python: { code: `adj = [[] for _ in range(5)]\ndef add_edge(u, v):\n    adj[u].append(v); adj[v].append(u)`, lines: { INIT: 1, BUILD: 3, COMPLETE: 3 } },
      Java: { code: `List<List<Integer>> adj = new ArrayList<>();\nvoid addEdge(int u, int v) {\n    adj.get(u).add(v); adj.get(v).add(u);\n}`, lines: { INIT: 1, BUILD: 3, COMPLETE: 3 } },
    },
    generateSteps() {
      return [
        makeStep({
          action: 'INIT',
          array: GRAPH_NODES,
          edges: GRAPH_EDGES,
          variables: { V: 5, E: 5 },
          codeLine: 1,
          what: 'Allocate adjacency list with 5 empty neighbor lists for vertices 0..4.',
          why: 'Adjacency lists use O(V + E) space instead of O(V²) for sparse graphs.',
          stateChange: 'Initialized V=5 buckets.',
          next: 'Insert undirected edges.',
          takeaway: 'Adjacency list is standard for sparse graphs.',
        }),
        makeStep({
          action: 'COMPLETE',
          array: GRAPH_NODES,
          edges: GRAPH_EDGES,
          sorted: [0, 1, 2, 3, 4],
          variables: { 'adj[0]': '[1,2]', 'adj[1]': '[0,3]', 'adj[2]': '[0,4]', 'adj[3]': '[1,4]', 'adj[4]': '[2,3]' },
          codeLine: 3,
          what: 'Built adjacency list: 0:[1,2], 1:[0,3], 2:[0,4], 3:[1,4], 4:[2,3].',
          why: 'Enumerating neighbors of vertex u takes O(deg(u)) time.',
          stateChange: 'All 5 edges stored.',
          next: 'Algorithm complete.',
          takeaway: 'O(V + E) space and O(V + E) traversal.',
        }),
      ];
    },
  },

  'graph-bfs': {
    id: 'graph-bfs',
    androidId: 'graph_bfs',
    name: 'Graph BFS',
    category: 'Graphs',
    vizType: 'GRAPH',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V) queue',
    defaultArray: '0, 1, 2, 3, 4',
    hasTarget: false,
    supportsCustomInput: false,
    code: `val q = ArrayDeque<Int>(); q.addLast(0); visited.add(0)\nwhile (q.isNotEmpty()) { val u = q.removeFirst(); ... }`,
    templates: {
      Kotlin: { code: `val q = ArrayDeque<Int>().apply { addLast(0) }\nval visited = mutableSetOf(0)\nwhile (q.isNotEmpty()) {\n    val u = q.removeFirst()\n    for (v in adj[u]) if (visited.add(v)) q.addLast(v)\n}`, lines: { INIT: 1, VISIT: 4, COMPLETE: 5 } },
      Python: { code: `q = deque([0]); visited = {0}\nwhile q:\n    u = q.popleft()\n    for v in adj[u]:\n        if v not in visited:\n            visited.add(v); q.append(v)`, lines: { INIT: 1, VISIT: 3, COMPLETE: 6 } },
      Java: { code: `Queue<Integer> q = new ArrayDeque<>(); q.offer(0);\nSet<Integer> visited = new HashSet<>(List.of(0));\nwhile (!q.isEmpty()) {\n    int u = q.poll();\n    for (int v : adj.get(u)) if (visited.add(v)) q.offer(v);\n}`, lines: { INIT: 1, VISIT: 4, COMPLETE: 5 } },
    },
    generateSteps() {
      const adj = { 0: [1, 2], 1: [0, 3], 2: [0, 4], 3: [1, 4], 4: [2, 3] };
      const q = [0];
      const visited = [0];
      const steps = [
        makeStep({
          action: 'INIT',
          array: GRAPH_NODES,
          edges: GRAPH_EDGES,
          highlighted: [0],
          sorted: [0],
          auxStructure: 'Queue: [0]',
          variables: { queue: '[0]', visited: '[0]' },
          codeLine: 1,
          what: 'Enqueue start vertex 0 and mark it visited.',
          why: 'BFS explores all vertices at distance d before distance d + 1.',
          stateChange: 'Queue = [0], Visited = [0].',
          next: 'Dequeue 0 and enqueue unvisited neighbors.',
          takeaway: 'Marking visited on enqueue prevents duplicate queue entries.',
        }),
      ];
      while (q.length) {
        const u = q.shift();
        for (const v of adj[u]) {
          if (!visited.includes(v)) {
            visited.push(v);
            q.push(v);
          }
        }
        steps.push(
          makeStep({
            action: q.length === 0 ? 'COMPLETE' : 'VISIT',
            array: GRAPH_NODES,
            edges: GRAPH_EDGES,
            highlighted: [u],
            sorted: [...visited],
            auxStructure: `Queue: [${q.join(', ')}]`,
            variables: { dequeued: u, queue: `[${q.join(', ')}]`, visited: `[${visited.join(', ')}]` },
            codeLine: 4,
            what: `Dequeue ${u}; neighbors checked -> Queue = [${q.join(', ')}], Visited = [${visited.join(', ')}].`,
            why: 'FIFO queue guarantees level-order expansion.',
            stateChange: `Processed vertex ${u}.`,
            next: q.length ? `Dequeue ${q[0]}.` : 'All reachable vertices visited!',
            takeaway: 'BFS runs in O(V + E) time and O(V) queue space.',
          })
        );
      }
      return steps;
    },
  },

  'graph-dfs': {
    id: 'graph-dfs',
    androidId: 'graph_dfs',
    name: 'Depth-First Search (Path Exploration)',
    category: 'Graphs',
    vizType: 'GRAPH',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V) call stack',
    defaultArray: '0, 1, 2, 3, 4',
    hasTarget: false,
    supportsCustomInput: false,
    code: `fun dfs(u: Int) { visited.add(u); for (v in adj[u]) if (v !in visited) dfs(v) }`,
    templates: {
      Kotlin: { code: `fun dfs(u: Int) {\n    visited.add(u)\n    for (v in adj[u]) {\n        if (v !in visited) dfs(v)\n    }\n}`, lines: { INIT: 1, VISIT: 2, COMPLETE: 4 } },
      Python: { code: `def dfs(u):\n    visited.add(u)\n    for v in adj[u]:\n        if v not in visited:\n            dfs(v)`, lines: { INIT: 1, VISIT: 2, COMPLETE: 5 } },
      Java: { code: `void dfs(int u) {\n    visited.add(u);\n    for (int v : adj.get(u)) {\n        if (!visited.contains(v)) dfs(v);\n    }\n}`, lines: { INIT: 1, VISIT: 2, COMPLETE: 4 } },
    },
    generateSteps() {
      const order = [0, 1, 3, 4, 2];
      const visited = [];
      const steps = [
        makeStep({
          action: 'INIT',
          array: GRAPH_NODES,
          edges: GRAPH_EDGES,
          auxStructure: 'Stack: [0]',
          variables: { start: 0 },
          codeLine: 1,
          what: 'Start DFS at vertex 0, diving as deep as possible before backtracking.',
          why: 'DFS uses recursion (or an explicit stack) to explore a full branch first.',
          stateChange: 'Call dfs(0).',
          next: 'Visit 0 and recurse to neighbor 1.',
          takeaway: 'DFS runs in O(V + E) time and O(V) stack space.',
        }),
      ];
      order.forEach((u, idx) => {
        visited.push(u);
        steps.push(
          makeStep({
            action: idx === order.length - 1 ? 'COMPLETE' : 'VISIT',
            array: GRAPH_NODES,
            edges: GRAPH_EDGES,
            highlighted: [u],
            sorted: [...visited],
            auxStructure: `Visited order: [${visited.join(' → ')}]`,
            variables: { current: u, visited: `[${visited.join(', ')}]` },
            codeLine: 2,
            what: `DFS visits ${u} -> path so far: ${visited.join(' → ')}.`,
            why: 'Follows unvisited neighbor immediately before backtracking.',
            stateChange: `Marked ${u} visited.`,
            next: idx + 1 < order.length ? `Explore ${order[idx + 1]}.` : 'All vertices explored!',
            takeaway: 'DFS order for this graph: 0 → 1 → 3 → 4 → 2.',
          })
        );
      });
      return steps;
    },
  },

  'graph-shortest-path': {
    id: 'graph-shortest-path',
    androidId: 'graph_shortest_path',
    name: 'Unweighted Shortest Path (BFS)',
    category: 'Graphs',
    vizType: 'GRAPH',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    defaultArray: '0, 1, 2, 3, 4',
    hasTarget: false,
    supportsCustomInput: false,
    code: `// dist[v] = dist[u] + 1 when v is first discovered in BFS`,
    templates: {
      Kotlin: { code: `val dist = IntArray(n) { -1 }; dist[0] = 0\nval q = ArrayDeque<Int>().apply { addLast(0) }\nwhile (q.isNotEmpty()) {\n    val u = q.removeFirst()\n    for (v in adj[u]) if (dist[v] == -1) { dist[v] = dist[u] + 1; q.addLast(v) }\n}`, lines: { INIT: 1, RELAX: 5, COMPLETE: 5 } },
      Python: { code: `dist = [-1] * n; dist[0] = 0; q = deque([0])\nwhile q:\n    u = q.popleft()\n    for v in adj[u]:\n        if dist[v] == -1:\n            dist[v] = dist[u] + 1; q.append(v)`, lines: { INIT: 1, RELAX: 6, COMPLETE: 6 } },
      Java: { code: `int[] dist = new int[n]; Arrays.fill(dist, -1); dist[0] = 0;\nQueue<Integer> q = new ArrayDeque<>(List.of(0));\nwhile (!q.isEmpty()) {\n    int u = q.poll();\n    for (int v : adj.get(u)) if (dist[v] == -1) { dist[v] = dist[u] + 1; q.offer(v); }\n}`, lines: { INIT: 1, RELAX: 5, COMPLETE: 5 } },
    },
    generateSteps() {
      return [
        makeStep({
          action: 'INIT',
          array: GRAPH_NODES,
          edges: GRAPH_EDGES,
          highlighted: [0],
          auxStructure: 'dist = [0, ∞, ∞, ∞, ∞]',
          variables: { source: 0, dist: '[0, -1, -1, -1, -1]' },
          codeLine: 1,
          what: 'Initialize dist[0] = 0 and all other distances to -1 (unvisited).',
          why: 'In unweighted graphs, the first time BFS reaches v is guaranteed to be the shortest hop count.',
          stateChange: 'dist[0] = 0.',
          next: 'Expand distance 1 neighbors from 0.',
          takeaway: 'BFS finds unweighted shortest paths in O(V + E).',
        }),
        makeStep({
          action: 'RELAX',
          array: GRAPH_NODES,
          edges: GRAPH_EDGES,
          highlighted: [1, 2],
          sorted: [0, 1, 2],
          auxStructure: 'dist = [0, 1, 1, ∞, ∞]',
          variables: { 'dist[1]': 1, 'dist[2]': 1 },
          codeLine: 5,
          what: 'From 0 (dist=0), discover 1 and 2 at distance 1.',
          why: 'Both are 1 edge away from source 0.',
          stateChange: 'dist[1]=1, dist[2]=1.',
          next: 'Expand distance 2 neighbors.',
          takeaway: 'Each BFS layer increments distance by +1.',
        }),
        makeStep({
          action: 'COMPLETE',
          array: GRAPH_NODES,
          edges: GRAPH_EDGES,
          sorted: [0, 1, 2, 3, 4],
          auxStructure: 'dist = [0, 1, 1, 2, 2]',
          variables: { finalDistances: '[0, 1, 1, 2, 2]' },
          codeLine: 5,
          what: 'Shortest hop distances from 0: 0→0, 1→1, 2→1, 3→2, 4→2.',
          why: 'All vertices reached with minimum edge counts.',
          stateChange: 'dist = [0, 1, 1, 2, 2].',
          next: 'Algorithm complete.',
          takeaway: 'Unweighted shortest paths take O(V + E) with BFS.',
        }),
      ];
    },
  },

  'graph-dijkstra': {
    id: 'graph-dijkstra',
    androidId: 'graph_dijkstra',
    name: "Dijkstra's Weighted Shortest Paths",
    category: 'Graphs',
    vizType: 'GRAPH',
    timeComplexity: 'O((V + E) log V)',
    spaceComplexity: 'O(V)',
    defaultArray: '0, 1, 2, 3, 4',
    hasTarget: false,
    supportsCustomInput: false,
    code: `// Relax edges using Min-PriorityQueue ordered by tentative distance`,
    templates: {
      Kotlin: { code: `val pq = PriorityQueue<Pair<Int, Int>>(compareBy { it.first })\npq.add(0 to 0); dist[0] = 0\nwhile (pq.isNotEmpty()) {\n    val (d, u) = pq.poll()\n    if (d > dist[u]) continue\n    for ((v, w) in adj[u]) if (d + w < dist[v]) { dist[v] = d + w; pq.add(dist[v] to v) }\n}`, lines: { INIT: 2, RELAX: 6, COMPLETE: 6 } },
      Python: { code: `pq = [(0, 0)]; dist[0] = 0\nwhile pq:\n    d, u = heapq.heappop(pq)\n    if d > dist[u]: continue\n    for v, w in adj[u]:\n        if d + w < dist[v]: dist[v] = d + w; heapq.heappush(pq, (dist[v], v))`, lines: { INIT: 1, RELAX: 6, COMPLETE: 6 } },
      Java: { code: `PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));\npq.offer(new int[]{0, 0}); dist[0] = 0;\nwhile (!pq.isEmpty()) {\n    int[] cur = pq.poll();\n    for (int[] e : adj.get(cur[1])) if (cur[0] + e[1] < dist[e[0]]) { dist[e[0]] = cur[0] + e[1]; pq.offer(new int[]{dist[e[0]], e[0]}); }\n}`, lines: { INIT: 2, RELAX: 5, COMPLETE: 5 } },
    },
    generateSteps() {
      return [
        makeStep({
          action: 'INIT',
          array: GRAPH_NODES,
          edges: ['0-1(4)', '0-2(1)', '2-1(2)', '1-3(1)', '2-3(5)', '3-4(3)'],
          highlighted: [0],
          auxStructure: 'dist = [0, ∞, ∞, ∞, ∞]',
          variables: { source: 0, pq: '[(0, node=0)]' },
          codeLine: 2,
          what: 'Initialize dist[0]=0 in Min-PriorityQueue.',
          why: 'Dijkstra greedily settles the closest unsettled vertex next (requires non-negative weights).',
          stateChange: 'dist[0] = 0.',
          next: 'Pop (0, 0) and relax edges 0→1(4) and 0→2(1).',
          takeaway: 'Works only when all edge weights >= 0.',
        }),
        makeStep({
          action: 'RELAX',
          array: GRAPH_NODES,
          edges: ['0-1(4)', '0-2(1)', '2-1(2)', '1-3(1)', '2-3(5)', '3-4(3)'],
          highlighted: [2],
          sorted: [0, 2],
          auxStructure: 'dist = [0, 3, 1, 6, ∞]',
          variables: { settled: 2, 'improved dist[1]': '4 -> 3 (via 0→2→1)' },
          codeLine: 6,
          what: 'Popped 2 (dist=1); relaxed 2→1 (1+2=3 < 4!) and 2→3 (1+5=6).',
          why: 'Shorter path 0→2→1 (cost 3) beat direct 0→1 (cost 4).',
          stateChange: 'dist[1] updated to 3.',
          next: 'Settle 1 (dist=3), then 3 (dist=4), then 4 (dist=7).',
          takeaway: 'Edge relaxation updates better paths in O(log V).',
        }),
        makeStep({
          action: 'COMPLETE',
          array: GRAPH_NODES,
          edges: ['0-1(4)', '0-2(1)', '2-1(2)', '1-3(1)', '2-3(5)', '3-4(3)'],
          sorted: [0, 1, 2, 3, 4],
          auxStructure: 'dist = [0, 3, 1, 4, 7]',
          variables: { finalDist: '[0, 3, 1, 4, 7]' },
          codeLine: 6,
          what: 'Shortest weighted distances from 0: [0, 3, 1, 4, 7].',
          why: 'All vertices settled in increasing distance order.',
          stateChange: 'dist = [0, 3, 1, 4, 7].',
          next: 'Algorithm complete.',
          takeaway: 'Dijkstra with binary heap runs in O((V + E) log V).',
        }),
      ];
    },
  },

  'graph-mst': {
    id: 'graph-mst',
    androidId: 'graph_mst',
    name: "Minimum Spanning Tree (Kruskal's)",
    category: 'Graphs',
    vizType: 'GRAPH',
    timeComplexity: 'O(E log E)',
    spaceComplexity: 'O(V)',
    defaultArray: '0, 1, 2, 3, 4',
    hasTarget: false,
    supportsCustomInput: false,
    code: `// Sort edges by weight; union if endpoints are in different sets`,
    templates: {
      Kotlin: { code: `edges.sortBy { it.weight }\nfor (e in edges) {\n    if (dsu.union(e.u, e.v)) mstCost += e.weight\n}`, lines: { INIT: 1, PICK: 3, COMPLETE: 3 } },
      Python: { code: `edges.sort(key=lambda e: e[2])\nfor u, v, w in edges:\n    if dsu.union(u, v):\n        mst_cost += w`, lines: { INIT: 1, PICK: 3, COMPLETE: 4 } },
      Java: { code: `edges.sort(Comparator.comparingInt(e -> e.w));\nfor (Edge e : edges) {\n    if (dsu.union(e.u, e.v)) mstCost += e.w;\n}`, lines: { INIT: 1, PICK: 3, COMPLETE: 3 } },
    },
    generateSteps() {
      return [
        makeStep({
          action: 'INIT',
          array: GRAPH_NODES,
          edges: ['0-2(1)', '1-3(1)', '2-1(2)', '3-4(3)', '0-1(4)', '2-3(5)'],
          auxStructure: 'Sorted edges: (0-2:1), (1-3:1), (2-1:2), (3-4:3)...',
          variables: { V: 5, targetEdges: 4, mstCost: 0 },
          codeLine: 1,
          what: "Sort all edges ascending by weight; we need V - 1 = 4 edges without cycles.",
          why: "Kruskal's greedily picks the lightest non-cycle edge using Union-Find (DSU).",
          stateChange: '5 isolated components.',
          next: 'Pick lightest edges (0-2:1), (1-3:1), (2-1:2), (3-4:3).',
          takeaway: 'Sorting edges takes O(E log E) time.',
        }),
        makeStep({
          action: 'COMPLETE',
          array: GRAPH_NODES,
          edges: ['0-2(1)', '1-3(1)', '2-1(2)', '3-4(3)'],
          sorted: [0, 1, 2, 3, 4],
          auxStructure: 'MST Edges: 0-2(1), 1-3(1), 2-1(2), 3-4(3)',
          variables: { totalWeight: 7, edgesSelected: 4 },
          codeLine: 3,
          what: 'MST complete with 4 edges and minimum total weight = 1 + 1 + 2 + 3 = 7!',
          why: 'Heavier edges 0-1(4) and 2-3(5) would form cycles, so DSU rejects them.',
          stateChange: 'All 5 vertices connected at cost 7.',
          next: 'Algorithm complete.',
          takeaway: "Kruskal's runs in O(E log E) time and O(V) DSU space.",
        }),
      ];
    },
  },

  'adv-greedy': {
    id: 'adv-greedy',
    androidId: 'adv_greedy',
    name: 'Fractional Knapsack Greedy Selection',
    category: 'Advanced Algorithms',
    vizType: 'GREEDY',
    timeComplexity: 'O(N log N)',
    spaceComplexity: 'O(1)',
    defaultArray: '60, 100, 120',
    hasTarget: false,
    supportsCustomInput: false,
    code: `// Sort items by value/weight ratio descending and fill capacity`,
    templates: {
      Kotlin: { code: `items.sortByDescending { it.value.toDouble() / it.weight }\nfor (item in items) {\n    if (cap >= item.weight) { total += item.value; cap -= item.weight }\n    else { total += item.value * (cap.toDouble() / item.weight); break }\n}`, lines: { INIT: 1, PICK: 3, COMPLETE: 4 } },
      Python: { code: `items.sort(key=lambda x: x[0]/x[1], reverse=True)\nfor val, wt in items:\n    if cap >= wt: total += val; cap -= wt\n    else: total += val * (cap / wt); break`, lines: { INIT: 1, PICK: 3, COMPLETE: 4 } },
      Java: { code: `Arrays.sort(items, (a, b) -> Double.compare((double)b.v/b.w, (double)a.v/a.w));\nfor (Item it : items) {\n    if (cap >= it.w) { total += it.v; cap -= it.w; }\n    else { total += it.v * ((double)cap / it.w); break; }\n}`, lines: { INIT: 1, PICK: 3, COMPLETE: 4 } },
    },
    generateSteps() {
      return [
        makeStep({
          action: 'INIT',
          array: [60, 100, 120],
          greedyItems: [
            { name: 'Item A', weight: 10, value: 60, ratio: '6.0', status: 'Pending' },
            { name: 'Item B', weight: 20, value: 100, ratio: '5.0', status: 'Pending' },
            { name: 'Item C', weight: 30, value: 120, ratio: '4.0', status: 'Pending' },
          ],
          variables: { capacity: 50, totalValue: 0 },
          codeLine: 1,
          what: 'Capacity = 50. Sort items by value/weight ratio: A (6.0), B (5.0), C (4.0).',
          why: 'Fractional Knapsack is optimal with greedy choice by highest value per unit weight.',
          stateChange: 'Sorted by ratio.',
          next: 'Take 100% of Item A and Item B.',
          takeaway: 'Sorting by ratio takes O(N log N).',
        }),
        makeStep({
          action: 'PICK',
          array: [60, 100, 120],
          greedyItems: [
            { name: 'Item A', weight: 10, value: 60, ratio: '6.0', status: '100% Taken (+60)' },
            { name: 'Item B', weight: 20, value: 100, ratio: '5.0', status: '100% Taken (+100)' },
            { name: 'Item C', weight: 30, value: 120, ratio: '4.0', status: 'Pending' },
          ],
          variables: { remainingCap: 20, totalValue: 160 },
          codeLine: 3,
          what: 'Took Item A (w=10, v=60) and Item B (w=20, v=100). Remaining capacity = 20.',
          why: 'Both fit completely in remaining capacity.',
          stateChange: 'totalValue = 160, remainingCap = 20.',
          next: 'Take 20/30 fraction of Item C.',
          takeaway: 'Greedy picks highest ratio items first.',
        }),
        makeStep({
          action: 'COMPLETE',
          array: [60, 100, 80],
          greedyItems: [
            { name: 'Item A', weight: 10, value: 60, ratio: '6.0', status: '100% Taken (+60)' },
            { name: 'Item B', weight: 20, value: 100, ratio: '5.0', status: '100% Taken (+100)' },
            { name: 'Item C', weight: 30, value: 120, ratio: '4.0', status: '2/3 Taken (+80)' },
          ],
          variables: { remainingCap: 0, maxTotalValue: 240 },
          codeLine: 4,
          what: 'Took 2/3 of Item C (+80). Maximum knapsack value = 240!',
          why: 'Knapsack is now 100% full with maximum possible value.',
          stateChange: 'Final value = 240.',
          next: 'Algorithm complete.',
          takeaway: 'Fractional Knapsack runs in O(N log N) time.',
        }),
      ];
    },
  },

  'dp-fibonacci': {
    id: 'dp-fibonacci',
    androidId: 'adv_dp',
    name: 'DP: Fibonacci & 0/1 Knapsack Table',
    category: 'Advanced Algorithms',
    vizType: 'DP_TABLE',
    timeComplexity: 'O(N * W)',
    spaceComplexity: 'O(N * W)',
    defaultArray: '0, 1, 1, 2, 3, 5, 8',
    hasTarget: false,
    supportsCustomInput: false,
    code: `dp[i][w] = max(dp[i-1][w], val[i-1] + dp[i-1][w - wt[i-1]])`,
    templates: {
      Kotlin: { code: `for (i in 1..n) {\n    for (w in 0..W) {\n        dp[i][w] = if (wt[i-1] <= w) maxOf(dp[i-1][w], val[i-1] + dp[i-1][w - wt[i-1]]) else dp[i-1][w]\n    }\n}`, lines: { INIT: 1, FILL: 3, COMPLETE: 5 } },
      Python: { code: `for i in range(1, n + 1):\n    for w in range(W + 1):\n        dp[i][w] = max(dp[i-1][w], val[i-1] + dp[i-1][w-wt[i-1]]) if wt[i-1] <= w else dp[i-1][w]`, lines: { INIT: 1, FILL: 3, COMPLETE: 3 } },
      Java: { code: `for (int i = 1; i <= n; i++) {\n    for (int w = 0; w <= W; w++) {\n        dp[i][w] = wt[i-1] <= w ? Math.max(dp[i-1][w], val[i-1] + dp[i-1][w-wt[i-1]]) : dp[i-1][w];\n    }\n}`, lines: { INIT: 1, FILL: 3, COMPLETE: 5 } },
    },
    generateSteps() {
      return [
        makeStep({
          action: 'INIT',
          array: [0, 0, 0, 0, 0, 0],
          dpHeaders: ['w=0', 'w=1', 'w=2', 'w=3', 'w=4', 'w=5'],
          dpRows: [
            { label: '0 items', cells: [0, 0, 0, 0, 0, 0] },
          ],
          variables: { items: '(w=1,v=6), (w=2,v=10), (w=3,v=12)', capacity: 5 },
          codeLine: 1,
          what: 'Initialize row 0 (0 items) to all 0s for 0/1 Knapsack (capacity W=5).',
          why: 'With 0 items, max value for any capacity is 0.',
          stateChange: 'Base row initialized.',
          next: 'Fill item rows bottom-up.',
          takeaway: 'DP avoids exponential recomputation by tabulating subproblems.',
        }),
        makeStep({
          action: 'FILL',
          array: [0, 6, 10, 16, 16, 16],
          dpHeaders: ['w=0', 'w=1', 'w=2', 'w=3', 'w=4', 'w=5'],
          dpRows: [
            { label: '0 items', cells: [0, 0, 0, 0, 0, 0] },
            { label: '+Item1 (1,6)', cells: [0, 6, 6, 6, 6, 6] },
            { label: '+Item2 (2,10)', cells: [0, 6, 10, 16, 16, 16] },
          ],
          variables: { bestAtW3: 16 },
          codeLine: 3,
          what: 'After Item 2 (w=2, v=10): dp[2][3] = max(6, 10 + dp[1][1]) = 16.',
          why: 'Combining Item 1 + Item 2 fits in capacity 3 for value 16.',
          stateChange: 'Filled rows 1 and 2.',
          next: 'Fill Item 3 (w=3, v=12).',
          takeaway: 'Each cell takes O(1) using prior row.',
        }),
        makeStep({
          action: 'COMPLETE',
          array: [0, 6, 10, 16, 18, 22],
          dpHeaders: ['w=0', 'w=1', 'w=2', 'w=3', 'w=4', 'w=5'],
          dpRows: [
            { label: '0 items', cells: [0, 0, 0, 0, 0, 0] },
            { label: '+Item1 (1,6)', cells: [0, 6, 6, 6, 6, 6] },
            { label: '+Item2 (2,10)', cells: [0, 6, 10, 16, 16, 16] },
            { label: '+Item3 (3,12)', cells: [0, 6, 10, 16, 18, 22] },
          ],
          variables: { optimalValue: 22 },
          codeLine: 5,
          what: 'DP table complete: dp[3][5] = 22 (Item 2 + Item 3: 10 + 12 = 22)!',
          why: 'Bottom-right cell holds the global optimum for all N items and capacity W.',
          stateChange: 'Optimal 0/1 Knapsack value = 22.',
          next: 'Algorithm complete.',
          takeaway: '0/1 Knapsack DP runs in O(N * W) time and space.',
        }),
      ];
    },
  },

  'adv-backtracking': {
    id: 'adv-backtracking',
    androidId: 'adv_backtracking',
    name: '4-Queens Backtracking Constraint Board',
    category: 'Advanced Algorithms',
    vizType: 'DP_TABLE',
    timeComplexity: 'O(N!)',
    spaceComplexity: 'O(N)',
    defaultArray: '1, 3, 0, 2',
    hasTarget: false,
    supportsCustomInput: false,
    code: `fun solve(row: Int) {\n    if (row == 4) return\n    for (col in 0..3) if (isSafe(row, col)) { place(row, col); solve(row + 1); remove(row, col) }\n}`,
    templates: {
      Kotlin: { code: `fun solve(row: Int): Boolean {\n    if (row == 4) return true\n    for (col in 0..3) {\n        if (isSafe(row, col)) {\n            board[row][col] = 1\n            if (solve(row + 1)) return true\n            board[row][col] = 0 // Backtrack\n        }\n    }\n    return false\n}`, lines: { INIT: 1, BACKTRACK: 7, COMPLETE: 2 } },
      Python: { code: `def solve(row):\n    if row == 4: return True\n    for col in range(4):\n        if is_safe(row, col):\n            board[row][col] = 1\n            if solve(row + 1): return True\n            board[row][col] = 0  # Backtrack\n    return False`, lines: { INIT: 1, BACKTRACK: 7, COMPLETE: 2 } },
      Java: { code: `boolean solve(int row) {\n    if (row == 4) return true;\n    for (int col = 0; col < 4; col++) {\n        if (isSafe(row, col)) {\n            board[row][col] = 1;\n            if (solve(row + 1)) return true;\n            board[row][col] = 0; // Backtrack\n        }\n    }\n    return false;\n}`, lines: { INIT: 1, BACKTRACK: 7, COMPLETE: 2 } },
    },
    generateSteps() {
      return [
        makeStep({
          action: 'INIT',
          array: [0, 2, -1, -1],
          dpHeaders: ['C0', 'C1', 'C2', 'C3'],
          dpRows: [
            { label: 'Row 0', cells: ['Q', '.', '.', '.'] },
            { label: 'Row 1', cells: ['.', '.', 'Q', '.'] },
            { label: 'Row 2', cells: ['x', 'x', 'x', 'x'] },
            { label: 'Row 3', cells: ['.', '.', '.', '.'] },
          ],
          variables: { row0: 'col 0', row1: 'col 2', row2: 'DEAD END!' },
          codeLine: 1,
          what: 'Placed Q at (0,0) and (1,2). Row 2 has NO safe column -> dead end!',
          why: 'All 4 columns in Row 2 are attacked by Queens at (0,0) or (1,2).',
          stateChange: 'Conflict at Row 2.',
          next: 'Backtrack to Row 0 and move Queen to (0,1).',
          takeaway: 'Backtracking prunes invalid branches immediately.',
        }),
        makeStep({
          action: 'COMPLETE',
          array: [1, 3, 0, 2],
          dpHeaders: ['C0', 'C1', 'C2', 'C3'],
          dpRows: [
            { label: 'Row 0', cells: ['.', 'Q', '.', '.'] },
            { label: 'Row 1', cells: ['.', '.', '.', 'Q'] },
            { label: 'Row 2', cells: ['Q', '.', '.', '.'] },
            { label: 'Row 3', cells: ['.', '.', 'Q', '.'] },
          ],
          variables: { solution: '(0,1), (1,3), (2,0), (3,2)' },
          codeLine: 2,
          what: 'Backtracked and found valid 4-Queens solution: columns [1, 3, 0, 2]!',
          why: 'No two queens share any row, column, or diagonal.',
          stateChange: 'Valid 4-Queens board solved.',
          next: 'Algorithm complete.',
          takeaway: '4-Queens uses O(N!) worst-case time and O(N) recursion space.',
        }),
      ];
    },
  },

  'adv-divide-conquer': {
    id: 'adv-divide-conquer',
    androidId: 'adv_divide_conquer',
    name: 'Divide and Conquer Merge Pipeline',
    category: 'Advanced Algorithms',
    vizType: 'ARRAY',
    timeComplexity: 'O(N log N)',
    spaceComplexity: 'O(N)',
    defaultArray: '8, 3, 5, 1, 7, 2',
    hasTarget: false,
    supportsCustomInput: true,
    code: `// 1. Divide input into halves\n// 2. Conquer subproblems recursively\n// 3. Combine sorted halves`,
    templates: {
      Kotlin: { code: `// Divide -> Conquer -> Combine\nfun solve(arr: IntArray): IntArray {\n    if (arr.size <= 1) return arr\n    val mid = arr.size / 2\n    return combine(solve(arr.sliceArray(0 until mid)), solve(arr.sliceArray(mid until arr.size)))\n}`, lines: { INIT: 2, DIVIDE: 4, COMPLETE: 5 } },
      Python: { code: `def solve(arr):\n    if len(arr) <= 1: return arr\n    mid = len(arr) // 2\n    return combine(solve(arr[:mid]), solve(arr[mid:]))`, lines: { INIT: 1, DIVIDE: 3, COMPLETE: 4 } },
      Java: { code: `// Divide array at mid, conquer halves, combine sorted halves`, lines: { INIT: 1, DIVIDE: 1, COMPLETE: 1 } },
    },
    generateSteps(arrInput) {
      const arr = [...arrInput];
      const mid = Math.floor(arr.length / 2);
      const leftSorted = [...arr.slice(0, mid)].sort((a, b) => a - b);
      const rightSorted = [...arr.slice(mid)].sort((a, b) => a - b);
      const finalSorted = [...arr].sort((a, b) => a - b);
      return [
        makeStep({
          action: 'INIT',
          array: arr,
          pointers: { 0: 'L', [mid]: 'MID', [arr.length - 1]: 'R' },
          variables: { phase: 'DIVIDE', leftSize: mid, rightSize: arr.length - mid },
          codeLine: 2,
          what: `Divide [${arr.join(', ')}] into left [${arr.slice(0, mid).join(', ')}] and right [${arr.slice(mid).join(', ')}].`,
          why: 'Divide-and-Conquer breaks a problem into independent smaller subproblems.',
          stateChange: 'Split at midpoint.',
          next: 'Conquer each half recursively.',
          takeaway: 'Halving gives log₂(N) levels.',
        }),
        makeStep({
          action: 'DIVIDE',
          array: [...leftSorted, ...rightSorted],
          highlighted: Array.from({ length: arr.length }, (_, i) => i),
          variables: { phase: 'CONQUER', left: `[${leftSorted.join(', ')}]`, right: `[${rightSorted.join(', ')}]` },
          codeLine: 4,
          what: `Conquered halves independently: [${leftSorted.join(', ')}] and [${rightSorted.join(', ')}].`,
          why: 'Subproblems are solved cleanly without interfering with each other.',
          stateChange: 'Both halves sorted.',
          next: 'Combine halves into final sorted array.',
          takeaway: 'Independent subproblems can even run in parallel.',
        }),
        makeStep({
          action: 'COMPLETE',
          array: finalSorted,
          sorted: finalSorted.map((_, i) => i),
          variables: { phase: 'COMBINE', result: `[${finalSorted.join(', ')}]` },
          codeLine: 5,
          what: `Combined halves -> [${finalSorted.join(', ')}].`,
          why: 'Merging two sorted halves takes O(N) linear work.',
          stateChange: 'Pipeline complete.',
          next: 'Algorithm complete.',
          takeaway: 'Divide-and-Conquer recurrence T(N)=2T(N/2)+O(N) -> O(N log N).',
        }),
      ];
    },
  },

  'adv-hashing': {
    id: 'adv-hashing',
    androidId: 'adv_hashing',
    name: 'Hash Table Mapping & Collision Chaining',
    category: 'Advanced Algorithms',
    vizType: 'ARRAY',
    timeComplexity: 'O(1) avg lookup',
    spaceComplexity: 'O(N)',
    defaultArray: '12, 22, 35, 19',
    hasTarget: false,
    supportsCustomInput: false,
    code: `val bucket = key % tableSize\ntable[bucket].add(key) // Separate chaining on collision`,
    templates: {
      Kotlin: { code: `val table = Array(5) { mutableListOf<Int>() }\nfor (key in listOf(12, 22, 35, 19)) {\n    val idx = key % 5\n    table[idx].add(key)\n}`, lines: { INIT: 1, HASH: 3, COMPLETE: 4 } },
      Python: { code: `table = [[] for _ in range(5)]\nfor key in [12, 22, 35, 19]:\n    idx = key % 5\n    table[idx].append(key)`, lines: { INIT: 1, HASH: 3, COMPLETE: 4 } },
      Java: { code: `List<Integer>[] table = new List[5];\nfor (int key : new int[]{12, 22, 35, 19}) {\n    int idx = key % 5;\n    table[idx].add(key);\n}`, lines: { INIT: 1, HASH: 3, COMPLETE: 4 } },
    },
    generateSteps() {
      return [
        makeStep({
          action: 'INIT',
          array: ['_', '_', '_', '_', '_'],
          variables: { tableSize: 5, keys: '12, 22, 35, 19' },
          codeLine: 1,
          what: 'Initialize 5-bucket hash table with hash function h(k) = k % 5.',
          why: 'Hashing maps arbitrary keys to array indices in O(1) average time.',
          stateChange: '5 empty buckets [0..4].',
          next: 'Insert 12 (12 % 5 = 2) and 22 (22 % 5 = 2 -> collision!).',
          takeaway: 'Hash functions distribute keys uniformly across buckets.',
        }),
        makeStep({
          action: 'HASH',
          array: ['_', '_', '12→22', '_', '_'],
          highlighted: [2],
          pointers: { 2: 'COLLISION CHAIN' },
          variables: { '12 % 5': 2, '22 % 5': 2, collisionHandled: 'Separate Chaining' },
          codeLine: 3,
          what: '12 % 5 = 2 and 22 % 5 = 2 collide at bucket 2! Chained as 12 → 22.',
          why: 'Separate chaining stores colliding keys in a linked list at that bucket.',
          stateChange: 'Bucket 2 holds [12, 22].',
          next: 'Insert 35 (bucket 0) and 19 (bucket 4).',
          takeaway: 'Collisions are normal and resolved via chaining or open addressing.',
        }),
        makeStep({
          action: 'COMPLETE',
          array: ['35', '_', '12→22', '_', '19'],
          sorted: [0, 2, 4],
          variables: { bucket0: '[35]', bucket2: '[12, 22]', bucket4: '[19]' },
          codeLine: 4,
          what: 'Final Hash Table: [0:35, 1:_, 2:12→22, 3:_, 4:19].',
          why: 'With low load factor, lookup/insert/delete take O(1) average time.',
          stateChange: 'All keys hashed.',
          next: 'Algorithm complete.',
          takeaway: 'Hash Tables give O(1) average lookup and O(N) space.',
        }),
      ];
    },
  },

  'adv-heap-pq': {
    id: 'adv-heap-pq',
    androidId: 'adv_heap_pq',
    name: 'Binary Heap Array Representation',
    category: 'Advanced Algorithms',
    vizType: 'ARRAY',
    timeComplexity: 'O(log N) insert/extract',
    spaceComplexity: 'O(1) in-place',
    defaultArray: '10, 20, 15, 30, 40',
    defaultTarget: '5',
    hasTarget: true,
    targetLabel: 'Value to Insert (Min-Heap)',
    supportsCustomInput: true,
    code: `// parent(i) = (i - 1) / 2, left(i) = 2i + 1, right(i) = 2i + 2\n// Insert at end and bubble up while arr[i] < arr[parent]`,
    templates: {
      Kotlin: { code: `heap.add(x)\nvar i = heap.lastIndex\nwhile (i > 0 && heap[i] < heap[(i - 1) / 2]) {\n    swap(heap, i, (i - 1) / 2)\n    i = (i - 1) / 2\n}`, lines: { INIT: 1, BUBBLE_UP: 4, COMPLETE: 5 } },
      Python: { code: `heap.append(x)\ni = len(heap) - 1\nwhile i > 0 and heap[i] < heap[(i - 1) // 2]:\n    heap[i], heap[(i - 1) // 2] = heap[(i - 1) // 2], heap[i]\n    i = (i - 1) // 2`, lines: { INIT: 1, BUBBLE_UP: 4, COMPLETE: 5 } },
      Java: { code: `heap.add(x);\nint i = heap.size() - 1;\nwhile (i > 0 && heap.get(i) < heap.get((i - 1) / 2)) {\n    Collections.swap(heap, i, (i - 1) / 2);\n    i = (i - 1) / 2;\n}`, lines: { INIT: 1, BUBBLE_UP: 4, COMPLETE: 5 } },
    },
    generateSteps(arrInput, targetInput) {
      const heap = [...arrInput].sort((a, b) => a - b);
      const val = Number.isFinite(targetInput) ? targetInput : 5;
      const steps = [
        makeStep({
          action: 'INIT',
          array: [...heap],
          pointers: { 0: 'MIN ROOT' },
          variables: { minRoot: heap[0], insertVal: val },
          codeLine: 1,
          what: `Valid Min-Heap [${heap.join(', ')}]. Append ${val} at end and bubble up.`,
          why: 'Complete binary tree maps cleanly into an array using (i - 1) / 2 for parent.',
          stateChange: `Preparing to insert ${val}.`,
          next: `Append ${val} at index ${heap.length}.`,
          takeaway: 'Parent index is always (i - 1) / 2.',
        }),
      ];
      heap.push(val);
      let i = heap.length - 1;
      while (i > 0 && heap[i] < heap[Math.floor((i - 1) / 2)]) {
        const p = Math.floor((i - 1) / 2);
        [heap[i], heap[p]] = [heap[p], heap[i]];
        steps.push(
          makeStep({
            action: 'BUBBLE_UP',
            array: [...heap],
            highlighted: [p, i],
            pointers: { [p]: 'SWAPPED', [i]: 'OLD' },
            variables: { val, movedToIndex: p, parentWas: i },
            codeLine: 4,
            what: `${val} < parent ${heap[i]} -> swapped up from index ${i} to index ${p}.`,
            why: 'Restoring Min-Heap invariant: parent <= children.',
            stateChange: `Heap = [${heap.join(', ')}].`,
            next: p > 0 ? 'Compare with new parent.' : 'Reached root!',
            takeaway: 'Bubbling up climbs at most O(log N) levels.',
          })
        );
        i = p;
      }
      steps.push(
        makeStep({
          action: 'COMPLETE',
          array: [...heap],
          sorted: [0],
          pointers: { 0: 'MIN ROOT' },
          variables: { finalHeap: `[${heap.join(', ')}]`, minRoot: heap[0] },
          codeLine: 5,
          what: `Min-Heap restored: [${heap.join(', ')}] with minimum ${heap[0]} at index 0.`,
          why: 'Every parent is <= its children.',
          stateChange: 'Insertion complete.',
          next: 'Algorithm complete.',
          takeaway: 'Binary Heap insert and extractMin both run in O(log N) time.',
        })
      );
      return steps;
    },
  },
};
