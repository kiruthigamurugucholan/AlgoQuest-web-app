// Recursion (5) + Trees (7) visualizer scenarios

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

const SAMPLE_BST = [50, 30, 70, 20, 40, 60, 80];

export const RECURSION_AND_TREES_ALGORITHMS = {
  'rec-intro': {
    id: 'rec-intro',
    androidId: 'rec_intro',
    name: 'Recursion Base Case & Stack Frames',
    category: 'Recursion',
    vizType: 'RECURSION',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N) stack',
    defaultArray: '3, 2, 1, 0',
    hasTarget: false,
    supportsCustomInput: false,
    code: `fun countdown(n: Int) {\n    if (n == 0) return\n    countdown(n - 1)\n}`,
    templates: {
      Kotlin: { code: `fun countdown(n: Int) {\n    if (n == 0) return // Base case\n    println(n)\n    countdown(n - 1)   // Recursive step\n}`, lines: { INIT: 1, PUSH_FRAME: 4, BASE_CASE: 2, UNWIND: 1 } },
      Python: { code: `def countdown(n):\n    if n == 0: return  # Base case\n    print(n)\n    countdown(n - 1)   # Recursive step`, lines: { INIT: 1, PUSH_FRAME: 4, BASE_CASE: 2, UNWIND: 1 } },
      Java: { code: `void countdown(int n) {\n    if (n == 0) return; // Base case\n    System.out.println(n);\n    countdown(n - 1);   // Recursive step\n}`, lines: { INIT: 1, PUSH_FRAME: 4, BASE_CASE: 2, UNWIND: 1 } },
    },
    generateSteps() {
      return [
        makeStep({
          action: 'INIT',
          array: [3],
          callStack: ['countdown(3)'],
          variables: { n: 3, depth: 1 },
          codeLine: 1,
          what: 'Call countdown(3): pushes frame countdown(3) onto the call stack.',
          why: 'Every recursive call allocates a stack frame for its local parameters.',
          stateChange: 'Call stack: [countdown(3)].',
          next: 'Recurse with n - 1 = 2.',
          takeaway: 'Recursion requires a base case and progress toward it.',
        }),
        makeStep({
          action: 'PUSH_FRAME',
          array: [3, 2, 1],
          callStack: ['countdown(3)', 'countdown(2)', 'countdown(1)'],
          variables: { n: 1, depth: 3 },
          codeLine: 4,
          what: 'Pushed countdown(2) and countdown(1) onto the call stack.',
          why: 'Caller frames wait paused until inner calls return.',
          stateChange: 'Call stack depth = 3.',
          next: 'Call countdown(0) to hit base case.',
          takeaway: 'Missing a base case causes StackOverflowError.',
        }),
        makeStep({
          action: 'BASE_CASE',
          array: [3, 2, 1, 0],
          callStack: ['countdown(3)', 'countdown(2)', 'countdown(1)', 'countdown(0) -> BASE'],
          highlighted: [3],
          variables: { n: 0, baseCase: true, maxDepth: 4 },
          codeLine: 2,
          what: 'n == 0 reached! Base case returns immediately without further recursion.',
          why: 'Base case stops recursion and begins stack unwinding.',
          stateChange: 'countdown(0) returns.',
          next: 'Unwind frames back to countdown(3).',
          takeaway: 'Call stack depth determines O(N) space complexity.',
        }),
        makeStep({
          action: 'UNWIND',
          array: [0],
          callStack: [],
          sorted: [0],
          variables: { depth: 0, status: 'unwound' },
          codeLine: 1,
          what: 'All stack frames unwound cleanly back to caller.',
          why: 'Each frame pops in LIFO order.',
          stateChange: 'Call stack empty.',
          next: 'Algorithm complete.',
          takeaway: 'Recursion uses O(N) time and O(N) call-stack space.',
        }),
      ];
    },
  },

  'recursion-factorial': {
    id: 'recursion-factorial',
    androidId: 'rec_factorial',
    name: 'Factorial Recursive Unwinding',
    category: 'Recursion',
    vizType: 'RECURSION',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N) stack',
    defaultArray: '4',
    defaultTarget: '4',
    hasTarget: true,
    targetLabel: 'n (for n!)',
    supportsCustomInput: true,
    code: `fun fact(n: Int): Int = if (n <= 1) 1 else n * fact(n - 1)`,
    templates: {
      Kotlin: { code: `fun fact(n: Int): Int {\n    if (n <= 1) return 1\n    return n * fact(n - 1)\n}`, lines: { PUSH_FRAME: 3, BASE_CASE: 2, UNWIND: 3 } },
      Python: { code: `def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)`, lines: { PUSH_FRAME: 4, BASE_CASE: 3, UNWIND: 4 } },
      Java: { code: `int fact(int n) {\n    if (n <= 1) return 1;\n    return n * fact(n - 1);\n}`, lines: { PUSH_FRAME: 3, BASE_CASE: 2, UNWIND: 3 } },
    },
    generateSteps(_arrInput, targetInput) {
      const n = Math.max(1, Math.min(7, Number.isFinite(targetInput) ? Math.floor(targetInput) : 4));
      const steps = [];
      const stack = [];
      for (let k = n; k >= 1; k--) {
        stack.push(`fact(${k})`);
        steps.push(
          makeStep({
            action: k === 1 ? 'BASE_CASE' : 'PUSH_FRAME',
            array: Array.from({ length: stack.length }, (_, i) => n - i),
            callStack: [...stack],
            highlighted: [stack.length - 1],
            variables: { n: k, stackDepth: stack.length },
            codeLine: k === 1 ? 2 : 3,
            what: k === 1 ? 'Base case fact(1) returns 1.' : `Call fact(${k}) -> waits for ${k} * fact(${k - 1}).`,
            why: k === 1 ? 'Base case stops recursion.' : 'Each call pushes a new stack frame.',
            stateChange: `Call stack: ${stack.join(' -> ')}.`,
            next: k === 1 ? 'Unwind stack and multiply return values.' : `Call fact(${k - 1}).`,
            takeaway: 'Recursion depth is N, so call-stack space is O(N).',
          })
        );
      }
      let prod = 1;
      for (let k = 2; k <= n; k++) {
        prod *= k;
        steps.push(
          makeStep({
            action: 'UNWIND',
            array: [prod],
            callStack: stack.slice(0, n - k + 1),
            highlighted: [0],
            variables: { returningFrom: `fact(${k})`, value: prod },
            codeLine: 3,
            what: `Unwind fact(${k}): ${k} * ${prod / k} = ${prod}.`,
            why: 'Paused frames resume and multiply on return.',
            stateChange: `fact(${k}) = ${prod}.`,
            next: k < n ? `Return to fact(${k + 1}).` : 'Final result ready.',
            takeaway: 'Total N multiplications give O(N) time and O(N) stack space.',
          })
        );
      }
      return steps;
    },
  },

  'rec-fibonacci': {
    id: 'rec-fibonacci',
    androidId: 'rec_fibonacci',
    name: 'Fibonacci Branching Tree Recursion',
    category: 'Recursion',
    vizType: 'RECURSION',
    timeComplexity: 'O(2^N) naive',
    spaceComplexity: 'O(N) stack',
    defaultArray: '4',
    hasTarget: false,
    supportsCustomInput: false,
    code: `fun fib(n: Int): Int = if (n <= 1) n else fib(n - 1) + fib(n - 2)`,
    templates: {
      Kotlin: { code: `fun fib(n: Int): Int {\n    if (n <= 1) return n\n    return fib(n - 1) + fib(n - 2)\n}`, lines: { INIT: 1, PUSH_FRAME: 3, BASE_CASE: 2, UNWIND: 3 } },
      Python: { code: `def fib(n):\n    if n <= 1: return n\n    return fib(n - 1) + fib(n - 2)`, lines: { INIT: 1, PUSH_FRAME: 3, BASE_CASE: 2, UNWIND: 3 } },
      Java: { code: `int fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}`, lines: { INIT: 1, PUSH_FRAME: 3, BASE_CASE: 2, UNWIND: 3 } },
    },
    generateSteps() {
      return [
        makeStep({
          action: 'INIT',
          array: [4],
          callStack: ['fib(4)'],
          variables: { n: 4, branches: 2 },
          codeLine: 1,
          what: 'Compute fib(4) by branching into fib(3) + fib(2).',
          why: 'Each call spawns two recursive subproblems.',
          stateChange: 'Root call fib(4).',
          next: 'Expand left branch fib(3).',
          takeaway: 'Binary branching creates exponential O(2^N) calls without memoization.',
        }),
        makeStep({
          action: 'PUSH_FRAME',
          array: [4, 3, 2, 1],
          callStack: ['fib(4)', 'fib(3)', 'fib(2)', 'fib(1)'],
          variables: { repeatedSubproblem: 'fib(2) called twice!' },
          codeLine: 3,
          what: 'Left branch reaches fib(1)=1 and fib(0)=0, returning fib(2)=1.',
          why: 'Depth-first execution evaluates fib(n-1) completely before fib(n-2).',
          stateChange: 'fib(2) = 1.',
          next: 'Notice fib(2) will be recomputed by fib(4) -> right branch.',
          takeaway: 'Overlapping subproblems motivate Dynamic Programming!',
        }),
        makeStep({
          action: 'UNWIND',
          array: [3],
          callStack: [],
          sorted: [0],
          variables: { 'fib(3)': 2, 'fib(2)': 1, 'fib(4)': 3 },
          codeLine: 3,
          what: 'fib(3)=2 + fib(2)=1 -> fib(4) = 3 (9 total calls).',
          why: 'Memoization or bottom-up DP reduces 9 calls to O(N).',
          stateChange: 'Returned 3.',
          next: 'Algorithm complete.',
          takeaway: 'Naive tree recursion is O(2^N) time, O(N) stack depth.',
        }),
      ];
    },
  },

  'rec-binary-search': {
    id: 'rec-binary-search',
    androidId: 'rec_binary_search',
    name: 'Recursive Binary Search Stack Frames',
    category: 'Recursion',
    vizType: 'RECURSION',
    timeComplexity: 'O(log N)',
    spaceComplexity: 'O(log N) stack',
    defaultArray: '2, 7, 11, 15, 22, 38, 45',
    defaultTarget: '38',
    hasTarget: true,
    supportsCustomInput: true,
    code: `fun bs(arr: IntArray, l: Int, r: Int, t: Int): Int {\n    if (l > r) return -1\n    val mid = (l + r) / 2\n    if (arr[mid] == t) return mid\n    return if (arr[mid] < t) bs(arr, mid + 1, r, t) else bs(arr, l, mid - 1, t)\n}`,
    templates: {
      Kotlin: { code: `fun bs(arr: IntArray, l: Int, r: Int, t: Int): Int {\n    if (l > r) return -1\n    val mid = l + (r - l) / 2\n    if (arr[mid] == t) return mid\n    return if (arr[mid] < t) bs(arr, mid + 1, r, t) else bs(arr, l, mid - 1, t)\n}`, lines: { PUSH_FRAME: 5, FOUND: 4, NOT_FOUND: 2 } },
      Python: { code: `def bs(arr, l, r, t):\n    if l > r: return -1\n    mid = (l + r) // 2\n    if arr[mid] == t: return mid\n    return bs(arr, mid + 1, r, t) if arr[mid] < t else bs(arr, l, mid - 1, t)`, lines: { PUSH_FRAME: 5, FOUND: 4, NOT_FOUND: 2 } },
      Java: { code: `int bs(int[] arr, int l, int r, int t) {\n    if (l > r) return -1;\n    int mid = l + (r - l) / 2;\n    if (arr[mid] == t) return mid;\n    return arr[mid] < t ? bs(arr, mid + 1, r, t) : bs(arr, l, mid - 1, t);\n}`, lines: { PUSH_FRAME: 5, FOUND: 4, NOT_FOUND: 2 } },
    },
    generateSteps(arrInput, targetInput) {
      const arr = [...arrInput].sort((a, b) => a - b);
      const t = Number.isFinite(targetInput) ? targetInput : arr[Math.floor(arr.length * 0.7)];
      const steps = [];
      const stack = [];
      function rec(l, r) {
        stack.push(`bs(l=${l}, r=${r})`);
        if (l > r) {
          steps.push(
            makeStep({
              action: 'NOT_FOUND',
              array: arr,
              callStack: [...stack],
              variables: { l, r, target: t, result: -1 },
              codeLine: 2,
              what: `bs(${l}, ${r}): l > r -> base case returns -1.`,
              why: 'Search interval is empty.',
              stateChange: 'Returned -1.',
              next: 'Unwind stack.',
              takeaway: 'Max recursion depth is log₂(N) + 1.',
            })
          );
          return;
        }
        const mid = Math.floor((l + r) / 2);
        if (arr[mid] === t) {
          steps.push(
            makeStep({
              action: 'FOUND',
              array: arr,
              callStack: [...stack],
              highlighted: [mid],
              foundIndex: mid,
              pointers: { [mid]: 'FOUND' },
              variables: { l, r, mid, 'arr[mid]': arr[mid], target: t },
              codeLine: 4,
              what: `bs(${l}, ${r}): arr[${mid}] == ${t} -> found at index ${mid}!`,
              why: 'Base case hit; unwinds index back to original caller.',
              stateChange: `Returned ${mid}.`,
              next: 'Algorithm complete.',
              takeaway: 'Recursive Binary Search uses O(log N) time and O(log N) stack space.',
            })
          );
          return;
        }
        steps.push(
          makeStep({
            action: 'PUSH_FRAME',
            array: arr,
            callStack: [...stack],
            highlighted: [mid],
            pointers: { [l]: 'L', [mid]: 'M', [r]: 'R' },
            variables: { l, r, mid, 'arr[mid]': arr[mid], target: t },
            codeLine: 5,
            what: `bs(${l}, ${r}): arr[${mid}]=${arr[mid]} ${arr[mid] < t ? '<' : '>'} ${t} -> recurse on ${arr[mid] < t ? 'right' : 'left'} half.`,
            why: 'Eliminate half the array in each recursive frame.',
            stateChange: `Stack depth = ${stack.length}.`,
            next: 'Push next recursive frame.',
            takeaway: 'Each frame halves [l..r].',
          })
        );
        if (arr[mid] < t) rec(mid + 1, r);
        else rec(l, mid - 1);
      }
      rec(0, arr.length - 1);
      return steps;
    },
  },

  'rec-tower-of-hanoi': {
    id: 'rec-tower-of-hanoi',
    androidId: 'rec_tower_of_hanoi',
    name: 'Tower of Hanoi (3 Pegs, 3 Disks)',
    category: 'Recursion',
    vizType: 'RECURSION',
    timeComplexity: 'O(2^N)',
    spaceComplexity: 'O(N) stack',
    defaultArray: '3, 2, 1',
    hasTarget: false,
    supportsCustomInput: false,
    code: `fun hanoi(n: Int, from: Char, to: Char, aux: Char) {\n    if (n == 0) return\n    hanoi(n - 1, from, aux, to)\n    moveDisk(n, from, to)\n    hanoi(n - 1, aux, to, from)\n}`,
    templates: {
      Kotlin: { code: `fun hanoi(n: Int, src: Char, dst: Char, aux: Char) {\n    if (n == 0) return\n    hanoi(n - 1, src, aux, dst)\n    println("Move disk $n: $src -> $dst")\n    hanoi(n - 1, aux, dst, src)\n}`, lines: { INIT: 1, MOVE: 4, COMPLETE: 5 } },
      Python: { code: `def hanoi(n, src, dst, aux):\n    if n == 0: return\n    hanoi(n - 1, src, aux, dst)\n    print(f"Move disk {n}: {src} -> {dst}")\n    hanoi(n - 1, aux, dst, src)`, lines: { INIT: 1, MOVE: 4, COMPLETE: 5 } },
      Java: { code: `void hanoi(int n, char src, char dst, char aux) {\n    if (n == 0) return;\n    hanoi(n - 1, src, aux, dst);\n    System.out.println("Move " + n + ": " + src + " -> " + dst);\n    hanoi(n - 1, aux, dst, src);\n}`, lines: { INIT: 1, MOVE: 4, COMPLETE: 5 } },
    },
    generateSteps() {
      const moves = [];
      function hanoi(n, s, d, a) {
        if (n === 0) return;
        hanoi(n - 1, s, a, d);
        moves.push(`Disk ${n}: ${s} → ${d}`);
        hanoi(n - 1, a, d, s);
      }
      hanoi(3, 'A', 'C', 'B');
      const steps = [
        makeStep({
          action: 'INIT',
          array: [3, 2, 1],
          callStack: ['hanoi(3, A→C via B)'],
          variables: { disks: 3, minMoves: '2^3 - 1 = 7' },
          codeLine: 1,
          what: 'Move 3 disks from Peg A to Peg C using Peg B (never place larger disk on smaller).',
          why: 'Minimum moves for N disks is 2^N - 1 = 7.',
          stateChange: 'Peg A = [3, 2, 1], Peg B = [], Peg C = [].',
          next: 'Execute recursive move sequence.',
          takeaway: 'Recurrence T(N) = 2T(N-1) + 1 solves to O(2^N).',
        }),
      ];
      moves.forEach((m, idx) => {
        steps.push(
          makeStep({
            action: idx === moves.length - 1 ? 'COMPLETE' : 'MOVE',
            array: [3, 2, 1],
            callStack: moves.slice(0, idx + 1),
            highlighted: [idx % 3],
            variables: { moveNumber: `${idx + 1}/7`, move: m },
            codeLine: 4,
            what: `Move ${idx + 1}/7: ${m}.`,
            why: 'Each subproblem moves N-1 disks to auxiliary peg, moves largest disk, then moves N-1 onto it.',
            stateChange: m,
            next: idx + 1 < moves.length ? 'Execute next recursive move.' : 'All 3 disks on Peg C!',
            takeaway: '7 optimal moves for 3 disks; O(2^N) time, O(N) stack.',
          })
        );
      });
      return steps;
    },
  },

  'tree-binary': {
    id: 'tree-binary',
    androidId: 'tree_binary',
    name: 'Binary Tree Anatomy & Height',
    category: 'Trees',
    vizType: 'TREE',
    timeComplexity: 'O(N) traversal',
    spaceComplexity: 'O(h) stack',
    defaultArray: '50, 30, 70, 20, 40, 60, 80',
    hasTarget: false,
    supportsCustomInput: false,
    code: `fun height(node: TreeNode?): Int = if (node == null) 0 else 1 + maxOf(height(node.left), height(node.right))`,
    templates: {
      Kotlin: { code: `fun height(node: TreeNode?): Int {\n    if (node == null) return 0\n    return 1 + maxOf(height(node.left), height(node.right))\n}`, lines: { INIT: 1, MEASURE: 3, COMPLETE: 3 } },
      Python: { code: `def height(node):\n    if not node: return 0\n    return 1 + max(height(node.left), height(node.right))`, lines: { INIT: 1, MEASURE: 3, COMPLETE: 3 } },
      Java: { code: `int height(TreeNode node) {\n    if (node == null) return 0;\n    return 1 + Math.max(height(node.left), height(node.right));\n}`, lines: { INIT: 1, MEASURE: 3, COMPLETE: 3 } },
    },
    generateSteps() {
      return [
        makeStep({
          action: 'INIT',
          array: SAMPLE_BST,
          highlighted: [0],
          pointers: { 0: 'ROOT' },
          variables: { root: 50, nodes: 7, leaves: '20, 40, 60, 80' },
          codeLine: 1,
          what: 'Binary Tree rooted at 50: each node has at most 2 children (left, right).',
          why: 'Nodes without children (20, 40, 60, 80) are leaves.',
          stateChange: 'Inspecting root 50.',
          next: 'Compute subtree heights.',
          takeaway: 'A tree of N nodes has N - 1 edges.',
        }),
        makeStep({
          action: 'MEASURE',
          array: SAMPLE_BST,
          highlighted: [1, 2],
          variables: { leftSubtreeHeight: 2, rightSubtreeHeight: 2 },
          codeLine: 3,
          what: 'Left subtree (rooted at 30) has height 2; Right subtree (rooted at 70) has height 2.',
          why: 'Height of a node = 1 + max(leftHeight, rightHeight).',
          stateChange: 'Subtree heights = 2.',
          next: 'Combine at root.',
          takeaway: 'Balanced binary tree of 7 nodes has height 3.',
        }),
        makeStep({
          action: 'COMPLETE',
          array: SAMPLE_BST,
          sorted: [0, 1, 2, 3, 4, 5, 6],
          variables: { totalHeight: 3, totalNodes: 7 },
          codeLine: 3,
          what: 'Total tree height = 1 + max(2, 2) = 3 levels.',
          why: 'Every node was visited once -> O(N) time and O(h) recursion stack.',
          stateChange: 'Height = 3.',
          next: 'Algorithm complete.',
          takeaway: 'Binary tree height computation is O(N) time, O(h) space.',
        }),
      ];
    },
  },

  'bst-search': {
    id: 'bst-search',
    androidId: 'tree_bst',
    name: 'Binary Search Tree Search',
    category: 'Trees',
    vizType: 'TREE',
    timeComplexity: 'O(log N) balanced',
    spaceComplexity: 'O(h)',
    defaultArray: '50, 30, 70, 20, 40, 60, 80',
    defaultTarget: '40',
    hasTarget: true,
    supportsCustomInput: true,
    code: `fun searchBST(node: TreeNode?, target: Int): TreeNode? {\n    if (node == null || node.val == target) return node\n    return if (target < node.val) searchBST(node.left, target) else searchBST(node.right, target)\n}`,
    templates: {
      Kotlin: { code: `fun searchBST(root: TreeNode?, target: Int): TreeNode? {\n    var curr = root\n    while (curr != null) {\n        if (curr.value == target) return curr\n        curr = if (target < curr.value) curr.left else curr.right\n    }\n    return null\n}`, lines: { INIT: 2, LEFT: 5, RIGHT: 5, FOUND: 4, NOT_FOUND: 7 } },
      Python: { code: `def search_bst(root, target):\n    curr = root\n    while curr:\n        if curr.val == target: return curr\n        curr = curr.left if target < curr.val else curr.right\n    return None`, lines: { INIT: 2, LEFT: 5, RIGHT: 5, FOUND: 4, NOT_FOUND: 6 } },
      Java: { code: `TreeNode searchBST(TreeNode root, int target) {\n    TreeNode curr = root;\n    while (curr != null) {\n        if (curr.val == target) return curr;\n        curr = target < curr.val ? curr.left : curr.right;\n    }\n    return null;\n}`, lines: { INIT: 2, LEFT: 5, RIGHT: 5, FOUND: 4, NOT_FOUND: 7 } },
    },
    generateSteps(_arrInput, targetInput) {
      const tree = SAMPLE_BST;
      const target = Number.isFinite(targetInput) ? targetInput : 40;
      const steps = [];
      let idx = 0;
      while (idx < tree.length) {
        const val = tree[idx];
        steps.push(
          makeStep({
            action: val === target ? 'FOUND' : target < val ? 'LEFT' : 'RIGHT',
            array: tree,
            highlighted: [idx],
            foundIndex: val === target ? idx : null,
            pointers: { [idx]: val === target ? 'FOUND' : 'CURR' },
            variables: { node: val, target, direction: val === target ? 'MATCH' : target < val ? 'LEFT' : 'RIGHT' },
            codeLine: val === target ? 4 : 5,
            what: val === target ? `Node ${val} matches target ${target}!` : `Compare ${target} with node ${val}: go ${target < val ? 'left' : 'right'}.`,
            why: val === target ? 'BST search located the target key.' : 'BST invariant: smaller keys live left, larger keys live right.',
            stateChange: val === target ? `Found ${target}.` : `Moved ${target < val ? 'left' : 'right'}.`,
            next: val === target ? 'Algorithm complete.' : 'Inspect child node.',
            takeaway: 'BST search discards an entire subtree at each comparison.',
          })
        );
        if (val === target) return steps;
        idx = target < val ? 2 * idx + 1 : 2 * idx + 2;
      }
      steps.push(
        makeStep({
          action: 'NOT_FOUND',
          array: tree,
          variables: { target, result: 'null' },
          codeLine: 7,
          what: `Target ${target} not found in BST (reached null child).`,
          why: 'The BST search path ended without finding the key.',
          stateChange: 'Returned null.',
          next: 'Algorithm complete.',
          takeaway: 'Time complexity is O(h), which is O(log N) when balanced.',
        })
      );
      return steps;
    },
  },

  'tree-traversal': {
    id: 'tree-traversal',
    androidId: 'tree_traversal',
    name: 'Tree Traversal (Level-Order BFS)',
    category: 'Trees',
    vizType: 'TREE',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(W) queue',
    defaultArray: '50, 30, 70, 20, 40, 60, 80',
    hasTarget: false,
    supportsCustomInput: false,
    code: `// Level-order BFS visits nodes level by level using a Queue`,
    templates: {
      Kotlin: { code: `val q = ArrayDeque<TreeNode>()\nq.addLast(root)\nwhile (q.isNotEmpty()) {\n    val node = q.removeFirst()\n    visit(node)\n    node.left?.let { q.addLast(it) }\n    node.right?.let { q.addLast(it) }\n}`, lines: { INIT: 2, LEVEL: 5, COMPLETE: 3 } },
      Python: { code: `q = deque([root])\nwhile q:\n    node = q.popleft()\n    visit(node)\n    if node.left: q.append(node.left)\n    if node.right: q.append(node.right)`, lines: { INIT: 1, LEVEL: 4, COMPLETE: 2 } },
      Java: { code: `Queue<TreeNode> q = new ArrayDeque<>();\nq.offer(root);\nwhile (!q.isEmpty()) {\n    TreeNode node = q.poll();\n    visit(node);\n    if (node.left != null) q.offer(node.left);\n    if (node.right != null) q.offer(node.right);\n}`, lines: { INIT: 2, LEVEL: 5, COMPLETE: 3 } },
    },
    generateSteps() {
      return [
        makeStep({
          action: 'INIT',
          array: SAMPLE_BST,
          highlighted: [0],
          traversalOrder: [50],
          variables: { level: 0, visited: '50' },
          codeLine: 2,
          what: 'Level 0: enqueue and visit root (50).',
          why: 'BFS uses a FIFO queue to visit nodes level by level.',
          stateChange: 'Order = [50].',
          next: 'Process Level 1 (children of 50: 30, 70).',
          takeaway: 'Level-order traversal visits all nodes at depth d before d + 1.',
        }),
        makeStep({
          action: 'LEVEL',
          array: SAMPLE_BST,
          highlighted: [1, 2],
          sorted: [0],
          traversalOrder: [50, 30, 70],
          variables: { level: 1, visited: '50, 30, 70' },
          codeLine: 5,
          what: 'Level 1: visit 30 and 70, enqueuing their children (20, 40, 60, 80).',
          why: 'FIFO order ensures left-to-right scanning per level.',
          stateChange: 'Order = [50, 30, 70].',
          next: 'Process Level 2.',
          takeaway: 'Queue holds at most the widest level O(W).',
        }),
        makeStep({
          action: 'COMPLETE',
          array: SAMPLE_BST,
          sorted: [0, 1, 2, 3, 4, 5, 6],
          traversalOrder: [50, 30, 70, 20, 40, 60, 80],
          variables: { level: 2, finalOrder: '[50, 30, 70, 20, 40, 60, 80]' },
          codeLine: 3,
          what: 'Level 2 complete: final BFS order = [50, 30, 70, 20, 40, 60, 80].',
          why: 'All 7 nodes visited level by level.',
          stateChange: 'Queue empty.',
          next: 'Algorithm complete.',
          takeaway: 'Level-order BFS is O(N) time and O(W) space.',
        }),
      ];
    },
  },

  'tree-inorder': {
    id: 'tree-inorder',
    androidId: 'tree_inorder',
    name: 'Inorder Traversal (LNR -> Sorted Output)',
    category: 'Trees',
    vizType: 'TREE',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(h) stack',
    defaultArray: '50, 30, 70, 20, 40, 60, 80',
    hasTarget: false,
    supportsCustomInput: false,
    code: `fun inorder(n: TreeNode?) { if (n == null) return; inorder(n.left); visit(n); inorder(n.right) }`,
    templates: {
      Kotlin: { code: `fun inorder(node: TreeNode?) {\n    if (node == null) return\n    inorder(node.left)\n    visit(node.value)\n    inorder(node.right)\n}`, lines: { INIT: 1, VISIT: 4, COMPLETE: 5 } },
      Python: { code: `def inorder(node):\n    if not node: return\n    inorder(node.left)\n    visit(node.val)\n    inorder(node.right)`, lines: { INIT: 1, VISIT: 4, COMPLETE: 5 } },
      Java: { code: `void inorder(TreeNode node) {\n    if (node == null) return;\n    inorder(node.left);\n    visit(node.val);\n    inorder(node.right);\n}`, lines: { INIT: 1, VISIT: 4, COMPLETE: 5 } },
    },
    generateSteps() {
      const orderIdx = [3, 1, 4, 0, 5, 2, 6];
      const visited = [];
      const steps = [
        makeStep({
          action: 'INIT',
          array: SAMPLE_BST,
          traversalOrder: [],
          variables: { pattern: 'Left -> Node -> Right' },
          codeLine: 1,
          what: 'Inorder Traversal (LNR): Left subtree, then Node, then Right subtree.',
          why: 'On a BST, Inorder always produces keys in sorted ascending order!',
          stateChange: 'Start at root 50, recurse left to 20.',
          next: 'Visit leftmost leaf 20 first.',
          takeaway: 'Inorder(BST) = sorted sequence.',
        }),
      ];
      orderIdx.forEach((idx, stepNo) => {
        visited.push(SAMPLE_BST[idx]);
        steps.push(
          makeStep({
            action: stepNo === orderIdx.length - 1 ? 'COMPLETE' : 'VISIT',
            array: SAMPLE_BST,
            highlighted: [idx],
            sorted: orderIdx.slice(0, stepNo + 1),
            traversalOrder: [...visited],
            variables: { visitedNode: SAMPLE_BST[idx], order: visited.join(' → ') },
            codeLine: 4,
            what: `Visit ${SAMPLE_BST[idx]}. Order so far: [${visited.join(', ')}].`,
            why: 'Left child was fully processed before visiting parent.',
            stateChange: `Emitted ${SAMPLE_BST[idx]}.`,
            next: stepNo + 1 < orderIdx.length ? 'Continue LNR traversal.' : 'Sorted output complete!',
            takeaway: 'Inorder visits all N nodes in O(N) time and O(h) stack space.',
          })
        );
      });
      return steps;
    },
  },

  'tree-preorder': {
    id: 'tree-preorder',
    androidId: 'tree_preorder',
    name: 'Preorder Traversal (NLR -> Top-Down)',
    category: 'Trees',
    vizType: 'TREE',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(h) stack',
    defaultArray: '50, 30, 70, 20, 40, 60, 80',
    hasTarget: false,
    supportsCustomInput: false,
    code: `fun preorder(n: TreeNode?) { if (n == null) return; visit(n); preorder(n.left); preorder(n.right) }`,
    templates: {
      Kotlin: { code: `fun preorder(node: TreeNode?) {\n    if (node == null) return\n    visit(node.value)\n    preorder(node.left)\n    preorder(node.right)\n}`, lines: { INIT: 1, VISIT: 3, COMPLETE: 5 } },
      Python: { code: `def preorder(node):\n    if not node: return\n    visit(node.val)\n    preorder(node.left)\n    preorder(node.right)`, lines: { INIT: 1, VISIT: 3, COMPLETE: 5 } },
      Java: { code: `void preorder(TreeNode node) {\n    if (node == null) return;\n    visit(node.val);\n    preorder(node.left);\n    preorder(node.right);\n}`, lines: { INIT: 1, VISIT: 3, COMPLETE: 5 } },
    },
    generateSteps() {
      const orderIdx = [0, 1, 3, 4, 2, 5, 6];
      const visited = [];
      const steps = [
        makeStep({
          action: 'INIT',
          array: SAMPLE_BST,
          traversalOrder: [],
          variables: { pattern: 'Node -> Left -> Right' },
          codeLine: 1,
          what: 'Preorder Traversal (NLR): visit Node first, then Left, then Right.',
          why: 'Useful for cloning/serializing a tree top-down.',
          stateChange: 'Start at root 50.',
          next: 'Visit root 50 first.',
          takeaway: 'Preorder always visits root first.',
        }),
      ];
      orderIdx.forEach((idx, stepNo) => {
        visited.push(SAMPLE_BST[idx]);
        steps.push(
          makeStep({
            action: stepNo === orderIdx.length - 1 ? 'COMPLETE' : 'VISIT',
            array: SAMPLE_BST,
            highlighted: [idx],
            sorted: orderIdx.slice(0, stepNo + 1),
            traversalOrder: [...visited],
            variables: { visitedNode: SAMPLE_BST[idx], order: visited.join(' → ') },
            codeLine: 3,
            what: `Visit ${SAMPLE_BST[idx]}. Order: [${visited.join(', ')}].`,
            why: 'Parent is recorded before descending into children.',
            stateChange: `Emitted ${SAMPLE_BST[idx]}.`,
            next: stepNo + 1 < orderIdx.length ? 'Continue NLR.' : 'Preorder complete!',
            takeaway: 'Preorder runs in O(N) time and O(h) space.',
          })
        );
      });
      return steps;
    },
  },

  'tree-postorder': {
    id: 'tree-postorder',
    androidId: 'tree_postorder',
    name: 'Postorder Traversal (LRN -> Bottom-Up)',
    category: 'Trees',
    vizType: 'TREE',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(h) stack',
    defaultArray: '50, 30, 70, 20, 40, 60, 80',
    hasTarget: false,
    supportsCustomInput: false,
    code: `fun postorder(n: TreeNode?) { if (n == null) return; postorder(n.left); postorder(n.right); visit(n) }`,
    templates: {
      Kotlin: { code: `fun postorder(node: TreeNode?) {\n    if (node == null) return\n    postorder(node.left)\n    postorder(node.right)\n    visit(node.value)\n}`, lines: { INIT: 1, VISIT: 5, COMPLETE: 5 } },
      Python: { code: `def postorder(node):\n    if not node: return\n    postorder(node.left)\n    postorder(node.right)\n    visit(node.val)`, lines: { INIT: 1, VISIT: 5, COMPLETE: 5 } },
      Java: { code: `void postorder(TreeNode node) {\n    if (node == null) return;\n    postorder(node.left);\n    postorder(node.right);\n    visit(node.val);\n}`, lines: { INIT: 1, VISIT: 5, COMPLETE: 5 } },
    },
    generateSteps() {
      const orderIdx = [3, 4, 1, 5, 6, 2, 0];
      const visited = [];
      const steps = [
        makeStep({
          action: 'INIT',
          array: SAMPLE_BST,
          traversalOrder: [],
          variables: { pattern: 'Left -> Right -> Node' },
          codeLine: 1,
          what: 'Postorder Traversal (LRN): Left, then Right, then Node last.',
          why: 'Useful for safely deleting a tree or evaluating expression trees bottom-up.',
          stateChange: 'Descend to leaves first.',
          next: 'Visit leaf 20 first.',
          takeaway: 'Postorder always visits the root last.',
        }),
      ];
      orderIdx.forEach((idx, stepNo) => {
        visited.push(SAMPLE_BST[idx]);
        steps.push(
          makeStep({
            action: stepNo === orderIdx.length - 1 ? 'COMPLETE' : 'VISIT',
            array: SAMPLE_BST,
            highlighted: [idx],
            sorted: orderIdx.slice(0, stepNo + 1),
            traversalOrder: [...visited],
            variables: { visitedNode: SAMPLE_BST[idx], order: visited.join(' → ') },
            codeLine: 5,
            what: `Visit ${SAMPLE_BST[idx]}. Order: [${visited.join(', ')}].`,
            why: 'Both children were processed before the parent.',
            stateChange: `Emitted ${SAMPLE_BST[idx]}.`,
            next: stepNo + 1 < orderIdx.length ? 'Continue LRN.' : 'Postorder complete!',
            takeaway: 'Postorder runs in O(N) time and O(h) space.',
          })
        );
      });
      return steps;
    },
  },

  'tree-avl': {
    id: 'tree-avl',
    androidId: 'tree_avl',
    name: 'AVL Tree Right Rotation Balancing',
    category: 'Trees',
    vizType: 'TREE',
    timeComplexity: 'O(1) rotation',
    spaceComplexity: 'O(1)',
    defaultArray: '30, 20, _, 10',
    hasTarget: false,
    supportsCustomInput: false,
    code: `fun rightRotate(y: TreeNode): TreeNode {\n    val x = y.left!!; val t2 = x.right\n    x.right = y; y.left = t2\n    return x\n}`,
    templates: {
      Kotlin: { code: `fun rightRotate(y: TreeNode): TreeNode {\n    val x = y.left!!\n    val t2 = x.right\n    x.right = y\n    y.left = t2\n    return x\n}`, lines: { INIT: 1, ROTATE: 4, COMPLETE: 6 } },
      Python: { code: `def right_rotate(y):\n    x = y.left\n    t2 = x.right\n    x.right = y\n    y.left = t2\n    return x`, lines: { INIT: 1, ROTATE: 4, COMPLETE: 6 } },
      Java: { code: `TreeNode rightRotate(TreeNode y) {\n    TreeNode x = y.left;\n    TreeNode t2 = x.right;\n    x.right = y;\n    y.left = t2;\n    return x;\n}`, lines: { INIT: 1, ROTATE: 4, COMPLETE: 6 } },
    },
    generateSteps() {
      return [
        makeStep({
          action: 'INIT',
          array: [30, 20, '-', 10],
          highlighted: [0],
          variables: { root: 30, balanceFactor: '+2 (Left-Heavy!)' },
          codeLine: 1,
          what: 'Left-Left imbalance: 30 -> left 20 -> left 10. Balance factor at 30 is +2.',
          why: 'AVL trees require |balanceFactor| <= 1 at every node to guarantee O(log N) height.',
          stateChange: 'Unbalanced at node 30.',
          next: 'Perform Right Rotation around node 30.',
          takeaway: 'Left-Left skew is fixed by a single Right Rotation.',
        }),
        makeStep({
          action: 'COMPLETE',
          array: [20, 10, 30],
          sorted: [0, 1, 2],
          variables: { newRoot: 20, balanceFactor: '0 (Balanced!)' },
          codeLine: 6,
          what: 'Right Rotation complete: 20 becomes root with left=10, right=30!',
          why: 'BST order (10 < 20 < 30) is preserved while height drops from 3 to 2.',
          stateChange: 'Balanced tree [20, 10, 30].',
          next: 'Operation complete.',
          takeaway: 'AVL rotations take O(1) time and O(1) space.',
        }),
      ];
    },
  },
};
