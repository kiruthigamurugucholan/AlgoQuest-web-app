// Auto-generated from Android data/repository/catalogue/*.kt (65 authored theory lessons)
export const CATALOGUE_LESSONS_BY_SUBTOPIC = {
  "adv_greedy": {
    "lessonId": "adv_greedy_l1",
    "subtopicId": "adv_greedy",
    "title": "Core Theory & Invariants – Greedy Algorithms Paradigm",
    "subtitle": "Making locally optimal choices hoping to achieve a globally optimal solution",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(N log N) sorting, O(N) selection",
    "spaceComplexity": "O(1) to O(N)",
    "learningObjectives": [
      "Understand the two pillars of Greedy Algorithms: Greedy Choice Property and Optimal Substructure.",
      "Solve the Activity Selection / Interval Scheduling problem in O(N log N) time.",
      "Learn why Greedy works on Fractional Knapsack but FAILS on 0/1 Knapsack.",
      "Know when to switch from Greedy to Dynamic Programming."
    ],
    "sections": [
      {
        "id": "greedy_concept",
        "type": "INTRODUCTION",
        "title": "What Is a Greedy Algorithm?",
        "body": "A Greedy Algorithm builds a solution piece-by-piece, always choosing the immediate next piece that offers the most obvious and immediate benefit (locally optimal choice) without ever reconsidering past decisions.\n\nUnlike Dynamic Programming, greedy algorithms never backtrack. For a greedy algorithm to guarantee a globally optimal result, the problem must exhibit:\n1. Greedy Choice Property: A global optimum can be reached by making locally optimal choices.\n2. Optimal Substructure: An optimal solution contains optimal solutions to its sub-problems.",
        "bulletPoints": [
          "Speed: Extremely fast (often O(N log N) due to initial sorting).",
          "Caveat: If greedy choice property does not hold, greedy choices produce sub-optimal answers."
        ]
      },
      {
        "id": "activity_selection_logic",
        "type": "CONCEPT_EXPLANATION",
        "title": "Activity Selection: Sorting by Finish Time",
        "body": "Problem: Given N activities with start and end times, select the maximum number of non-overlapping activities.\n\nGreedy Rule: ALWAYS pick the activity that FINISHES EARLIEST!\nWhy? Finishing earliest leaves the maximum amount of remaining time available for future activities.\n\n1. Sort activities by finish time: O(N log N).\n2. Pick first activity.\n3. For each subsequent activity, if its start time >= finish time of the last chosen activity, select it!\nRuntime: O(N log N) sorting + O(N) single scan.",
        "bulletPoints": [
          "Sorting by start time fails; sorting by duration fails; sorting by FINISH TIME is mathematically optimal."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Activity Selection Problem in Kotlin",
        "language": "KOTLIN",
        "code": "data class Activity(val start: Int, val finish: Int)\n\nfun selectMaxActivities(activities: List<Activity>): List<Activity> {\n    if (activities.isEmpty()) return emptyList()\n    \n    // 1. Sort by finish time in ascending order\n    val sorted = activities.sortedBy { it.finish }\n    val selected = mutableListOf<Activity>()\n    \n    // 2. Greedily pick first activity\n    selected.add(sorted[0])\n    var lastFinish = sorted[0].finish\n    \n    // 3. Pick next non-overlapping activity\n    for (i in 1 until sorted.size) {\n        if (sorted[i].start >= lastFinish) {\n            selected.add(sorted[i])\n            lastFinish = sorted[i].finish\n        }\n    }\n    return selected\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Line 7",
            "explanation": "Sort activities by finish time in O(N log N)."
          },
          {
            "step": 2,
            "lineRange": "Lines 11-12",
            "explanation": "Select the earliest-finishing activity to maximize remaining available time."
          },
          {
            "step": 3,
            "lineRange": "Lines 15-20",
            "explanation": "Scan through remaining activities; add if start time >= finish time of previous."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Greedy algorithms make locally optimal decisions without backtracking.",
      "Only guarantees global optimum when the problem satisfies the Greedy Choice Property.",
      "Activity Selection maximizes tasks by sorting strictly by finish time.",
      "Greedy works for Fractional Knapsack, Dijkstra, Huffman Coding, and Kruskal's MST."
    ],
    "practiceQuestions": [
      {
        "id": "pq_adv_grd_1",
        "question": "Why does the Activity Selection algorithm sort by FINISH TIME rather than start time or duration?",
        "options": [
          "Finishing earliest frees up the maximum amount of remaining time to schedule subsequent activities",
          "Because sorting by start time uses more memory",
          "Because finish times are always even numbers",
          "To prevent stack overflow"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Choosing the activity that finishes earliest leaves the largest possible remaining time window for future activities, satisfying the Greedy Choice Property."
      },
      {
        "id": "pq_adv_grd_2",
        "question": "Why does a greedy algorithm fail to solve the 0/1 Knapsack problem (where items cannot be divided)?",
        "options": [
          "Picking items with the highest value-to-weight ratio can leave empty space that could have been filled with a more valuable combination of other items",
          "Because 0/1 Knapsack requires negative weights",
          "Because greedy algorithms cannot sort numbers",
          "Because arrays cannot store knapsacks"
        ],
        "correctAnswerIndex": 0,
        "explanation": "In 0/1 knapsack, taking an item with high density might prevent taking two slightly lower-density items that together yield a higher total value. Dynamic Programming is required."
      }
    ]
  },
  "adv_dp": {
    "lessonId": "adv_dp_l1",
    "subtopicId": "adv_dp",
    "title": "Core Theory & Invariants – Dynamic Programming & Memoization",
    "subtitle": "Overlapping subproblems, optimal substructure, and Top-Down vs. Bottom-Up paradigms",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(N * W) pseudo-polynomial for Knapsack",
    "spaceComplexity": "O(N * W) or O(W)",
    "learningObjectives": [
      "Identify the two prerequisites for Dynamic Programming: Overlapping Subproblems and Optimal Substructure.",
      "Compare Top-Down (Memoization) vs. Bottom-Up (Tabulation).",
      "Formulate State Transitions: dp[i] = f(dp[i-1], dp[i-2]...).",
      "Solve the classic 0/1 Knapsack and Coin Change problems."
    ],
    "sections": [
      {
        "id": "dp_intro",
        "type": "INTRODUCTION",
        "title": "What Is Dynamic Programming?",
        "body": "Dynamic Programming (DP) is an optimization method invented by Richard Bellman in the 1950s. It solves complex problems by breaking them down into simpler sub-problems, solving each sub-problem once, and storing their solutions in a table.\n\nWhenever the same sub-problem occurs again, its answer is simply looked up in O(1) time instead of being recomputed.",
        "bulletPoints": [
          "Overlapping Subproblems: The same smaller calculations are needed again and again.",
          "Optimal Substructure: The optimal solution to the main problem is constructed from optimal solutions to sub-problems."
        ]
      },
      {
        "id": "topdown_vs_bottomup",
        "type": "CONCEPT_EXPLANATION",
        "title": "Top-Down (Memoization) vs. Bottom-Up (Tabulation)",
        "body": "1. Top-Down (Memoization):\n- Follows natural recursion.\n- Before doing work, check if `memo[state]` exists. If so, return it. Otherwise compute, store in `memo`, and return.\n- Intuitive to write, but incurs call stack overhead.\n\n2. Bottom-Up (Tabulation):\n- Iterative with no recursion.\n- Solves base cases first (e.g. `dp[0]`, `dp[1]`), then uses for-loops to build up to `dp[target]`.\n- Avoids recursion limits and enables space-optimization tricks (e.g., keeping only the last 2 variables).",
        "bulletPoints": [
          "Coin Change: Finding minimum coins to make sum S."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Coin Change (Minimum Coins) Bottom-Up DP in Kotlin",
        "language": "KOTLIN",
        "code": "fun coinChange(coins: IntArray, amount: Int): Int {\n    // dp[i] = minimum coins needed to make amount i\n    val maxVal = amount + 1\n    val dp = IntArray(amount + 1) { maxVal }\n    dp[0] = 0 // Base Case: 0 coins needed for amount 0\n    \n    // Build solutions from 1 up to amount\n    for (i in 1..amount) {\n        for (coin in coins) {\n            if (coin <= i) {\n                // State Transition: take min of not taking coin vs taking 1 coin\n                dp[i] = minOf(dp[i], dp[i - coin] + 1)\n            }\n        }\n    }\n    return if (dp[amount] > amount) -1 else dp[amount]\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 3-5",
            "explanation": "Initialize DP table filled with sentinel amount + 1; base case dp[0] = 0."
          },
          {
            "step": 2,
            "lineRange": "Lines 8-15",
            "explanation": "For every target sum i from 1 to amount, test each coin and choose minimum."
          },
          {
            "step": 3,
            "lineRange": "Line 16",
            "explanation": "Return dp[amount] or -1 if amount cannot be composed."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Dynamic programming eliminates redundant recalculation by caching subproblem results.",
      "Requires Overlapping Subproblems and Optimal Substructure.",
      "Top-Down uses recursion + memoization table; Bottom-Up uses iteration + DP array.",
      "Transforms exponential O(2^N) algorithms into polynomial O(N * K) runtimes."
    ],
    "practiceQuestions": [
      {
        "id": "pq_adv_dp_1",
        "question": "What are the two mandatory properties a problem must possess to be solvable using Dynamic Programming?",
        "options": [
          "Overlapping Subproblems and Optimal Substructure",
          "Sorting and Binary Search",
          "Linear Time and Constant Space",
          "Greedy Choice Property and Divide-and-Conquer"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Dynamic programming requires Optimal Substructure (global optimum formed from subproblem optima) and Overlapping Subproblems (identical subproblems solved repeatedly)."
      },
      {
        "id": "pq_adv_dp_2",
        "question": "What is the primary advantage of Bottom-Up Tabulation over Top-Down Memoization?",
        "options": [
          "It eliminates call stack frame overhead, avoiding StackOverflowError and allowing O(1) space optimization",
          "It always uses a hash table",
          "It solves problems in O(1) time",
          "It requires no loops"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Bottom-up tabulation uses standard iterative loops, eliminating recursion call stack depth constraints and frequently allowing the developer to discard older table rows to save memory."
      }
    ]
  },
  "adv_backtracking": {
    "lessonId": "adv_backtracking_l1",
    "subtopicId": "adv_backtracking",
    "title": "Core Theory & Invariants – Backtracking Paradigm",
    "subtitle": "State-space tree exploration with pruning for constraint satisfaction problems",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(N!) for N-Queens",
    "spaceComplexity": "O(N) recursion stack",
    "learningObjectives": [
      "Understand the Backtracking paradigm: Choose, Explore, Unchoose (Backtrack).",
      "Learn Pruning: abandoning invalid branches as soon as constraints are violated.",
      "Solve the famous N-Queens problem.",
      "Apply backtracking to Sudoku, Permutations, and Subset generation."
    ],
    "sections": [
      {
        "id": "backtracking_intro",
        "type": "INTRODUCTION",
        "title": "What Is Backtracking?",
        "body": "Backtracking is an algorithmic technique for solving constraint satisfaction problems by incrementally building candidates for solutions, and abandoning a candidate ('backtracking') as soon as it is determined that the candidate cannot possibly lead to a valid solution.\n\nWhile brute force generates all N^N possibilities, Backtracking prunes dead-end branches early, discarding millions of invalid configurations with a single check.",
        "bulletPoints": [
          "Choose: Make a tentative choice (e.g., place a queen on row r, col c).",
          "Explore: Recursively attempt to solve the rest of the board.",
          "Unchoose (Backtrack): Undo the choice (remove queen) so other paths can be explored."
        ]
      },
      {
        "id": "n_queens_concept",
        "type": "CONCEPT_EXPLANATION",
        "title": "The N-Queens Problem",
        "body": "Problem: Place N chess queens on an N x N chessboard so that no two queens attack each other (no two queens share the same row, column, or diagonal).\n\nSince each row must have exactly one queen:\n- Try placing a queen in row `r` at column `c` from 0 to N-1.\n- Check if column `c`, main diagonal `r - c`, and anti-diagonal `r + c` are free.\n- If safe: place queen, recurse to row `r + 1`.\n- If `r == N`: all N queens placed safely! Record solution.\n- Backtrack: remove queen and try the next column.",
        "bulletPoints": [
          "Pruning: Eliminates entire subtrees of invalid board placements."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "N-Queens Solution in Kotlin",
        "language": "KOTLIN",
        "code": "fun solveNQueens(n: Int): List<List<String>> {\n    val solutions = mutableListOf<List<String>>()\n    val board = Array(n) { CharArray(n) { '.' } }\n    \n    // HashSets for O(1) safety checks\n    val cols = mutableSetOf<Int>()\n    val diag1 = mutableSetOf<Int>() // r - c\n    val diag2 = mutableSetOf<Int>() // r + c\n    \n    fun backtrack(r: Int) {\n        if (r == n) {\n            solutions.add(board.map { String(it) })\n            return\n        }\n        for (c in 0 until n) {\n            if (c in cols || (r - c) in diag1 || (r + c) in diag2) continue // Prune!\n            \n            // 1. Choose\n            board[r][c] = 'Q'; cols.add(c); diag1.add(r - c); diag2.add(r + c)\n            // 2. Explore\n            backtrack(r + 1)\n            // 3. Unchoose (Backtrack)\n            board[r][c] = '.'; cols.remove(c); diag1.remove(r - c); diag2.remove(r + c)\n        }\n    }\n    backtrack(0)\n    return solutions\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 6-8",
            "explanation": "Sets provide O(1) checks for columns and diagonals."
          },
          {
            "step": 2,
            "lineRange": "Line 16",
            "explanation": "Pruning: skip invalid positions without exploring child subtrees."
          },
          {
            "step": 3,
            "lineRange": "Lines 19-23",
            "explanation": "Classic backtracking triplet: Choose (place Q), Explore (backtrack(r+1)), Unchoose (remove Q)."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Backtracking builds candidates incrementally and abandons (prunes) branches upon constraint violation.",
      "Follows the canonical 3-step pattern: Choose -> Explore -> Unchoose.",
      "Massively out-performs brute force by pruning impossible state-space branches early.",
      "Solves N-Queens, Sudoku, graph coloring, and Hamiltonian paths."
    ],
    "practiceQuestions": [
      {
        "id": "pq_adv_bck_1",
        "question": "What is the primary advantage of Backtracking over pure Brute Force search?",
        "options": [
          "Pruning: backtracking abandons dead-end search branches early as soon as a constraint is violated",
          "Backtracking is guaranteed to run in O(N) time",
          "Backtracking eliminates recursion",
          "Backtracking sorts the output"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Pure brute force evaluates every complete candidate state (e.g. all N^N placements). Backtracking checks constraints at each step and prunes entire subtrees of millions of invalid placements."
      },
      {
        "id": "pq_adv_bck_2",
        "question": "In the canonical Backtracking template, what does the 'Unchoose' step do?",
        "options": [
          "It reverses the state modification (e.g. removes the placed queen) so parent caller can try other alternatives",
          "It throws an exception to terminate the program",
          "It clears the entire solution list",
          "It shuts down the thread"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Backtracking must restore the shared game board or state array to its exact previous condition before moving on to test the next alternative branch."
      }
    ]
  },
  "adv_divide_conquer": {
    "lessonId": "adv_divide_conquer_l1",
    "subtopicId": "adv_divide_conquer",
    "title": "Core Theory & Invariants – Divide and Conquer Strategy",
    "subtitle": "Recursive partitioning, subproblem combination, and the Master Theorem",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N log N)",
    "spaceComplexity": "O(N) or O(log N)",
    "learningObjectives": [
      "Understand the 3 phases of Divide and Conquer: Divide, Conquer, and Combine.",
      "Contrast Divide and Conquer (independent subproblems) with Dynamic Programming (overlapping subproblems).",
      "Apply the Master Theorem: T(N) = a * T(N/b) + O(N^d).",
      "Explore celebrated applications: MergeSort, QuickSort, Binary Search, Strassen's Matrix Multiplication."
    ],
    "sections": [
      {
        "id": "dc_phases",
        "type": "INTRODUCTION",
        "title": "The Three Phases",
        "body": "Divide and Conquer solves a problem using three structured phases:\n\n1. Divide: Break the original problem into two or more smaller subproblems of the same type.\n2. Conquer: Recursively solve the subproblems. If small enough (base case), solve directly.\n3. Combine: Merge the subproblem solutions into a solution for the original problem.",
        "bulletPoints": [
          "Independence: Subproblems in Divide and Conquer are independent and do not overlap (unlike DP)."
        ]
      },
      {
        "id": "master_theorem",
        "type": "CONCEPT_EXPLANATION",
        "title": "The Master Theorem",
        "body": "For recurrences of the form `T(N) = a * T(N / b) + O(N^d)`:\n(where a = number of subproblems, b = subproblem reduction factor, d = combine work power):\n\n- Case 1: If d < log_b(a) => T(N) = O(N^(log_b(a)))\n- Case 2: If d == log_b(a) => T(N) = O(N^d * log N)  [e.g., Merge Sort: a=2, b=2, d=1 -> O(N log N)]\n- Case 3: If d > log_b(a) => T(N) = O(N^d)",
        "bulletPoints": [
          "Binary Search: a=1, b=2, d=0 -> Case 2 -> O(log N).",
          "Merge Sort: a=2, b=2, d=1 -> Case 2 -> O(N log N)."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Fast Power (x^n in O(log N)) via Divide and Conquer",
        "language": "KOTLIN",
        "code": "// Computes x^n in O(log N) instead of O(N) linear multiplications\nfun fastPow(x: Double, n: Long): Double {\n    if (n == 0L) return 1.0 // Base case\n    if (n < 0) return 1.0 / fastPow(x, -n)\n    \n    // Divide: solve x^(n/2) once!\n    val half = fastPow(x, n / 2)\n    \n    // Combine: if n is even, half * half; if odd, half * half * x\n    return if (n % 2L == 0L) {\n        half * half\n    } else {\n        half * half * x\n    }\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 2-4",
            "explanation": "Base cases: x^0 = 1, handle negative exponents."
          },
          {
            "step": 2,
            "lineRange": "Line 7",
            "explanation": "Divide: compute half exponent x^(n/2) once in O(log N)."
          },
          {
            "step": 3,
            "lineRange": "Lines 10-14",
            "explanation": "Combine: square the half power, multiplying by x if odd."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Divide and Conquer splits problems into independent subproblems, solves recursively, and combines results.",
      "Recurrence relations are solved analytically using the Master Theorem.",
      "Subproblems do not overlap; if subproblems overlap, use Dynamic Programming instead.",
      "Powers MergeSort, QuickSort, Binary Search, and Fast Fourier Transform (FFT)."
    ],
    "practiceQuestions": [
      {
        "id": "pq_adv_dc_1",
        "question": "What is the primary difference between Divide and Conquer and Dynamic Programming?",
        "options": [
          "Divide and conquer solves non-overlapping independent subproblems, while DP solves overlapping subproblems by caching results",
          "Divide and conquer is always iterative, while DP is always recursive",
          "DP cannot be used on arrays",
          "Divide and conquer only works on sorted numbers"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Divide and conquer divides into distinct subproblems (e.g. left and right halves in MergeSort). Dynamic programming is applied when subproblems share overlapping identical states (e.g. Fibonacci or Knapsack)."
      },
      {
        "id": "pq_adv_dc_2",
        "question": "Using the Fast Power divide-and-conquer algorithm, how many multiplications are needed to compute 2^1024?",
        "options": [
          "Approximately 10 multiplications",
          "1,024 multiplications",
          "512 multiplications",
          "2,048 multiplications"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Because the exponent is halved at each step, 2^1024 takes log2(1024) = 10 recursive multiplications, dropping runtime from O(N) to O(log N)."
      }
    ]
  },
  "adv_hashing": {
    "lessonId": "adv_hashing_l1",
    "subtopicId": "adv_hashing",
    "title": "Core Theory & Invariants – Hash Functions & Collision Resolution",
    "subtitle": "Key-to-bucket mapping, uniform distribution, and Separate Chaining vs. Open Addressing",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(1) average, O(N) worst case",
    "spaceComplexity": "O(N)",
    "learningObjectives": [
      "Understand the Hash Function contract: Determinism, Fast Computation, and Uniform Distribution.",
      "Understand the Pigeonhole Principle and why hash collisions are mathematically inevitable.",
      "Compare Collision Resolution: Separate Chaining (Linked Lists / Red-Black Trees) vs. Open Addressing (Linear/Quadratic Probing).",
      "Learn the Load Factor (α = N / M) and dynamic Rehashing."
    ],
    "sections": [
      {
        "id": "hash_function_intro",
        "type": "INTRODUCTION",
        "title": "How Hash Tables Achieve O(1) Lookups",
        "body": "A Hash Table maps arbitrary keys (strings, objects, UUIDs) to fixed array indices using a Hash Function:\n`index = hash(key) % table_capacity`\n\nProperties of an Effective Hash Function:\n1. Deterministic: Equal keys MUST always produce the same hash code.\n2. Uniform Distribution: Spreads keys evenly across all buckets to minimize collisions.\n3. Fast: Computes in O(1) time.",
        "bulletPoints": [
          "Pigeonhole Principle: If keys > buckets, collisions MUST occur.",
          "Collision: When two distinct keys k1 != k2 produce hash(k1) % capacity == hash(k2) % capacity."
        ]
      },
      {
        "id": "collision_strategies",
        "type": "CONCEPT_EXPLANATION",
        "title": "Collision Resolution Strategies",
        "body": "1. Separate Chaining: Each bucket holds a linked list (or balanced BST in Java 8+) of colliding elements.\n- Insert: Append to bucket chain in O(1).\n- Search: Walk chain of length L in O(L) time.\n\n2. Open Addressing: All elements reside directly inside the array. If a collision occurs, probe for the next empty slot:\n- Linear Probing: Check (index + 1), (index + 2)...\n- Quadratic Probing: Check (index + 1^2), (index + 2^2)...\n\nLoad Factor (α = N / capacity): When α exceeds 0.75, the table doubles capacity and rehashes all keys to maintain O(1) average lookups.",
        "bulletPoints": [
          "Average Case: O(1) access, insert, delete.",
          "Worst Case: O(N) if all keys hash to a single bucket."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Separate Chaining HashMap in Kotlin",
        "language": "KOTLIN",
        "code": "class SimpleHashMap<K, V>(private val capacity: Int = 16) {\n    private data class Entry<K, V>(val key: K, var value: V)\n    private val buckets = Array(capacity) { mutableListOf<Entry<K, V>>() }\n\n    private fun getBucketIndex(key: K): Int {\n        // Ensure non-negative index within capacity bounds\n        return (key.hashCode() and 0x7fffffff) % capacity\n    }\n\n    // O(1) average put\n    fun put(key: K, value: V) {\n        val bucket = buckets[getBucketIndex(key)]\n        for (entry in bucket) {\n            if (entry.key == key) {\n                entry.value = value // Key exists, update value\n                return\n            }\n        }\n        bucket.add(Entry(key, value)) // Collision chained!\n    }\n\n    // O(1) average get\n    fun get(key: K): V? {\n        val bucket = buckets[getBucketIndex(key)]\n        for (entry in bucket) {\n            if (entry.key == key) return entry.value\n        }\n        return null // Not found\n    }\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 5-8",
            "explanation": "Hash function masks sign bit and applies modulo capacity to map key to bucket index."
          },
          {
            "step": 2,
            "lineRange": "Lines 11-19",
            "explanation": "put checks bucket list for key collision; updates value if key exists or chains new entry."
          },
          {
            "step": 3,
            "lineRange": "Lines 22-28",
            "explanation": "get locates bucket in O(1) and scans short bucket list to return value."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Hash tables map keys to array indices via hash(key) % capacity in O(1) average time.",
      "Collisions are inevitable and handled by Separate Chaining or Open Addressing.",
      "Java 8+ converts long separate chains (length >= 8) into Red-Black Trees to cap worst-case lookups at O(log N).",
      "Load factor threshold (typically 0.75) triggers rehashing into a doubled array."
    ],
    "practiceQuestions": [
      {
        "id": "pq_adv_hsh_1",
        "question": "What is the purpose of 'Rehashing' when a Hash Table's load factor exceeds 0.75?",
        "options": [
          "It doubles the table capacity and redistributes all keys to keep bucket chains short and maintain O(1) average lookups",
          "It encrypts the keys for security",
          "It converts the hash table into a binary search tree",
          "It deletes duplicate keys"
        ],
        "correctAnswerIndex": 0,
        "explanation": "As load factor grows, collision chains lengthen, degrading lookups towards O(N). Doubling capacity and rehashing spreads keys across more buckets, restoring O(1) performance."
      },
      {
        "id": "pq_adv_hsh_2",
        "question": "Why does Java 8's HashMap convert a bucket's linked list into a Red-Black Tree when its chain length reaches 8?",
        "options": [
          "To guarantee that adversarial hash collision attacks have worst-case lookup time bounded to O(log N) instead of O(N)",
          "Because trees use less memory than linked lists",
          "Because linked lists cannot store more than 8 elements in JVM",
          "To sort the keys alphabetically"
        ],
        "correctAnswerIndex": 0,
        "explanation": "If malicious users craft thousands of keys that hash to the same bucket, a linked list degrades to O(N) linear time (Denial of Service). Converting to a Red-Black Tree bounds lookups to O(log N)."
      }
    ]
  },
  "adv_heap_pq": {
    "lessonId": "adv_heap_pq_l1",
    "subtopicId": "adv_heap_pq",
    "title": "Core Theory & Invariants – Heap Operations & Priority Queue Deep Dive",
    "subtitle": "Sift-Up, Sift-Down, Top-K elements, and continuous median streaming",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(log N) insert/extract, O(1) peek",
    "spaceComplexity": "O(N)",
    "learningObjectives": [
      "Master Sift-Up (bubbling up on insert) and Sift-Down (sinking down on extract-min).",
      "Solve the Top-K Frequent Elements problem in O(N log K) time using a Min-Heap.",
      "Implement the Continuous Running Median algorithm using Two Heaps (Max-Heap + Min-Heap).",
      "Understand array layout formulas: parent(i) = (i-1)/2, left(i) = 2i+1, right(i) = 2i+2."
    ],
    "sections": [
      {
        "id": "heap_mechanics",
        "type": "INTRODUCTION",
        "title": "Array Representation of Binary Heaps",
        "body": "A Binary Heap is a Complete Binary Tree stored entirely in a contiguous array without explicit pointer nodes:\n\n- Root: index 0\n- Left Child of node i: `2 * i + 1`\n- Right Child of node i: `2 * i + 2`\n- Parent of node i: `(i - 1) / 2`\n\nMin-Heap Invariant: Every parent node's value is <= its children's values.\nMax-Heap Invariant: Every parent node's value is >= its children's values.",
        "bulletPoints": [
          "Insert: Append at end of array, then Sift-Up until heap property is restored in O(log N).",
          "Extract Root: Replace root with last element, then Sift-Down in O(log N).",
          "Peek: Inspect index 0 in strictly O(1) time."
        ]
      },
      {
        "id": "two_heaps_median",
        "type": "USE_CASES",
        "title": "The Two-Heaps Running Median Algorithm",
        "body": "Problem: Find the median of a continuous stream of incoming numbers in real-time.\n\nMaintain Two Heaps:\n1. A Max-Heap storing the SMALLER half of numbers.\n2. A Min-Heap storing the LARGER half of numbers.\n\nKeep heaps balanced in size (|size1 - size2| <= 1):\n- If total numbers is odd: Median is the root of the larger heap!\n- If total numbers is even: Median is the average of both roots!\nOperations: Insert in O(log N), Median query in instant O(1)!",
        "bulletPoints": [
          "Insert: O(log N)",
          "Find Median: O(1) instant lookup."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Top-K Frequent Elements in Kotlin (Min-Heap Pattern)",
        "language": "KOTLIN",
        "code": "import java.util.PriorityQueue\n\nfun topKFrequent(nums: IntArray, k: Int): IntArray {\n    // 1. Count frequencies in O(N)\n    val freqMap = mutableMapOf<Int, Int>()\n    for (n in nums) freqMap[n] = (freqMap[n] ?: 0) + 1\n    \n    // 2. Min-Heap bounded to size K based on frequency\n    val minHeap = PriorityQueue<Pair<Int, Int>>(compareBy { it.second })\n    \n    for ((num, count) in freqMap) {\n        minHeap.offer(Pair(num, count))\n        // If heap exceeds K elements, eject the lowest frequency element!\n        if (minHeap.size > k) {\n            minHeap.poll()\n        }\n    }\n    \n    // 3. Remaining K elements in heap are the top K frequent\n    return minHeap.map { it.first }.toIntArray()\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 4-6",
            "explanation": "Build frequency map in O(N) time."
          },
          {
            "step": 2,
            "lineRange": "Lines 9-17",
            "explanation": "Maintain Min-Heap bounded to size K; polling ejects lowest frequency, leaving top K in O(N log K)."
          },
          {
            "step": 3,
            "lineRange": "Line 20",
            "explanation": "Extract surviving K most frequent elements."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Binary heaps store complete binary trees inside flat arrays without pointer overhead.",
      "Insert uses Sift-Up in O(log N); Extract uses Sift-Down in O(log N); Peek is O(1).",
      "Top-K problems are solved in O(N log K) time by capping a Min-Heap at size K.",
      "The Two-Heaps pattern (Min-Heap + Max-Heap) tracks running stream medians with O(1) lookup."
    ],
    "practiceQuestions": [
      {
        "id": "pq_adv_hp_1",
        "question": "Why does maintaining a Min-Heap of size K solve the Top-K Largest Elements problem in O(N log K) instead of O(N log N)?",
        "options": [
          "The heap never grows beyond size K, so each heap operation costs O(log K) rather than sorting all N elements in O(N log N)",
          "Because min-heaps only accept positive integers",
          "Because K is always equal to 1",
          "Because min-heaps run on GPU hardware"
        ],
        "correctAnswerIndex": 0,
        "explanation": "By immediately evicting the smallest element when heap size exceeds K, the heap is capped at size K. Processing N elements takes N * log(K) = O(N log K), which is dramatically faster when K << N."
      },
      {
        "id": "pq_adv_hp_2",
        "question": "In the Continuous Running Median algorithm, which two data structures are paired together?",
        "options": [
          "A Max-Heap for the lower half of numbers and a Min-Heap for the upper half of numbers",
          "Two stacks",
          "A circular queue and a singly linked list",
          "Two hash tables"
        ],
        "correctAnswerIndex": 0,
        "explanation": "A Max-Heap gives instant O(1) access to the largest of the lower half, and a Min-Heap gives instant O(1) access to the smallest of the upper half, allowing immediate median calculation in O(1)."
      }
    ]
  },
  "array_traversal": {
    "lessonId": "array_traversal_l1",
    "subtopicId": "array_traversal",
    "title": "Core Theory & Invariants – Array Traversal & Linear Search",
    "subtitle": "Visiting every element sequentially in contiguous memory and scanning for targets",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "learningObjectives": [
      "Understand contiguous memory addressing and cache locality during array traversal.",
      "Implement robust boundary-checked forward and reverse linear scans.",
      "Analyze time complexity (Best: O(1), Worst: O(N), Average: O(N)).",
      "Learn when Linear Search is preferred over Binary Search (unsorted or small datasets)."
    ],
    "sections": [
      {
        "id": "traversal_intro",
        "type": "INTRODUCTION",
        "title": "What Is Array Traversal?",
        "body": "Array traversal is the foundational operation of visiting every element in an array exactly once from start to finish.\n\nBecause arrays are stored contiguously in physical RAM, sequential traversal takes advantage of CPU spatial cache locality: when you read array[0], the CPU hardware automatically loads the next several memory bytes into ultra-fast L1/L2 cache lines.",
        "bulletPoints": [
          "Contiguous Memory: Elements arranged consecutively in address space.",
          "Direct Indexing: Reading array[i] is an O(1) pointer arithmetic operation.",
          "Sequential Access: Reading elements 0 through N-1 achieves maximum memory bus throughput."
        ]
      },
      {
        "id": "linear_search_logic",
        "type": "CONCEPT_EXPLANATION",
        "title": "Linear Search Mechanics",
        "body": "Linear Search checks elements sequentially against a target value until either a match is identified or the array boundaries are exhausted.\n\nUnlike Binary Search, Linear Search makes ZERO assumptions about element ordering — it works identically on unsorted, random, or duplicate datasets.",
        "bulletPoints": [
          "Best Case O(1): Target is the very first element inspected (index 0).",
          "Worst Case O(N): Target is at the final index or completely absent from the collection.",
          "Average Case O(N): Target resides near the midpoint (N / 2 comparisons)."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Array Traversal and Linear Search in Kotlin",
        "language": "KOTLIN",
        "code": "fun linearSearch(arr: IntArray, target: Int): Int {\n    for (i in arr.indices) {\n        if (arr[i] == target) {\n            return i // Found target at index i\n        }\n    }\n    return -1 // Target not present\n}\n\nfun printAll(arr: IntArray) {\n    for (element in arr) {\n        print(\"${'$'}element \")\n    }\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Line 2",
            "explanation": "arr.indices generates safe 0 until arr.size range avoiding IndexOutOfBoundsException."
          },
          {
            "step": 2,
            "lineRange": "Lines 3-5",
            "explanation": "Compare current element to target; immediate return upon first match."
          },
          {
            "step": 3,
            "lineRange": "Line 7",
            "explanation": "Return -1 sentinel value if entire array scanned without match."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Array traversal accesses contiguous memory, maximizing CPU cache line hit rates.",
      "Linear search operates on unsorted arrays with O(N) worst-case and O(1) space complexity.",
      "Sentinel return values (like -1) unambiguously indicate search misses."
    ],
    "practiceQuestions": [
      {
        "id": "pq_arr_trav_1",
        "question": "Under what scenario does Linear Search achieve its Best Case time complexity of O(1)?",
        "options": [
          "When the target element is located at index 0",
          "When the array is already sorted in ascending order",
          "When the target is located in the exact middle of the array",
          "When the array contains exclusively positive integers"
        ],
        "correctAnswerIndex": 0,
        "explanation": "If the target is the first element inspected, the loop terminates on iteration 0 after exactly 1 comparison = O(1)."
      },
      {
        "id": "pq_arr_trav_2",
        "question": "Why is sequential array traversal faster in hardware than traversing a linked list of the same length?",
        "options": [
          "CPU cache locality loads adjacent array elements together into fast L1/L2 cache lines",
          "Arrays automatically parallelize iterations across all CPU cores",
          "Linked lists require dynamic memory encryption",
          "Array pointers use less voltage than node references"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Because arrays occupy contiguous RAM addresses, modern CPU prefetchers load contiguous blocks into high-speed L1/L2 cache, minimizing expensive DRAM access delays."
      }
    ]
  },
  "array_insertion": {
    "lessonId": "array_insertion_l1",
    "subtopicId": "array_insertion",
    "title": "Core Theory & Invariants – Array Insertion Operations",
    "subtitle": "Shifting elements to preserve ordering and amortized analysis of dynamic resizing",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(1) to O(N)",
    "spaceComplexity": "O(1)",
    "learningObjectives": [
      "Understand why fixed-size arrays require shifting elements to insert at an arbitrary index.",
      "Compare insertion at the end (O(1)) vs insertion at index 0 (O(N)).",
      "Learn how Dynamic Arrays (like ArrayList) achieve O(1) amortized time via geometric doubling.",
      "Implement boundary-safe in-place shifting algorithms."
    ],
    "sections": [
      {
        "id": "insertion_mechanics",
        "type": "INTRODUCTION",
        "title": "The Cost of Preserving Contiguity",
        "body": "Because an array must maintain contiguous elements without gaps, inserting a value into index k requires making room by shifting all existing elements from index k to N-1 one position to the right.",
        "bulletPoints": [
          "Insert at End (Appended): If capacity exists, insert directly at index N in O(1) time.",
          "Insert at Beginning (Index 0): Every single element must shift right -> O(N) operations.",
          "Insert at Middle (Index k): Requires shifting N - k elements -> O(N) operations."
        ]
      },
      {
        "id": "amortized_doubling",
        "type": "CONCEPT_EXPLANATION",
        "title": "Dynamic Arrays & Amortized O(1) Insertion",
        "body": "Standard arrays have fixed capacity. Dynamic arrays (like Kotlin's ArrayList) allocate an underlying fixed array. When full, the dynamic array:\n1. Allocates a new array with double the capacity (2X).\n2. Copies all N existing elements.\n3. Deallocates the old array.\n\nWhile this resizing step costs O(N), it occurs infrequently. Over N insertions, the total cost of all resizings is 1 + 2 + 4 + ... + N <= 2N. Dividing 2N by N yields Amortized O(1) cost per insertion!",
        "bulletPoints": [
          "Geometric Doubling: Prevents repeated O(N) reallocations.",
          "Amortized Cost: Averaging total work over an entire sequence of operations."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Inserting Into Fixed Array With Right Shift",
        "language": "KOTLIN",
        "code": "// Inserts 'element' at 'targetIndex' in an array with spare capacity\nfun insertAt(arr: IntArray, size: Int, targetIndex: Int, element: Int): Boolean {\n    if (size >= arr.size || targetIndex < 0 || targetIndex > size) {\n        return false // Exceeds capacity or invalid index\n    }\n    // Shift elements to the right from end back to targetIndex\n    for (i in size - 1 downTo targetIndex) {\n        arr[i + 1] = arr[i]\n    }\n    arr[targetIndex] = element // Place new element\n    return true\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 2-4",
            "explanation": "Validate bounds: ensure size is within capacity and index is legal."
          },
          {
            "step": 2,
            "lineRange": "Lines 6-8",
            "explanation": "Iterate backwards from size-1 down to targetIndex to prevent overwriting values."
          },
          {
            "step": 3,
            "lineRange": "Line 9",
            "explanation": "Assign the new element into now-vacant targetIndex slot."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Inserting at the start or middle requires shifting elements right: O(N) time.",
      "Appending to the end of an array with spare capacity is O(1) constant time.",
      "Dynamic arrays double capacity geometrically to deliver O(1) amortized append runtime."
    ],
    "practiceQuestions": [
      {
        "id": "pq_arr_ins_1",
        "question": "Why must array elements be shifted from right-to-left when inserting a new item into index 0?",
        "options": [
          "To prevent overwriting adjacent elements before they have been moved",
          "Because the CPU arithmetic logic unit only counts downwards",
          "To keep memory addresses in descending order",
          "Because left-to-right shifts cause stack overflow"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Moving from right to left (back to front) ensures that each element is safely copied into an empty or already-moved slot without destroying existing data."
      },
      {
        "id": "pq_arr_ins_2",
        "question": "What is the amortized time complexity of appending an element to a dynamic array that doubles its capacity when full?",
        "options": [
          "O(1) Amortized",
          "O(N) Amortized",
          "O(N^2) Amortized",
          "O(log N) Amortized"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Even though resizing takes O(N) time occasionally, doubling capacity ensures resizing happens exponentially less often, giving an average of O(1) work per append."
      }
    ]
  },
  "array_deletion": {
    "lessonId": "array_deletion_l1",
    "subtopicId": "array_deletion",
    "title": "Core Theory & Invariants – Array Deletion Operations",
    "subtitle": "Shifting elements left to eliminate gaps and tombstone soft-deletion strategies",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(1) to O(N)",
    "spaceComplexity": "O(1)",
    "learningObjectives": [
      "Understand why removing an element from a contiguous array necessitates left-shifting.",
      "Analyze time complexity: deleting last element O(1) vs deleting first element O(N).",
      "Implement boundary-safe left-shift algorithms.",
      "Explore Tombstone / Lazy Deletion as an optimization strategy."
    ],
    "sections": [
      {
        "id": "deletion_mechanics",
        "type": "INTRODUCTION",
        "title": "Eliminating Gaps in Contiguous Storage",
        "body": "An array cannot have unallocated holes in the middle of its valid elements. Removing an element at index k requires left-shifting every subsequent element from k+1 to N-1 one index to the left.\n\n- Delete from End: Decrement size counter -> O(1) time.\n- Delete from Beginning (Index 0): Shift all N - 1 remaining elements left -> O(N) time.\n- Delete from Middle: Shift N - 1 - k elements left -> O(N) time.",
        "bulletPoints": [
          "Contiguity Invariant: Valid items must span consecutive indices 0 until size - 1.",
          "Left Shift: Copies arr[i] = arr[i + 1] moving towards the beginning."
        ]
      },
      {
        "id": "lazy_deletion",
        "type": "CONCEPT_EXPLANATION",
        "title": "Lazy / Tombstone Deletion",
        "body": "When frequent deletions cause severe performance degradation, high-performance systems (like database indexes and garbage collectors) use Lazy Deletion:\n1. Instead of shifting immediately, mark the slot with a 'Tombstone' flag (e.g., DELETED).\n2. Reads skip tombstone slots in O(1).\n3. When tombstone density exceeds a threshold (e.g. 50%), perform a single compaction pass in O(N).",
        "bulletPoints": [
          "Compaction: Batching multiple shifts into one single linear scan.",
          "Tombstones: Prevents expensive O(N) shifts on every individual delete."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Deleting by Index With Left Shift",
        "language": "KOTLIN",
        "code": "fun deleteAt(arr: IntArray, size: Int, targetIndex: Int): Int {\n    if (targetIndex < 0 || targetIndex >= size) {\n        return size // Invalid index, no change\n    }\n    // Shift elements left to cover the gap at targetIndex\n    for (i in targetIndex until size - 1) {\n        arr[i] = arr[i + 1]\n    }\n    arr[size - 1] = 0 // Clear trailing element\n    return size - 1 // Return new active size\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 2-4",
            "explanation": "Validate that targetIndex is within the current active size."
          },
          {
            "step": 2,
            "lineRange": "Lines 6-8",
            "explanation": "Copy arr[i + 1] into arr[i] from targetIndex forward, eliminating the gap."
          },
          {
            "step": 3,
            "lineRange": "Lines 9-10",
            "explanation": "Zero out trailing duplicate and return decremented size."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Deleting an element from the start or middle requires shifting remaining elements left: O(N) time.",
      "Deleting the last element is an O(1) constant operation (decrementing size).",
      "Lazy/Tombstone deletion trades temporary memory for faster batch compaction."
    ],
    "practiceQuestions": [
      {
        "id": "pq_arr_del_1",
        "question": "What is the time complexity of deleting the first element (index 0) of an array with N elements?",
        "options": [
          "O(N) Linear",
          "O(1) Constant",
          "O(log N)",
          "O(N^2)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Removing index 0 requires shifting all remaining N - 1 elements left by one position, requiring O(N) copy operations."
      },
      {
        "id": "pq_arr_del_2",
        "question": "Why is deleting the LAST element of an array an O(1) operation?",
        "options": [
          "No existing elements need to be shifted in memory",
          "Because the CPU automatically frees the entire array",
          "Because the array converts to a linked list",
          "Because last elements are always stored in cache"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Deleting the last element requires only decrementing the active size counter; no subsequent elements exist that need to be shifted."
      }
    ]
  },
  "array_operations": {
    "lessonId": "array_operations_l1",
    "subtopicId": "array_operations",
    "title": "Core Theory & Invariants – Common Array Operations & Transformations",
    "subtitle": "Prefix sums, in-place rotation, Kadane's algorithm, and segment reversal",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) to O(N)",
    "learningObjectives": [
      "Master the Prefix Sum array technique to answer range-sum queries in O(1) time.",
      "Implement in-place array rotation by K positions using the Three-Reverse trick.",
      "Understand Kadane's Algorithm for maximum contiguous subarray in O(N) time.",
      "Recognize frequency counting using auxiliary arrays."
    ],
    "sections": [
      {
        "id": "prefix_sum_technique",
        "type": "INTRODUCTION",
        "title": "Prefix Sums: O(1) Range Queries",
        "body": "Suppose you need to compute the sum of elements between indices L and R thousands of times. Calculating it naively takes O(N) per query.\n\nThe Prefix Sum array precomputes cumulative sums in O(N):\nprefix[i] = arr[0] + arr[1] + ... + arr[i]\n\nNow, any range sum [L..R] is computed instantly in O(1):\nSum(L..R) = prefix[R] - prefix[L - 1] (or prefix[R] if L == 0).",
        "bulletPoints": [
          "Precomputation: O(N) time and O(N) auxiliary space.",
          "Query Time: O(1) constant time lookup."
        ]
      },
      {
        "id": "kadane_algorithm",
        "type": "CONCEPT_EXPLANATION",
        "title": "Kadane's Algorithm: Maximum Subarray",
        "body": "Given an array of positive and negative integers, find the contiguous subarray with the largest sum.\n\nKadane's algorithm maintains a running sum. At each element x:\n- Either extend the existing subarray: currentSum + x\n- Or start a new subarray beginning at x: max(x, currentSum + x)\n\nThis scans the array in single O(N) time and O(1) space, replacing naive O(N^3) or O(N^2) brute force.",
        "bulletPoints": [
          "Invariant: At step i, currentMax is the maximum subarray sum ending at index i.",
          "Global Max: Tracks the highest currentMax seen across all steps."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Kadane's Algorithm & In-Place Array Rotation",
        "language": "KOTLIN",
        "code": "// 1. Kadane's Algorithm: O(N) time, O(1) space\nfun maxSubArraySum(nums: IntArray): Int {\n    var maxSoFar = nums[0]\n    var currentMax = nums[0]\n    for (i in 1 until nums.size) {\n        currentMax = maxOf(nums[i], currentMax + nums[i])\n        maxSoFar = maxOf(maxSoFar, currentMax)\n    }\n    return maxSoFar\n}\n\n// 2. Rotate Array by K steps right using 3 reversals: O(N) time, O(1) space\nfun rotate(nums: IntArray, k: Int) {\n    val shift = k % nums.size\n    reverse(nums, 0, nums.size - 1)          // 1. Reverse entire array\n    reverse(nums, 0, shift - 1)              // 2. Reverse first k elements\n    reverse(nums, shift, nums.size - 1)      // 3. Reverse remaining elements\n}\n\nprivate fun reverse(arr: IntArray, start: Int, end: Int) {\n    var l = start; var r = end\n    while (l < r) {\n        val t = arr[l]; arr[l] = arr[r]; arr[r] = t\n        l++; r--\n    }\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 2-9",
            "explanation": "Kadane's tracks local optimum and updates global max in single pass."
          },
          {
            "step": 2,
            "lineRange": "Lines 13-18",
            "explanation": "The three-reversal algorithm rotates array elements in-place with zero extra memory allocations."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Prefix sums trade O(N) one-time precomputation for instantaneous O(1) range queries.",
      "Kadane's algorithm solves the maximum subarray problem in optimal O(N) time and O(1) space.",
      "In-place array rotation can be executed without auxiliary buffers via 3 strategic reversals."
    ],
    "practiceQuestions": [
      {
        "id": "pq_arr_op_1",
        "question": "How does Kadane's algorithm determine whether to extend an existing subarray or start a new one at index i?",
        "options": [
          "It chooses maxOf(nums[i], currentMax + nums[i])",
          "It resets currentMax to zero whenever nums[i] is positive",
          "It checks if nums[i] is an even number",
          "It sorts the array in descending order first"
        ],
        "correctAnswerIndex": 0,
        "explanation": "If adding nums[i] to currentMax produces a value lower than nums[i] alone, it is mathematically better to abandon the previous subarray and start fresh at nums[i]."
      },
      {
        "id": "pq_arr_op_2",
        "question": "Given a prefix sum array, how is the sum of elements between indices L and R computed?",
        "options": [
          "prefix[R] - prefix[L - 1] (when L > 0)",
          "prefix[R] + prefix[L]",
          "prefix[R - L]",
          "prefix[R] * prefix[L]"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Because prefix[R] contains the sum from 0 to R, subtracting prefix[L - 1] strips away the sum before L, leaving exactly the range sum from L to R."
      }
    ]
  },
  "array_two_pointers": {
    "lessonId": "array_two_pointers_l1",
    "subtopicId": "array_two_pointers",
    "title": "Core Theory & Invariants – Two Pointers Technique",
    "subtitle": "Converging and unidirectional pointer coordinates eliminating nested iteration",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "learningObjectives": [
      "Understand how Two Pointers collapses O(N^2) nested loops into O(N) linear scans.",
      "Master the Converging Pointers pattern on sorted arrays (e.g., Two Sum II).",
      "Master the Fast and Slow Pointer pattern for in-place deduplication and partition.",
      "Prove pointer movement correctness using monotonicity invariants."
    ],
    "sections": [
      {
        "id": "two_pointers_concept",
        "type": "INTRODUCTION",
        "title": "What Is the Two Pointers Technique?",
        "body": "The Two Pointers technique coordinates two index references moving across an array according to mathematical rules.\n\nInstead of checking every pair with nested loops (N * N comparisons = O(N^2)), two pointers eliminate redundant states based on the problem's monotonic properties, solving the problem in a single O(N) pass.",
        "bulletPoints": [
          "Opposite Direction (Converging): Left pointer starts at 0, Right pointer starts at N-1, moving inward.",
          "Same Direction (Fast & Slow): One pointer leads for scanning while the slow pointer tracks valid placements.",
          "Prerequisite: Opposing pointers usually require the array to be sorted."
        ]
      },
      {
        "id": "two_sum_sorted_logic",
        "type": "CONCEPT_EXPLANATION",
        "title": "Two Sum on Sorted Array Invariant",
        "body": "Suppose we must find two numbers in a sorted array that sum to Target:\n1. Initialize left = 0, right = N - 1.\n2. Compute currentSum = arr[left] + arr[right].\n3. If currentSum == Target, we found our pair!\n4. If currentSum < Target: Since the array is sorted, increasing our sum requires moving left++ (a larger value).\n5. If currentSum > Target: Decreasing our sum requires moving right-- (a smaller value).\n\nBecause each step eliminates at least one element permanently, the search completes in at most N steps -> O(N) time and O(1) space!",
        "bulletPoints": [
          "No back-tracking needed because array monotonicity guarantees discarded pairs cannot sum to Target."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Two Sum on Sorted Array & In-Place Deduplication",
        "language": "KOTLIN",
        "code": "// 1. Converging Two Pointers: O(N) time, O(1) space\nfun twoSumSorted(arr: IntArray, target: Int): IntArray? {\n    var left = 0\n    var right = arr.size - 1\n    while (left < right) {\n        val sum = arr[left] + arr[right]\n        when {\n            sum == target -> return intArrayOf(left, right)\n            sum < target -> left++   // Need larger sum\n            else -> right--          // Need smaller sum\n        }\n    }\n    return null\n}\n\n// 2. Fast & Slow Pointers: Remove duplicates from sorted array in-place\nfun removeDuplicates(nums: IntArray): Int {\n    if (nums.isEmpty()) return 0\n    var slow = 0\n    for (fast in 1 until nums.size) {\n        if (nums[fast] != nums[slow]) {\n            slow++\n            nums[slow] = nums[fast]\n        }\n    }\n    return slow + 1 // Length of unique elements\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 2-13",
            "explanation": "Opposite-end pointers converge inward based on sorted sum comparison."
          },
          {
            "step": 2,
            "lineRange": "Lines 16-25",
            "explanation": "Fast pointer scans while slow pointer writes unique values in-place."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Two pointers reduce quadratic O(N^2) pair-matching to linear O(N) time.",
      "Converging pointers exploit sorted monotonicity to rule out entire sub-ranges.",
      "Fast/Slow pointers enable in-place array modification with O(1) auxiliary space."
    ],
    "practiceQuestions": [
      {
        "id": "pq_arr_tp_1",
        "question": "Why does the converging two-pointer technique on a sorted array allow incrementing left when arr[left] + arr[right] < target?",
        "options": [
          "Because arr[left] is the smallest remaining value; pairing it with any other index would produce an even smaller sum",
          "Because left pointers must always advance before right pointers",
          "Because right pointers cannot decrement below the median",
          "Because arrays sort in reverse order automatically"
        ],
        "correctAnswerIndex": 0,
        "explanation": "In a sorted array, arr[right] is the largest available element. If even arr[left] + arr[right] is smaller than target, arr[left] cannot possibly pair with any smaller element to reach target, so left can be safely incremented."
      },
      {
        "id": "pq_arr_tp_2",
        "question": "What is the auxiliary space complexity of the fast and slow pointer deduplication algorithm?",
        "options": [
          "O(1) Constant",
          "O(N) Linear",
          "O(log N)",
          "O(N^2)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Deduplication modifies the array in-place using two scalar integer index pointers, consuming O(1) auxiliary memory."
      }
    ]
  },
  "array_sliding_window": {
    "lessonId": "array_sliding_window_l1",
    "subtopicId": "array_sliding_window",
    "title": "Core Theory & Invariants – Sliding Window Technique",
    "subtitle": "Maintaining continuous subarray states across fixed and dynamic window intervals",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) to O(K)",
    "learningObjectives": [
      "Understand the Sliding Window paradigm and how it reuses overlapping computation.",
      "Implement Fixed-Size Sliding Windows (e.g., maximum sum of K consecutive elements).",
      "Implement Dynamic/Variable-Size Sliding Windows (e.g., smallest subarray with sum >= S).",
      "Prove why sliding window achieves O(N) runtime even with a nested while-loop."
    ],
    "sections": [
      {
        "id": "sliding_window_concept",
        "type": "INTRODUCTION",
        "title": "What Is a Sliding Window?",
        "body": "Consider computing the sum of every contiguous subarray of size K in an array of size N.\nA naive algorithm calculates each window from scratch: K operations * (N - K + 1) windows = O(N * K) time.\n\nNotice that window [i..i+K-1] and window [i+1..i+K] share K - 1 identical elements! The Sliding Window maintains a running aggregate by simply:\n1. Adding the newly entering right element.\n2. Subtracting the departing left element.\nEach slide takes O(1) time, yielding total O(N) runtime!",
        "bulletPoints": [
          "Fixed Window: Window size K remains constant as it slides across the array.",
          "Dynamic Window: Window size expands to satisfy a condition, then contracts to find the minimal/maximal valid bound."
        ]
      },
      {
        "id": "sliding_window_complexity_proof",
        "type": "CONCEPT_EXPLANATION",
        "title": "Why Dynamic Sliding Windows Run in O(N)",
        "body": "Beginners often see a while-loop nested inside a for-loop and assume O(N^2) time:\n\nfor (right in 0 until N) {\n    while (conditionViolated) {\n        left++\n    }\n}\n\nNotice the key invariant: both the left pointer and right pointer can only advance FORWARD from 0 to N. Neither pointer ever moves backwards. Therefore, each element is visited at most TWICE (once by right, once by left). The amortized time is strictly 2N = O(N)!",
        "bulletPoints": [
          "Monotonic pointer movement guarantees linear time."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Fixed Window Max Sum & Dynamic Window Subarray Sum",
        "language": "KOTLIN",
        "code": "// 1. Fixed Window of size K: O(N) time, O(1) space\nfun maxSubarraySumFixed(arr: IntArray, k: Int): Int {\n    if (arr.size < k) return 0\n    var windowSum = 0\n    for (i in 0 until k) windowSum += arr[i] // Initial window\n    \n    var maxSum = windowSum\n    for (i in k until arr.size) {\n        windowSum += arr[i] - arr[i - k] // Add incoming, subtract outgoing\n        maxSum = maxOf(maxSum, windowSum)\n    }\n    return maxSum\n}\n\n// 2. Dynamic Window: Smallest subarray length with sum >= target\nfun minSubArrayLen(target: Int, nums: IntArray): Int {\n    var minLen = Int.MAX_VALUE\n    var currentSum = 0\n    var left = 0\n    for (right in nums.indices) {\n        currentSum += nums[right]\n        while (currentSum >= target) {\n            minLen = minOf(minLen, right - left + 1)\n            currentSum -= nums[left]\n            left++\n        }\n    }\n    return if (minLen == Int.MAX_VALUE) 0 else minLen\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 2-11",
            "explanation": "Fixed window sums first k items, then adds arr[i] and subtracts arr[i-k] in O(1) per slide."
          },
          {
            "step": 2,
            "lineRange": "Lines 14-26",
            "explanation": "Dynamic window expands right until sum >= target, then shrinks left to minimize window length."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Sliding window avoids recomputing shared overlapping elements between adjacent windows.",
      "Fixed windows slide in O(1) per step: add new element, subtract old element.",
      "Dynamic windows expand right and contract left; each element is processed at most twice = O(N) total."
    ],
    "practiceQuestions": [
      {
        "id": "pq_arr_sw_1",
        "question": "When sliding a fixed window of size K one step to the right, how many operations are needed to update the running sum?",
        "options": [
          "O(1) operations (1 addition and 1 subtraction)",
          "O(K) operations (re-summing all K elements)",
          "O(N) operations",
          "O(log K) operations"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Updating the running sum requires only adding the incoming right element and subtracting the departing left element = exactly 2 arithmetic operations (O(1))."
      },
      {
        "id": "pq_arr_sw_2",
        "question": "Why does a dynamic sliding window with a nested while-loop execute in O(N) instead of O(N^2)?",
        "options": [
          "Both the left and right pointers only move forward and can advance at most N times total",
          "Because the array is automatically sorted in memory",
          "Because the compiler unwinds the while loop into constant instructions",
          "Because the condition only evaluates on odd indices"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Because neither pointer ever moves backward, the right pointer advances N times and the left pointer advances at most N times across the entire algorithm, bounding total iterations to 2N = O(N)."
      }
    ]
  },
  "graph_representation": {
    "lessonId": "graph_representation_l1",
    "subtopicId": "graph_representation",
    "title": "Core Theory & Invariants – Graph Representation",
    "subtitle": "Vertices, Edges, Adjacency Matrix vs. Adjacency List memory trade-offs",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "Matrix: O(1) query, O(V^2) space; List: O(deg(V)) query, O(V+E) space",
    "spaceComplexity": "Matrix O(V^2), List O(V + E)",
    "learningObjectives": [
      "Define graph terminology: Vertices (V), Edges (E), Directed/Undirected, Weighted/Unweighted.",
      "Compare Adjacency Matrix (V x V table) vs Adjacency List (array of linked lists/arrays).",
      "Recognize Dense graphs (E ≈ V^2) vs Sparse graphs (E << V^2).",
      "Select optimal representation based on space efficiency and query patterns."
    ],
    "sections": [
      {
        "id": "graph_anatomy",
        "type": "INTRODUCTION",
        "title": "What Is a Graph?",
        "body": "A Graph G = (V, E) is a non-linear data structure consisting of a set of vertices (or nodes) V connected by a set of edges E.\n\nGraphs are the most expressive data structure in computer science, modeling complex networks such as Google Maps road systems, social media friend connections, internet router topologies, and recommendation engines.",
        "bulletPoints": [
          "Directed Graph (Digraph): Edges have direction (A -> B != B -> A).",
          "Undirected Graph: Edges are bidirectional (A <-> B).",
          "Weighted Graph: Edges carry a cost, length, or capacity."
        ]
      },
      {
        "id": "matrix_vs_list",
        "type": "PERFORMANCE_IMPACT",
        "title": "Adjacency Matrix vs. Adjacency List",
        "body": "1. Adjacency Matrix: A 2D boolean or integer array `matrix[V][V]` where `matrix[u][v]` indicates whether edge (u, v) exists.\n- Edge query `hasEdge(u, v)`: O(1) instantaneous.\n- Space: O(V^2) regardless of edge count (wastes massive RAM on sparse real-world graphs!)\n\n2. Adjacency List: An array or map where `adj[u]` lists only the actual neighbors of vertex u.\n- Space: O(V + E) proportional to actual edges.\n- Iterate neighbors: O(degree(u)) fast.\n\nSince real-world graphs (like road networks or social networks) are overwhelmingly SPARSE, Adjacency Lists are the industry standard.",
        "bulletPoints": [
          "Sparse Graphs (E << V^2): Adjacency List is far superior.",
          "Dense Graphs (E ≈ V^2): Adjacency Matrix provides O(1) edge checks."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Adjacency List Graph in Kotlin",
        "language": "KOTLIN",
        "code": "class Graph(val vertices: Int) {\n    // Adjacency list: array of integer lists for neighbors\n    private val adjList = Array(vertices) { mutableListOf<Int>() }\n\n    fun addEdge(u: Int, v: Int, bidirectional: Boolean = true) {\n        adjList[u].add(v)\n        if (bidirectional) {\n            adjList[v].add(u)\n        }\n    }\n\n    fun getNeighbors(u: Int): List<Int> = adjList[u]\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Line 3",
            "explanation": "Allocate array of size V where each slot holds a dynamic list of neighboring vertex IDs."
          },
          {
            "step": 2,
            "lineRange": "Lines 5-10",
            "explanation": "addEdge appends destination to neighbor list in O(1) time; adds reverse if undirected."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "A graph comprises a set of vertices V connected by edges E.",
      "Adjacency matrix consumes O(V^2) space but checks edge existence in O(1).",
      "Adjacency list consumes O(V + E) space, saving massive memory on sparse graphs.",
      "Real-world graphs are almost always sparse, making adjacency lists the standard choice."
    ],
    "practiceQuestions": [
      {
        "id": "pq_grp_rep_1",
        "question": "Why is an Adjacency List preferred over an Adjacency Matrix for representing a road network with 1,000,000 cities and 3,000,000 roads?",
        "options": [
          "An adjacency matrix would require 1,000,000^2 = 1 trillion integers (several terabytes), while an adjacency list takes O(V + E) which fits in a few megabytes",
          "Because road networks cannot have weighted edges",
          "Because matrices cannot represent bidirectional roads",
          "Because graph algorithms only work on lists"
        ],
        "correctAnswerIndex": 0,
        "explanation": "A matrix requires V^2 entries regardless of how few edges exist. For V = 10^6, V^2 is 10^12 slots (impractical), whereas an adjacency list only stores the 3*10^6 actual edges, consuming O(V + E) memory."
      },
      {
        "id": "pq_grp_rep_2",
        "question": "What is the time complexity of checking whether an edge exists between vertex u and vertex v in an Adjacency Matrix?",
        "options": [
          "O(1) Constant Time",
          "O(V) Linear Time",
          "O(E)",
          "O(log V)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "In an adjacency matrix, checking an edge is an immediate 2D array index lookup: matrix[u][v] in O(1) time."
      }
    ]
  },
  "graph_bfs": {
    "lessonId": "graph_bfs_l1",
    "subtopicId": "graph_bfs",
    "title": "Core Theory & Invariants – Breadth-First Search (BFS)",
    "subtitle": "Concentric level-order expansion using a queue to find shortest unweighted paths",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(V + E)",
    "spaceComplexity": "O(V)",
    "learningObjectives": [
      "Master the BFS level-by-level exploration mechanics using a FIFO Queue.",
      "Understand why a 'visited' set is mandatory to prevent infinite loops in cyclic graphs.",
      "Prove why BFS guarantees the SHORTEST PATH in unweighted graphs.",
      "Analyze time complexity O(V + E) and space complexity O(V)."
    ],
    "sections": [
      {
        "id": "bfs_concept",
        "type": "INTRODUCTION",
        "title": "The Concentric Ripple Effect",
        "body": "Breadth-First Search (BFS) explores a graph like ripples expanding outward from a stone dropped in a pond.\n\nStarting at a source vertex, BFS visits all immediate neighbors at distance 1, then all neighbors at distance 2, then distance 3, and so on. It never advances to distance d + 1 until all vertices at distance d are completely exhausted.",
        "bulletPoints": [
          "FIFO Queue: Ensures vertices are processed in strict distance order.",
          "Visited Set: Marks nodes as soon as they are enqueued to prevent processing the same vertex twice."
        ]
      },
      {
        "id": "bfs_shortest_path_proof",
        "type": "CONCEPT_EXPLANATION",
        "title": "Shortest Path Guarantee in Unweighted Graphs",
        "body": "Because BFS explores vertices in strictly increasing order of edge distance:\n- The first time BFS encounters target vertex T, it is mathematically GUARANTEED to have reached T via the minimum number of edge hops!\n- No shorter path can exist because any hypothetical shorter path would have visited T at an earlier level.",
        "bulletPoints": [
          "Time: O(V + E) — every vertex is enqueued once, every edge examined twice (undirected).",
          "Space: O(V) for queue and visited set."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Graph BFS Traversal in Kotlin",
        "language": "KOTLIN",
        "code": "fun bfs(startNode: Int, adjList: Map<Int, List<Int>>): List<Int> {\n    val visited = mutableSetOf<Int>()\n    val queue = ArrayDeque<Int>()\n    val traversalOrder = mutableListOf<Int>()\n    \n    // Initialize starting vertex\n    visited.add(startNode)\n    queue.addLast(startNode)\n    \n    while (queue.isNotEmpty()) {\n        val current = queue.removeFirst()\n        traversalOrder.add(current)\n        \n        // Explore all adjacent neighbors\n        for (neighbor in adjList[current] ?: emptyList()) {\n            if (neighbor !in visited) {\n                visited.add(neighbor) // Mark visited IMMEDIATELY on enqueue!\n                queue.addLast(neighbor)\n            }\n        }\n    }\n    return traversalOrder\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 7-8",
            "explanation": "Mark start vertex visited immediately and enqueue it."
          },
          {
            "step": 2,
            "lineRange": "Lines 11-12",
            "explanation": "Dequeue front node and record in traversal order."
          },
          {
            "step": 3,
            "lineRange": "Lines 15-19",
            "explanation": "Iterate over neighbors; enqueue unvisited neighbors and mark visited instantly to prevent duplicates."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "BFS explores graphs in concentric rings of increasing distance using a FIFO Queue.",
      "Guarantees the shortest path in unweighted graphs.",
      "Always mark nodes visited immediately when adding to the queue, not when dequeuing.",
      "Time complexity is O(V + E); space complexity is O(V)."
    ],
    "practiceQuestions": [
      {
        "id": "pq_grp_bfs_1",
        "question": "Why must a vertex be marked as 'visited' at the moment it is ENQUEUED rather than when it is DEQUEUED?",
        "options": [
          "To prevent adjacent nodes from enqueuing the same vertex multiple times, which avoids duplicate work and memory explosion",
          "Because the queue cannot store unvisited vertices",
          "Because dequeuing takes O(N) time",
          "To reverse the search order"
        ],
        "correctAnswerIndex": 0,
        "explanation": "If you wait until dequeue to mark visited, multiple already-enqueued neighbors might see the node as unvisited and push duplicate copies of it into the queue, wasting O(V) memory."
      },
      {
        "id": "pq_grp_bfs_2",
        "question": "What is the time complexity of Breadth-First Search on a graph with V vertices and E edges using an Adjacency List?",
        "options": [
          "O(V + E)",
          "O(V * E)",
          "O(V^2)",
          "O(log V)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Every vertex is enqueued and dequeued at most once (O(V)), and every edge is traversed once per endpoint (O(E)), summing to O(V + E)."
      }
    ]
  },
  "graph_dfs": {
    "lessonId": "graph_dfs_l1",
    "subtopicId": "graph_dfs",
    "title": "Core Theory & Invariants – Depth-First Search (DFS)",
    "subtitle": "Deep recursive branch exploration, backtracking, and cycle detection",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(V + E)",
    "spaceComplexity": "O(V) call stack",
    "learningObjectives": [
      "Master recursive and stack-based Depth-First Search mechanics.",
      "Learn Cycle Detection in Directed Graphs using 3-color states (White, Gray, Black).",
      "Apply DFS for Connected Components and Topological Sorting.",
      "Understand the Backtracking pattern."
    ],
    "sections": [
      {
        "id": "dfs_concept",
        "type": "INTRODUCTION",
        "title": "Plunging Down Branches",
        "body": "Depth-First Search (DFS) explores a graph by diving as deep as possible along each branch before backtracking.\n\nImagine navigating a physical maze: you follow a single path until you hit a dead end, backtrack to the most recent fork, and explore the next branch. It uses the CPU Call Stack (or an explicit LIFO Stack) to remember the return path.",
        "bulletPoints": [
          "Call Stack: Recursion naturally maintains the backtracking history.",
          "Visited Tracking: Prevents infinite looping in cyclic graphs."
        ]
      },
      {
        "id": "cycle_detection_3color",
        "type": "CONCEPT_EXPLANATION",
        "title": "Cycle Detection & Three-Color States",
        "body": "To detect cycles in a directed graph, a simple boolean `visited` flag is insufficient. We use three vertex states:\n\n1. WHITE (Unvisited): Vertex has not been discovered yet.\n2. GRAY (Visiting / In Stack): Vertex is currently on the active recursion call stack. Its descendants are still being explored.\n3. BLACK (Visited / Done): Vertex and all its descendants are fully explored.\n\nCycle Invariant: If a DFS traversal encounters a GRAY node, a Back-Edge exists pointing back to an active ancestor — a CYCLE IS DETECTED!",
        "bulletPoints": [
          "Encountering Gray Node = Cycle detected!",
          "Encountering Black Node = Safe (already explored branch)."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Recursive DFS & Cycle Detection in Kotlin",
        "language": "KOTLIN",
        "code": "enum class NodeState { WHITE, GRAY, BLACK }\n\nfun hasCycleDirected(vertices: Int, adjList: Map<Int, List<Int>>): Boolean {\n    val state = Array(vertices) { NodeState.WHITE }\n\n    fun dfs(u: Int): Boolean {\n        state[u] = NodeState.GRAY // Mark actively visiting on call stack\n        \n        for (v in adjList[u] ?: emptyList()) {\n            if (state[v] == NodeState.GRAY) return true // Cycle found!\n            if (state[v] == NodeState.WHITE && dfs(v)) return true\n        }\n        \n        state[u] = NodeState.BLACK // Mark completely finished\n        return false\n    }\n\n    for (i in 0 until vertices) {\n        if (state[i] == NodeState.WHITE && dfs(i)) return true\n    }\n    return false\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Line 7",
            "explanation": "Mark current node GRAY when entering its recursion frame."
          },
          {
            "step": 2,
            "lineRange": "Lines 10-11",
            "explanation": "If an adjacent neighbor is already GRAY, we found a back-edge creating a cycle!"
          },
          {
            "step": 3,
            "lineRange": "Line 14",
            "explanation": "Mark node BLACK when popping out of its call frame."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "DFS dives deep along branches before backtracking using a Call Stack or explicit LIFO Stack.",
      "Time complexity is O(V + E); space complexity is O(V) stack depth.",
      "Cycle detection in directed graphs uses three states: White, Gray (in-stack), and Black.",
      "Encountering an active Gray node proves the existence of a directed cycle."
    ],
    "practiceQuestions": [
      {
        "id": "pq_grp_dfs_1",
        "question": "In the three-color cycle detection algorithm for directed graphs, what does encountering a GRAY neighbor indicate?",
        "options": [
          "A directed cycle exists because the neighbor is an ancestor currently active on the Call Stack",
          "The graph is disconnected",
          "The node is a leaf node",
          "The edge has negative weight"
        ],
        "correctAnswerIndex": 0,
        "explanation": "A GRAY node represents a vertex whose recursive call is currently pending on the call stack. Finding an edge leading back to it forms a closed loop (cycle)."
      },
      {
        "id": "pq_grp_dfs_2",
        "question": "Why is DFS preferred over BFS when solving maze puzzles or checking topological sorting?",
        "options": [
          "DFS dives to the end of candidate paths directly and produces natural finishing times for topological sorting",
          "DFS uses O(1) memory in all graphs",
          "DFS guarantees shortest paths in weighted graphs",
          "DFS avoids all cycles automatically"
        ],
        "correctAnswerIndex": 0,
        "explanation": "DFS explores complete paths from start to finish naturally and records exit times, which form the exact reverse order required for topological sorting."
      }
    ]
  },
  "graph_shortest_path": {
    "lessonId": "graph_shortest_path_l1",
    "subtopicId": "graph_shortest_path",
    "title": "Core Theory & Invariants – Shortest Path in Unweighted Graphs",
    "subtitle": "Parent tracking arrays, distance arrays, and reconstructing optimal paths",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(V + E)",
    "spaceComplexity": "O(V)",
    "learningObjectives": [
      "Understand why BFS naturally computes the shortest path in unweighted graphs.",
      "Maintain Distance Array: dist[v] = dist[u] + 1.",
      "Maintain Parent Array: parent[v] = u to reconstruct the actual route.",
      "Reconstruct path backwards from destination to source."
    ],
    "sections": [
      {
        "id": "unweighted_sp_intro",
        "type": "INTRODUCTION",
        "title": "The Unweighted Shortest Path Principle",
        "body": "In an unweighted graph (or a graph where every edge has identical unit cost = 1), the shortest path between two vertices is simply the path containing the FEWEST EDGES.\n\nWhile Dijkstra's algorithm is necessary for weighted graphs, BFS is simpler, faster (O(V + E) vs O((V + E) log V)), and guarantees the optimal path.",
        "bulletPoints": [
          "dist[start] = 0; all other distances initialized to infinity (or -1).",
          "For every unvisited neighbor v of u: dist[v] = dist[u] + 1."
        ]
      },
      {
        "id": "path_reconstruction",
        "type": "CONCEPT_EXPLANATION",
        "title": "Path Reconstruction via Parent Map",
        "body": "To return the actual sequence of vertices (e.g. `[0, 3, 7, 9]`):\n1. When node u discovers unvisited node v, record `parent[v] = u`.\n2. Once destination target T is reached, halt BFS immediately.\n3. Trace backwards from T using parent pointers: `curr = parent[curr]` until reaching source S.\n4. Reverse the collected list to output the correct forward path!",
        "bulletPoints": [
          "Backtracking via parent map takes time proportional to path length <= V."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "BFS Shortest Path & Reconstruction in Kotlin",
        "language": "KOTLIN",
        "code": "fun shortestPathBfs(\n    start: Int,\n    target: Int,\n    vertices: Int,\n    adjList: Map<Int, List<Int>>\n): List<Int> {\n    val dist = IntArray(vertices) { -1 }\n    val parent = IntArray(vertices) { -1 }\n    val queue = ArrayDeque<Int>()\n    \n    dist[start] = 0\n    queue.addLast(start)\n    \n    while (queue.isNotEmpty()) {\n        val curr = queue.removeFirst()\n        if (curr == target) break // Target reached, early exit!\n        \n        for (neighbor in adjList[curr] ?: emptyList()) {\n            if (dist[neighbor] == -1) { // Unvisited\n                dist[neighbor] = dist[curr] + 1\n                parent[neighbor] = curr // Record predecessor\n                queue.addLast(neighbor)\n            }\n        }\n    }\n    \n    if (dist[target] == -1) return emptyList() // No path exists\n    \n    // Reconstruct path backwards from target to start\n    val path = mutableListOf<Int>()\n    var curr: Int = target\n    while (curr != -1) {\n        path.add(curr)\n        curr = parent[curr]\n    }\n    path.reverse() // Reverse to forward sequence\n    return path\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 17-23",
            "explanation": "Standard BFS updates distance by +1 and remembers parent vertex."
          },
          {
            "step": 2,
            "lineRange": "Line 15",
            "explanation": "Early exit terminates search as soon as target is dequeued."
          },
          {
            "step": 3,
            "lineRange": "Lines 29-35",
            "explanation": "Trace parent pointers backward from target to start and reverse."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "BFS computes the shortest path in unweighted graphs in O(V + E) time.",
      "Tracking parent references enables backwards path reconstruction in O(path length).",
      "Early exit when destination is dequeued saves unnecessary exploration.",
      "More efficient than Dijkstra for unweighted networks (social degrees of separation, mazes)."
    ],
    "practiceQuestions": [
      {
        "id": "pq_grp_sp_1",
        "question": "Why is BFS preferred over Dijkstra's algorithm for finding the shortest path in an unweighted graph?",
        "options": [
          "BFS runs in O(V + E) without priority queue heap overhead, while Dijkstra runs in O((V + E) log V)",
          "BFS works on negative edges while Dijkstra does not",
          "Dijkstra cannot find shortest paths in trees",
          "BFS requires zero memory"
        ],
        "correctAnswerIndex": 0,
        "explanation": "In an unweighted graph, all edge weights are identical (1). BFS processes nodes in natural order using a simple O(1) queue, avoiding the O(log V) heap operations of Dijkstra."
      },
      {
        "id": "pq_grp_sp_2",
        "question": "How is the actual sequence of vertices in a shortest path reconstructed after BFS finishes?",
        "options": [
          "By following recorded parent pointers backwards from target to start, then reversing the list",
          "By running DFS from target",
          "By sorting the visited array",
          "By multiplying vertex numbers"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Each node records the predecessor that discovered it in the parent array. Starting at the destination and repeatedly following parent references retraces the exact shortest route back to the source."
      }
    ]
  },
  "graph_dijkstra": {
    "lessonId": "graph_dijkstra_l1",
    "subtopicId": "graph_dijkstra",
    "title": "Core Theory & Invariants – Dijkstra's Shortest Path Algorithm",
    "subtitle": "Greedy edge relaxation with Min-Priority Queues for non-negative weighted graphs",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O((V + E) log V)",
    "spaceComplexity": "O(V)",
    "learningObjectives": [
      "Understand the Greedy Choice Property of Dijkstra's algorithm.",
      "Master Edge Relaxation: if dist[u] + weight < dist[v], update dist[v].",
      "Learn why Dijkstra's algorithm FAILS on graphs with negative edge weights.",
      "Implement Dijkstra using a Min-Heap / PriorityQueue in O((V + E) log V) time."
    ],
    "sections": [
      {
        "id": "dijkstra_intro",
        "type": "INTRODUCTION",
        "title": "Shortest Paths with Edge Weights",
        "body": "Invented by Edsger Dijkstra in 1956, Dijkstra's algorithm finds the shortest path from a single source vertex to all other vertices in a weighted graph with NON-NEGATIVE edge weights.\n\nWhile BFS counts the number of edges, Dijkstra minimizes the cumulative sum of edge weights (e.g., road distance, network latency, flight prices).",
        "bulletPoints": [
          "Greedy Strategy: At each step, extract the unvisited vertex with the smallest tentative distance.",
          "Relaxation: Check if reaching neighbor v through current node u is shorter than previously known."
        ]
      },
      {
        "id": "dijkstra_relaxation_math",
        "type": "CONCEPT_EXPLANATION",
        "title": "Edge Relaxation & The Negative Weight Trap",
        "body": "Edge Relaxation formula:\n`if (dist[u] + weight(u, v) < dist[v]) { dist[v] = dist[u] + weight(u, v) }`\n\nWhy Negative Weights Break Dijkstra:\nDijkstra marks a vertex permanently visited once extracted from the priority queue, assuming no future path can ever be shorter. If a negative edge exists later, this greedy assumption is violated, producing incorrect results!\n(For negative edges, use the Bellman-Ford algorithm).",
        "bulletPoints": [
          "Time: O((V + E) log V) using a Min-Heap.",
          "Space: O(V) distance array and priority queue."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Dijkstra's Algorithm in Kotlin",
        "language": "KOTLIN",
        "code": "import java.util.PriorityQueue\n\ndata class Edge(val to: Int, val weight: Int)\ndata class NodeDist(val node: Int, val dist: Int) : Comparable<NodeDist> {\n    override fun compareTo(other: NodeDist) = this.dist.compareTo(other.dist) // Min-Heap\n}\n\nfun dijkstra(start: Int, vertices: Int, adj: Map<Int, List<Edge>>): IntArray {\n    val dist = IntArray(vertices) { Int.MAX_VALUE }\n    val pq = PriorityQueue<NodeDist>()\n    \n    dist[start] = 0\n    pq.offer(NodeDist(start, 0))\n    \n    while (pq.isNotEmpty()) {\n        val (u, d) = pq.poll()\n        if (d > dist[u]) continue // Skip stale entries\n        \n        for (edge in adj[u] ?: emptyList()) {\n            val newDist = dist[u] + edge.weight\n            if (newDist < dist[edge.to]) { // Relaxation!\n                dist[edge.to] = newDist\n                pq.offer(NodeDist(edge.to, newDist))\n            }\n        }\n    }\n    return dist\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 4-6",
            "explanation": "NodeDist comparable ensures PriorityQueue behaves as a Min-Heap based on distance."
          },
          {
            "step": 2,
            "lineRange": "Line 17",
            "explanation": "Skip stale queue entries if a shorter route to u was already processed."
          },
          {
            "step": 3,
            "lineRange": "Lines 20-24",
            "explanation": "Relaxation step: update neighbor distance and enqueue new shorter path estimate."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Dijkstra's algorithm finds single-source shortest paths in non-negative weighted graphs.",
      "Uses a Min-Priority Queue to greedily select the closest unvisited vertex.",
      "Edge relaxation updates distances whenever a shorter path through u is discovered.",
      "Fails on graphs with negative edge weights (requires Bellman-Ford)."
    ],
    "practiceQuestions": [
      {
        "id": "pq_grp_djk_1",
        "question": "Why does Dijkstra's algorithm fail when a graph contains negative edge weights?",
        "options": [
          "Its greedy invariant assumes that once a node is finalized, its distance can never decrease, which negative edges violate",
          "Because priority queues cannot hold negative numbers",
          "Because negative weights cause integer overflow",
          "Because negative weights convert graphs into trees"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Dijkstra's greedy assumption is that paths only grow longer as more edges are added. A negative edge can retroactively make a previously finalized path shorter, breaking the algorithm's correctness."
      },
      {
        "id": "pq_grp_djk_2",
        "question": "What is the time complexity of Dijkstra's algorithm implemented with a Min-Heap on a graph with V vertices and E edges?",
        "options": [
          "O((V + E) log V)",
          "O(V^3)",
          "O(E * V)",
          "O(V + E)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Each vertex is extracted from the heap once (V log V), and each edge relaxation pushes an update into the heap at most once (E log V), totaling O((V + E) log V)."
      }
    ]
  },
  "graph_mst": {
    "lessonId": "graph_mst_l1",
    "subtopicId": "graph_mst",
    "title": "Core Theory & Invariants – Minimum Spanning Tree (MST)",
    "subtitle": "Kruskal's Disjoint Set Union vs. Prim's Priority Queue greedy edge selection",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "Kruskal: O(E log E); Prim: O((V + E) log V)",
    "spaceComplexity": "O(V + E)",
    "learningObjectives": [
      "Define a Spanning Tree: a subgraph connecting all V vertices with exactly V - 1 edges and no cycles.",
      "Master Kruskal's Algorithm: Sort edges by weight and pick greedily using Disjoint Set Union (DSU).",
      "Master Prim's Algorithm: Grow a tree from a start vertex using a Min-Priority Queue.",
      "Identify real-world applications: cable TV networks, electrical grids, telecommunications wiring."
    ],
    "sections": [
      {
        "id": "mst_concept",
        "type": "INTRODUCTION",
        "title": "What Is a Minimum Spanning Tree?",
        "body": "Given a connected, undirected, weighted graph, a Spanning Tree is a subgraph that connects all V vertices using exactly V - 1 edges without forming any cycles.\n\nA Minimum Spanning Tree (MST) is the spanning tree whose total sum of edge weights is the MINIMUM POSSIBLE among all valid spanning trees.\n\nReal-World Analogy: Laying underground fiber-optic cables to connect 100 cities with the minimum total kilometers of cable.",
        "bulletPoints": [
          "Edges in MST: Exactly V - 1 edges.",
          "Cycles: Zero cycles allowed."
        ]
      },
      {
        "id": "kruskal_vs_prim",
        "type": "CONCEPT_EXPLANATION",
        "title": "Kruskal's vs. Prim's Algorithms",
        "body": "Two famous greedy algorithms compute the MST:\n\n1. Kruskal's Algorithm (Edge-centric):\n- Sort ALL edges in ascending order of weight: O(E log E).\n- Iterate through sorted edges: if adding the edge does not create a cycle (verified in O(α(V)) time using Union-Find / DSU), add it to the MST!\n- Terminate when V - 1 edges are added.\n\n2. Prim's Algorithm (Vertex-centric):\n- Start at an arbitrary root vertex.\n- Repeatedly add the cheapest edge connecting a vertex in the tree to an unvisited vertex outside the tree using a Min-Priority Queue.",
        "bulletPoints": [
          "Kruskal's: Better for Sparse graphs (easy to sort fewer edges).",
          "Prim's: Better for Dense graphs."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Kruskal's Algorithm Using Disjoint Set (DSU) in Kotlin",
        "language": "KOTLIN",
        "code": "data class GraphEdge(val src: Int, val dest: Int, val weight: Int) : Comparable<GraphEdge> {\n    override fun compareTo(other: GraphEdge) = this.weight.compareTo(other.weight)\n}\n\nclass DisjointSet(n: Int) {\n    val parent = IntArray(n) { it }\n    fun find(i: Int): Int {\n        if (parent[i] == i) return i\n        parent[i] = find(parent[i]) // Path compression\n        return parent[i]\n    }\n    fun union(i: Int, j: Int): Boolean {\n        val rootI = find(i); val rootJ = find(j)\n        if (rootI != rootJ) {\n            parent[rootI] = rootJ\n            return true\n        }\n        return false // Cycle detected!\n    }\n}\n\nfun kruskalMst(vertices: Int, edges: MutableList<GraphEdge>): List<GraphEdge> {\n    edges.sort() // 1. Sort edges by weight in O(E log E)\n    val dsu = DisjointSet(vertices)\n    val mst = mutableListOf<GraphEdge>()\n    \n    for (edge in edges) {\n        // 2. Greedily add edge if endpoints are in different components\n        if (dsu.union(edge.src, edge.dest)) {\n            mst.add(edge)\n            if (mst.size == vertices - 1) break // MST complete!\n        }\n    }\n    return mst\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 5-18",
            "explanation": "Disjoint Set with path compression checks cycle formation in near O(1) time."
          },
          {
            "step": 2,
            "lineRange": "Line 21",
            "explanation": "Sort all edges by weight in O(E log E) time."
          },
          {
            "step": 3,
            "lineRange": "Lines 26-30",
            "explanation": "Greedily add lowest-cost edges that do not connect already-united components."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "An MST connects all V vertices with V - 1 edges and minimal total edge weight.",
      "Kruskal's algorithm sorts edges and uses Disjoint Set Union (Union-Find) to reject cycle-creating edges in O(E log E).",
      "Prim's algorithm grows a tree using a Min-Priority Queue in O((V + E) log V).",
      "Fundamental to telecommunications, electrical power line routing, and network clustering."
    ],
    "practiceQuestions": [
      {
        "id": "pq_grp_mst_1",
        "question": "How many edges are present in a Minimum Spanning Tree of a connected graph with V vertices?",
        "options": [
          "Exactly V - 1 edges",
          "V edges",
          "V * (V - 1) / 2 edges",
          "2V edges"
        ],
        "correctAnswerIndex": 0,
        "explanation": "By mathematical definition, any spanning tree connecting V vertices without forming cycles must have exactly V - 1 edges."
      },
      {
        "id": "pq_grp_mst_2",
        "question": "How does Kruskal's algorithm detect and avoid creating cycles when evaluating candidate edges?",
        "options": [
          "Using Disjoint Set Union (DSU / Union-Find) to verify if both endpoints already belong to the same connected component",
          "By running Dijkstra from each endpoint",
          "By sorting vertices alphabetically",
          "By checking if edge weight is positive"
        ],
        "correctAnswerIndex": 0,
        "explanation": "If find(u) == find(v), vertices u and v are already connected in the same component; adding edge (u, v) would create a cycle, so Kruskal's skips it."
      }
    ]
  },
  "ll_singly": {
    "lessonId": "ll_singly_l1",
    "subtopicId": "ll_singly",
    "title": "Core Theory & Invariants – Singly Linked List",
    "subtitle": "Non-contiguous dynamic node chains linked by forward memory references",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(1) prepend, O(N) access/search",
    "spaceComplexity": "O(N)",
    "learningObjectives": [
      "Understand the Node architecture: Data value and 'next' pointer reference.",
      "Compare non-contiguous dynamic allocation against contiguous array storage.",
      "Observe O(1) prepend (insert at head) vs O(N) arbitrary index traversal.",
      "Learn why linked lists do not support instant random access (arr[i])."
    ],
    "sections": [
      {
        "id": "singly_intro",
        "type": "INTRODUCTION",
        "title": "What Is a Singly Linked List?",
        "body": "A Singly Linked List is a linear data structure where elements (called nodes) are not stored in contiguous memory locations. Instead, each node contains two components:\n1. Data: The actual value stored.\n2. Next: A reference (pointer) to the memory address of the next node in sequence.\n\nThe list begins at a reference pointer called 'head' and terminates when a node's next pointer points to 'null'.",
        "bulletPoints": [
          "Dynamic Size: Allocates nodes on heap on-demand; no initial capacity needed.",
          "No Memory Shifting: Inserting at head takes O(1) pointer updates with zero shifting.",
          "No Random Access: Reaching index k requires hopping through k pointers from head = O(N)."
        ]
      },
      {
        "id": "singly_vs_array",
        "type": "PERFORMANCE_IMPACT",
        "title": "Arrays vs. Singly Linked Lists",
        "body": "Key engineering trade-offs between arrays and linked lists:\n\n- Access Time: Arrays = O(1); Linked Lists = O(N).\n- Insert at Head: Arrays = O(N) right shifts; Linked Lists = O(1).\n- Memory Overhead: Arrays store only raw data; Linked Lists store data PLUS a pointer (4 to 8 bytes per node) and suffer from reduced CPU cache locality.",
        "bulletPoints": [
          "Prepend (Insert at head): O(1)",
          "Append (with tail pointer): O(1)",
          "Search / Access: O(N)"
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Singly Linked List Implementation in Kotlin",
        "language": "KOTLIN",
        "code": "class ListNode<T>(val value: T, var next: ListNode<T>? = null)\n\nclass SinglyLinkedList<T> {\n    var head: ListNode<T>? = null\n    var size: Int = 0\n\n    // O(1) Prepend: Insert new element at head\n    fun prepend(value: T) {\n        val newNode = ListNode(value, head)\n        head = newNode\n        size++\n    }\n\n    // O(N) Traversal: Search for an element\n    fun contains(target: T): Boolean {\n        var current = head\n        while (current != null) {\n            if (current.value == target) return true\n            current = current.next\n        }\n        return false\n    }\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Line 1",
            "explanation": "ListNode holds a generic payload and a nullable next reference."
          },
          {
            "step": 2,
            "lineRange": "Lines 8-12",
            "explanation": "Prepend creates a new node pointing to the current head, then updates head in O(1) time."
          },
          {
            "step": 3,
            "lineRange": "Lines 15-22",
            "explanation": "Traversal walks pointer-by-pointer until finding target or hitting null."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Singly linked lists store elements as independent heap nodes connected by forward pointers.",
      "Inserting or removing at the head is strictly O(1) constant time.",
      "Accessing an element by index requires O(N) linear pointer traversal.",
      "Extra pointer storage adds memory overhead compared to primitive arrays."
    ],
    "practiceQuestions": [
      {
        "id": "pq_ll_sng_1",
        "question": "Why does accessing element i in a Singly Linked List take O(N) time instead of O(1)?",
        "options": [
          "Nodes are scattered non-contiguously in memory, so the CPU must follow 'next' pointers sequentially from the head",
          "Because linked lists are stored on disk instead of RAM",
          "Because every node must be decrypted",
          "Because Java converts linked lists to stacks"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Because nodes can live anywhere in heap memory without predictable offsets, reaching index i requires following the chain of pointers i times starting at the head node."
      },
      {
        "id": "pq_ll_sng_2",
        "question": "What is the time complexity of inserting a new node at the very beginning (head) of a Singly Linked List?",
        "options": [
          "O(1) Constant",
          "O(N) Linear",
          "O(log N)",
          "O(N^2)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Prepend sets the new node's next pointer to head, and points head to the new node — requiring only two pointer assignments (O(1))."
      }
    ]
  },
  "ll_doubly": {
    "lessonId": "ll_doubly_l1",
    "subtopicId": "ll_doubly",
    "title": "Core Theory & Invariants – Doubly Linked List",
    "subtitle": "Bidirectional traversal with forward and backward pointer links",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(1) node deletion, O(N) access",
    "spaceComplexity": "O(N)",
    "learningObjectives": [
      "Understand the Doubly Linked Node: Data, 'next', and 'prev' pointers.",
      "Learn bidirectional traversal: traversing forward from head or backward from tail.",
      "Execute O(1) deletion of an arbitrary node given only its direct reference.",
      "Analyze memory overhead: 2 pointers per node."
    ],
    "sections": [
      {
        "id": "doubly_intro",
        "type": "INTRODUCTION",
        "title": "Bidirectional Navigation",
        "body": "A Doubly Linked List (DLL) extends the singly linked list by equipping each node with TWO pointers:\n1. next: Points to the following node.\n2. prev: Points to the preceding node.\n\nThis enables bidirectional traversal and allows deleting a node in O(1) time without having to traverse from head to find the predecessor!",
        "bulletPoints": [
          "Head Invariant: head.prev == null.",
          "Tail Invariant: tail.next == null.",
          "Node Deletion: node.prev.next = node.next and node.next.prev = node.prev in O(1)!"
        ]
      },
      {
        "id": "doubly_use_cases",
        "type": "USE_CASES",
        "title": "Where Doubly Linked Lists Power Systems",
        "body": "Because DLLs provide instant O(1) removal and insertion when given a node pointer, they form the backbone of advanced data structures:\n\n- LRU Cache (Least Recently Used): Combines a HashMap with a Doubly Linked List to achieve O(1) get and O(1) put with recency eviction.\n- Browser Navigation: Back and Forward history buttons.\n- Music Player Playlists: Next Track and Previous Track navigation.",
        "bulletPoints": [
          "Time: O(1) delete when node pointer is known; O(N) search.",
          "Space: Higher overhead (2 pointers per node)."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Doubly Linked List Node & O(1) Deletion",
        "language": "KOTLIN",
        "code": "class DoublyNode<T>(\n    val value: T,\n    var prev: DoublyNode<T>? = null,\n    var next: DoublyNode<T>? = null\n)\n\nclass DoublyLinkedList<T> {\n    var head: DoublyNode<T>? = null\n    var tail: DoublyNode<T>? = null\n\n    // O(1) deletion of an existing node (no search required!)\n    fun removeNode(node: DoublyNode<T>) {\n        if (node.prev != null) {\n            node.prev?.next = node.next\n        } else {\n            head = node.next // Removing head\n        }\n\n        if (node.next != null) {\n            node.next?.prev = node.prev\n        } else {\n            tail = node.prev // Removing tail\n        }\n    }\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 1-5",
            "explanation": "DoublyNode holds value alongside both prev and next reference pointers."
          },
          {
            "step": 2,
            "lineRange": "Lines 12-23",
            "explanation": "Deletes target node in O(1) time by rewiring neighboring pointers around it."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Doubly linked lists provide bidirectional traversal via 'next' and 'prev' pointers.",
      "Given a direct node reference, deletion executes in O(1) constant time.",
      "Forms the foundational data structure behind LRU Cache and browser history.",
      "Requires extra memory for two pointers per node."
    ],
    "practiceQuestions": [
      {
        "id": "pq_ll_dbl_1",
        "question": "Why can a node be deleted in O(1) time in a Doubly Linked List but takes O(N) in a Singly Linked List?",
        "options": [
          "The Doubly Linked Node already holds a direct reference to its predecessor (prev), so no search traversal is needed",
          "Because doubly linked lists are stored in contiguous memory",
          "Because doubly linked lists use hash codes",
          "Because memory is deallocated automatically"
        ],
        "correctAnswerIndex": 0,
        "explanation": "In a singly linked list, unlinking a node requires locating its predecessor node, which takes O(N) traversal. A doubly linked node already references its predecessor via 'prev', enabling instant O(1) pointer unlinking."
      },
      {
        "id": "pq_ll_dbl_2",
        "question": "Which system architecture heavily relies on a Doubly Linked List paired with a HashMap?",
        "options": [
          "LRU Cache (Least Recently Used Cache)",
          "Binary Search Tree",
          "QuickSort",
          "Counting Sort"
        ],
        "correctAnswerIndex": 0,
        "explanation": "An LRU Cache combines a HashMap (for O(1) key lookup) with a Doubly Linked List (for O(1) moving/evicting nodes based on access recency)."
      }
    ]
  },
  "ll_circular": {
    "lessonId": "ll_circular_l1",
    "subtopicId": "ll_circular",
    "title": "Core Theory & Invariants – Circular Linked List",
    "subtitle": "Continuous looping chains where the tail node reconnects to the head",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(1) insert at head/tail, O(N) traversal",
    "spaceComplexity": "O(N)",
    "learningObjectives": [
      "Understand the Circular Invariant: tail.next == head (no null pointers).",
      "Implement do-while traversal to prevent infinite loop traps.",
      "Learn the Tail-Pointer trick for O(1) insertion at both head AND tail.",
      "Identify real-world cyclic applications (Round-Robin CPU scheduling, multiplayer games)."
    ],
    "sections": [
      {
        "id": "circular_intro",
        "type": "INTRODUCTION",
        "title": "The Continuous Ring Structure",
        "body": "In a Circular Linked List, the last node does not point to null. Instead, the final node's next pointer points directly back to the first node (head), forming an unbroken loop.\n\nBecause there is no null terminator, traversing a circular linked list requires tracking the starting node to terminate the loop once a full cycle is completed.",
        "bulletPoints": [
          "No Null Termination: Any node can serve as a starting point for traversal.",
          "Cycle Detection: Requires do-while or comparison with starting node.",
          "Circular Singly or Doubly: Can be implemented with 1 or 2 pointers per node."
        ]
      },
      {
        "id": "tail_pointer_trick",
        "type": "CONCEPT_EXPLANATION",
        "title": "The Tail-Pointer Optimization",
        "body": "If you maintain a reference to the 'tail' node:\n- The head is simply: tail.next!\n- Prepending an element (insert at head): insert after tail in O(1).\n- Appending an element (insert at tail): insert after tail and advance tail = new_node in O(1)!\n\nA single tail pointer grants instantaneous O(1) access to both ends of the list.",
        "bulletPoints": [
          "Round-Robin Scheduling: OS gives equal CPU time slices to active processes in a circular queue.",
          "Multiplayer Turn Management: Board games cycling turns clockwise between players."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Circular Linked List With Tail Pointer",
        "language": "KOTLIN",
        "code": "class CircularNode<T>(val value: T, var next: CircularNode<T>? = null)\n\nclass CircularLinkedList<T> {\n    private var tail: CircularNode<T>? = null\n\n    // O(1) Append using single tail pointer\n    fun append(value: T) {\n        val newNode = CircularNode(value)\n        if (tail == null) {\n            newNode.next = newNode // Points to itself\n            tail = newNode\n        } else {\n            newNode.next = tail?.next // Point to head\n            tail?.next = newNode      // Old tail points to new node\n            tail = newNode            // Advance tail\n        }\n    }\n\n    // Safe traversal using do-while\n    fun printAll() {\n        if (tail == null) return\n        var current = tail?.next // Start at head\n        do {\n            print(\"${'$'}{current?.value} -> \")\n            current = current?.next\n        } while (current != tail?.next) // Stop after 1 full cycle\n        println(\"(back to head)\")\n    }\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 8-18",
            "explanation": "Single tail pointer enables O(1) insertion at both ends of the circular ring."
          },
          {
            "step": 2,
            "lineRange": "Lines 21-29",
            "explanation": "Traverse using do-while loop to execute at least once and terminate upon returning to head."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "In circular linked lists, the last node links back to the first node; no node points to null.",
      "A single 'tail' pointer provides O(1) insertion at both head and tail.",
      "Must be traversed with do-while loops or stop checks to avoid infinite loops.",
      "Naturally models cyclic processes like CPU round-robin scheduling and turn-based games."
    ],
    "practiceQuestions": [
      {
        "id": "pq_ll_cir_1",
        "question": "Why does maintaining a 'tail' pointer in a Circular Linked List give O(1) access to the head node as well?",
        "options": [
          "Because by circular definition, tail.next points directly to the head node",
          "Because tail and head share the same memory address",
          "Because the JVM caches the head pointer in registers",
          "Because all nodes in a circular list have index 0"
        ],
        "correctAnswerIndex": 0,
        "explanation": "In a circular list, the last node links back to the start. Therefore, tail.next is always the head node, giving instant O(1) access to both endpoints."
      },
      {
        "id": "pq_ll_cir_2",
        "question": "What happens if a standard 'while (current != null)' traversal loop is executed on a Circular Linked List?",
        "options": [
          "An infinite loop occurs because no node in the list ever has a null next pointer",
          "A NullPointerException is thrown immediately",
          "The list terminates at index 0",
          "The CPU stops executing"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Because circular lists never terminate with null, testing for '!= null' will run endlessly around the ring until the process hangs or runs out of execution quota."
      }
    ]
  },
  "ll_insertion_deletion": {
    "lessonId": "ll_insertion_deletion_l1",
    "subtopicId": "ll_insertion_deletion",
    "title": "Core Theory & Invariants – Insertion & Deletion in Linked Lists",
    "subtitle": "Pointer manipulation patterns, sentinel dummy nodes, and edge-case handling",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(1) at known position, O(N) by value",
    "spaceComplexity": "O(1)",
    "learningObjectives": [
      "Master pointer updates for inserting at head, middle, and tail.",
      "Understand pointer updates for deleting nodes by value or reference.",
      "Learn the Sentinel (Dummy Head) technique to eliminate null-check edge cases.",
      "Avoid common bugs: memory leaks, lost pointers, and NullPointerExceptions."
    ],
    "sections": [
      {
        "id": "pointer_manipulation_rules",
        "type": "INTRODUCTION",
        "title": "The Golden Rule of Pointer Updates",
        "body": "When inserting a node X between node A and node B (where A.next == B):\n\n1. ALWAYS connect the new node first: X.next = A.next (points X to B).\n2. THEN update predecessor: A.next = X (points A to X).\n\nIf you execute step 2 first (A.next = X), you overwrite the only reference to node B and the rest of the entire list is permanently lost in memory!",
        "bulletPoints": [
          "Rule: Never overwrite an existing pointer until you have safely stored or pointed to its destination."
        ]
      },
      {
        "id": "dummy_head_technique",
        "type": "CONCEPT_EXPLANATION",
        "title": "The Sentinel / Dummy Head Technique",
        "body": "Deleting or inserting at the head of a linked list usually requires ugly special-case code (e.g., if (head.value == target) head = head.next).\n\nBy creating a temporary 'Dummy Head' node where dummy.next = head:\n- The actual head is now just a regular node with a predecessor (dummy)!\n- The exact same deletion loop handles deleting the head, middle nodes, or tail uniformly.\n- Finally, return dummy.next as the new list head.",
        "bulletPoints": [
          "Eliminates 90% of null-pointer edge cases in linked list problems."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Delete Node by Value Using Dummy Head",
        "language": "KOTLIN",
        "code": "class Node(val value: Int, var next: Node? = null)\n\nfun deleteNodeByValue(head: Node?, target: Int): Node? {\n    // Sentinel Dummy Node pointing to actual head\n    val dummy = Node(0, head)\n    var prev: Node? = dummy\n    var curr: Node? = head\n    \n    while (curr != null) {\n        if (curr.value == target) {\n            prev?.next = curr.next // Unlink curr in O(1)\n            break\n        }\n        prev = curr\n        curr = curr.next\n    }\n    \n    return dummy.next // Cleanly returns new head even if original head was deleted!\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Line 5",
            "explanation": "Create dummy node whose next pointer references the original head."
          },
          {
            "step": 2,
            "lineRange": "Lines 10-13",
            "explanation": "When target match is found, prev.next = curr.next bypasses the matched node."
          },
          {
            "step": 3,
            "lineRange": "Line 19",
            "explanation": "Returning dummy.next guarantees correct head reference without separate if-statements."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Always point the new node's next pointer before updating predecessor pointers to avoid lost data.",
      "Using a sentinel dummy head eliminates special-casing for head insertions and deletions.",
      "Unlinking a node in garbage-collected languages (Kotlin) automatically frees unreachable nodes.",
      "Handling empty lists and single-element lists are mandatory edge cases."
    ],
    "practiceQuestions": [
      {
        "id": "pq_ll_insdel_1",
        "question": "What happens if you execute 'A.next = X' before setting 'X.next = A.next' when inserting X after A?",
        "options": [
          "You overwrite the reference to the rest of the list, permanently losing all subsequent nodes",
          "The node is inserted in reverse order",
          "A NullPointerException is thrown by the compiler",
          "The list converts to an array"
        ],
        "correctAnswerIndex": 0,
        "explanation": "If you assign A.next = X first, the reference to the original subsequent node is destroyed. X now has no reference to the rest of the list, severing the chain."
      },
      {
        "id": "pq_ll_insdel_2",
        "question": "What is the primary architectural purpose of a Dummy / Sentinel head node in linked list algorithms?",
        "options": [
          "It standardizes operations so inserting or deleting the head uses identical logic as middle nodes",
          "It doubles the memory capacity of the list",
          "It sorts the nodes automatically",
          "It allows random indexing in O(1) time"
        ],
        "correctAnswerIndex": 0,
        "explanation": "A dummy head gives the actual head node a predecessor, eliminating conditional special cases when inserting or deleting at index 0."
      }
    ]
  },
  "ll_reversal": {
    "lessonId": "ll_reversal_l1",
    "subtopicId": "ll_reversal",
    "title": "Core Theory & Invariants – Reversing a Linked List",
    "subtitle": "Three-pointer in-place link inversion in O(N) time and O(1) space",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) iterative, O(N) recursive",
    "learningObjectives": [
      "Master the classic Three-Pointer technique: prev, curr, and next.",
      "Implement in-place pointer reversal with O(1) auxiliary space.",
      "Understand the recursive reversal approach and its call-stack implications.",
      "Verify invariants: after processing curr, curr.next points backward to prev."
    ],
    "sections": [
      {
        "id": "reversal_intro",
        "type": "INTRODUCTION",
        "title": "Inverting Pointer Direction",
        "body": "Reversing a singly linked list means flipping every node's next pointer so that the original head becomes the tail (pointing to null), and the original tail becomes the new head.\n\nBecause you only have forward links, you must carefully track three adjacent pointers in lockstep:\n1. prev: The node that should become current's new destination (starts at null).\n2. curr: The node currently being inverted.\n3. next: A temporary bookmark saving curr.next before it is overwritten.",
        "bulletPoints": [
          "Iterative Time: O(N) single pass.",
          "Iterative Space: Strictly O(1) auxiliary space.",
          "Recursive Space: O(N) call stack."
        ]
      },
      {
        "id": "three_pointer_steps",
        "type": "CONCEPT_EXPLANATION",
        "title": "The 4-Step Inversion Loop",
        "body": "In every iteration of the loop:\n\n1. next = curr.next  (Save next node address)\n2. curr.next = prev  (Reverse current node's pointer!)\n3. prev = curr       (Advance prev forward)\n4. curr = next       (Advance curr forward)\n\nWhen curr reaches null, the entire list is reversed and prev is pointing directly to the new head!",
        "bulletPoints": [
          "Never lose the reference to next before inverting curr.next."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Iterative O(1) Space Linked List Reversal in Kotlin",
        "language": "KOTLIN",
        "code": "class Node(val value: Int, var next: Node? = null)\n\nfun reverseList(head: Node?): Node? {\n    var prev: Node? = null\n    var curr: Node? = head\n    \n    while (curr != null) {\n        val nextTemp = curr.next // 1. Bookmark next node\n        curr.next = prev         // 2. Invert pointer backwards\n        prev = curr              // 3. Step prev forward\n        curr = nextTemp          // 4. Step curr forward\n    }\n    \n    return prev // prev is now the new head!\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 4-5",
            "explanation": "Initialize prev to null (which becomes tail's terminator) and curr to head."
          },
          {
            "step": 2,
            "lineRange": "Line 8",
            "explanation": "Save curr.next into nextTemp before breaking the forward reference."
          },
          {
            "step": 3,
            "lineRange": "Line 9",
            "explanation": "Point curr.next backward to prev."
          },
          {
            "step": 4,
            "lineRange": "Lines 10-11",
            "explanation": "Advance both prev and curr one step forward along the chain."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Reversing a singly linked list in-place requires three pointers: prev, curr, and next.",
      "Always bookmark curr.next before reassigning it backward to prev.",
      "Operates in optimal O(N) time and strictly O(1) auxiliary space.",
      "When curr reaches null, prev is returned as the new head."
    ],
    "practiceQuestions": [
      {
        "id": "pq_ll_rev_1",
        "question": "Why must 'curr.next' be saved in a temporary variable 'nextTemp' before executing 'curr.next = prev'?",
        "options": [
          "Because setting curr.next = prev overwrites the only reference to the remainder of the unreversed list",
          "Because Kotlin variables cannot be reassigned without temporary copies",
          "To prevent stack overflow",
          "Because prev is a read-only val"
        ],
        "correctAnswerIndex": 0,
        "explanation": "If you assign curr.next = prev first, you overwrite the pointer to the next node in line, severing your connection to the rest of the list."
      },
      {
        "id": "pq_ll_rev_2",
        "question": "What does the 'prev' pointer point to when the iterative reversal while-loop terminates (curr == null)?",
        "options": [
          "The new head of the reversed linked list (formerly the tail)",
          "Null",
          "The original head node",
          "The median node"
        ],
        "correctAnswerIndex": 0,
        "explanation": "When curr reaches null, prev is resting on the last valid node of the original list, which is now the new head of the reversed list."
      }
    ]
  },
  "prog_intro_ds": {
    "lessonId": "prog_intro_ds_l1",
    "subtopicId": "prog_intro_ds",
    "title": "Core Theory & Invariants – Introduction to Data Structures",
    "subtitle": "How computers organize data in memory and why structure determines speed",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(1) to O(N)",
    "spaceComplexity": "O(N)",
    "learningObjectives": [
      "Understand the formal definition of data structures and Abstract Data Types (ADTs).",
      "Distinguish between contiguous (array-based) and linked (pointer-based) memory layouts.",
      "Learn why selecting the proper data structure directly determines application speed and scalability.",
      "Identify common real-world systems modeled by linear and non-linear data structures."
    ],
    "sections": [
      {
        "id": "intro_what_is_ds",
        "type": "INTRODUCTION",
        "title": "What Is a Data Structure?",
        "body": "A data structure is a specialized scheme for organizing, storing, and manipulating data within memory so operations like retrieval, insertion, and mutation can execute efficiently.\n\nWhile primitive types store isolated values, real-world software must process collections of millions of records—such as user feeds, geospatial coordinates, and financial transactions. A data structure establishes strict rules (invariants) governing element arrangement and manipulation.",
        "bulletPoints": [
          "Raw Data: Isolated values like an integer (100), a string (\"Aarav\"), or a timestamp.",
          "Data Structure: A physical or logical arrangement (Array, Stack, Hash Table) maintaining definite invariants.",
          "Abstract Data Type (ADT): High-level contract specifying available operations without committing to memory representation."
        ]
      },
      {
        "id": "why_ds_needed",
        "type": "CONCEPT_EXPLANATION",
        "title": "Why Do We Need Data Structures?",
        "body": "Consider searching for one student's transcript out of 100,000 unorganized papers strewn across a floor. You must perform an exhaustive scan. Stored alphabetically in labeled file cabinets, the exact sheet is located in seconds.\n\nEven with gigahertz processors, suboptimal data arrangement causes memory bottlenecks, latency spikes, and server crashes under heavy load.",
        "bulletPoints": [
          "Rapid Retrieval: Find critical entries in logarithmic or constant time rather than linear scans.",
          "Atomic & Efficient Updates: Insert or delete records without shifting entire memory segments unnecessarily.",
          "Resource Minimization: Conserve RAM footprint and maximize hardware cache line utilization.",
          "Scalability: Ensure seamless latency whether processing 1,000 requests or 100 million requests."
        ]
      },
      {
        "id": "memory_organization",
        "type": "CONCEPT_EXPLANATION",
        "title": "Contiguous vs. Linked Memory Storage",
        "body": "Computer RAM is a linear byte-addressable memory space. Data structures map to physical hardware using two foundational techniques:\n\n1. Contiguous Storage: Elements are located in adjacent memory cells. The CPU computes the address instantly via offset formula: Base + (Index * ElementSize).\n2. Linked / Pointer Storage: Elements (nodes) reside at arbitrary heap addresses, each carrying reference pointers to adjacent nodes.",
        "bulletPoints": [
          "Contiguous (Arrays): Instant O(1) index access and superior CPU L1/L2 cache locality, but rigid resizing.",
          "Linked (Linked Lists, Trees): Flexible dynamic node allocation without memory shifting, but O(N) traversal overhead.",
          "Linear Types: Sequential ordering where each item has clear predecessors and successors.",
          "Non-Linear Types: Branching hierarchical (Trees) or interconnected (Graphs) topologies."
        ]
      },
      {
        "id": "real_world_examples",
        "type": "REAL_WORLD_EXAMPLES",
        "title": "Real-World Analogies",
        "body": "Physical systems illustrate foundational data structure behaviors:\n\n- Numbered Bookshelf (Array): Instant lookup by shelf number; inserting into the middle requires sliding all subsequent books.\n- Scavenger Hunt Clues (Linked List): Each clue gives directions to the next spot. Inserting a new clue requires changing only one clue reference.\n- Cafeteria Tray Stack (Stack): Only the top tray is pushed or popped (Last-In, First-Out).\n- Ticket Counter Queue (Queue): Customers served in strict arrival sequence (First-In, First-Out).",
        "bulletPoints": [
          "Arrays: Digital audio buffers, image pixel bitmaps, lookup matrices.",
          "Stacks: Browser back button history, syntax matching in code editors, undo/redo buffers.",
          "Queues: Print job spoolers, backend background task queues, OS CPU task schedulers.",
          "Trees & Graphs: OS directory structures, social networks, Google Maps GPS routing."
        ]
      },
      {
        "id": "performance_impact",
        "type": "PERFORMANCE_IMPACT",
        "title": "Performance Implications of Structure Selection",
        "body": "Evaluating 1,000,000 records demonstrates the massive difference structure makes:\n\n- Unsorted Array: Scan from start to finish -> up to 1,000,000 comparisons (O(N)).\n- Sorted Array with Binary Search: Halve remaining space -> maximum 20 comparisons (O(log N)).\n- Hash Map: Direct key hash lookup -> approximately 1 operation (O(1)).",
        "bulletPoints": [
          "O(1) Constant Time: Operations independent of collection magnitude.",
          "O(log N) Logarithmic: Operations scaling by dividing input size each step.",
          "O(N) Linear: Direct proportional scaling with total element count."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Linear Scan vs. HashMap Direct Lookup",
        "language": "KOTLIN",
        "code": "data class Record(val id: Int, val name: String)\n\nval recordList = listOf(\n    Record(101, \"Alice\"),\n    Record(102, \"Bob\"),\n    Record(103, \"Charlie\")\n)\n\n// Linear search: scans sequentially O(N)\nfun findInList(list: List<Record>, targetId: Int): Record? {\n    for (item in list) {\n        if (item.id == targetId) return item\n    }\n    return null\n}\n\n// HashMap index: hash calculation O(1) average\nval recordMap = recordList.associateBy { it.id }\nval found = recordMap[103] // Charlie retrieved directly",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 1-7",
            "explanation": "Define data class Record and initialize list of items."
          },
          {
            "step": 2,
            "lineRange": "Lines 10-15",
            "explanation": "Iterate through items linearly; in worst case checks every item N times."
          },
          {
            "step": 3,
            "lineRange": "Lines 18-19",
            "explanation": "HashMap indexes each record key into buckets, allowing constant time retrieval."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "A data structure dictates physical/logical arrangement in memory and establishes operation complexity.",
      "Contiguous structures enable O(1) index access; linked structures support agile pointer mutations.",
      "Linear structures preserve sequential sequence; hierarchical and network structures represent relationships.",
      "Selecting the right data structure reduces computational complexity by orders of magnitude."
    ],
    "practiceQuestions": [
      {
        "id": "pq_prog_intro_ds_1",
        "question": "Why does an array provide O(1) constant-time access to any valid index?",
        "options": [
          "Because elements are stored contiguously in memory and computed via Base + (Index * Size)",
          "Because arrays sort their items automatically in RAM",
          "Because each array element holds a pointer to all other elements",
          "Because the operating system keeps arrays in CPU registers only"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Arrays occupy contiguous memory addresses. The memory address of element i is calculated directly using baseAddress + (i * elementSize) in a single CPU cycle."
      },
      {
        "id": "pq_prog_intro_ds_2",
        "question": "Which data structure follows the Last-In, First-Out (LIFO) access invariant?",
        "options": [
          "Queue",
          "Stack",
          "Binary Search Tree",
          "Linked List"
        ],
        "correctAnswerIndex": 0,
        "explanation": "A Stack enforces LIFO semantics: the most recently added element is the first one removed."
      }
    ]
  },
  "prog_intro_algo": {
    "lessonId": "prog_intro_algo_l1",
    "subtopicId": "prog_intro_algo",
    "title": "Core Theory & Invariants – Introduction to Algorithms",
    "subtitle": "Unambiguous step-by-step problem solving with guaranteed termination and correctness",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(1) to O(N!)",
    "spaceComplexity": "O(1) to O(N)",
    "learningObjectives": [
      "Understand the five essential properties of a valid computer algorithm.",
      "Differentiate between an algorithm, pseudocode, and an implementation.",
      "Analyze algorithm correctness using loop invariants and termination proofs.",
      "Learn why algorithmic efficiency matters independently of hardware speed."
    ],
    "sections": [
      {
        "id": "algo_definition",
        "type": "INTRODUCTION",
        "title": "What Is an Algorithm?",
        "body": "An algorithm is a finite, well-defined sequence of unambiguous computer-implementable instructions designed to solve a specific problem or compute a result from given inputs.\n\nUnlike an arbitrary code snippet, a formal algorithm must guarantee correctness for all valid input domains and must terminate in finite time.",
        "bulletPoints": [
          "Input: Zero or more externally supplied quantities with well-defined constraints.",
          "Output: At least one result having a specific relationship to the inputs.",
          "Definiteness: Each instruction must be clear, unambiguous, and mathematically precise.",
          "Finiteness: The procedure must terminate after a finite number of computational steps.",
          "Effectiveness: Every step must be basic enough to be executed in principle by a machine."
        ]
      },
      {
        "id": "algo_invariants",
        "type": "CONCEPT_EXPLANATION",
        "title": "Loop Invariants & Correctness Proofs",
        "body": "How do computer scientists prove an algorithm works for every possible input? The most common tool is the Loop Invariant — a condition that remains true before and after each iteration of a loop.",
        "bulletPoints": [
          "Initialization: The invariant is true prior to the first iteration of the loop.",
          "Maintenance: If the invariant is true before an iteration, it remains true before the next iteration.",
          "Termination: When the loop terminates, the invariant provides a useful property that proves algorithm correctness."
        ]
      },
      {
        "id": "algo_vs_hardware",
        "type": "REAL_WORLD_EXAMPLES",
        "title": "Algorithm Efficiency vs. Hardware Power",
        "body": "A common beginner misconception is: 'Computers are so fast today that algorithm efficiency doesn't matter.' Mathematics proves otherwise.\n\nImagine Computer A runs an O(N^2) algorithm on a supercomputer capable of 10 billion operations/sec. Computer B runs an O(N log N) algorithm on a smartphone executing 10 million operations/sec.\nFor N = 10,000,000 elements:\n- Supercomputer A takes ~10,000 seconds (over 2.7 hours).\n- Smartphone B takes ~23 seconds.\n\nAlgorithm design always beats brute hardware force.",
        "bulletPoints": [
          "Recipe Analogy: A baking recipe specifying precise measurements and step sequence.",
          "GPS Navigation: Dijkstra or A* finding shortest path among millions of road segments.",
          "Data Compression: Huffman and LZW algorithms shrinking gigabytes into megabytes."
        ]
      },
      {
        "id": "algo_design_paradigms",
        "type": "USE_CASES",
        "title": "Major Algorithmic Paradigms",
        "body": "Most algorithms belong to a small set of proven design strategies:\n\n- Brute Force: Systematically evaluate every possible candidate solution.\n- Divide and Conquer: Split problem into independent sub-problems, solve recursively, and merge results (Merge Sort, Quick Sort).\n- Greedy Approach: Make the locally optimal choice at each step hoping for global optimum (Dijkstra, Prim's).\n- Dynamic Programming: Store solutions to overlapping sub-problems to eliminate redundant computation (Knapsack, Fibonacci, LCS).",
        "bulletPoints": [
          "Sorting & Searching: Fundamental building blocks of all computational systems.",
          "Optimization: Finding minimal cost, maximum throughput, or shortest path.",
          "Machine Learning: Gradient descent iteratively minimizing loss functions."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Finding Maximum Element (Loop Invariant Demonstration)",
        "language": "KOTLIN",
        "code": "// Invariant: At start of iteration i, 'maxVal' holds maximum of array[0..i-1]\nfun findMax(numbers: IntArray): Int {\n    require(numbers.isNotEmpty()) { \"Array must not be empty\" }\n    var maxVal = numbers[0] // Initialization: holds max of numbers[0..0]\n    \n    for (i in 1 until numbers.size) {\n        // Maintenance: if numbers[i] > maxVal, update maxVal\n        if (numbers[i] > maxVal) {\n            maxVal = numbers[i]\n        }\n    }\n    // Termination: loop terminates at i = numbers.size; maxVal holds max of numbers[0..n-1]\n    return maxVal\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 2-4",
            "explanation": "Check precondition non-empty, initialize maxVal with first element."
          },
          {
            "step": 2,
            "lineRange": "Lines 6-10",
            "explanation": "Iterate from index 1 to end; update maxVal whenever a greater number is observed."
          },
          {
            "step": 3,
            "lineRange": "Lines 11-12",
            "explanation": "On loop termination, maxVal is mathematically proven to be greatest in entire array."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "An algorithm must possess finiteness, definiteness, effectiveness, input, and output.",
      "Loop invariants prove algorithmic correctness via initialization, maintenance, and termination.",
      "Algorithmic time complexity dominates hardware execution speeds at scale.",
      "Mastering fundamental paradigms (Greedy, Divide & Conquer, DP) enables solving complex engineering problems."
    ],
    "practiceQuestions": [
      {
        "id": "pq_prog_intro_algo_1",
        "question": "Which characteristic is MANDATORY for a valid algorithm?",
        "options": [
          "It must guarantee termination in a finite number of steps",
          "It must be written in an object-oriented programming language",
          "It must execute in O(1) constant time",
          "It must use recursive function calls"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Finiteness is a required property: an algorithm must always terminate after a countable number of discrete steps for all valid inputs."
      },
      {
        "id": "pq_prog_intro_algo_2",
        "question": "What are the three mandatory stages of proving an algorithm with a loop invariant?",
        "options": [
          "Initialization, Maintenance, and Termination",
          "Compilation, Execution, and Garbage Collection",
          "Input, Processing, and Output",
          "Best Case, Worst Case, and Average Case"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Proving correctness via loop invariant requires demonstrating Initialization (holds before start), Maintenance (holds between iterations), and Termination (guarantees correct outcome at finish)."
      }
    ]
  },
  "prog_time_complexity": {
    "lessonId": "prog_time_complexity_l1",
    "subtopicId": "prog_time_complexity",
    "title": "Core Theory & Invariants – Time Complexity & Analysis",
    "subtitle": "Quantifying execution time mathematically as input magnitude grows towards infinity",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(1) to O(2^N)",
    "spaceComplexity": "O(1)",
    "learningObjectives": [
      "Learn why counting primitive CPU operations is independent of benchmark clocks.",
      "Analyze single loops, nested loops, and halving loops to derive exact complexities.",
      "Understand the rule of dominant terms and why lower-order terms and constants are dropped.",
      "Calculate Best-Case (Omega), Worst-Case (Big-O), and Average-Case (Theta) metrics."
    ],
    "sections": [
      {
        "id": "time_comp_intro",
        "type": "INTRODUCTION",
        "title": "Why Not Measure in Seconds?",
        "body": "Benchmarking code with a stopwatch (wall-clock time) is flawed because runtime depends on CPU architecture, background OS tasks, compiler optimizations, and temperature throttling.\n\nTime complexity measures the growth rate of required primitive operations as a function of input size N. It allows comparing algorithms scientifically across all hardware.",
        "bulletPoints": [
          "Primitive Operations: Assignment (x = 5), arithmetic (a + b), comparison (a < b), array indexing (arr[i]).",
          "Input Size (N): Number of elements in an array, nodes in a graph, or characters in a string.",
          "Asymptotic Analysis: Evaluating behavior as N grows arbitrarily large (N -> infinity)."
        ]
      },
      {
        "id": "loop_rules",
        "type": "CONCEPT_EXPLANATION",
        "title": "Rules for Analyzing Loops",
        "body": "Code patterns translate directly to mathematical complexity formulas:\n\n1. Single Loop (0 to N): Executes N times -> O(N) linear time.\n2. Nested Loops (N outer * N inner): Executes N * N times -> O(N^2) quadratic time.\n3. Halving/Doubling Loop (i *= 2 or i /= 2): Number of steps satisfies 2^k = N, so k = log2(N) -> O(log N) logarithmic time.\n4. Consecutive Statements: Add complexities: O(A) + O(B) = O(max(A, B)).",
        "bulletPoints": [
          "Drop Constants: 3N + 50 becomes O(N) because 3 is a constant multiplier.",
          "Drop Non-Dominant Terms: N^2 + 100N + 500 becomes O(N^2) because as N grows to 10^6, N^2 dominates everything."
        ]
      },
      {
        "id": "cases_analysis",
        "type": "PERFORMANCE_IMPACT",
        "title": "Best, Worst, and Average Cases",
        "body": "An algorithm's runtime can vary dramatically depending on input arrangement:\n\n- Best Case (Omega): Minimal operations required under ideal conditions (e.g., target found at index 0 in Linear Search -> O(1)).\n- Worst Case (Big-O): Upper boundary under the most adversarial conditions (e.g., target missing from array -> O(N)).\n- Average Case (Theta): Expected runtime across uniform input distribution (e.g., target found halfway -> N/2 comparisons -> O(N)).",
        "bulletPoints": [
          "Software engineers usually design for the Worst Case to provide guaranteed SLA bounds.",
          "QuickSort is O(N log N) average case, but O(N^2) worst case when poorly pivoted."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Analyzing O(1), O(N), O(N^2), and O(log N) Patterns",
        "language": "KOTLIN",
        "code": "// 1. O(1) Constant Time: zero loops\nfun getFirst(arr: IntArray): Int = arr[0]\n\n// 2. O(N) Linear Time: single loop over N\nfun sumElements(arr: IntArray): Int {\n    var total = 0\n    for (x in arr) total += x\n    return total\n}\n\n// 3. O(N^2) Quadratic Time: nested loops\nfun printAllPairs(arr: IntArray) {\n    for (i in arr.indices) {\n        for (j in arr.indices) {\n            println(\"${'$'}{arr[i]}, ${'$'}{arr[j]}\")\n        }\n    }\n}\n\n// 4. O(log N) Logarithmic Time: index doubles each step\nfun logSteps(n: Int): Int {\n    var count = 0\n    var i = 1\n    while (i < n) {\n        count++\n        i *= 2 // Doubles each iteration\n    }\n    return count\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 2",
            "explanation": "Constant index access executes in 1 step regardless of array length."
          },
          {
            "step": 2,
            "lineRange": "Lines 5-9",
            "explanation": "Loop executes exactly N times where N is arr.size."
          },
          {
            "step": 3,
            "lineRange": "Lines 12-18",
            "explanation": "Outer loop executes N times; inner loop runs N times for each outer step = N * N operations."
          },
          {
            "step": 4,
            "lineRange": "Lines 21-29",
            "explanation": "Counter i doubles every step: 1, 2, 4, 8... reaches N in log2(N) steps."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Time complexity evaluates operation scaling as input size N tends toward infinity.",
      "Constants (e.g., 5N) and lower-order terms (e.g., N^2 + N) are dropped under asymptotic analysis.",
      "Doubling or halving iterations yields O(log N) logarithmic runtime.",
      "Worst-case analysis provides reliable upper-bound performance guarantees for critical software."
    ],
    "practiceQuestions": [
      {
        "id": "pq_prog_time_comp_1",
        "question": "What is the time complexity of a loop where the index variable doubles each step (i = 1; while(i < N) i *= 2)?",
        "options": [
          "O(log N)",
          "O(N)",
          "O(N^2)",
          "O(1)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "When the loop index multiplies or divides by a factor (like 2) each step, the total number of iterations k satisfies 2^k = N, meaning k = log2(N)."
      },
      {
        "id": "pq_prog_time_comp_2",
        "question": "If an algorithm's exact step count is f(N) = 7N^2 + 45N + 120, what is its asymptotic Big-O time complexity?",
        "options": [
          "O(N^2)",
          "O(N)",
          "O(7N^2)",
          "O(N^3)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Under asymptotic rules, constant multipliers (7) and lower-order terms (45N, 120) are eliminated, leaving the dominant term O(N^2)."
      }
    ]
  },
  "prog_space_complexity": {
    "lessonId": "prog_space_complexity_l1",
    "subtopicId": "prog_space_complexity",
    "title": "Core Theory & Invariants – Space Complexity & Memory",
    "subtitle": "Evaluating total memory footprint and auxiliary memory allocated during execution",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(1) to O(N)",
    "spaceComplexity": "O(1) to O(N)",
    "learningObjectives": [
      "Distinguish between Total Space Complexity and Auxiliary Space Complexity.",
      "Understand Stack memory allocations (call stacks) vs Heap memory allocations (dynamic objects).",
      "Recognize In-Place algorithms and why O(1) auxiliary space is prized in memory-constrained devices.",
      "Analyze memory leaks and recursion stack overflow risks."
    ],
    "sections": [
      {
        "id": "space_comp_intro",
        "type": "INTRODUCTION",
        "title": "What Is Space Complexity?",
        "body": "Space complexity measures the total amount of working memory an algorithm requires as a function of the input size N.\n\nIn mobile apps (Android) and embedded systems, RAM is constrained. An algorithm running fast but allocating gigabytes of temporary arrays can trigger OutOfMemoryError and crash the application.",
        "bulletPoints": [
          "Input Space: Memory required to store the incoming inputs.",
          "Auxiliary Space: Extra or temporary memory allocated exclusively by the algorithm logic (scratch arrays, recursion stack).",
          "Total Space: Input Space + Auxiliary Space."
        ]
      },
      {
        "id": "stack_vs_heap",
        "type": "CONCEPT_EXPLANATION",
        "title": "Call Stack vs. Heap Allocation",
        "body": "Memory consumed during execution is split between two primary zones:\n\n1. Stack Memory: Stores local primitive variables and function activation frames. Every recursive call pushes a new frame. A recursion of depth N consumes O(N) stack memory.\n2. Heap Memory: Stores dynamically instantiated objects, arrays, and lists (e.g., IntArray(N)).",
        "bulletPoints": [
          "In-Place Algorithm: An algorithm requiring O(1) auxiliary space beyond the input (e.g., Bubble Sort, In-Place Reversal).",
          "Out-of-Place Algorithm: An algorithm copying data into auxiliary buffers of size O(N) (e.g., Merge Sort)."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "In-Place O(1) Space vs. Out-of-Place O(N) Space",
        "language": "KOTLIN",
        "code": "// 1. Out-of-Place: Allocates a new array of size N -> O(N) Auxiliary Space\nfun reverseCopy(arr: IntArray): IntArray {\n    val result = IntArray(arr.size) // O(N) memory allocated on Heap\n    for (i in arr.indices) {\n        result[arr.size - 1 - i] = arr[i]\n    }\n    return result\n}\n\n// 2. In-Place: Modifies array using two pointers -> O(1) Auxiliary Space\nfun reverseInPlace(arr: IntArray) {\n    var left = 0\n    var right = arr.size - 1\n    while (left < right) {\n        val temp = arr[left] // single scalar variable: O(1)\n        arr[left] = arr[right]\n        arr[right] = temp\n        left++\n        right--\n    }\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 2-4",
            "explanation": "reverseCopy allocates an entirely new array of size N, consuming O(N) heap memory."
          },
          {
            "step": 2,
            "lineRange": "Lines 10-14",
            "explanation": "reverseInPlace allocates only three primitive integers (left, right, temp). Memory footprint is constant O(1)."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Auxiliary space measures additional memory created by the algorithm, excluding the input itself.",
      "Recursive function calls consume O(depth) stack space for execution frames.",
      "In-place algorithms modify existing data structures using O(1) auxiliary memory.",
      "Mobile and embedded systems heavily prioritize O(1) auxiliary space to prevent garbage collection pauses."
    ],
    "practiceQuestions": [
      {
        "id": "pq_prog_space_comp_1",
        "question": "What is the auxiliary space complexity of an algorithm that swaps elements inside the input array using one temporary variable?",
        "options": [
          "O(1) Constant",
          "O(N) Linear",
          "O(log N)",
          "O(N^2)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Because only one scalar temporary variable is allocated regardless of array size, the auxiliary memory footprint is O(1) constant."
      },
      {
        "id": "pq_prog_space_comp_2",
        "question": "Why does a recursive function that makes N recursive calls consume O(N) auxiliary space even without creating any lists?",
        "options": [
          "Each recursive call pushes an activation stack frame onto the Call Stack",
          "Because the CPU doubles heap size automatically",
          "Because JVM garbage collection requires duplicate memory",
          "Because recursion converts variables to strings"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Every active function call allocates a stack frame storing parameters, return address, and local variables. A recursion depth of N requires N simultaneous stack frames."
      }
    ]
  },
  "prog_big_o": {
    "lessonId": "prog_big_o_l1",
    "subtopicId": "prog_big_o",
    "title": "Core Theory & Invariants – Asymptotic Notations & Big-O",
    "subtitle": "Mathematical definitions of Big-O, Big-Omega, Big-Theta, and the growth hierarchy",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(1) to O(N!)",
    "spaceComplexity": "O(1)",
    "learningObjectives": [
      "Master the formal mathematical definitions of Big-O, Big-Omega, and Big-Theta.",
      "Order the fundamental complexity classes from fastest to slowest.",
      "Learn why Big-O represents an asymptotic upper bound (f(N) <= c * g(N)).",
      "Apply the Limit Test and understand why exponential/factorial algorithms are intractable."
    ],
    "sections": [
      {
        "id": "big_o_math",
        "type": "INTRODUCTION",
        "title": "Mathematical Definitions of Asymptotic Notations",
        "body": "Asymptotic notation provides a rigorous mathematical framework to categorize function growth rates:\n\n1. Big-O (O) - Asymptotic Upper Bound:\nf(N) = O(g(N)) means there exist positive constants c and N0 such that f(N) <= c * g(N) for all N >= N0. It guarantees runtime will never exceed this ceiling.\n\n2. Big-Omega (Ω) - Asymptotic Lower Bound:\nf(N) = Ω(g(N)) means f(N) >= c * g(N) for all N >= N0. It guarantees runtime will not drop below this floor.\n\n3. Big-Theta (Θ) - Asymptotically Tight Bound:\nf(N) = Θ(g(N)) means f(N) is bounded above and below by g(N): c1 * g(N) <= f(N) <= c2 * g(N).",
        "bulletPoints": [
          "Big-O: Worst-case ceiling (Safety guarantee).",
          "Big-Omega: Best-case floor.",
          "Big-Theta: Exact order of magnitude."
        ]
      },
      {
        "id": "growth_hierarchy",
        "type": "CONCEPT_EXPLANATION",
        "title": "The Complexity Growth Hierarchy",
        "body": "From optimal to intractable, algorithms fall into well-defined mathematical complexity classes:\n\n1. O(1) Constant: Array index, push/pop stack, hash lookup.\n2. O(log N) Logarithmic: Binary search, balanced BST search.\n3. O(N) Linear: Linear scan, array copy, counting elements.\n4. O(N log N) Linearithmic: Merge sort, Quick sort (average), Heap sort.\n5. O(N^2) Quadratic: Bubble sort, selection sort, nested loops.\n6. O(2^N) Exponential: Generating all power set subsets, recursive Fibonacci.\n7. O(N!) Factorial: Generating all permutations, Traveling Salesperson brute force.",
        "bulletPoints": [
          "When N = 50: O(N) takes 50 steps; O(N^2) takes 2,500 steps; O(2^N) takes 1.12 * 10^15 steps (thousands of years)!"
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Comparing Complexity Classes in Practice",
        "language": "KOTLIN",
        "code": "// O(1): Constant\nfun isEven(n: Int): Boolean = n % 2 == 0\n\n// O(log N): Binary Search\nfun binarySearch(arr: IntArray, target: Int): Int {\n    var low = 0\n    var high = arr.size - 1\n    while (low <= high) {\n        val mid = low + (high - low) / 2\n        when {\n            arr[mid] == target -> return mid\n            arr[mid] < target -> low = mid + 1\n            else -> high = mid - 1\n        }\n    }\n    return -1\n}\n\n// O(2^N): Exponential (Intractable for N > 40)\nfun fibNaive(n: Int): Int {\n    if (n <= 1) return n\n    return fibNaive(n - 1) + fibNaive(n - 2) // Doubles work each level\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Line 2",
            "explanation": "isEven executes in single modulo and check = O(1)."
          },
          {
            "step": 2,
            "lineRange": "Lines 5-17",
            "explanation": "binarySearch cuts search window in half each step = O(log N)."
          },
          {
            "step": 3,
            "lineRange": "Lines 20-23",
            "explanation": "fibNaive branches into 2 calls per level, creating a full binary tree of height N = O(2^N)."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Big-O represents an asymptotic upper bound (ceiling) on algorithm growth rate.",
      "Big-Omega is the lower bound (floor), and Big-Theta is the tight mathematical bound.",
      "The complexity hierarchy: O(1) < O(log N) < O(N) < O(N log N) < O(N^2) < O(2^N) < O(N!).",
      "Exponential O(2^N) and Factorial O(N!) algorithms become practically uncomputable even for modest N."
    ],
    "practiceQuestions": [
      {
        "id": "pq_prog_big_o_1",
        "question": "Which of the following complexity classes grows the FASTEST (i.e., is the least efficient)?",
        "options": [
          "O(2^N)",
          "O(N log N)",
          "O(N^2)",
          "O(N^3)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Exponential O(2^N) grows substantially faster than polynomial complexities (N^2, N^3) or linearithmic O(N log N) as N grows large."
      },
      {
        "id": "pq_prog_big_o_2",
        "question": "What does the formal statement f(N) = O(g(N)) guarantee?",
        "options": [
          "There exist positive constants c and N0 such that f(N) <= c * g(N) for all N >= N0",
          "f(N) is equal to g(N) for all values of N",
          "f(N) will always execute faster than g(N) on any CPU",
          "The algorithm uses exactly g(N) bytes of RAM"
        ],
        "correctAnswerIndex": 0,
        "explanation": "By mathematical definition, Big-O specifies an upper bound: beyond threshold N0, f(N) is bounded above by a constant multiple of g(N)."
      }
    ]
  },
  "queue_simple": {
    "lessonId": "queue_simple_l1",
    "subtopicId": "queue_simple",
    "title": "Core Theory & Invariants – Queue & FIFO Principle",
    "subtitle": "First-In, First-Out sequencing for sequential processing and buffer management",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(1) enqueue, dequeue, peek",
    "spaceComplexity": "O(N)",
    "learningObjectives": [
      "Understand the First-In, First-Out (FIFO) access invariant.",
      "Master core operations: enqueue() at rear, dequeue() at front, peek(), isEmpty().",
      "Recognize why all primary operations execute in O(1) time.",
      "Identify real-world asynchronous queue systems (message brokers, print queues, web servers)."
    ],
    "sections": [
      {
        "id": "queue_fifo_intro",
        "type": "INTRODUCTION",
        "title": "What Is a Queue?",
        "body": "A Queue is a linear Abstract Data Type (ADT) that models a waiting line operating under the First-In, First-Out (FIFO) principle.\n\nElements are inserted exclusively at the back (rear/tail) and extracted exclusively from the front (head). Imagine people waiting in line at a cinema ticket counter: the first person to arrive is the first person served, and newcomers join the back of the line.",
        "bulletPoints": [
          "enqueue(x): Inserts element x at the rear in O(1).",
          "dequeue(): Removes and returns the front element in O(1).",
          "peek(): Inspects the front element without removing it in O(1).",
          "isEmpty(): Checks whether the queue contains zero elements in O(1)."
        ]
      },
      {
        "id": "queue_real_world",
        "type": "REAL_WORLD_EXAMPLES",
        "title": "Asynchronous Computing & Buffering",
        "body": "Queues are the foundational structure connecting asynchronous decoupled computer systems:\n\n- Print Spooler: Print jobs sent to a shared printer wait in FIFO order.\n- Message Brokers (Kafka, RabbitMQ, SQS): Backend microservices communicate asynchronously via distributed queues.\n- Breadth-First Search (BFS): Graph exploration visits vertices level by level using a FIFO queue.\n- Web Server Request Buffers: Incoming HTTP requests queue up when worker threads are busy.",
        "bulletPoints": [
          "Buffer: Absorbs sudden traffic spikes without crashing services."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Linked-List-Backed FIFO Queue in Kotlin",
        "language": "KOTLIN",
        "code": "class LinkedQueue<T> {\n    private class Node<T>(val value: T, var next: Node<T>? = null)\n    private var front: Node<T>? = null\n    private var rear: Node<T>? = null\n    var size: Int = 0\n        private set\n\n    // O(1) Enqueue: Add to rear\n    fun enqueue(value: T) {\n        val newNode = Node(value)\n        if (rear == null) {\n            front = newNode\n            rear = newNode\n        } else {\n            rear?.next = newNode\n            rear = newNode\n        }\n        size++\n    }\n\n    // O(1) Dequeue: Remove from front\n    fun dequeue(): T {\n        val frontNode = front ?: throw NoSuchElementException(\"Queue Underflow\")\n        front = frontNode.next\n        if (front == null) rear = null // Queue became empty\n        size--\n        return frontNode.value\n    }\n\n    fun peek(): T = front?.value ?: throw NoSuchElementException(\"Queue is empty\")\n    fun isEmpty(): Boolean = front == null\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 8-18",
            "explanation": "enqueue appends to the rear pointer in O(1) time without traversing."
          },
          {
            "step": 2,
            "lineRange": "Lines 21-27",
            "explanation": "dequeue removes from front pointer in O(1) time and clears rear when empty."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Queues enforce First-In, First-Out (FIFO) semantics: earliest arrivals are served first.",
      "enqueue(), dequeue(), and peek() all execute in guaranteed O(1) constant time.",
      "A linked list with front and rear pointers delivers true O(1) queue operations.",
      "Essential for Breadth-First Search (BFS), message brokers, and OS process scheduling."
    ],
    "practiceQuestions": [
      {
        "id": "pq_que_smp_1",
        "question": "Which end of a FIFO queue receives newly inserted elements?",
        "options": [
          "The rear (tail)",
          "The front (head)",
          "The middle",
          "The index with lowest priority"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Under FIFO rules, new elements are enqueued at the rear (tail), while removals (dequeue) occur at the front (head)."
      },
      {
        "id": "pq_que_smp_2",
        "question": "Which graph traversal algorithm fundamentally relies on a FIFO queue?",
        "options": [
          "Breadth-First Search (BFS)",
          "Depth-First Search (DFS)",
          "Dijkstra's Algorithm",
          "Kruskal's Algorithm"
        ],
        "correctAnswerIndex": 0,
        "explanation": "BFS explores vertices level-by-level in concentric rings, requiring a FIFO queue to process immediate neighbors before advancing deeper."
      }
    ]
  },
  "queue_circular": {
    "lessonId": "queue_circular_l1",
    "subtopicId": "queue_circular",
    "title": "Core Theory & Invariants – Circular Queue Implementation",
    "subtitle": "Ring buffers and modulo arithmetic eliminating memory drift in fixed arrays",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(1) all operations",
    "spaceComplexity": "O(N) fixed capacity",
    "learningObjectives": [
      "Understand why naive linear array queues suffer from 'False Queue Full' memory drift.",
      "Apply modulo arithmetic: index = (index + 1) % capacity to wrap pointers around.",
      "Distinguish between Queue Empty (size == 0) and Queue Full (size == capacity).",
      "Learn ring buffer applications in audio streaming and Linux kernel device drivers."
    ],
    "sections": [
      {
        "id": "circular_queue_intro",
        "type": "INTRODUCTION",
        "title": "The Memory Drift Problem in Linear Arrays",
        "body": "Suppose we implement a queue using a fixed array of size 5:\n1. Enqueue 5 items: rear reaches index 4. The array is full.\n2. Dequeue 3 items: front advances to index 3. Slots 0, 1, and 2 are now vacant!\n3. Try to enqueue another item: rear is at index 4, so a naive check reports 'Queue Full' even though more than half the array is empty!\n\nThis phenomenon is called Memory Drift or False Queue Full. Shifting elements left takes O(N) time, defeating the O(1) queue promise.",
        "bulletPoints": [
          "Solution: Connect the end of the array back to the beginning using modulo arithmetic!"
        ]
      },
      {
        "id": "ring_buffer_math",
        "type": "CONCEPT_EXPLANATION",
        "title": "Modulo Pointer Wrapping",
        "body": "A Circular Queue (Ring Buffer) treats the array as a closed circle:\n\n- Next Rear: `rear = (rear + 1) % capacity`\n- Next Front: `front = (front + 1) % capacity`\n\nWhen rear reaches the last index (capacity - 1), (capacity - 1 + 1) % capacity = 0, wrapping smoothly back to index 0!\nWe maintain a `count` variable to distinguish whether front == rear represents completely empty or completely full.",
        "bulletPoints": [
          "Time: O(1) guaranteed for both enqueue and dequeue.",
          "Zero Shifting: Elements are never moved in memory."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Circular Queue (Ring Buffer) in Kotlin",
        "language": "KOTLIN",
        "code": "class CircularQueue(val capacity: Int) {\n    private val data = IntArray(capacity)\n    private var front = 0\n    private var rear = 0\n    var size = 0\n        private set\n\n    fun enqueue(value: Int): Boolean {\n        if (isFull()) return false // Queue overflow\n        data[rear] = value\n        rear = (rear + 1) % capacity // Wrap around!\n        size++\n        return true\n    }\n\n    fun dequeue(): Int {\n        if (isEmpty()) throw NoSuchElementException(\"Queue Underflow\")\n        val value = data[front]\n        front = (front + 1) % capacity // Wrap around!\n        size--\n        return value\n    }\n\n    fun peek(): Int = if (isEmpty()) -1 else data[front]\n    fun isEmpty(): Boolean = size == 0\n    fun isFull(): Boolean = size == capacity\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 8-14",
            "explanation": "enqueue writes to rear and advances pointer with (rear + 1) % capacity."
          },
          {
            "step": 2,
            "lineRange": "Lines 16-22",
            "explanation": "dequeue captures front and advances pointer with (front + 1) % capacity."
          },
          {
            "step": 3,
            "lineRange": "Lines 25-26",
            "explanation": "count variable unambiguously resolves empty vs full state."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Circular queues wrap array pointers using modulo arithmetic: (i + 1) % capacity.",
      "Eliminates false queue full and avoids expensive O(N) array memory shifts.",
      "Both enqueue and dequeue operate in guaranteed O(1) constant time.",
      "Widely used as ring buffers in OS audio streaming, video rendering, and network sockets."
    ],
    "practiceQuestions": [
      {
        "id": "pq_que_cir_1",
        "question": "If capacity is 5 and rear is at index 4, what is the next rear index in a Circular Queue?",
        "options": [
          "0",
          "5",
          "1",
          "4"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Applying the wrapping formula: (4 + 1) % 5 = 5 % 5 = 0, so rear wraps back to the beginning of the array."
      },
      {
        "id": "pq_que_cir_2",
        "question": "Why is a Circular Queue preferred over shifting elements in a standard array queue?",
        "options": [
          "Circular queues achieve O(1) dequeue time, while shifting array elements left takes O(N) time",
          "Circular queues use half as much memory",
          "Circular queues automatically sort elements",
          "Circular queues can only hold prime numbers"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Advancing the front pointer with modulo takes 1 operation (O(1)), whereas shifting all remaining elements left takes N operations (O(N))."
      }
    ]
  },
  "queue_priority": {
    "lessonId": "queue_priority_l1",
    "subtopicId": "queue_priority",
    "title": "Core Theory & Invariants – Priority Queue & Heap Basics",
    "subtitle": "Serving elements by highest priority rather than arrival sequence",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(log N) insert/extract, O(1) peek",
    "spaceComplexity": "O(N)",
    "learningObjectives": [
      "Understand the Priority Queue invariant: highest (or lowest) priority is served first.",
      "Compare implementation backings: Unsorted Array vs Sorted Array vs Binary Heap.",
      "Learn why Binary Heaps achieve optimal O(log N) insert and O(log N) extract-min.",
      "Identify foundational algorithms powered by Priority Queues (Dijkstra, Prim's, Huffman)."
    ],
    "sections": [
      {
        "id": "pq_intro",
        "type": "INTRODUCTION",
        "title": "What Is a Priority Queue?",
        "body": "In a standard queue, elements are served strictly in order of arrival (FIFO). In a Priority Queue, every element has an associated priority value, and elements with higher priority are served BEFORE elements with lower priority.\n\nImagine a hospital Emergency Room: patients are not treated in arrival sequence; a patient with a critical injury is treated ahead of someone with a mild headache.",
        "bulletPoints": [
          "Min-Priority Queue: Smallest value has highest priority (served first).",
          "Max-Priority Queue: Largest value has highest priority (served first)."
        ]
      },
      {
        "id": "pq_heap_tradeoffs",
        "type": "CONCEPT_EXPLANATION",
        "title": "Why Binary Heaps Are the Optimal Backing",
        "body": "Evaluating data structure backings for Priority Queues:\n\n- Unsorted Array: Insert = O(1), Extract-Min = O(N) (must scan whole array).\n- Sorted Array: Insert = O(N) (must shift items), Extract-Min = O(1).\n- Binary Heap (Optimal): Insert = O(log N), Extract-Min = O(log N), Peek-Min = O(1)!\n\nA Binary Heap balances the cost of insertion and extraction symmetrically, providing the ideal structure for heavy traffic.",
        "bulletPoints": [
          "Dijkstra's Shortest Path: Always extracts the unvisited vertex with smallest tentative distance.",
          "Huffman Coding: Merges two smallest frequency trees repeatedly to generate optimal prefix codes."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Using PriorityQueue in Kotlin / Android",
        "language": "KOTLIN",
        "code": "import java.util.PriorityQueue\n\ndata class Patient(val name: String, val severity: Int) : Comparable<Patient> {\n    // Higher severity number = higher priority (comes first)\n    override fun compareTo(other: Patient): Int = other.severity.compareTo(this.severity)\n}\n\nfun emergencyRoomSimulation() {\n    val pq = PriorityQueue<Patient>()\n    \n    // Enqueue patients with different priorities in O(log N)\n    pq.offer(Patient(\"John (Mild Cough)\", severity = 2))\n    pq.offer(Patient(\"Sarah (Severe Trauma)\", severity = 10))\n    pq.offer(Patient(\"Mike (Broken Arm)\", severity = 6))\n    \n    // Always extracts highest priority patient in O(log N)\n    while (pq.isNotEmpty()) {\n        val nextPatient = pq.poll()\n        println(\"Treating: ${'$'}{nextPatient.name}\")\n    }\n    // Output: Sarah (10), Mike (6), John (2)\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 3-6",
            "explanation": "Define Patient with custom Comparable interface prioritizing higher severity."
          },
          {
            "step": 2,
            "lineRange": "Lines 12-14",
            "explanation": "offer() inserts elements into the underlying binary heap in O(log N) time."
          },
          {
            "step": 3,
            "lineRange": "Lines 17-20",
            "explanation": "poll() extracts the highest priority element in O(log N) time."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Priority queues serve elements by relative priority ranking rather than insertion order.",
      "Binary heaps implement priority queues with O(log N) insert and extract, and O(1) peek.",
      "Essential for Dijkstra's shortest path, Prim's minimum spanning tree, and A* pathfinding.",
      "Java/Kotlin's standard `java.util.PriorityQueue` is backed by a min-heap array."
    ],
    "practiceQuestions": [
      {
        "id": "pq_que_pri_1",
        "question": "What is the time complexity of extracting the minimum element from a Min-Heap backed Priority Queue with N elements?",
        "options": [
          "O(log N)",
          "O(1)",
          "O(N)",
          "O(N log N)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Extracting the root takes O(1), but restoring the heap property (sifting down the replaced root) takes time proportional to tree height: O(log N)."
      },
      {
        "id": "pq_que_pri_2",
        "question": "Why is a Binary Heap preferred over a Sorted Array for implementing a Priority Queue?",
        "options": [
          "Inserting into a sorted array takes O(N) time due to element shifting, whereas a heap inserts in O(log N)",
          "A sorted array cannot store negative priorities",
          "Binary heaps require no memory",
          "A sorted array takes O(N^2) to find the minimum"
        ],
        "correctAnswerIndex": 0,
        "explanation": "In a sorted array, inserting a new element requires shifting existing elements, costing O(N). A binary heap sifts up along the tree height, costing only O(log N)."
      }
    ]
  },
  "queue_deque": {
    "lessonId": "queue_deque_l1",
    "subtopicId": "queue_deque",
    "title": "Core Theory & Invariants – Double-Ended Queue (Deque)",
    "subtitle": "Symmetric double-ended operations and the Monotonic Deque sliding window maximum",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(1) all end operations",
    "spaceComplexity": "O(N)",
    "learningObjectives": [
      "Understand the Double-Ended Queue (Deque) interface: insert and delete at BOTH ends in O(1).",
      "Learn how Deque unifies both Stack and Queue capabilities in a single structure.",
      "Master the Monotonic Deque technique for Sliding Window Maximum in O(N) time.",
      "Observe work-stealing thread pools (e.g., Java ForkJoinPool)."
    ],
    "sections": [
      {
        "id": "deque_intro",
        "type": "INTRODUCTION",
        "title": "What Is a Deque?",
        "body": "A Deque (pronounced 'deck', short for Double-Ended Queue) is a generalized sequential container that permits insertion and removal at BOTH the front and the back in O(1) constant time.\n\nBecause it supports operations at both ends, a Deque can seamlessly act as either a LIFO Stack or a FIFO Queue, making it the most versatile linear collection in software engineering.",
        "bulletPoints": [
          "addFirst(x) / removeFirst(): O(1) front operations.",
          "addLast(x) / removeLast(): O(1) back operations.",
          "peekFirst() / peekLast(): O(1) inspection."
        ]
      },
      {
        "id": "sliding_window_max_logic",
        "type": "CONCEPT_EXPLANATION",
        "title": "The Monotonic Deque Pattern",
        "body": "Problem: Given an array and window size K, find the maximum element in every sliding window. A naive scan takes O(N * K).\n\nA Monotonic Decreasing Deque stores indices of candidates in descending order:\n1. Before inserting index i, remove all indices from the back of the deque whose values are <= arr[i] (they can never be the maximum again!).\n2. Insert index i at the back.\n3. Remove indices from the front that have fallen out of the current window (index <= i - K).\n4. The front of the deque is ALWAYS the maximum of the current window!\n\nEvery index is added once and removed at most once: strictly O(N) total runtime!",
        "bulletPoints": [
          "Reduces Sliding Window Maximum from O(N * K) to O(N)."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Sliding Window Maximum Using Monotonic Deque",
        "language": "KOTLIN",
        "code": "fun maxSlidingWindow(nums: IntArray, k: Int): IntArray {\n    if (nums.isEmpty() || k <= 0) return intArrayOf()\n    val result = IntArray(nums.size - k + 1)\n    val deque = ArrayDeque<Int>() // Stores indices\n    \n    for (i in nums.indices) {\n        // 1. Remove indices out of current window [i - k + 1 .. i]\n        if (deque.isNotEmpty() && deque.first() <= i - k) {\n            deque.removeFirst()\n        }\n        \n        // 2. Remove smaller elements from back (monotonic decreasing)\n        while (deque.isNotEmpty() && nums[deque.last()] <= nums[i]) {\n            deque.removeLast()\n        }\n        \n        deque.addLast(i)\n        \n        // 3. Deque front is always the window maximum\n        if (i >= k - 1) {\n            result[i - k + 1] = nums[deque.first()]\n        }\n    }\n    return result\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 8-10",
            "explanation": "Evict expired window indices from front in O(1)."
          },
          {
            "step": 2,
            "lineRange": "Lines 13-15",
            "explanation": "Evict smaller candidates from back to maintain strictly decreasing values."
          },
          {
            "step": 3,
            "lineRange": "Lines 20-22",
            "explanation": "Front of deque contains index of current maximum element."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "A Deque supports O(1) insertion, deletion, and inspection at both front and back.",
      "Unifies both Stack (LIFO) and Queue (FIFO) semantics in a single structure.",
      "Monotonic deques solve the sliding window maximum problem in optimal O(N) linear time.",
      "Underpins work-stealing task schedulers in multi-threaded CPU runtimes."
    ],
    "practiceQuestions": [
      {
        "id": "pq_que_deq_1",
        "question": "What is the time complexity of the Monotonic Deque algorithm for finding the Maximum in all sliding windows of size K?",
        "options": [
          "O(N) Linear Time",
          "O(N * K)",
          "O(N log K)",
          "O(K^2)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Even though elements are popped inside a while loop, each index is pushed onto the deque once and popped at most once across the entire array, bounding total operations to 2N = O(N)."
      },
      {
        "id": "pq_que_deq_2",
        "question": "Which operations can a Deque perform in strictly O(1) constant time?",
        "options": [
          "Insert and remove at both the front and the back",
          "Search for an arbitrary unsorted value",
          "Sort all elements automatically",
          "Binary search on unsorted inputs"
        ],
        "correctAnswerIndex": 0,
        "explanation": "By architectural definition, a Double-Ended Queue executes addFirst, addLast, removeFirst, and removeLast all in O(1) time."
      }
    ]
  },
  "rec_intro": {
    "lessonId": "rec_intro_l1",
    "subtopicId": "rec_intro",
    "title": "Core Theory & Invariants – Introduction to Recursion & Call Stack",
    "subtitle": "Self-referential function execution, base cases, and call stack frame allocation",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N) call stack",
    "learningObjectives": [
      "Understand the two mandatory components of recursion: Base Case and Recursive Step.",
      "Trace how the CPU Call Stack manages function activation frames.",
      "Recognize how missing or unreachable base cases cause java.lang.StackOverflowError.",
      "Relate recursion directly to mathematical induction."
    ],
    "sections": [
      {
        "id": "rec_intro_concept",
        "type": "INTRODUCTION",
        "title": "What Is Recursion?",
        "body": "Recursion is a computational problem-solving technique where a function solves a problem by calling itself with a smaller, simpler sub-instance of the same problem.\n\nA valid recursive function must always have two components:\n1. Base Case: The simplest stopping condition that returns an answer directly without making any further recursive calls.\n2. Recursive Step: The rule that reduces the problem towards the base case and invokes the function again.",
        "bulletPoints": [
          "Progress Towards Base Case: Every call must strictly reduce input magnitude (e.g., n - 1 or n / 2).",
          "Stack Memory: Each pending recursive call consumes an activation frame on the CPU Call Stack."
        ]
      },
      {
        "id": "call_stack_frames",
        "type": "CONCEPT_EXPLANATION",
        "title": "How the CPU Executes Recursive Calls",
        "body": "When function `countdown(3)` is executed:\n1. Frame for `countdown(3)` is pushed onto the Call Stack. It calls `countdown(2)`.\n2. Frame for `countdown(2)` is pushed above it. It calls `countdown(1)`.\n3. Frame for `countdown(1)` is pushed above it. It reaches base case 0.\n4. Base case returns; frames pop off the Call Stack in reverse LIFO order back down to `countdown(3)`.\n\nIf the base case is missing, frames accumulate indefinitely until RAM is exhausted, throwing `StackOverflowError`.",
        "bulletPoints": [
          "Space Complexity: Proportional to maximum recursion depth."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Basic Recursive Countdown in Kotlin",
        "language": "KOTLIN",
        "code": "fun countdown(n: Int) {\n    // 1. Base Case: stop when n reaches 0\n    if (n <= 0) {\n        println(\"Blastoff!\")\n        return\n    }\n    \n    // Work done before recursive call (winding)\n    print(\"${'$'}n \")\n    \n    // 2. Recursive Step: call countdown with n - 1\n    countdown(n - 1)\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 3-6",
            "explanation": "Base case halts recursion when n <= 0, preventing infinite loops."
          },
          {
            "step": 2,
            "lineRange": "Line 9",
            "explanation": "Print current n before pushing the next frame onto the stack."
          },
          {
            "step": 3,
            "lineRange": "Line 12",
            "explanation": "Recursive step advances closer to base case by decrementing n."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Recursion requires a base case to terminate and a recursive step moving towards that base case.",
      "Every recursive call pushes an activation record onto the CPU Call Stack.",
      "Maximum call stack depth determines the algorithm's auxiliary space complexity.",
      "Missing base cases or un-reduced parameters cause StackOverflowError."
    ],
    "practiceQuestions": [
      {
        "id": "pq_rec_int_1",
        "question": "What causes a 'StackOverflowError' in a recursive function?",
        "options": [
          "A missing or unreachable base case causes infinite recursive calls until call stack memory is exhausted",
          "The CPU runs out of disk storage",
          "An array index is negative",
          "The function returns a floating point number"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Every recursive call consumes a call stack frame. Without a valid base case to halt recursion, calls continue endlessly until the JVM stack memory boundary is breached."
      },
      {
        "id": "pq_rec_int_2",
        "question": "What are the two mandatory components that every valid recursive function must possess?",
        "options": [
          "At least one Base Case and a Recursive Step that moves toward the Base Case",
          "A for-loop and a while-loop",
          "A try-catch block and a synchronized lock",
          "An array and a hash table"
        ],
        "correctAnswerIndex": 0,
        "explanation": "A recursive function must have a terminating base case to stop recursion, and a recursive step that shrinks the problem size toward that base case."
      }
    ]
  },
  "rec_factorial": {
    "lessonId": "rec_factorial_l1",
    "subtopicId": "rec_factorial",
    "title": "Core Theory & Invariants – Factorial & Base Case Principle",
    "subtitle": "Mathematical recurrence relations and Tail Call Optimization (TCO)",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N) standard, O(1) tail-recursive",
    "learningObjectives": [
      "Model the Factorial recurrence relation: n! = n * (n - 1)! with base case 0! = 1.",
      "Trace call stack winding (accumulation) and unwinding (multiplication return).",
      "Understand Tail Recursion and how Kotlin's 'tailrec' keyword optimizes stack space to O(1).",
      "Handle numerical overflow with large integers."
    ],
    "sections": [
      {
        "id": "factorial_math",
        "type": "INTRODUCTION",
        "title": "The Mathematical Recurrence",
        "body": "The factorial of a non-negative integer n (written n!) is the product of all positive integers less than or equal to n:\n- Recurrence: `n! = n * (n - 1)!` for n > 0\n- Base Case: `0! = 1` and `1! = 1`\n\nNotice that calculating 5! requires 4!, which requires 3!, which requires 2!, which requires 1!. The problem naturally mirrors recursive stack execution.",
        "bulletPoints": [
          "Time: O(N) multiplications.",
          "Space: O(N) call stack frames in naive recursion."
        ]
      },
      {
        "id": "tail_call_optimization",
        "type": "CONCEPT_EXPLANATION",
        "title": "Tail Recursion & Kotlin 'tailrec'",
        "body": "In naive recursion, `return n * factorial(n - 1)` cannot clear its stack frame because it must wait for `factorial(n - 1)` to return before it can multiply by n.\n\nIn Tail Recursion, the recursive call is the ABSOLUTE LAST operation in the function. We pass an accumulator variable holding the running product:\n`factorialTail(n - 1, n * acc)`\n\nKotlin's `tailrec` keyword compiles this directly into a high-performance while-loop with ZERO call stack overhead (O(1) space)!",
        "bulletPoints": [
          "Naive Space: O(N) stack frames.",
          "tailrec Space: O(1) constant stack space."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Naive vs. Tail-Recursive Factorial in Kotlin",
        "language": "KOTLIN",
        "code": "// 1. Naive Recursion: O(N) time, O(N) stack space\nfun factorial(n: Long): Long {\n    if (n <= 1) return 1 // Base Case\n    return n * factorial(n - 1) // Must wait for return to multiply!\n}\n\n// 2. Tail Recursion with 'tailrec': Compiled to O(1) space while-loop!\ntailrec fun factorialTail(n: Long, accumulator: Long = 1): Long {\n    if (n <= 1) return accumulator // Base Case\n    // Tail call: recursive call is the final action, passing running product\n    return factorialTail(n - 1, n * accumulator)\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 2-5",
            "explanation": "Naive recursion leaves unresolved multiplication on call stack for every level."
          },
          {
            "step": 2,
            "lineRange": "Lines 8-12",
            "explanation": "tailrec version carries running total in accumulator, allowing compiler to reuse a single stack frame."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Factorial is defined by recurrence n! = n * (n - 1)! with base case 0! = 1.",
      "Naive recursion consumes O(N) call stack frames.",
      "Tail recursion places the recursive invocation as the final action with an accumulator parameter.",
      "Kotlin's 'tailrec' keyword eliminates stack frames, optimizing recursion into O(1) space loops."
    ],
    "practiceQuestions": [
      {
        "id": "pq_rec_fac_1",
        "question": "Why can Kotlin's compiler optimize a function marked with 'tailrec' into an O(1) space loop?",
        "options": [
          "Because the recursive call is the final expression, meaning no local variables or calculations need to be remembered in a stack frame",
          "Because tailrec functions run on a background thread",
          "Because factorials can only be computed with loops",
          "Because it forces variables to be stored in cache"
        ],
        "correctAnswerIndex": 0,
        "explanation": "When the recursive call is the absolute final action (tail call), the current stack frame has no remaining work to perform after the call returns, allowing the compiler to overwrite the existing frame repeatedly like a loop."
      },
      {
        "id": "pq_rec_fac_2",
        "question": "What is the base case for the factorial function?",
        "options": [
          "n <= 1 returns 1",
          "n == 0 returns 0",
          "n == 2 returns 4",
          "n < 0 returns -1"
        ],
        "correctAnswerIndex": 0,
        "explanation": "By mathematical convention and definition, 0! = 1 and 1! = 1; when n reaches 1 or 0, the function halts recursion and returns 1."
      }
    ]
  },
  "rec_fibonacci": {
    "lessonId": "rec_fibonacci_l1",
    "subtopicId": "rec_fibonacci",
    "title": "Core Theory & Invariants – Fibonacci & Recursion Trees",
    "subtitle": "Overlapping subproblems, exponential tree branching, and memoization",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(2^N) naive, O(N) memoized",
    "spaceComplexity": "O(N)",
    "learningObjectives": [
      "Understand the Fibonacci recurrence: F(n) = F(n-1) + F(n-2) with base cases F(0)=0, F(1)=1.",
      "Visualize and analyze the binary recursion tree of height N.",
      "Prove why naive recursive Fibonacci has exponential O(2^N) time complexity.",
      "Recognize Overlapping Subproblems and how memoization collapses runtime to O(N)."
    ],
    "sections": [
      {
        "id": "fib_intro",
        "type": "INTRODUCTION",
        "title": "The Fibonacci Sequence",
        "body": "The Fibonacci sequence begins: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34...\nEach term is the sum of the preceding two terms:\n- Recurrence: `F(n) = F(n - 1) + F(n - 2)`\n- Base Cases: `F(0) = 0`, `F(1) = 1`\n\nWhile mathematically simple, a naive recursive implementation is notoriously inefficient.",
        "bulletPoints": [
          "Branching Factor: Each call spawns 2 additional recursive calls.",
          "Tree Height: N levels."
        ]
      },
      {
        "id": "fib_recursion_tree",
        "type": "PERFORMANCE_IMPACT",
        "title": "The Exponential Explosion of Overlapping Subproblems",
        "body": "Drawing the recursion tree for `fib(5)` reveals massive redundant computation:\n- `fib(3)` is computed independently 2 separate times.\n- `fib(2)` is computed independently 3 separate times.\n- `fib(1)` is computed independently 5 separate times!\n\nAs N grows, total calls equal roughly 2^N (specifically O(1.618^N), the Golden Ratio). Calculating `fib(50)` naively requires over 1 quadrillion operations and freezes your device!\n\nMemoization (storing computed results in an array or map) computes each state once, reducing runtime to O(N) linear time.",
        "bulletPoints": [
          "Naive Time: O(2^N) exponential.",
          "Memoized Time: O(N) linear.",
          "Auxiliary Space: O(N) recursion stack."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Naive Exponential vs. Memoized Linear Fibonacci",
        "language": "KOTLIN",
        "code": "// 1. Naive Recursion: O(2^N) exponential time! (DO NOT RUN FOR N > 40)\nfun fibNaive(n: Int): Long {\n    if (n <= 0) return 0\n    if (n == 1) return 1\n    return fibNaive(n - 1) + fibNaive(n - 2) // Dual branching\n}\n\n// 2. Memoized Recursion (Top-Down DP): O(N) linear time!\nfun fibMemoized(n: Int, memo: LongArray = LongArray(n + 1) { -1 }): Long {\n    if (n <= 0) return 0\n    if (n == 1) return 1\n    if (memo[n] != -1L) return memo[n] // Return cached answer in O(1)!\n    \n    memo[n] = fibMemoized(n - 1, memo) + fibMemoized(n - 2, memo)\n    return memo[n]\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 2-6",
            "explanation": "fibNaive branches into 2 calls per step, forming an exponential binary tree."
          },
          {
            "step": 2,
            "lineRange": "Lines 9-16",
            "explanation": "fibMemoized caches every sub-problem result in memo array, guaranteeing each state is solved exactly once."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Naive recursive Fibonacci has exponential O(2^N) time complexity due to redundant tree branching.",
      "Overlapping subproblems mean identical states (like fib(3)) are recomputed repeatedly.",
      "Memoization caches sub-problem solutions, collapsing exponential O(2^N) time into linear O(N) time.",
      "Serves as the textbook introduction to Dynamic Programming."
    ],
    "practiceQuestions": [
      {
        "id": "pq_rec_fib_1",
        "question": "Why does naive recursive Fibonacci run in exponential O(2^N) time?",
        "options": [
          "Each function call branches into two recursive calls, creating a binary tree of calls of height N with redundant computations",
          "Because Fibonacci numbers grow larger than 64-bit integers",
          "Because calculating additions takes exponential time in ALUs",
          "Because the base cases return negative numbers"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Every non-base call spawns 2 child calls: fib(n-1) and fib(n-2). This creates a binary recursion tree of height N containing approximately 2^N total nodes, most of which solve identical subproblems."
      },
      {
        "id": "pq_rec_fib_2",
        "question": "What is the primary benefit of adding Memoization to a recursive algorithm with overlapping subproblems?",
        "options": [
          "It stores previously computed answers so each sub-problem is solved only once in O(1) retrieval time",
          "It eliminates the need for base cases",
          "It reverses the Fibonacci sequence",
          "It reduces space complexity to O(0)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Memoization caches the return value for each input state. If the state is encountered again, it is returned in O(1) from the lookup table instead of re-evaluating the entire recursive subtree."
      }
    ]
  },
  "rec_binary_search": {
    "lessonId": "rec_binary_search_l1",
    "subtopicId": "rec_binary_search",
    "title": "Core Theory & Invariants – Recursive Binary Search",
    "subtitle": "Divide-and-conquer recurrence relations and halving search space",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(log N)",
    "spaceComplexity": "O(log N) call stack",
    "learningObjectives": [
      "Formulate the divide-and-conquer recurrence relation: T(N) = T(N/2) + O(1).",
      "Identify termination base cases: target found (arr[mid] == target) and search space exhausted (low > high).",
      "Compare recursive binary search against iterative binary search.",
      "Analyze call stack memory overhead: log2(N) activation frames."
    ],
    "sections": [
      {
        "id": "rec_bs_recurrence",
        "type": "INTRODUCTION",
        "title": "The Recurrence Relation",
        "body": "Recursive Binary Search expresses the search process as a mathematical recurrence:\n- Recurrence: `T(N) = T(N / 2) + O(1)`\n  (Halve the search space, plus 1 comparison).\n- By Case 2 of the Master Theorem: `T(N) = O(log N)`.\n\nAt each step, we compute `mid`. If target != arr[mid], we make exactly ONE recursive call on either the left half or right half.",
        "bulletPoints": [
          "Single Branch: Unlike Fibonacci, binary search only branches into ONE subproblem per step.",
          "Recursion Depth: At most log2(N) levels."
        ]
      },
      {
        "id": "rec_vs_iter_bs",
        "type": "PERFORMANCE_IMPACT",
        "title": "Recursive vs. Iterative Trade-Offs",
        "body": "While both implementations share identical O(log N) time complexity:\n\n- Iterative Binary Search: Uses a while loop -> O(1) auxiliary space.\n- Recursive Binary Search: Uses function calls -> O(log N) stack frames on the Call Stack.\n\nIn memory-constrained production systems, the iterative approach is preferred because it avoids stack frame overhead entirely.",
        "bulletPoints": [
          "Time: O(log N) both.",
          "Space: Iterative = O(1), Recursive = O(log N)."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Recursive Binary Search in Kotlin",
        "language": "KOTLIN",
        "code": "fun binarySearchRecursive(\n    arr: IntArray,\n    target: Int,\n    low: Int = 0,\n    high: Int = arr.size - 1\n): Int {\n    // Base Case 1: Search space exhausted (not found)\n    if (low > high) return -1\n    \n    val mid = low + (high - low) / 2\n    \n    return when {\n        // Base Case 2: Target found!\n        arr[mid] == target -> mid\n        // Search left half\n        arr[mid] > target -> binarySearchRecursive(arr, target, low, mid - 1)\n        // Search right half\n        else -> binarySearchRecursive(arr, target, mid + 1, high)\n    }\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Line 8",
            "explanation": "Base Case 1 halts recursion when boundaries cross (low > high), indicating target absence."
          },
          {
            "step": 2,
            "lineRange": "Lines 14",
            "explanation": "Base Case 2 returns index immediately when target is matched at mid."
          },
          {
            "step": 3,
            "lineRange": "Lines 16-18",
            "explanation": "Single tail-recursive call into the valid half."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Recursive binary search adheres to recurrence T(N) = T(N/2) + O(1) = O(log N) time.",
      "Base cases: target found at mid, or boundaries crossed (low > high).",
      "Consumes O(log N) stack space for recursion frames, whereas iterative search uses O(1) space.",
      "Exemplifies single-branch divide-and-conquer."
    ],
    "practiceQuestions": [
      {
        "id": "pq_rec_bs_1",
        "question": "What is the maximum recursion depth for Recursive Binary Search on an array of 1,000,000 elements?",
        "options": [
          "Approximately 20 stack frames",
          "1,000,000 stack frames",
          "500,000 stack frames",
          "2 stack frames"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Because the array is cut in half at each level, the maximum call stack depth is log2(1,000,000) ≈ 20 activation frames."
      },
      {
        "id": "pq_rec_bs_2",
        "question": "What is the primary architectural difference between iterative and recursive binary search?",
        "options": [
          "Iterative uses O(1) space, while recursive uses O(log N) stack frames on the Call Stack",
          "Iterative is O(N) while recursive is O(log N)",
          "Recursive binary search can search unsorted arrays",
          "Iterative binary search requires double the comparisons"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Both have identical O(log N) time complexity, but recursive binary search allocates an execution stack frame for each halving step (O(log N) space), whereas a while loop uses O(1) auxiliary space."
      }
    ]
  },
  "rec_tower_of_hanoi": {
    "lessonId": "rec_tower_of_hanoi_l1",
    "subtopicId": "rec_tower_of_hanoi",
    "title": "Core Theory & Invariants – Tower of Hanoi Problem",
    "subtitle": "Classic mathematical puzzle demonstrating exponential divide-and-conquer decomposition",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(2^N)",
    "spaceComplexity": "O(N) call stack",
    "learningObjectives": [
      "Understand the Tower of Hanoi rules and invariants: only 1 disc moved at a time, larger discs never on smaller discs.",
      "Decompose problem into 3 steps: Move N-1 to auxiliary, move largest disc, move N-1 to destination.",
      "Derive the exact move count recurrence: T(N) = 2T(N-1) + 1 = 2^N - 1.",
      "Appreciate how pure recursive abstractions solve complex combinatorial puzzles."
    ],
    "sections": [
      {
        "id": "hanoi_rules",
        "type": "INTRODUCTION",
        "title": "The Legend & The Rules",
        "body": "According to legend, monks in a temple are moving 64 golden discs across 3 diamond pegs according to sacred rules:\n1. Only one disc can be moved at a time.\n2. Each move takes the upper disc from one stack and places it on top of another peg.\n3. No larger disc may ever be placed on top of a smaller disc.\n\nWhen all 64 discs are transferred to the destination peg, the puzzle is complete.",
        "bulletPoints": [
          "Pegs: Source, Auxiliary (helper), Destination.",
          "Base Case: N = 1 (simply move disc directly from Source to Destination)."
        ]
      },
      {
        "id": "hanoi_decomposition",
        "type": "CONCEPT_EXPLANATION",
        "title": "The 3-Step Recursive Decomposition",
        "body": "To transfer N discs from Source to Destination using Auxiliary:\n\n1. Move top N - 1 discs from Source to Auxiliary (using Destination as temporary helper).\n2. Move the remaining single largest disc (disc N) directly from Source to Destination.\n3. Move the N - 1 discs from Auxiliary to Destination (using Source as temporary helper).\n\nNotice that steps 1 and 3 are the exact same Tower of Hanoi problem with N - 1 discs! Recursion solves this puzzle in just 4 lines of code.",
        "bulletPoints": [
          "Recurrence: T(N) = 2T(N - 1) + 1",
          "Exact Moves: 2^N - 1 moves.",
          "For N = 64 discs: 2^64 - 1 = 18.4 quintillion moves (over 584 billion years)!"
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Tower of Hanoi Solution in Kotlin",
        "language": "KOTLIN",
        "code": "fun solveHanoi(\n    n: Int,\n    source: Char = 'A',\n    auxiliary: Char = 'B',\n    destination: Char = 'C'\n) {\n    // Base Case: 1 disc moved directly\n    if (n == 1) {\n        println(\"Move disc 1 from ${'$'}source to ${'$'}destination\")\n        return\n    }\n    \n    // Step 1: Move n - 1 discs from Source to Auxiliary\n    solveHanoi(n - 1, source, destination, auxiliary)\n    \n    // Step 2: Move largest disc n from Source to Destination\n    println(\"Move disc ${'$'}n from ${'$'}source to ${'$'}destination\")\n    \n    // Step 3: Move n - 1 discs from Auxiliary to Destination\n    solveHanoi(n - 1, auxiliary, source, destination)\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 8-11",
            "explanation": "Base Case: with 1 disc, move directly from source to destination without auxiliary."
          },
          {
            "step": 2,
            "lineRange": "Line 14",
            "explanation": "Recursively transfer n - 1 smaller discs out of the way onto auxiliary peg."
          },
          {
            "step": 3,
            "lineRange": "Line 17",
            "explanation": "Transfer single largest bottom disc directly onto destination peg."
          },
          {
            "step": 4,
            "lineRange": "Line 20",
            "explanation": "Recursively transfer n - 1 discs from auxiliary onto destination peg."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Tower of Hanoi reduces moving N discs into two sub-problems of moving N-1 discs plus 1 move.",
      "Recurrence relation T(N) = 2T(N-1) + 1 yields exactly 2^N - 1 total moves.",
      "Time complexity is strictly exponential O(2^N); auxiliary space is O(N) call stack depth.",
      "Showcases the supreme power of recursive abstraction for combinatorial problems."
    ],
    "practiceQuestions": [
      {
        "id": "pq_rec_han_1",
        "question": "How many total disc moves are mathematically required to solve the Tower of Hanoi for N = 4 discs?",
        "options": [
          "15 moves (2^4 - 1)",
          "16 moves",
          "8 moves",
          "24 moves"
        ],
        "correctAnswerIndex": 0,
        "explanation": "The formula for Tower of Hanoi moves is 2^N - 1. For N = 4: 2^4 - 1 = 16 - 1 = 15 moves."
      },
      {
        "id": "pq_rec_han_2",
        "question": "What is the maximum call stack depth (auxiliary space complexity) for Tower of Hanoi with N discs?",
        "options": [
          "O(N) stack frames",
          "O(2^N) stack frames",
          "O(1) stack frames",
          "O(log N) stack frames"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Even though the algorithm executes 2^N - 1 steps over time, the maximum simultaneous depth of the call stack at any given moment is equal to N levels."
      }
    ]
  },
  "search_linear": {
    "lessonId": "search_linear_l1",
    "subtopicId": "search_linear",
    "title": "Core Theory & Invariants – Linear Search Algorithm",
    "subtitle": "Sequential element inspection for unsorted collections and sentinel optimizations",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "learningObjectives": [
      "Understand the mechanics of sequential search across unsorted datasets.",
      "Implement boundary-checked linear search with early-exit conditions.",
      "Learn the Sentinel Search optimization to eliminate loop boundary checks.",
      "Analyze time complexity across Best, Worst, and Average cases."
    ],
    "sections": [
      {
        "id": "lin_search_intro",
        "type": "INTRODUCTION",
        "title": "How Linear Search Works",
        "body": "Linear Search (or Sequential Search) starts at the beginning of a collection and checks every element one by one against the target value until a match is found or the end of the collection is reached.\n\nIt is the most straightforward search algorithm and requires no sorting or pre-processing.",
        "bulletPoints": [
          "Universal: Works on arrays, linked lists, files, streams, and unsorted inputs.",
          "Simple: Requires no extra memory or data preparation.",
          "Direct: Performs at most N comparisons."
        ]
      },
      {
        "id": "sentinel_optimization",
        "type": "CONCEPT_EXPLANATION",
        "title": "Sentinel Linear Search Optimization",
        "body": "In a standard linear search loop, two checks happen every iteration:\n1. Is index < array.size? (Boundary check)\n2. Is array[index] == target? (Equality check)\n\nIn Sentinel Search, we place the target value at the very end of the array (as a 'sentinel'). Now the loop can search without checking bounds! After the loop finishes, we check whether the index where it stopped was within the original array.",
        "bulletPoints": [
          "Halves the number of conditional branch evaluations per loop step."
        ]
      },
      {
        "id": "lin_search_analogy",
        "type": "REAL_WORLD_EXAMPLES",
        "title": "Finding an Exam in an Unsorted Pile",
        "body": "Imagine a professor looking for a student's paper in an unsorted stack of 100 exams. There is no shortcut: they pick up the top exam, check the name, set it aside, and continue one by one until finding it or reaching the bottom.",
        "bulletPoints": [
          "Best Case: The first paper checked matches the target student (1 operation).",
          "Worst Case: The paper is at the very bottom or not in the stack at all (100 operations)."
        ]
      },
      {
        "id": "lin_search_steps",
        "type": "ALGORITHM_STEPS",
        "title": "Step-by-Step Algorithm Execution",
        "body": "Linear Search follows a deterministic, sequential procedure across any collection:",
        "bulletPoints": [
          "Initialize current index pointer i = 0.",
          "Check if i < array.size. If false, terminate and return -1 (target not found).",
          "Compare array[i] with target value.",
          "If array[i] == target, return current index i immediately.",
          "If array[i] != target, increment i by 1 (i = i + 1).",
          "Repeat from Step 2 until a match is found or collection bounds are exhausted."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Standard & Sentinel Linear Search",
        "language": "KOTLIN",
        "code": "// Standard Linear Search: O(N) time, O(1) space\nfun linearSearch(arr: IntArray, target: Int): Int {\n    for (i in arr.indices) {\n        if (arr[i] == target) return i\n    }\n    return -1\n}\n\n// Sentinel Search: reduces branch checks per iteration\nfun sentinelSearch(arr: IntArray, target: Int): Int {\n    val n = arr.size\n    if (n == 0) return -1\n    val last = arr[n - 1]\n    if (last == target) return n - 1\n    \n    arr[n - 1] = target // Place sentinel at end\n    var i = 0\n    while (arr[i] != target) {\n        i++ // Only 1 comparison per iteration!\n    }\n    arr[n - 1] = last // Restore original element\n    return if (i < n - 1) i else -1\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 2-7",
            "explanation": "Standard search iterates over all indices, returning upon match."
          },
          {
            "step": 2,
            "lineRange": "Lines 10-23",
            "explanation": "Sentinel temporarily places target at last index to eliminate index < size checking inside while loop."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Linear search is universal and handles unsorted or streaming data.",
      "Time complexity: Best O(1), Worst O(N), Average O(N).",
      "Sentinel search reduces loop comparison overhead by guaranteeing a match will be found."
    ],
    "practiceQuestions": [
      {
        "id": "pq_srch_lin_1",
        "question": "What is the primary advantage of Sentinel Linear Search over standard Linear Search?",
        "options": [
          "It eliminates the array boundary check (i < N) inside the search loop",
          "It reduces the time complexity to O(log N)",
          "It sorts the array while searching",
          "It works on binary trees instead of arrays"
        ],
        "correctAnswerIndex": 0,
        "explanation": "By placing the target at the end, the loop is guaranteed to terminate on target match, eliminating the conditional boundary check from every single iteration."
      },
      {
        "id": "pq_srch_lin_2",
        "question": "When should Linear Search be chosen over Binary Search?",
        "options": [
          "When the array is unsorted and sorting it would take longer than the search itself",
          "When the array has more than 10,000,000 sorted elements",
          "When memory addresses are stored in hexadecimal",
          "When searching for floating point numbers"
        ],
        "correctAnswerIndex": 0,
        "explanation": "If data is unsorted and only searched once, sorting takes O(N log N) which is slower than a direct O(N) linear scan."
      }
    ]
  },
  "search_binary": {
    "lessonId": "search_binary_l1",
    "subtopicId": "search_binary",
    "title": "Core Theory & Invariants – Binary Search Algorithm",
    "subtitle": "Halving the search space in sorted collections and integer overflow avoidance",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(log N)",
    "spaceComplexity": "O(1)",
    "learningObjectives": [
      "Understand the fundamental prerequisite: elements must be sorted (monotonic order).",
      "Master the middle index calculation avoiding integer arithmetic overflow.",
      "Implement iterative and recursive binary search with exact loop invariants.",
      "Understand Lower Bound and Upper Bound variants for duplicate elements."
    ],
    "sections": [
      {
        "id": "bin_search_intro",
        "type": "INTRODUCTION",
        "title": "The Power of Halving",
        "body": "Binary Search is one of the most efficient search algorithms in computer science. At each step, it compares the target with the middle element of the sorted collection:\n\n- If target == mid, the search succeeds.\n- If target < mid, the target must reside in the left half; discard the right half.\n- If target > mid, the target must reside in the right half; discard the left half.\n\nEach comparison halves the remaining search space. For 1,000,000 items, at most 20 comparisons are needed (log2(1,000,000) ≈ 19.93)!",
        "bulletPoints": [
          "Monotonic Invariant: Elements must follow a monotonic ascending or descending order.",
          "Time: O(log N) worst and average case.",
          "Space: O(1) auxiliary space when implemented iteratively."
        ]
      },
      {
        "id": "overflow_prevention",
        "type": "CONCEPT_EXPLANATION",
        "title": "The Famous Integer Overflow Bug",
        "body": "For decades, many textbooks wrote the middle index calculation as:\nval mid = (low + high) / 2\n\nIn Java, C, and Kotlin, if low + high exceeds 2^31 - 1 (approx 2.14 billion), the addition overflows into a negative integer, causing an ArrayIndexOutOfBoundsException!\n\nThe mathematically identical, overflow-safe formula is:\nval mid = low + (high - low) / 2",
        "bulletPoints": [
          "Always use low + (high - low) / 2 in production code."
        ]
      },
      {
        "id": "bin_search_analogy",
        "type": "REAL_WORLD_EXAMPLES",
        "title": "Searching a Printed Dictionary",
        "body": "When searching for the word 'Prism' in a printed physical Oxford English Dictionary, nobody starts reading from page 1. You open roughly to the middle ('M'). Seeing 'P' comes after 'M', you discard all pages from A through M in a single movement, halving the book instantly.",
        "bulletPoints": [
          "Every page turn cuts the remaining book in half.",
          "Even in a 1,000-page dictionary, you reach the exact word in at most 10 page turns!"
        ]
      },
      {
        "id": "bin_search_steps",
        "type": "ALGORITHM_STEPS",
        "title": "Step-by-Step Algorithm Execution",
        "body": "Binary Search systematically narrows the valid candidate search interval [low..high]:",
        "bulletPoints": [
          "Verify that input collection is sorted in ascending monotonic order.",
          "Set boundary pointers: low = 0 and high = array.size - 1.",
          "While low <= high, compute overflow-safe midpoint: mid = low + (high - low) / 2.",
          "Compare array[mid] with target: if array[mid] == target, return index mid.",
          "If array[mid] < target, target is in right partition: set low = mid + 1.",
          "If array[mid] > target, target is in left partition: set high = mid - 1.",
          "If while loop terminates without match (low > high), return -1 (element not present)."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Overflow-Safe Iterative Binary Search",
        "language": "KOTLIN",
        "code": "fun binarySearch(arr: IntArray, target: Int): Int {\n    var low = 0\n    var high = arr.size - 1\n    \n    // Invariant: If target exists, it is within arr[low..high]\n    while (low <= high) {\n        val mid = low + (high - low) / 2 // Overflow-safe midpoint\n        \n        when {\n            arr[mid] == target -> return mid       // Found target!\n            arr[mid] < target -> low = mid + 1     // Search right half\n            else -> high = mid - 1                 // Search left half\n        }\n    }\n    return -1 // Target not found\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 2-3",
            "explanation": "Initialize low pointer at 0 and high pointer at arr.size - 1."
          },
          {
            "step": 2,
            "lineRange": "Line 7",
            "explanation": "Compute midpoint safely using low + (high - low) / 2."
          },
          {
            "step": 3,
            "lineRange": "Lines 9-13",
            "explanation": "Adjust low or high boundaries based on comparison with arr[mid]."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Binary search cuts the candidate search space in half with every comparison: O(log N).",
      "Mandatory requirement: data must be sorted.",
      "Always calculate mid as low + (high - low) / 2 to prevent 32-bit integer overflow.",
      "Iterative implementation guarantees O(1) auxiliary space."
    ],
    "practiceQuestions": [
      {
        "id": "pq_srch_bin_1",
        "question": "Why is 'low + (high - low) / 2' preferred over '(low + high) / 2'?",
        "options": [
          "It prevents integer overflow when low + high exceeds the maximum 32-bit integer limit",
          "It runs faster in CPU registers because subtraction requires less energy",
          "It produces floating point numbers automatically",
          "It allows searching unsorted arrays"
        ],
        "correctAnswerIndex": 0,
        "explanation": "If low and high are large (e.g., > 1 billion), adding them causes 32-bit signed integer overflow into negative values. Subtraction (high - low) never exceeds the integer range."
      },
      {
        "id": "pq_srch_bin_2",
        "question": "What is the maximum number of comparisons required to search through 1,048,576 sorted elements using Binary Search?",
        "options": [
          "20 comparisons",
          "1,000 comparisons",
          "524,288 comparisons",
          "1,048,576 comparisons"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Because 1,048,576 is 2^20, binary search cuts the space in half at most log2(2^20) = 20 times."
      }
    ]
  },
  "search_jump": {
    "lessonId": "search_jump_l1",
    "subtopicId": "search_jump",
    "title": "Core Theory & Invariants – Jump Search Algorithm",
    "subtitle": "Block jumping by sqrt(N) steps followed by local linear scans",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(sqrt(N))",
    "spaceComplexity": "O(1)",
    "learningObjectives": [
      "Understand the Block Jump mechanism on sorted arrays.",
      "Prove why block size m = sqrt(N) minimizes total search steps.",
      "Compare Jump Search performance against Linear Search and Binary Search.",
      "Recognize systems where jumping forward is fast but jumping backward is costly."
    ],
    "sections": [
      {
        "id": "jump_search_intro",
        "type": "INTRODUCTION",
        "title": "What Is Jump Search?",
        "body": "Like Binary Search, Jump Search operates on a sorted array. Instead of halving the space, it advances in fixed-size blocks of size m.\n\n1. Jump ahead by m steps until an element greater than or equal to target is found (or end of array is reached).\n2. Once the target's block is identified, perform a linear search backwards from that block's boundary to find the exact target.",
        "bulletPoints": [
          "Input Prerequisite: Array must be sorted.",
          "Step Breakdown: (N / m) jumps + (m - 1) linear comparisons within block."
        ]
      },
      {
        "id": "optimal_block_size",
        "type": "CONCEPT_EXPLANATION",
        "title": "Derivation of Optimal Block Size m = sqrt(N)",
        "body": "Total comparisons in worst case: f(m) = (N / m) + m - 1.\nTo minimize this function, take the first derivative with respect to m and set to zero:\n-N / m^2 + 1 = 0 => m^2 = N => m = sqrt(N)!\n\nTherefore, setting step size to sqrt(N) guarantees the optimal runtime of O(sqrt(N)).",
        "bulletPoints": [
          "Linear Search: O(N)",
          "Jump Search: O(sqrt(N))",
          "Binary Search: O(log N)"
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Jump Search in Kotlin",
        "language": "KOTLIN",
        "code": "import kotlin.math.floor\nimport kotlin.math.min\nimport kotlin.math.sqrt\n\nfun jumpSearch(arr: IntArray, target: Int): Int {\n    val n = arr.size\n    if (n == 0) return -1\n    \n    var step = floor(sqrt(n.toDouble())).toInt() // Optimal block size\n    var prev = 0\n    \n    // Jump forward in blocks of size sqrt(N)\n    while (arr[min(step, n) - 1] < target) {\n        prev = step\n        step += floor(sqrt(n.toDouble())).toInt()\n        if (prev >= n) return -1 // Reached end of array\n    }\n    \n    // Perform linear search within the identified block\n    while (arr[prev] < target) {\n        prev++\n        if (prev == min(step, n)) return -1\n    }\n    \n    return if (arr[prev] == target) prev else -1\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 8-10",
            "explanation": "Compute step size as floor(sqrt(N))."
          },
          {
            "step": 2,
            "lineRange": "Lines 14-18",
            "explanation": "Jump forward in increments of step until finding block where element >= target."
          },
          {
            "step": 3,
            "lineRange": "Lines 21-24",
            "explanation": "Execute linear scan inside the identified block to pinpoint exact match."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Jump search skips ahead by fixed blocks of size sqrt(N) on sorted arrays.",
      "Mathematical optimal step size is exactly m = sqrt(N).",
      "Time complexity is O(sqrt(N)) with O(1) auxiliary space.",
      "Provides a middle ground when binary search index hopping has high memory latency."
    ],
    "practiceQuestions": [
      {
        "id": "pq_srch_jmp_1",
        "question": "What is the optimal block jump size for an array of N elements in Jump Search?",
        "options": [
          "sqrt(N)",
          "N / 2",
          "log2(N)",
          "N / 4"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Minimizing the total comparisons (N/m jumps + m linear scans) mathematically yields m = sqrt(N)."
      },
      {
        "id": "pq_srch_jmp_2",
        "question": "Where is Jump Search preferred over Binary Search?",
        "options": [
          "In hardware or media where jumping backwards is costly and sequential forward reads are cheap",
          "When searching an unsorted array",
          "When the dataset fits entirely in CPU L1 cache",
          "When target values are negative"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Binary search jumps back and forth unpredictably. Jump search jumps forward only, requiring at most one short backwards linear scan, making it ideal for forward-streaming media."
      }
    ]
  },
  "search_interpolation": {
    "lessonId": "search_interpolation_l1",
    "subtopicId": "search_interpolation",
    "title": "Core Theory & Invariants – Interpolation Search Algorithm",
    "subtitle": "Target-proportioned probing for uniformly distributed sorted values",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(log(log N)) average, O(N) worst",
    "spaceComplexity": "O(1)",
    "learningObjectives": [
      "Understand the probe positioning formula based on target value interpolation.",
      "Recognize the Uniform Distribution prerequisite.",
      "Analyze time complexity: O(log(log N)) average vs O(N) worst case.",
      "Relate interpolation search to human dictionary lookups."
    ],
    "sections": [
      {
        "id": "interp_intro",
        "type": "INTRODUCTION",
        "title": "Searching Like a Human",
        "body": "When you look up 'Zebra' in a physical phone book or dictionary, you don't open to the exact middle (letter 'M') like Binary Search does. You open straight to the very end because you know 'Z' is close to the end.\n\nInterpolation Search mimics this intuition. If values are sorted AND uniformly distributed, it calculates a probe position proportioned to the target's numerical value.",
        "bulletPoints": [
          "Binary Search: Always probes mid = low + (high - low) / 2.",
          "Interpolation Search: Probes pos = low + [(target - arr[low]) * (high - low)] / (arr[high] - arr[low])."
        ]
      },
      {
        "id": "interp_complexity",
        "type": "PERFORMANCE_IMPACT",
        "title": "Asymptotic Performance & Distribution Sensitivity",
        "body": "The performance of Interpolation Search depends critically on data distribution:\n\n- Uniform Distribution (e.g., 10, 20, 30, 40...): Probes land directly near target in O(log(log N)) average time! For 1,000,000 items, log2(log2(1,000,000)) ≈ 4.3 comparisons.\n- Non-Uniform / Exponential Distribution (e.g., 1, 2, 4, 8, 1024, 1000000): Probe calculation repeatedly guesses poorly, degrading to O(N) linear time.",
        "bulletPoints": [
          "Average Case: O(log(log N))",
          "Worst Case: O(N) when values grow exponentially."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Interpolation Search in Kotlin",
        "language": "KOTLIN",
        "code": "fun interpolationSearch(arr: IntArray, target: Int): Int {\n    var low = 0\n    var high = arr.size - 1\n    \n    while (low <= high && target >= arr[low] && target <= arr[high]) {\n        if (low == high) {\n            return if (arr[low] == target) low else -1\n        }\n        \n        // Target-proportioned probe formula\n        val fraction = (target - arr[low]).toDouble() / (arr[high] - arr[low]).toDouble()\n        val pos = low + (fraction * (high - low)).toInt()\n        \n        when {\n            arr[pos] == target -> return pos\n            arr[pos] < target -> low = pos + 1\n            else -> high = pos - 1\n        }\n    }\n    return -1\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 4-5",
            "explanation": "Condition checks ensure target is strictly bounded within arr[low] and arr[high]."
          },
          {
            "step": 2,
            "lineRange": "Lines 11-12",
            "explanation": "Calculate probe position proportional to target value within value range."
          },
          {
            "step": 3,
            "lineRange": "Lines 14-18",
            "explanation": "Adjust search boundaries similarly to binary search."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Interpolation search calculates probe position based on the target value's relative magnitude.",
      "For uniformly distributed data, it achieves ultra-fast O(log(log N)) average runtime.",
      "Degrades to O(N) worst-case on non-uniform or exponentially distributed datasets."
    ],
    "practiceQuestions": [
      {
        "id": "pq_srch_interp_1",
        "question": "What is the average time complexity of Interpolation Search on uniformly distributed sorted data?",
        "options": [
          "O(log(log N))",
          "O(log N)",
          "O(N)",
          "O(1)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Under uniform distribution, interpolation search doubles its search accuracy each step, achieving an expected O(log(log N)) runtime."
      },
      {
        "id": "pq_srch_interp_2",
        "question": "What happens to Interpolation Search if data is exponentially distributed (e.g., 1, 2, 4, 8, 16, 32...)?",
        "options": [
          "It degrades to O(N) worst-case linear time",
          "It speeds up to O(1) constant time",
          "It throws a DivideByZeroException",
          "It automatically switches to Bubble Sort"
        ],
        "correctAnswerIndex": 0,
        "explanation": "When values grow exponentially, the linear interpolation formula makes inaccurate probes that advance boundaries by only 1 index at a time, resulting in O(N) worst-case performance."
      }
    ]
  },
  "sort_bubble": {
    "lessonId": "sort_bubble_l1",
    "subtopicId": "sort_bubble",
    "title": "Core Theory & Invariants – Bubble Sort Algorithm",
    "subtitle": "Repeated adjacent element swapping with early-termination optimization",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N^2) worst, O(N) best",
    "spaceComplexity": "O(1)",
    "learningObjectives": [
      "Understand the Bubble Sort invariant: after pass i, the i largest elements are in their final positions.",
      "Implement the 'swapped' boolean flag to achieve O(N) best-case on already sorted arrays.",
      "Analyze time and space complexity and understand algorithmic stability.",
      "Learn why Bubble Sort is primarily educational rather than used in production libraries."
    ],
    "sections": [
      {
        "id": "bubble_intro",
        "type": "INTRODUCTION",
        "title": "How Bubble Sort Works",
        "body": "Bubble Sort repeatedly steps through the array, compares adjacent elements, and swaps them if they are in the wrong order.\n\nLike physical bubbles rising to the surface of water, the largest unsorted element 'bubbles up' to its correct final position at the end of the array with each complete pass.",
        "bulletPoints": [
          "In-Place: Modifies the array directly using O(1) auxiliary memory.",
          "Stable: Does not swap equal elements, preserving their original relative order."
        ]
      },
      {
        "id": "bubble_optimization",
        "type": "CONCEPT_EXPLANATION",
        "title": "The Swapped Flag Optimization",
        "body": "A naive Bubble Sort always executes N - 1 passes, even if the array is already sorted. By introducing a boolean 'swapped' flag:\n- If an entire pass completes with ZERO swaps, the array is already sorted!\n- We can break immediately, achieving Best-Case O(N) linear time.",
        "bulletPoints": [
          "Worst Case O(N^2): Reverse sorted array.",
          "Average Case O(N^2): Random array.",
          "Best Case O(N): Already sorted array with early exit flag."
        ]
      },
      {
        "id": "bubble_analogy",
        "type": "REAL_WORLD_EXAMPLES",
        "title": "Lining Up Students by Height",
        "body": "Imagine a teacher arranging an unsorted row of students by height. Walking from left to right, whenever a taller student is in front of a shorter one, they swap places. By the time the teacher reaches the end of the line, the tallest student is guaranteed to be at the very back.",
        "bulletPoints": [
          "Pass 1: Largest element bubbles to position n - 1.",
          "Pass 2: 2nd largest element bubbles to position n - 2.",
          "The unsorted prefix shrinks by 1 after each pass."
        ]
      },
      {
        "id": "bubble_steps",
        "type": "ALGORITHM_STEPS",
        "title": "Step-by-Step Algorithm Execution",
        "body": "Bubble Sort systematically bubbles elements using nested pass loops:",
        "bulletPoints": [
          "Start outer loop i from 0 to n - 2, representing passes.",
          "Initialize boolean swapped = false before starting adjacent checks.",
          "Run inner loop j from 0 up to n - 2 - i (tail is already in place).",
          "Compare adjacent pair array[j] and array[j + 1].",
          "If array[j] > array[j + 1], swap array[j] and array[j + 1], then set swapped = true.",
          "After inner loop finishes, check if swapped is false; if so, break early.",
          "Repeat until all passes complete or array is verified sorted."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Optimized Bubble Sort in Kotlin",
        "language": "KOTLIN",
        "code": "fun bubbleSort(arr: IntArray) {\n    val n = arr.size\n    for (i in 0 until n - 1) {\n        var swapped = false\n        // Last i elements are already in place\n        for (j in 0 until n - 1 - i) {\n            if (arr[j] > arr[j + 1]) {\n                val temp = arr[j]\n                arr[j] = arr[j + 1]\n                arr[j + 1] = temp\n                swapped = true\n            }\n        }\n        if (!swapped) break // Early exit if already sorted!\n    }\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Line 3",
            "explanation": "Outer loop controls number of passes (at most n - 1)."
          },
          {
            "step": 2,
            "lineRange": "Line 6",
            "explanation": "Inner loop scans up to n - 1 - i, avoiding already sorted tail elements."
          },
          {
            "step": 3,
            "lineRange": "Lines 7-12",
            "explanation": "Swap adjacent elements if out of order; set swapped to true."
          },
          {
            "step": 4,
            "lineRange": "Line 14",
            "explanation": "If no elements were swapped during pass, terminate immediately."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Bubble sort compares and swaps adjacent pairs: largest elements bubble to the end.",
      "Worst and Average time complexity is O(N^2); Space complexity is O(1) in-place.",
      "The swapped flag enables O(N) best-case detection for sorted arrays.",
      "Bubble sort is stable: equal elements never swap."
    ],
    "practiceQuestions": [
      {
        "id": "pq_sort_bub_1",
        "question": "What is the primary benefit of adding a 'swapped' boolean flag to Bubble Sort?",
        "options": [
          "It allows the algorithm to terminate in O(N) time if the array is already sorted",
          "It reduces auxiliary space from O(N) to O(1)",
          "It guarantees O(N log N) worst-case performance",
          "It converts Bubble Sort into an unstable algorithm"
        ],
        "correctAnswerIndex": 0,
        "explanation": "If a full pass finishes with zero swaps, the array is already in sorted order, so the algorithm can terminate immediately in O(N) time."
      },
      {
        "id": "pq_sort_bub_2",
        "question": "Why is Bubble Sort classified as a 'stable' sorting algorithm?",
        "options": [
          "It only swaps when arr[j] > arr[j + 1], never swapping equal elements",
          "It never uses recursion",
          "It uses exactly N/2 memory buffers",
          "Its execution time is constant across all inputs"
        ],
        "correctAnswerIndex": 0,
        "explanation": "An algorithm is stable if it preserves the relative order of duplicate elements. Since Bubble Sort swaps strictly when the predecessor is strictly greater (>), equal values retain their relative positions."
      }
    ]
  },
  "sort_selection": {
    "lessonId": "sort_selection_l1",
    "subtopicId": "sort_selection",
    "title": "Core Theory & Invariants – Selection Sort Algorithm",
    "subtitle": "Repeatedly selecting the minimum element with a guaranteed upper bound of N swaps",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N^2) always",
    "spaceComplexity": "O(1)",
    "learningObjectives": [
      "Understand the Selection Sort invariant: prefix arr[0..i-1] is fully sorted at step i.",
      "Observe why Selection Sort makes at most N swaps (useful when write operations are expensive).",
      "Analyze why Selection Sort is O(N^2) across Best, Worst, and Average cases.",
      "Understand why standard Selection Sort is inherently unstable."
    ],
    "sections": [
      {
        "id": "selection_intro",
        "type": "INTRODUCTION",
        "title": "How Selection Sort Works",
        "body": "Selection Sort divides the array into a sorted prefix and an unsorted suffix.\n\nIn each pass, it scans the entire unsorted suffix to locate the minimum element, and then swaps that minimum element with the first element of the unsorted suffix. The sorted prefix grows by one element each pass.",
        "bulletPoints": [
          "Fixed Comparisons: Always makes N(N - 1)/2 comparisons regardless of initial order.",
          "Minimal Swaps: Makes at most N - 1 swaps in total."
        ]
      },
      {
        "id": "selection_tradeoffs",
        "type": "CONCEPT_EXPLANATION",
        "title": "Key Trade-Offs: Swaps vs. Comparisons",
        "body": "Even though Selection Sort is O(N^2) in all cases due to comparisons, it has a distinct hardware advantage: it performs at most O(N) memory writes (swaps).\n\nIn hardware systems like EEPROM or Flash memory where memory write cycles degrade chip lifespan, Selection Sort can be preferable to algorithms that perform frequent writes.",
        "bulletPoints": [
          "Time: O(N^2) Best, Worst, and Average.",
          "Space: O(1) Auxiliary.",
          "Stability: Unstable (long-distance swaps can reorder equal elements)."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Selection Sort in Kotlin",
        "language": "KOTLIN",
        "code": "fun selectionSort(arr: IntArray) {\n    val n = arr.size\n    for (i in 0 until n - 1) {\n        var minIndex = i\n        // Find index of minimum element in unsorted suffix\n        for (j in i + 1 until n) {\n            if (arr[j] < arr[minIndex]) {\n                minIndex = j\n            }\n        }\n        // Swap found minimum with first unsorted element\n        if (minIndex != i) {\n            val temp = arr[i]\n            arr[i] = arr[minIndex]\n            arr[minIndex] = temp\n        }\n    }\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Line 4",
            "explanation": "Assume current index i holds the minimum element."
          },
          {
            "step": 2,
            "lineRange": "Lines 6-10",
            "explanation": "Scan all elements to the right to locate the true smallest element."
          },
          {
            "step": 3,
            "lineRange": "Lines 12-16",
            "explanation": "Perform a single swap to place the minimum element into index i."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Selection sort locates the minimum element in the unsorted suffix and places it at the prefix boundary.",
      "Comparisons are always O(N^2) regardless of input ordering.",
      "Performs at most N - 1 swaps, minimizing expensive memory write cycles.",
      "Selection sort is an unstable sorting algorithm."
    ],
    "practiceQuestions": [
      {
        "id": "pq_sort_sel_1",
        "question": "What is the maximum number of swap operations Selection Sort performs on an array of N elements?",
        "options": [
          "N - 1 swaps",
          "N^2 swaps",
          "N log N swaps",
          "2N swaps"
        ],
        "correctAnswerIndex": 0,
        "explanation": "In each pass i (from 0 to N-2), at most 1 swap is made to place the minimum element in position i, totaling at most N - 1 swaps."
      },
      {
        "id": "pq_sort_sel_2",
        "question": "Why does Selection Sort run in O(N^2) even when the input array is already sorted?",
        "options": [
          "The inner loop must still scan all remaining elements to confirm the minimum value",
          "Because the array must be reversed first",
          "Because swapping takes O(N) time per step",
          "Because it allocates an auxiliary matrix"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Selection sort has no early-exit mechanism; to find the minimum of the remaining suffix, it must inspect every remaining element regardless of whether the array is already sorted."
      }
    ]
  },
  "sort_insertion": {
    "lessonId": "sort_insertion_l1",
    "subtopicId": "sort_insertion",
    "title": "Core Theory & Invariants – Insertion Sort Algorithm",
    "subtitle": "Progressively building a sorted subarray like arranging playing cards in hand",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N^2) worst, O(N) best",
    "spaceComplexity": "O(1)",
    "learningObjectives": [
      "Understand the Card Player analogy and sorted prefix invariant.",
      "Learn why Insertion Sort is extraordinarily fast on small or nearly-sorted datasets.",
      "Observe how modern hybrid algorithms (TimSort, IntroSort) use Insertion Sort for base cases.",
      "Verify stability and in-place O(1) space behavior."
    ],
    "sections": [
      {
        "id": "insertion_intro",
        "type": "INTRODUCTION",
        "title": "How Insertion Sort Works",
        "body": "Imagine picking up playing cards one at a time. As you pick up each card, you slide it left into its proper sorted position among the cards already in your hand.\n\nInsertion Sort processes elements one by one, shifting greater elements to the right to make space for the incoming 'key' element.",
        "bulletPoints": [
          "Online Algorithm: Can sort a list as it receives it element-by-element.",
          "Adaptive: Runs in O(N) time on arrays with few inversions."
        ]
      },
      {
        "id": "insertion_in_practice",
        "type": "CONCEPT_EXPLANATION",
        "title": "Why Production Engines Use Insertion Sort",
        "body": "Even though Insertion Sort is O(N^2) worst-case, it has minimal constant overhead and zero recursion stack cost. For small arrays (N <= 32 to 64 elements), Insertion Sort consistently outperforms QuickSort and MergeSort!\n\nThis is why Java's and Python's default sorting engine (TimSort) uses MergeSort for large collections but switches to Insertion Sort for chunks under 32 elements.",
        "bulletPoints": [
          "Best Case: O(N) when array is already sorted.",
          "Worst Case: O(N^2) when array is reverse sorted.",
          "Stable: Yes."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Insertion Sort in Kotlin",
        "language": "KOTLIN",
        "code": "fun insertionSort(arr: IntArray) {\n    for (i in 1 until arr.size) {\n        val key = arr[i]\n        var j = i - 1\n        // Shift elements greater than key to one position ahead\n        while (j >= 0 && arr[j] > key) {\n            arr[j + 1] = arr[j]\n            j--\n        }\n        arr[j + 1] = key // Insert key in sorted position\n    }\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Line 2",
            "explanation": "Start at index 1 because a single element (index 0) is already sorted by definition."
          },
          {
            "step": 2,
            "lineRange": "Line 3",
            "explanation": "Store current item in temporary variable key."
          },
          {
            "step": 3,
            "lineRange": "Lines 6-9",
            "explanation": "Shift all elements in sorted prefix that are greater than key one index right."
          },
          {
            "step": 4,
            "lineRange": "Line 10",
            "explanation": "Place key into the vacated correct position."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Insertion sort inserts each element into its correct place within the sorted prefix.",
      "Runs in O(N) linear time on already-sorted or nearly-sorted datasets.",
      "Used as the base-case sorting engine in production hybrid algorithms like TimSort.",
      "Stable and operates in-place using O(1) auxiliary space."
    ],
    "practiceQuestions": [
      {
        "id": "pq_sort_ins_1",
        "question": "Why do production sorting algorithms like TimSort switch to Insertion Sort for small arrays (N < 32)?",
        "options": [
          "Insertion sort has very low constant factors and no recursion overhead for small inputs",
          "Insertion sort is O(log N) on small arrays",
          "Because small arrays cannot be partitioned",
          "Because merge sort fails when N < 64"
        ],
        "correctAnswerIndex": 0,
        "explanation": "For small N, the low constant overhead, lack of recursion, and cache-friendly shifts make Insertion Sort faster in hardware than divide-and-conquer algorithms."
      },
      {
        "id": "pq_sort_ins_2",
        "question": "What is the time complexity of Insertion Sort when the input array is already completely sorted?",
        "options": [
          "O(N) Linear",
          "O(N^2) Quadratic",
          "O(N log N)",
          "O(1) Constant"
        ],
        "correctAnswerIndex": 0,
        "explanation": "When already sorted, the while loop condition (arr[j] > key) fails immediately on the first comparison every time, performing exactly N - 1 comparisons = O(N)."
      }
    ]
  },
  "sort_merge": {
    "lessonId": "sort_merge_l1",
    "subtopicId": "sort_merge",
    "title": "Core Theory & Invariants – Merge Sort Algorithm",
    "subtitle": "Guaranteed O(N log N) divide-and-conquer sorting with 2-way linear merging",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(N log N) in all cases",
    "spaceComplexity": "O(N)",
    "learningObjectives": [
      "Master the Divide-and-Conquer paradigm: Divide into halves, Conquer recursively, and Combine via Merge.",
      "Analyze the recurrence relation T(N) = 2T(N/2) + O(N) using the Master Theorem.",
      "Implement the two-finger linear merge step.",
      "Understand why Merge Sort is stable and preferred for linked lists and external sorting."
    ],
    "sections": [
      {
        "id": "merge_intro",
        "type": "INTRODUCTION",
        "title": "Divide, Conquer, and Combine",
        "body": "Merge Sort is a classic divide-and-conquer algorithm invented by John von Neumann in 1945:\n\n1. Divide: Split the array of size N into two equal halves of size N/2.\n2. Conquer: Recursively sort both halves.\n3. Combine: Merge the two sorted halves into a single sorted array using two pointers in O(N) time.",
        "bulletPoints": [
          "Recursion Depth: log2(N) levels of halving.",
          "Work Per Level: O(N) merging operations across all sub-arrays.",
          "Total Time: O(N log N) in Best, Average, and Worst cases!"
        ]
      },
      {
        "id": "merge_space_tradeoff",
        "type": "PERFORMANCE_IMPACT",
        "title": "The Memory Trade-Off",
        "body": "Unlike QuickSort and HeapSort, standard Merge Sort is NOT in-place. Merging two contiguous subarrays requires an auxiliary array of size O(N) to temporarily hold merged elements.\n\nHowever, Merge Sort guarantees stable sorting and predictable O(N log N) execution, making it the algorithm of choice for sorting objects, database external sorting, and linked lists.",
        "bulletPoints": [
          "Time: O(N log N) guaranteed under all conditions.",
          "Space: O(N) auxiliary memory.",
          "Stability: Stable."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Merge Sort in Kotlin",
        "language": "KOTLIN",
        "code": "fun mergeSort(arr: IntArray, left: Int = 0, right: Int = arr.size - 1) {\n    if (left >= right) return // Base case: 0 or 1 element\n    \n    val mid = left + (right - left) / 2\n    mergeSort(arr, left, mid)       // Sort left half\n    mergeSort(arr, mid + 1, right)  // Sort right half\n    merge(arr, left, mid, right)    // Merge both halves\n}\n\nprivate fun merge(arr: IntArray, left: Int, mid: Int, right: Int) {\n    val temp = IntArray(right - left + 1)\n    var i = left; var j = mid + 1; var k = 0\n    \n    while (i <= mid && j <= right) {\n        if (arr[i] <= arr[j]) { // '<=' maintains stability!\n            temp[k++] = arr[i++]\n        } else {\n            temp[k++] = arr[j++]\n        }\n    }\n    while (i <= mid) temp[k++] = arr[i++]\n    while (j <= right) temp[k++] = arr[j++]\n    \n    for (idx in temp.indices) arr[left + idx] = temp[idx]\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 2-6",
            "explanation": "Divide array into two halves at mid and recursively sort each half."
          },
          {
            "step": 2,
            "lineRange": "Lines 13-22",
            "explanation": "Two-pointer merge: compare elements from left and right halves and place smaller into temp."
          },
          {
            "step": 3,
            "lineRange": "Lines 24-25",
            "explanation": "Copy any remaining elements from either half."
          },
          {
            "step": 4,
            "lineRange": "Line 27",
            "explanation": "Copy merged sorted elements back into original array."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Merge sort guarantees O(N log N) runtime across best, average, and worst cases.",
      "Recurrence relation T(N) = 2T(N/2) + O(N) solves to O(N log N) via Master Theorem.",
      "Requires O(N) auxiliary memory buffer to merge subarrays.",
      "Preserves element stability (equal items maintain original relative sequence)."
    ],
    "practiceQuestions": [
      {
        "id": "pq_sort_mrg_1",
        "question": "What is the worst-case time complexity of Merge Sort?",
        "options": [
          "O(N log N)",
          "O(N^2)",
          "O(N)",
          "O(log N)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Merge sort divides the problem in half at every level (log N levels) and performs O(N) work to merge per level, guaranteeing O(N log N) worst-case runtime."
      },
      {
        "id": "pq_sort_mrg_2",
        "question": "What is the primary drawback of Merge Sort compared to Quick Sort or Heap Sort on arrays?",
        "options": [
          "It requires O(N) auxiliary memory for the temporary merge buffer",
          "Its time complexity degrades to O(N^2) on random data",
          "It is an unstable sorting algorithm",
          "It cannot sort negative numbers"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Standard array merge sort requires allocating a temporary buffer of size O(N) to merge subarrays, whereas Quick Sort and Heap Sort operate in-place with O(1) or O(log N) auxiliary memory."
      }
    ]
  },
  "sort_quick": {
    "lessonId": "sort_quick_l1",
    "subtopicId": "sort_quick",
    "title": "Core Theory & Invariants – Quick Sort Algorithm",
    "subtitle": "In-place partitioning around a pivot with O(N log N) average-case speed",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(N log N) average, O(N^2) worst",
    "spaceComplexity": "O(log N) stack",
    "learningObjectives": [
      "Understand the Partitioning Invariant: elements <= pivot on left, elements > pivot on right.",
      "Learn Lomuto vs. Hoare partitioning schemes.",
      "Analyze why choosing a poor pivot (e.g., first element on sorted data) causes O(N^2) degradation.",
      "Apply Randomized Pivot selection and Median-of-Three to guarantee O(N log N) performance."
    ],
    "sections": [
      {
        "id": "quick_intro",
        "type": "INTRODUCTION",
        "title": "How Quick Sort Works",
        "body": "Invented by Tony Hoare in 1959, Quick Sort is one of the most widely used sorting algorithms in the world.\n\n1. Pick a Pivot: Choose an element from the array.\n2. Partition: Rearrange the array in-place so all elements smaller than pivot come before it, and all elements greater come after it. The pivot is now at its final sorted position!\n3. Recurse: Recursively apply Quick Sort to the left and right subarrays.",
        "bulletPoints": [
          "In-Place: Reorders elements without allocating O(N) auxiliary arrays.",
          "Cache Friendly: Linear partition scans produce outstanding CPU cache performance."
        ]
      },
      {
        "id": "pivot_selection_pitfalls",
        "type": "CONCEPT_EXPLANATION",
        "title": "The Worst-Case Trap & Randomized Pivots",
        "body": "If you always pick the first or last element as pivot:\n- On an already-sorted array, partitioning splits N elements into 0 and N - 1.\n- The recursion depth becomes N instead of log N, degrading runtime to O(N^2)!\n\nSolution: Pick a random pivot or use Median-of-Three (median of first, middle, and last elements). This mathematically eliminates the O(N^2) adversarial case in real-world scenarios.",
        "bulletPoints": [
          "Average Case: O(N log N)",
          "Worst Case: O(N^2) when splits are unbalanced.",
          "Auxiliary Space: O(log N) recursion call stack."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Quick Sort With Lomuto Partition in Kotlin",
        "language": "KOTLIN",
        "code": "fun quickSort(arr: IntArray, low: Int = 0, high: Int = arr.size - 1) {\n    if (low < high) {\n        val pivotIndex = partition(arr, low, high)\n        quickSort(arr, low, pivotIndex - 1)  // Sort elements before pivot\n        quickSort(arr, pivotIndex + 1, high) // Sort elements after pivot\n    }\n}\n\nprivate fun partition(arr: IntArray, low: Int, high: Int): Int {\n    val pivot = arr[high] // Pick rightmost element as pivot\n    var i = low - 1       // Index of smaller element\n    \n    for (j in low until high) {\n        if (arr[j] <= pivot) {\n            i++\n            val temp = arr[i]; arr[i] = arr[j]; arr[j] = temp\n        }\n    }\n    // Place pivot at its final correct position (i + 1)\n    val temp = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = temp\n    return i + 1\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 2-6",
            "explanation": "Check base case; partition array and recursively sort sub-arrays on either side of pivot."
          },
          {
            "step": 2,
            "lineRange": "Lines 10-17",
            "explanation": "Lomuto partition: compare each item to pivot; swap smaller elements into lower boundary i."
          },
          {
            "step": 3,
            "lineRange": "Lines 20-21",
            "explanation": "Swap pivot into position i + 1, where all left items are <= pivot and right items > pivot."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Quick sort partitions elements in-place around a chosen pivot element.",
      "Average runtime is O(N log N) with excellent real-world cache locality.",
      "Poor pivot selection on sorted arrays can degrade performance to O(N^2).",
      "Randomized pivots or median-of-three restore expected O(N log N) performance."
    ],
    "practiceQuestions": [
      {
        "id": "pq_sort_qck_1",
        "question": "Under what condition does naive Quick Sort (picking the last element as pivot) exhibit its worst-case O(N^2) runtime?",
        "options": [
          "When the array is already sorted in ascending or descending order",
          "When the array contains exclusively random uniformly distributed values",
          "When the array length is a power of 2",
          "When all elements are negative"
        ],
        "correctAnswerIndex": 0,
        "explanation": "On a sorted array, choosing the last element produces partitions of size 0 and N - 1, leading to N recursive levels of O(N) work each = O(N^2)."
      },
      {
        "id": "pq_sort_qck_2",
        "question": "What is the average auxiliary space complexity of Quick Sort?",
        "options": [
          "O(log N) for the recursion call stack",
          "O(N) for temporary buffers",
          "O(1) strictly",
          "O(N^2)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Quick sort operates in-place on the array itself, but the balanced recursion tree creates a Call Stack depth of O(log N) frames."
      }
    ]
  },
  "sort_heap": {
    "lessonId": "sort_heap_l1",
    "subtopicId": "sort_heap",
    "title": "Core Theory & Invariants – Heap Sort Algorithm",
    "subtitle": "In-place complete binary tree heapification guaranteeing O(N log N) time and O(1) space",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(N log N) in all cases",
    "spaceComplexity": "O(1)",
    "learningObjectives": [
      "Understand Max-Heap properties and array representation: parent(i) = (i-1)/2, left(i) = 2i+1, right(i) = 2i+2.",
      "Learn the Build-Max-Heap phase and why it runs in O(N) linear time.",
      "Extract maximum elements sequentially and maintain heap invariants via Sift-Down.",
      "Compare Heap Sort with Quick Sort and Merge Sort (O(N log N) guaranteed + O(1) space)."
    ],
    "sections": [
      {
        "id": "heap_intro",
        "type": "INTRODUCTION",
        "title": "What Is Heap Sort?",
        "body": "Heap Sort leverages a binary heap data structure to sort an array in-place without auxiliary memory buffers.\n\n1. Build Max-Heap: Transform the array into a Max-Heap where each parent node is greater than or equal to its children (arr[i] >= arr[2i + 1] and arr[2i + 2]).\n2. Extract Max: Swap the root (maximum element at index 0) with the last element of the heap.\n3. Heapify: Reduce heap size by 1 and call heapify on root to restore heap property.\n4. Repeat until heap size reaches 1.",
        "bulletPoints": [
          "Time: O(N log N) Best, Average, and Worst case.",
          "Space: O(1) Auxiliary (strictly in-place).",
          "Stability: Unstable."
        ]
      },
      {
        "id": "build_heap_linear",
        "type": "CONCEPT_EXPLANATION",
        "title": "Why Build-Heap Is O(N), Not O(N log N)",
        "body": "A common misconception is that building a heap of N elements takes N * log N operations. By heapifying from the bottom up (from index N/2 - 1 down to 0), most nodes are near the leaves and only need to sift down 1 or 2 levels.\n\nSumming node counts at each height h yields the convergent series:\nSum(h / 2^h) for h=1 to infinity = 2.\nTherefore, building a max heap takes strictly O(N) linear time!",
        "bulletPoints": [
          "Extracting N elements takes N * log N operations.",
          "Total time: O(N) + O(N log N) = O(N log N)."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Heap Sort in Kotlin",
        "language": "KOTLIN",
        "code": "fun heapSort(arr: IntArray) {\n    val n = arr.size\n    // 1. Build Max Heap (O(N) time)\n    for (i in n / 2 - 1 downTo 0) {\n        heapify(arr, n, i)\n    }\n    // 2. Extract elements one by one from heap (O(N log N) time)\n    for (i in n - 1 downTo 1) {\n        val temp = arr[0]; arr[0] = arr[i]; arr[i] = temp // Move root to end\n        heapify(arr, i, 0) // Restore heap on reduced size i\n    }\n}\n\nprivate fun heapify(arr: IntArray, n: Int, i: Int) {\n    var largest = i\n    val left = 2 * i + 1\n    val right = 2 * i + 2\n    \n    if (left < n && arr[left] > arr[largest]) largest = left\n    if (right < n && arr[right] > arr[largest]) largest = right\n    \n    if (largest != i) {\n        val swap = arr[i]; arr[i] = arr[largest]; arr[largest] = swap\n        heapify(arr, n, largest) // Recursively sift down\n    }\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 4-6",
            "explanation": "Build max heap from bottom non-leaf nodes down to 0 in O(N) time."
          },
          {
            "step": 2,
            "lineRange": "Lines 8-11",
            "explanation": "Repeatedly swap root (max) with last element, shrinking active heap boundary."
          },
          {
            "step": 3,
            "lineRange": "Lines 14-25",
            "explanation": "heapify function ensures largest of parent, left child, and right child floats to parent."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Heap sort builds a max heap in O(N) time, then repeatedly extracts the root maximum in O(log N).",
      "Guarantees O(N log N) worst-case time with strictly O(1) auxiliary space.",
      "Does not require O(N) auxiliary arrays like Merge Sort.",
      "Does not degrade to O(N^2) on adversarial inputs like Quick Sort."
    ],
    "practiceQuestions": [
      {
        "id": "pq_sort_hp_1",
        "question": "What is the time complexity of the Build-Max-Heap phase in Heap Sort?",
        "options": [
          "O(N) Linear",
          "O(N log N)",
          "O(N^2)",
          "O(log N)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Because the majority of nodes in a complete binary tree reside near the leaves (requiring few sift-down steps), the mathematical summation of work over all heights converges to O(N)."
      },
      {
        "id": "pq_sort_hp_2",
        "question": "What makes Heap Sort uniquely advantageous over standard Quick Sort and Merge Sort?",
        "options": [
          "It combines guaranteed O(N log N) worst-case time with strictly O(1) in-place auxiliary space",
          "It is completely stable",
          "It runs in O(N) on random arrays",
          "It requires no element comparisons"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Merge Sort needs O(N) memory, and Quick Sort can degrade to O(N^2) time. Heap Sort guarantees O(N log N) worst-case while operating strictly in-place with O(1) space."
      }
    ]
  },
  "sort_counting": {
    "lessonId": "sort_counting_l1",
    "subtopicId": "sort_counting",
    "title": "Core Theory & Invariants – Counting Sort Algorithm",
    "subtitle": "Non-comparison sorting in linear O(N + K) time using integer frequency histograms",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N + K)",
    "spaceComplexity": "O(N + K)",
    "learningObjectives": [
      "Understand why comparison-based sorting has a theoretical lower bound of Ω(N log N).",
      "Learn how Counting Sort bypasses this bound for bounded integer keys.",
      "Implement frequency counting and prefix sum cumulative count arrays.",
      "Preserve algorithmic stability by iterating backwards through the input."
    ],
    "sections": [
      {
        "id": "counting_intro",
        "type": "INTRODUCTION",
        "title": "Breaking the Comparison Barrier",
        "body": "Any sorting algorithm that compares elements (like Merge Sort or Quick Sort) mathematically requires at least Ω(N log N) comparisons in the worst case (proven by decision tree models).\n\nCounting Sort is a non-comparison sorting algorithm. When keys are integers within a known bounded range [0..K], it counts the frequency of each distinct value and uses prefix sums to place elements directly into their sorted output positions in O(N + K) linear time!",
        "bulletPoints": [
          "N: Total number of input elements.",
          "K: Range of the discrete integer values (Max - Min + 1).",
          "Time: O(N + K) linear time."
        ]
      },
      {
        "id": "counting_stability",
        "type": "CONCEPT_EXPLANATION",
        "title": "Cumulative Sums & Stability Preservation",
        "body": "To make Counting Sort stable (essential when sorting complex objects or serving as the engine for Radix Sort):\n1. Build frequency count of each integer.\n2. Transform counts into cumulative counts: count[i] += count[i - 1]. Now count[i] indicates the exact 1-based index where the last occurrence of value i belongs!\n3. Iterate BACKWARDS through the original input array, placing each element into output[count[val] - 1] and decrementing count[val].\n\nIterating backwards guarantees that the last occurrence in the input remains last in the output, preserving full stability!",
        "bulletPoints": [
          "Space Complexity: O(N + K) auxiliary memory."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Stable Counting Sort in Kotlin",
        "language": "KOTLIN",
        "code": "fun countingSort(arr: IntArray): IntArray {\n    if (arr.isEmpty()) return arr\n    val max = arr.maxOrNull() ?: 0\n    val min = arr.minOrNull() ?: 0\n    val range = max - min + 1\n    \n    val count = IntArray(range)\n    val output = IntArray(arr.size)\n    \n    // 1. Store counts of each number\n    for (num in arr) count[num - min]++\n    \n    // 2. Compute prefix cumulative counts\n    for (i in 1 until range) count[i] += count[i - 1]\n    \n    // 3. Build output array iterating backwards for stability\n    for (i in arr.size - 1 downTo 0) {\n        val value = arr[i]\n        val pos = count[value - min] - 1\n        output[pos] = value\n        count[value - min]--\n    }\n    return output\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 3-6",
            "explanation": "Determine range K = max - min + 1 and allocate count array."
          },
          {
            "step": 2,
            "lineRange": "Line 12",
            "explanation": "Record occurrences of each integer in O(N) time."
          },
          {
            "step": 3,
            "lineRange": "Line 15",
            "explanation": "Prefix sum array determines ending slot index for each number in O(K) time."
          },
          {
            "step": 4,
            "lineRange": "Lines 18-23",
            "explanation": "Iterate backwards from N-1 down to 0, ensuring duplicate stability."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Counting sort achieves O(N + K) linear time by eliminating element comparisons.",
      "Requires elements to be integers within a known bounded range K.",
      "Cumulative prefix counts enable stable element placement.",
      "Serves as the foundational subroutine for Radix Sort."
    ],
    "practiceQuestions": [
      {
        "id": "pq_sort_cnt_1",
        "question": "Why does Counting Sort iterate backwards through the input array when placing elements into the output array?",
        "options": [
          "To preserve stability so duplicate elements retain their original relative order",
          "Because memory addresses can only be read in reverse",
          "To avoid integer overflow",
          "To eliminate the need for a prefix sum array"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Iterating backwards ensures that the element appearing later in the input is placed in the higher position of its allocated bucket and decremented, preserving stability."
      },
      {
        "id": "pq_sort_cnt_2",
        "question": "When does Counting Sort become inefficient compared to comparison-based sorting?",
        "options": [
          "When the range K is significantly larger than N (e.g., K = N^3)",
          "When the array contains 0",
          "When all elements are unique",
          "When N is greater than 1,000"
        ],
        "correctAnswerIndex": 0,
        "explanation": "If the value range K is huge (e.g., sorting 10 numbers whose values are between 1 and 1,000,000,000), allocating and scanning the count array of size K dominates the runtime, making O(N log N) sorting far superior."
      }
    ]
  },
  "stack_operations": {
    "lessonId": "stack_operations_l1",
    "subtopicId": "stack_operations",
    "title": "Core Theory & Invariants – Stack Operations & LIFO Principle",
    "subtitle": "Restricted-access linear structures operating under Last-In, First-Out semantics",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(1) push, pop, peek",
    "spaceComplexity": "O(N)",
    "learningObjectives": [
      "Understand the Last-In, First-Out (LIFO) invariant.",
      "Master the foundational primitive operations: push(), pop(), peek(), isEmpty().",
      "Learn why all primary operations execute in strictly O(1) constant time.",
      "Connect stack semantics to physical tray dispensers and JVM call stacks."
    ],
    "sections": [
      {
        "id": "stack_lifo_intro",
        "type": "INTRODUCTION",
        "title": "What Is a Stack?",
        "body": "A Stack is a linear Abstract Data Type (ADT) that models a restricted-access collection adhering to the Last-In, First-Out (LIFO) principle.\n\nElements can only be inserted or extracted from a single end, designated as the 'top'. Imagine a spring-loaded stack of cafeteria trays: you place new trays on the top, and people always take the top tray first. You cannot extract from the middle or bottom without removing everything above it.",
        "bulletPoints": [
          "push(x): Adds element x to the top of the stack in O(1).",
          "pop(): Removes and returns the top element in O(1).",
          "peek(): Returns the top element without removing it in O(1).",
          "isEmpty(): Checks whether the stack holds zero elements in O(1)."
        ]
      },
      {
        "id": "stack_invariants",
        "type": "CONCEPT_EXPLANATION",
        "title": "LIFO Invariants & State Violations",
        "body": "A stack enforces two strict boundary states:\n\n1. Stack Underflow: Occurs when pop() or peek() is attempted on an empty stack (size == 0). Throws NoSuchElementException.\n2. Stack Overflow: Occurs in fixed-capacity stacks when push() is attempted on a full stack (size == capacity). In the JVM, infinite recursion creates java.lang.StackOverflowError when the call stack runs out of memory frames.",
        "bulletPoints": [
          "All primitive stack operations execute in strictly O(1) constant time."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Basic Stack Interface in Kotlin",
        "language": "KOTLIN",
        "code": "class ArrayStack<T>(private val capacity: Int = 100) {\n    private val storage = arrayOfNulls<Any?>(capacity)\n    private var topIndex = -1\n\n    fun push(element: T) {\n        check(topIndex < capacity - 1) { \"Stack Overflow\" }\n        storage[++topIndex] = element\n    }\n\n    @Suppress(\"UNCHECKED_CAST\")\n    fun pop(): T {\n        check(!isEmpty()) { \"Stack Underflow\" }\n        val item = storage[topIndex] as T\n        storage[topIndex--] = null // Prevent memory leak\n        return item\n    }\n\n    @Suppress(\"UNCHECKED_CAST\")\n    fun peek(): T {\n        check(!isEmpty()) { \"Stack is empty\" }\n        return storage[topIndex] as T\n    }\n\n    fun isEmpty(): Boolean = topIndex == -1\n    fun size(): Int = topIndex + 1\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Line 3",
            "explanation": "topIndex initialized to -1 signals an empty stack."
          },
          {
            "step": 2,
            "lineRange": "Lines 5-8",
            "explanation": "push pre-increments topIndex and writes element in O(1)."
          },
          {
            "step": 3,
            "lineRange": "Lines 11-17",
            "explanation": "pop retrieves item, clears slot to prevent garbage collector leaks, and decrements topIndex."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Stacks enforce Last-In, First-Out (LIFO) ordering through a single accessible 'top' pointer.",
      "push(), pop(), and peek() operations all execute in guaranteed O(1) time.",
      "Stack Underflow occurs when popping an empty stack; Stack Overflow occurs when exceeding capacity.",
      "Forms the computational engine of function execution and language compilers."
    ],
    "practiceQuestions": [
      {
        "id": "pq_stk_ops_1",
        "question": "What condition defines Stack Underflow?",
        "options": [
          "Attempting to pop or peek an element from an empty stack",
          "Attempting to push into a full stack",
          "When all elements in the stack are negative numbers",
          "When memory addresses are sorted in reverse"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Stack underflow occurs when an algorithm requests an item from an empty stack where no elements exist to remove."
      },
      {
        "id": "pq_stk_ops_2",
        "question": "If the values 10, 20, and 30 are pushed onto a stack in that sequence, in what order will they be popped?",
        "options": [
          "30, 20, 10",
          "10, 20, 30",
          "20, 10, 30",
          "30, 10, 20"
        ],
        "correctAnswerIndex": 0,
        "explanation": "According to LIFO (Last-In, First-Out), the most recently pushed element (30) is the first popped, followed by 20, then 10."
      }
    ]
  },
  "stack_push_pop": {
    "lessonId": "stack_push_pop_l1",
    "subtopicId": "stack_push_pop",
    "title": "Core Theory & Invariants – Push, Pop & Peek Implementation",
    "subtitle": "Array-backed vs. Linked-List-backed stack architectures and memory trade-offs",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(1) all operations",
    "spaceComplexity": "O(N)",
    "learningObjectives": [
      "Compare Array-backed stacks vs Linked-List-backed stacks.",
      "Understand the dynamic resizing mechanism in array stacks (amortized O(1)).",
      "Learn the zero-allocation linked list stack: prepending at head.",
      "Evaluate cache line hit rate vs heap allocation overhead."
    ],
    "sections": [
      {
        "id": "stack_impl_comparison",
        "type": "INTRODUCTION",
        "title": "Array vs. Linked List Stack Backings",
        "body": "A stack can be implemented using either an Array or a Singly Linked List:\n\n1. Array-Backed Stack: Elements stored in contiguous RAM. Fast index operations and superb CPU cache performance. Resizing requires amortized doubling.\n\n2. Linked-List-Backed Stack: Each element is a Node(value, next). The stack's 'top' is simply the list's 'head'. Pushing creates a new node at head in O(1); popping unlinks the head node in O(1). Never overflows, but creates individual heap allocations for every push.",
        "bulletPoints": [
          "Array Stack: Superior cache locality, amortized O(1) pushes.",
          "Linked List Stack: True O(1) worst-case pushes, but pointer memory overhead."
        ]
      },
      {
        "id": "stack_pointer_mechanics",
        "type": "CONCEPT_EXPLANATION",
        "title": "Pointer Tracking and Boundary Checks",
        "body": "In array-based stacks, an integer pointer 'topIndex' tracks the topmost element:\n- Push: Increment topIndex, store item at arr[topIndex].\n- Pop: Read item at arr[topIndex], clear reference, decrement topIndex.\n- Peek: Return arr[topIndex] without modifying topIndex.\n\nAlways guard against Stack Overflow when topIndex reaches capacity - 1, and Stack Underflow when topIndex is -1.",
        "bulletPoints": [
          "Array Top: Tracked via index integer topIndex.",
          "Linked Top: Tracked via node reference pointer head."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Linked-List-Backed Stack in Kotlin",
        "language": "KOTLIN",
        "code": "class LinkedStack<T> {\n    private class Node<T>(val value: T, val next: Node<T>?)\n    private var top: Node<T>? = null\n    var size: Int = 0\n        private set\n\n    // True O(1) push: prepends at head\n    fun push(value: T) {\n        top = Node(value, top)\n        size++\n    }\n\n    // True O(1) pop: advances head to next\n    fun pop(): T {\n        val currentTop = top ?: throw NoSuchElementException(\"Stack Underflow\")\n        top = currentTop.next\n        size--\n        return currentTop.value\n    }\n\n    fun peek(): T = top?.value ?: throw NoSuchElementException(\"Stack is empty\")\n    fun isEmpty(): Boolean = top == null\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 8-11",
            "explanation": "push creates a node pointing to current top, then reassigns top in O(1)."
          },
          {
            "step": 2,
            "lineRange": "Lines 14-19",
            "explanation": "pop captures top value and points top to top.next in O(1)."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Array-backed stacks provide superior cache performance and amortized O(1) runtime.",
      "Linked-list-backed stacks guarantee worst-case O(1) push without reallocation, but require extra pointer memory.",
      "In both implementations, push, pop, and peek are strictly O(1) operations."
    ],
    "practiceQuestions": [
      {
        "id": "pq_stk_pp_1",
        "question": "Why does a linked-list-backed stack never suffer from Stack Overflow?",
        "options": [
          "Nodes are dynamically allocated on the heap as long as system RAM is available",
          "Because linked lists compress data automatically",
          "Because linked lists store values in CPU cache",
          "Because it reuses the same node repeatedly"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Unlike fixed-size arrays, a linked list stack has no predetermined capacity boundary; it allocates new nodes dynamically on the heap until the OS runs out of RAM."
      },
      {
        "id": "pq_stk_pp_2",
        "question": "What is the primary advantage of an array-backed stack over a linked-list-backed stack?",
        "options": [
          "Contiguous memory layout provides superior CPU cache locality and eliminates pointer overhead",
          "It supports random access to any element in O(0) time",
          "It never requires resizing",
          "It can store heterogeneous data types simultaneously"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Arrays store items adjacent in RAM, avoiding individual heap object allocations and allowing CPU hardware to cache consecutive stack elements efficiently."
      }
    ]
  },
  "stack_infix_postfix": {
    "lessonId": "stack_infix_postfix_l1",
    "subtopicId": "stack_infix_postfix",
    "title": "Core Theory & Invariants – Infix to Postfix Conversion",
    "subtitle": "Operator precedence, associativity, and Dijkstra's Shunting-Yard algorithm",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "learningObjectives": [
      "Understand notation types: Infix (A + B), Postfix / RPN (A B +), Prefix (+ A B).",
      "Learn why computers evaluate Postfix expressions without parentheses or ambiguity.",
      "Master Edsger Dijkstra's Shunting-Yard Algorithm using an operator stack.",
      "Evaluate Postfix expressions in O(N) time using an operand stack."
    ],
    "sections": [
      {
        "id": "notations_intro",
        "type": "INTRODUCTION",
        "title": "Why Not Use Infix?",
        "body": "Humans write mathematical expressions in Infix notation: `A + B * C`. Resolving this requires knowing that multiplication has higher precedence than addition, or using parentheses `(A + B) * C`.\n\nComputers and calculators evaluate Postfix notation (Reverse Polish Notation, RPN): `A B C * +`.\nIn Postfix:\n- Operands appear in exact calculation sequence.\n- Operators appear immediately after their operands.\n- No parentheses or operator precedence rules are ever required during evaluation!",
        "bulletPoints": [
          "Infix: `3 + 4 * 2`",
          "Postfix: `3 4 2 * +` (Evaluates: 4 * 2 = 8, then 3 + 8 = 11)."
        ]
      },
      {
        "id": "shunting_yard_logic",
        "type": "CONCEPT_EXPLANATION",
        "title": "Dijkstra's Shunting-Yard Algorithm",
        "body": "Invented by Edsger Dijkstra, the Shunting-Yard algorithm converts Infix to Postfix using an operator stack:\n\n1. If token is an Operand: Append directly to output.\n2. If token is '(': Push onto operator stack.\n3. If token is ')': Pop operators from stack to output until matching '(' is found.\n4. If token is Operator op1: While stack top holds operator op2 with higher/equal precedence, pop op2 to output. Then push op1.\n5. End of input: Pop all remaining operators to output.",
        "bulletPoints": [
          "Time Complexity: O(N) single pass over input.",
          "Space Complexity: O(N) operator stack."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Evaluating Postfix Expressions With a Stack",
        "language": "KOTLIN",
        "code": "fun evaluatePostfix(tokens: List<String>): Int {\n    val stack = ArrayDeque<Int>() // Operand stack\n    \n    for (token in tokens) {\n        when (token) {\n            \"+\", \"-\", \"*\", \"/\" -> {\n                val b = stack.removeLast() // Second operand\n                val a = stack.removeLast() // First operand\n                val result = when (token) {\n                    \"+\" -> a + b\n                    \"-\" -> a - b\n                    \"*\" -> a * b\n                    \"/\" -> a / b\n                    else -> 0\n                }\n                stack.addLast(result)\n            }\n            else -> {\n                stack.addLast(token.toInt()) // Operand pushed to stack\n            }\n        }\n    }\n    return stack.removeLast() // Final answer\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 6-18",
            "explanation": "When an operator is encountered, pop the top two numbers, apply operation, and push result back."
          },
          {
            "step": 2,
            "lineRange": "Lines 19-21",
            "explanation": "When a number is encountered, push it onto the operand stack."
          },
          {
            "step": 3,
            "lineRange": "Line 24",
            "explanation": "Final remaining stack value is the fully evaluated mathematical result."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Postfix notation eliminates ambiguous operator precedence and parentheses.",
      "Dijkstra's Shunting-Yard algorithm converts Infix to Postfix in O(N) time.",
      "Postfix evaluation uses an operand stack: pop two, apply operator, push result.",
      "Powers compilers, interpreters, and scientific calculators."
    ],
    "practiceQuestions": [
      {
        "id": "pq_stk_inf_1",
        "question": "What is the equivalent Postfix expression for the Infix expression: 'A + B * C'?",
        "options": [
          "A B C * +",
          "+ A * B C",
          "A B + C *",
          "A B * C +"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Multiplication has higher precedence than addition, so B * C becomes 'B C *'. Then adding A produces 'A B C * +'."
      },
      {
        "id": "pq_stk_inf_2",
        "question": "When evaluating a Postfix expression like '10 4 -', why is the first popped element treated as operand B and the second as operand A?",
        "options": [
          "Because the subtraction operator is non-commutative: a - b != b - a, and 4 was pushed after 10",
          "Because stacks automatically invert signs",
          "Because negative numbers are forbidden",
          "To prevent stack underflow"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Because a stack is LIFO, the second operand (4) was pushed last and is popped first. Subtraction is not commutative (10 - 4 = 6 vs 4 - 10 = -6), so a must be the first operand."
      }
    ]
  },
  "stack_balanced_parentheses": {
    "lessonId": "stack_balanced_parentheses_l1",
    "subtopicId": "stack_balanced_parentheses",
    "title": "Core Theory & Invariants – Balanced Parentheses Matching",
    "subtitle": "Bracket nesting verification, syntax validation, and early rejection invariants",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "learningObjectives": [
      "Understand the Balanced Bracket invariant: every closer matches the most recent opener.",
      "Implement stack-based bracket validation handling '()', '[]', '{}'.",
      "Apply early-exit checks: odd string length and unmatched closing brackets.",
      "Verify final invariant: stack must be completely empty upon string completion."
    ],
    "sections": [
      {
        "id": "parentheses_intro",
        "type": "INTRODUCTION",
        "title": "The Grammar of Matching Brackets",
        "body": "Code editors and compilers validate that code brackets are balanced:\n\n1. Every opening bracket must have a corresponding closing bracket of the same type.\n2. Brackets must close in reverse order of opening (e.g., `{[()]}` is valid, but `{[(])}` is invalid).\n\nBecause the most recently opened bracket must be the first one closed, the problem is a pure manifestation of LIFO stack semantics!",
        "bulletPoints": [
          "Odd Length Rule: A string with an odd number of brackets can NEVER be balanced (instant O(1) rejection)."
        ]
      },
      {
        "id": "parentheses_logic",
        "type": "CONCEPT_EXPLANATION",
        "title": "The Algorithm Rules",
        "body": "Iterate through each character:\n1. If character is an opener `(`, `[`, `{`: push onto stack.\n2. If character is a closer `)`, `]`, `}`:\n   - If stack is empty -> Unmatched closer! Return false.\n   - If stack top doesn't match closer type -> Bracket type mismatch! Return false.\n   - Otherwise, pop the matching opener from the stack.\n3. End of string: If stack is empty, return true. If stack still holds unclosed openers, return false!",
        "bulletPoints": [
          "Time: O(N) single pass.",
          "Space: O(N) stack worst case."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Valid Parentheses in Kotlin",
        "language": "KOTLIN",
        "code": "fun isValidParentheses(s: String): Boolean {\n    if (s.length % 2 != 0) return false // Odd length cannot be balanced!\n    \n    val stack = ArrayDeque<Char>()\n    val matching = mapOf(')' to '(', ']' to '[', '}' to '{')\n    \n    for (ch in s) {\n        if (ch in matching.values) {\n            stack.addLast(ch) // Push opening bracket\n        } else if (ch in matching.keys) {\n            // Unmatched closer or mismatched bracket type\n            if (stack.isEmpty() || stack.removeLast() != matching[ch]) {\n                return false\n            }\n        }\n    }\n    return stack.isEmpty() // Must have no unclosed openers remaining\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Line 2",
            "explanation": "O(1) early exit: strings with odd lengths can never have balanced pairs."
          },
          {
            "step": 2,
            "lineRange": "Lines 8-10",
            "explanation": "Push opening brackets '(', '[', '{' onto stack."
          },
          {
            "step": 3,
            "lineRange": "Lines 11-16",
            "explanation": "For closing brackets, pop stack and confirm opener matches required pair."
          },
          {
            "step": 4,
            "lineRange": "Line 18",
            "explanation": "Confirm stack is empty: lingering openers mean unclosed brackets."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Closing brackets must pair with the most recently opened bracket (LIFO).",
      "Odd-length strings can be rejected immediately in O(1) time.",
      "Stack underflow during a closing bracket means an extra unmatched closer.",
      "Non-empty stack at the end means an unclosed opening bracket."
    ],
    "practiceQuestions": [
      {
        "id": "pq_stk_par_1",
        "question": "Why does a non-empty stack at the end of the bracket validation algorithm mean the string is INVALID?",
        "options": [
          "It indicates at least one opening bracket was never closed",
          "Because valid stacks must self-destruct",
          "Because odd numbers cannot be stored in stacks",
          "Because all closing brackets were duplicated"
        ],
        "correctAnswerIndex": 0,
        "explanation": "If the stack still holds items after reading the entire string, it means an opening bracket like '(' or '{' was opened but never had a matching closing bracket."
      },
      {
        "id": "pq_stk_par_2",
        "question": "What is the time and auxiliary space complexity of the bracket matching algorithm for a string of length N?",
        "options": [
          "O(N) Time, O(N) Space",
          "O(N^2) Time, O(1) Space",
          "O(log N) Time, O(N) Space",
          "O(1) Time, O(1) Space"
        ],
        "correctAnswerIndex": 0,
        "explanation": "The algorithm inspects each of the N characters once in O(N) time. In the worst case (e.g. '(((((('), all N characters are pushed onto the stack, using O(N) space."
      }
    ]
  },
  "stack_applications": {
    "lessonId": "stack_applications_l1",
    "subtopicId": "stack_applications",
    "title": "Core Theory & Invariants – Real-World Applications of Stacks",
    "subtitle": "Call stack execution, monotonic stacks, undo/redo buffers, and syntax trees",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(N)",
    "learningObjectives": [
      "Understand the operating system Call Stack and activation records.",
      "Implement Undo/Redo buffers using dual stacks.",
      "Master the Monotonic Stack pattern for Next Greater Element in O(N) time.",
      "Identify where web browsers and compilers rely on stack invariants."
    ],
    "sections": [
      {
        "id": "stack_apps_intro",
        "type": "INTRODUCTION",
        "title": "Where Stacks Power Modern Computing",
        "body": "Stacks are not just abstract data structures; they are built directly into hardware CPU instruction sets:\n\n1. Program Call Stack: When function A() calls function B(), the CPU pushes A's instruction pointer and local variables onto the call stack. When B() returns, the stack pops back to A.\n2. Undo/Redo (Ctrl+Z / Ctrl+Y): Text editors maintain an Undo Stack and Redo Stack.\n3. Browser History: Forward/Back button navigation.\n4. HTML DOM Parsing: Verifying opening `<p>` and closing `</p>` tags.",
        "bulletPoints": [
          "CPU Stack Pointer (ESP/RSP): Hardware register tracking top of stack."
        ]
      },
      {
        "id": "monotonic_stack_intro",
        "type": "CONCEPT_EXPLANATION",
        "title": "The Monotonic Stack Pattern",
        "body": "A Monotonic Stack maintains elements in strictly increasing or decreasing order.\n\nProblem: Given an array, find the Next Greater Element for every index. A naive nested loop takes O(N^2) time.\n\nWith a monotonic decreasing stack:\n- Iterate through elements.\n- While stack is not empty and current element > arr[stack.top()], pop top and record current element as its Next Greater Element!\n- Push current element onto stack.\n\nEvery element is pushed once and popped at most once: strictly O(N) linear time!",
        "bulletPoints": [
          "Solves Next Greater Element, Daily Temperatures, and Largest Rectangle in Histogram in O(N)."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Next Greater Element Using Monotonic Stack",
        "language": "KOTLIN",
        "code": "fun nextGreaterElement(nums: IntArray): IntArray {\n    val result = IntArray(nums.size) { -1 }\n    val stack = ArrayDeque<Int>() // Stores indices in decreasing order\n    \n    for (i in nums.indices) {\n        // While current element is greater than element at stack top\n        while (stack.isNotEmpty() && nums[i] > nums[stack.last()]) {\n            val poppedIndex = stack.removeLast()\n            result[poppedIndex] = nums[i] // nums[i] is next greater!\n        }\n        stack.addLast(i) // Push current index\n    }\n    return result\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Line 2",
            "explanation": "Initialize result array with -1 sentinel indicating no greater element found."
          },
          {
            "step": 2,
            "lineRange": "Lines 7-10",
            "explanation": "Resolve all pending smaller elements on stack when a larger element arrives."
          },
          {
            "step": 3,
            "lineRange": "Line 11",
            "explanation": "Push current index onto stack to find its future greater element."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "CPU call stacks store function activation records using hardware stack pointers.",
      "Dual stacks power Undo/Redo buffers in modern word processors and IDEs.",
      "Monotonic stacks resolve range queries like Next Greater Element in optimal O(N) time.",
      "HTML, XML, and JSON parsers rely on stacks to validate hierarchical syntax trees."
    ],
    "practiceQuestions": [
      {
        "id": "pq_stk_app_1",
        "question": "Why does the Monotonic Stack algorithm for Next Greater Element run in O(N) instead of O(N^2)?",
        "options": [
          "Each element is pushed onto the stack exactly once and popped at most once across the entire algorithm",
          "Because the array is sorted before processing",
          "Because it skips negative numbers",
          "Because it uses binary search inside the loop"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Even though there is a while loop inside a for loop, no element can be popped more than once. Total push and pop operations cannot exceed 2N, guaranteeing O(N) amortized runtime."
      },
      {
        "id": "pq_stk_app_2",
        "question": "How do text editors implement Undo (Ctrl+Z) and Redo (Ctrl+Y) functionality?",
        "options": [
          "Using two stacks: an Undo stack for recorded actions and a Redo stack for undone actions",
          "Using a binary heap with random eviction",
          "By saving entire file snapshots to disk on every keystroke",
          "Using a circular queue of fixed size 1"
        ],
        "correctAnswerIndex": 0,
        "explanation": "When an action occurs, it is pushed onto the Undo stack. Pressing Undo pops it from Undo and pushes it to Redo. Pressing Redo pops from Redo and pushes back to Undo."
      }
    ]
  },
  "string_traversal": {
    "lessonId": "string_traversal_l1",
    "subtopicId": "string_traversal",
    "title": "Core Theory & Invariants – String Traversal & Manipulation",
    "subtitle": "String immutability, StringBuilder efficiency, and character frequency mapping",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) to O(N)",
    "learningObjectives": [
      "Understand String immutability in Java/Kotlin and why repeated '+=' concatenation creates O(N^2) garbage.",
      "Master StringBuilder for O(1) amortized character appends.",
      "Implement constant-space frequency arrays using character arithmetic (char - 'a').",
      "Navigate Unicode code points and UTF-16 surrogate pairs."
    ],
    "sections": [
      {
        "id": "string_immutability",
        "type": "INTRODUCTION",
        "title": "The String Immutability Trap",
        "body": "In Kotlin and Java, String objects are strictly IMMUTABLE. Once created in memory, their contents can never be altered.\n\nWhen you execute `str += char` inside a loop of size N, the JVM allocates a brand new String and copies all existing characters into it on every single iteration! Total characters copied = 1 + 2 + 3 + ... + N = O(N^2) time and memory churn.\n\nStringBuilder maintains a dynamic character buffer, allowing appends in O(1) amortized time and O(N) total runtime.",
        "bulletPoints": [
          "Naive Concatenation: O(N^2) time with heavy Garbage Collector stress.",
          "StringBuilder: O(N) linear time."
        ]
      },
      {
        "id": "char_arithmetic",
        "type": "CONCEPT_EXPLANATION",
        "title": "Character Index Arithmetic",
        "body": "Characters in memory are stored as numerical ASCII/Unicode values ('a' = 97, 'b' = 98...).\n\nInstead of allocating an expensive HashMap<Char, Int> to count letter frequencies, we can use a fixed-size primitive IntArray of size 26:\nval index = char - 'a'\n\nThis gives instant O(1) lookups with zero heap object allocations and strictly O(1) auxiliary space!",
        "bulletPoints": [
          "Space: IntArray(26) consumes only 104 bytes in RAM.",
          "Direct Access: char - 'a' maps directly to array indices 0..25."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "StringBuilder vs. Frequency Array Mapping",
        "language": "KOTLIN",
        "code": "// 1. Efficient traversal and building with StringBuilder: O(N)\nfun buildProcessedString(input: String): String {\n    val sb = StringBuilder()\n    for (ch in input) {\n        if (ch.isLetterOrDigit()) {\n            sb.append(ch.lowercaseChar())\n        }\n    }\n    return sb.toString()\n}\n\n// 2. Character frequency array: O(N) time, O(1) auxiliary space\nfun countLetterFrequencies(s: String): IntArray {\n    val freq = IntArray(26) // Strictly 26 slots\n    for (ch in s) {\n        if (ch in 'a'..'z') {\n            freq[ch - 'a']++\n        }\n    }\n    return freq\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 2-9",
            "explanation": "StringBuilder accumulates characters in a dynamic buffer without reallocating full strings."
          },
          {
            "step": 2,
            "lineRange": "Lines 13-20",
            "explanation": "Character arithmetic ch - 'a' maps lowercase English letters to bounds 0..25."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Strings are immutable; repeated concatenation inside loops creates O(N^2) time and memory overhead.",
      "Always use StringBuilder for loop-based string modifications.",
      "A fixed 26-element integer array replaces HashMaps for lowercase ASCII frequency counting in O(1) space."
    ],
    "practiceQuestions": [
      {
        "id": "pq_str_trav_1",
        "question": "Why does concatenating a character to a String N times inside a loop (str += ch) result in O(N^2) time complexity?",
        "options": [
          "Because Strings are immutable, so every concatenation copies all existing characters into a newly allocated String",
          "Because strings must be converted to binary on every append",
          "Because character arithmetic takes logarithmic time",
          "Because the JVM synchronizes all string threads"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Due to immutability, each '+=' creates a new String of size k and copies all prior characters, totaling 1 + 2 + ... + N = N(N+1)/2 = O(N^2) operations."
      },
      {
        "id": "pq_str_trav_2",
        "question": "What is the memory complexity of a character frequency counter using 'IntArray(26)' for lowercase English letters?",
        "options": [
          "O(1) Constant Space",
          "O(N) Linear Space",
          "O(26^N)",
          "O(log N)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Because the array length is fixed at 26 regardless of the input string's length N, the space complexity is O(1) constant."
      }
    ]
  },
  "string_reversal": {
    "lessonId": "string_reversal_l1",
    "subtopicId": "string_reversal",
    "title": "Core Theory & Invariants – String Reversal Techniques",
    "subtitle": "Two-pointer in-place character swapping and the word-reversal algorithm",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) to O(N)",
    "learningObjectives": [
      "Reverse a character array in-place using two converging pointers.",
      "Understand why converting String to CharArray is required for mutable in-place swaps.",
      "Master the Sentence Word Reversal problem (reverse each word, then reverse the whole string).",
      "Analyze time complexity: N / 2 swaps = O(N)."
    ],
    "sections": [
      {
        "id": "string_rev_intro",
        "type": "INTRODUCTION",
        "title": "In-Place Character Reversal",
        "body": "Because Strings cannot be mutated directly, in-place reversal is achieved by converting the String into a mutable character array (CharArray):\n1. Initialize left pointer at 0 and right pointer at length - 1.\n2. Swap chars[left] and chars[right].\n3. Increment left and decrement right.\n4. Terminate when left >= right.\n\nThis performs exactly N / 2 swap operations in O(N) time.",
        "bulletPoints": [
          "Swaps: N / 2 operations.",
          "Time: O(N) linear time."
        ]
      },
      {
        "id": "word_reversal_logic",
        "type": "CONCEPT_EXPLANATION",
        "title": "Reverse Words in a Sentence Algorithm",
        "body": "Suppose you must reverse the order of words in 'the sky is blue' to 'blue is sky the' in O(N) time:\n\nStep 1: Reverse each individual word in-place:\n'eht yks si eulb'\n\nStep 2: Reverse the entire string from beginning to end:\n'blue is sky the'!\n\nThis two-pass reversal solves the problem cleanly without allocating separate word lists.",
        "bulletPoints": [
          "Pass 1: O(N) to reverse individual words.",
          "Pass 2: O(N) to reverse entire sentence.",
          "Total Time: O(N) with O(1) auxiliary space (excluding char buffer)."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Two-Pointer In-Place Reversal in Kotlin",
        "language": "KOTLIN",
        "code": "fun reverseString(s: CharArray) {\n    var left = 0\n    var right = s.size - 1\n    while (left < right) {\n        val temp = s[left]\n        s[left] = s[right]\n        s[right] = temp\n        left++\n        right--\n    }\n}\n\nfun reverseWords(sentence: String): String {\n    val chars = sentence.toCharArray()\n    var start = 0\n    for (end in 0..chars.size) {\n        if (end == chars.size || chars[end] == ' ') {\n            reverseSegment(chars, start, end - 1)\n            start = end + 1\n        }\n    }\n    reverseSegment(chars, 0, chars.size - 1)\n    return String(chars)\n}\n\nprivate fun reverseSegment(arr: CharArray, l: Int, r: Int) {\n    var i = l; var j = r\n    while (i < j) {\n        val t = arr[i]; arr[i] = arr[j]; arr[j] = t\n        i++; j--\n    }\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 1-11",
            "explanation": "Standard two-pointer converging swap pattern running in N/2 iterations."
          },
          {
            "step": 2,
            "lineRange": "Lines 14-23",
            "explanation": "Two-step word reversal: reverses each individual word, then reverses whole buffer."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Strings must be converted to CharArray for in-place pointer swapping.",
      "Two-pointer reversal performs N/2 swaps in O(N) time and O(1) auxiliary space.",
      "Word reversal in sentences is accomplished elegantly via word reversal followed by full sentence reversal."
    ],
    "practiceQuestions": [
      {
        "id": "pq_str_rev_1",
        "question": "How many character swap operations does the two-pointer string reversal algorithm perform on a string of length N?",
        "options": [
          "N / 2 swaps",
          "N swaps",
          "N^2 swaps",
          "log2(N) swaps"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Because each swap exchanges two characters simultaneously (one from the left and one from the right), exactly N / 2 swaps are performed."
      },
      {
        "id": "pq_str_rev_2",
        "question": "In the 'reverse words in sentence' algorithm, what is the effect of reversing each word individually and then reversing the entire string?",
        "options": [
          "The words appear in reversed sequence while each word's internal letters return to their original order",
          "The string is converted to uppercase",
          "All vowels are removed",
          "The sentence remains identical to the original"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Reversing each word reverses its letters. Then reversing the full string reverses word positions and simultaneously reverses their letters back to the correct reading order."
      }
    ]
  },
  "string_palindrome": {
    "lessonId": "string_palindrome_l1",
    "subtopicId": "string_palindrome",
    "title": "Core Theory & Invariants – Palindrome Checking",
    "subtitle": "Symmetric boundary verification, two-pointer filtering, and alphanumeric normalization",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1)",
    "learningObjectives": [
      "Understand the formal Palindrome invariant: s[i] == s[N - 1 - i] for all i.",
      "Implement two-pointer validation with early termination on mismatch.",
      "Handle practical real-world edge cases: case-insensitivity and skipping punctuation.",
      "Achieve O(1) auxiliary space without allocating filtered intermediate strings."
    ],
    "sections": [
      {
        "id": "palindrome_intro",
        "type": "INTRODUCTION",
        "title": "What Is a Palindrome?",
        "body": "A palindrome is a sequence that reads identically forward and backward (e.g., 'radar', 'level', 'racecar').\n\nIn technical interviews, palindrome problems typically require validating phrases with spaces and punctuation: 'A man, a plan, a canal: Panama!' is considered valid when ignoring case and non-alphanumeric characters.",
        "bulletPoints": [
          "Symmetry Invariant: Character at left pointer must match character at right pointer.",
          "Boundary: Loop terminates as soon as left >= right."
        ]
      },
      {
        "id": "palindrome_in_place",
        "type": "CONCEPT_EXPLANATION",
        "title": "Zero-Allocation Two-Pointer Filtering",
        "body": "A naive solution creates a new string with punctuation removed, then reverses and compares: consumes O(N) extra memory.\n\nThe optimal two-pointer solution operates directly on the original string in O(1) space:\n- If left character is not alphanumeric, advance left++.\n- If right character is not alphanumeric, decrement right--.\n- When both point to alphanumeric characters, compare case-insensitively.\n- If they mismatch, return false immediately!",
        "bulletPoints": [
          "Early Exit: Returns false on the very first character mismatch.",
          "Auxiliary Space: Strictly O(1)."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "In-Place Valid Palindrome in Kotlin",
        "language": "KOTLIN",
        "code": "fun isPalindrome(s: String): Boolean {\n    var left = 0\n    var right = s.length - 1\n    \n    while (left < right) {\n        // Skip non-alphanumeric characters from left\n        while (left < right && !s[left].isLetterOrDigit()) {\n            left++\n        }\n        // Skip non-alphanumeric characters from right\n        while (left < right && !s[right].isLetterOrDigit()) {\n            right--\n        }\n        \n        // Compare characters case-insensitively\n        if (s[left].lowercaseChar() != s[right].lowercaseChar()) {\n            return false // Mismatch found\n        }\n        left++\n        right--\n    }\n    return true // All pairs matched!\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 6-12",
            "explanation": "Inner while loops skip whitespace and punctuation from both ends in-place."
          },
          {
            "step": 2,
            "lineRange": "Lines 15-17",
            "explanation": "Convert both valid characters to lowercase and check equality; early exit on mismatch."
          },
          {
            "step": 3,
            "lineRange": "Line 21",
            "explanation": "Return true once left and right pointers cross without discrepancy."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "A palindrome possesses identical characters mirrored across its central axis.",
      "Two converging pointers validate palindromes in O(N) time.",
      "Skipping non-alphanumeric characters in-place achieves O(1) auxiliary space.",
      "Early exit terminates execution on the first mismatched character pair."
    ],
    "practiceQuestions": [
      {
        "id": "pq_str_pal_1",
        "question": "What is the auxiliary space complexity of the in-place two-pointer palindrome validation algorithm?",
        "options": [
          "O(1) Constant Space",
          "O(N) Linear Space",
          "O(log N)",
          "O(N^2)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "The algorithm reads directly from the original string and uses only two integer index pointers, creating zero extra memory allocations."
      },
      {
        "id": "pq_str_pal_2",
        "question": "Why is filtering characters using two pointers faster than creating a cleaned string via regex and reversing it?",
        "options": [
          "It avoids allocating extra heap strings and can terminate early on the first mismatch",
          "Because regex cannot process lowercase characters",
          "Because strings cannot be reversed in Kotlin",
          "Because two pointers run on multiple threads"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Regex and string creation allocate new heap objects and copy all characters even if the first two characters mismatch. Two pointers avoid allocation and terminate early on the first discrepancy."
      }
    ]
  },
  "string_anagram": {
    "lessonId": "string_anagram_l1",
    "subtopicId": "string_anagram",
    "title": "Core Theory & Invariants – Anagram Detection",
    "subtitle": "Character frequency balance, sorting comparisons, and prime hashing invariants",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(1) for fixed alphabet",
    "learningObjectives": [
      "Define Anagram invariant: identical multiset of characters with identical frequencies.",
      "Compare Sorting approach O(N log N) vs Frequency Counter approach O(N).",
      "Implement single frequency array optimization (increment for s1, decrement for s2).",
      "Handle early termination checks (length mismatch)."
    ],
    "sections": [
      {
        "id": "anagram_intro",
        "type": "INTRODUCTION",
        "title": "What Is an Anagram?",
        "body": "An anagram is a word or phrase formed by rearranging the letters of a different word or phrase, using all original letters exactly once (e.g., 'listen' and 'silent', 'anagram' and 'nagaram').\n\nTwo strings are valid anagrams if and only if their character frequency distributions are identical.",
        "bulletPoints": [
          "Length Invariant: Strings of different lengths can NEVER be anagrams (instant O(1) early exit).",
          "Multiset Invariant: Each distinct character must appear the exact same number of times."
        ]
      },
      {
        "id": "anagram_approaches",
        "type": "CONCEPT_EXPLANATION",
        "title": "Sorting vs. Frequency Counter",
        "body": "There are two primary algorithms to verify anagrams:\n\n1. Sorting: Sort both strings alphabetically and compare them: s1.sort() == s2.sort(). Time = O(N log N), Space = O(N).\n\n2. Frequency Counter (Optimal): Allocate an IntArray(26). For each character in s1, increment its count. For each character in s2, decrement its count. If all 26 buckets are zero at the end, they are anagrams!\nTime = O(N) linear, Space = O(1) constant.",
        "bulletPoints": [
          "Frequency array solves anagram detection in optimal linear time."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Linear Anagram Detection in Kotlin",
        "language": "KOTLIN",
        "code": "fun isAnagram(s: String, t: String): Boolean {\n    // 1. Length check: instant O(1) early exit\n    if (s.length != t.length) return false\n    \n    // 2. Frequency table for 26 lowercase English letters\n    val counts = IntArray(26)\n    \n    // Increment for s, decrement for t simultaneously\n    for (i in s.indices) {\n        counts[s[i] - 'a']++\n        counts[t[i] - 'a']--\n    }\n    \n    // 3. Verify all frequency balances are zero\n    for (count in counts) {\n        if (count != 0) return false\n    }\n    return true\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Line 3",
            "explanation": "Early exit: strings with unequal lengths cannot be anagrams."
          },
          {
            "step": 2,
            "lineRange": "Lines 9-12",
            "explanation": "Single-pass loop increments count for character in s and decrements for t."
          },
          {
            "step": 3,
            "lineRange": "Lines 15-18",
            "explanation": "Confirm that all frequency slots returned to zero balance in O(1) time."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Strings of unequal length cannot be anagrams: check length first for O(1) rejection.",
      "Sorting strings takes O(N log N) time; frequency counting takes O(N) linear time.",
      "A single 26-slot integer array tracks balance by incrementing for string A and decrementing for string B.",
      "Frequency counting consumes strictly O(1) auxiliary memory for fixed alphabets."
    ],
    "practiceQuestions": [
      {
        "id": "pq_str_ana_1",
        "question": "Why is the frequency counter approach O(N) faster than the sorting approach O(N log N) for anagram detection?",
        "options": [
          "It reads each character in a single pass without rearranging elements into sorted order",
          "Because sorting uses multi-threading",
          "Because frequency arrays run on GPU registers",
          "Because HashMaps run in O(0) time"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Sorting requires O(N log N) comparisons, whereas counting character frequencies scans the string once in O(N) time and checks 26 integer slots in O(1) time."
      },
      {
        "id": "pq_str_ana_2",
        "question": "What is the purpose of incrementing the count for string S and decrementing for string T in the same loop?",
        "options": [
          "If the strings are anagrams, every frequency slot will net exactly zero at the end",
          "It converts negative numbers into positive numbers",
          "It prevents ArrayIndexOutOfBoundsException",
          "It allows searching for palindromes simultaneously"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Because valid anagrams have identical character frequencies, incrementing for S and decrementing for T cancels out every letter, leaving every bucket at zero."
      }
    ]
  },
  "string_pattern_matching": {
    "lessonId": "string_pattern_matching_l1",
    "subtopicId": "string_pattern_matching",
    "title": "Core Theory & Invariants – Pattern Matching & Search",
    "subtitle": "From naive sliding comparisons to the Knuth-Morris-Pratt (KMP) failure function",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(N + M) for KMP, O(N * M) naive",
    "spaceComplexity": "O(M) for KMP LPS array",
    "learningObjectives": [
      "Understand the Substring Search problem: locating pattern P (length M) in text T (length N).",
      "Analyze why Naive Pattern Matching suffers O(N * M) worst-case back-tracking.",
      "Understand the KMP Longest Prefix Suffix (LPS) failure function.",
      "Apply the LPS array to slide the pattern without ever back-tracking the text pointer."
    ],
    "sections": [
      {
        "id": "naive_pattern_intro",
        "type": "INTRODUCTION",
        "title": "The Substring Search Problem",
        "body": "Given a text string T of length N and a pattern string P of length M, find the starting index of P within T.\n\nNaive search aligns P at every index 0 to N - M and compares characters. If a mismatch occurs, it shifts P by only 1 position and restarts comparisons from the beginning of P.\n- Worst Case: Text = 'AAAAAAAAAB', Pattern = 'AAAB'. Takes O(N * M) operations due to repeated back-tracking!",
        "bulletPoints": [
          "Naive Time: O(N * M) worst case.",
          "KMP Time: O(N + M) guaranteed linear time."
        ]
      },
      {
        "id": "kmp_lps_logic",
        "type": "CONCEPT_EXPLANATION",
        "title": "Knuth-Morris-Pratt (KMP) & The LPS Array",
        "body": "Invented by Donald Knuth, James Morris, and Vaughan Pratt, KMP avoids back-tracking the text pointer entirely by precomputing the Longest Proper Prefix which is also a Suffix (LPS array):\n\nLPS[i] stores the length of the longest proper prefix of P[0..i] that matches a suffix of P[0..i].\n\nWhen a mismatch occurs at P[j]:\nInstead of restarting at P[0], we jump to P[LPS[j - 1]]. We already know the first LPS[j - 1] characters match! The text pointer i NEVER moves backward.",
        "bulletPoints": [
          "LPS Precomputation: O(M) time and O(M) space.",
          "Text Search: O(N) time with zero back-tracking.",
          "Total Time: O(N + M)."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Knuth-Morris-Pratt (KMP) Search in Kotlin",
        "language": "KOTLIN",
        "code": "fun kmpSearch(text: String, pattern: String): List<Int> {\n    val matches = mutableListOf<Int>()\n    val n = text.length; val m = pattern.length\n    if (m == 0 || n < m) return matches\n    \n    // 1. Precompute LPS (Longest Prefix Suffix) array\n    val lps = computeLps(pattern)\n    \n    var i = 0 // text pointer (never moves backward!)\n    var j = 0 // pattern pointer\n    \n    while (i < n) {\n        if (text[i] == pattern[j]) {\n            i++; j++\n        }\n        if (j == m) {\n            matches.add(i - j) // Match found at index (i - j)\n            j = lps[j - 1]     // Look for next match\n        } else if (i < n && text[i] != pattern[j]) {\n            if (j != 0) {\n                j = lps[j - 1] // Fall back using LPS without moving i\n            } else {\n                i++\n            }\n        }\n    }\n    return matches\n}\n\nprivate fun computeLps(pattern: String): IntArray {\n    val lps = IntArray(pattern.length)\n    var len = 0; var i = 1\n    while (i < pattern.length) {\n        if (pattern[i] == pattern[len]) {\n            len++; lps[i] = len; i++\n        } else {\n            if (len != 0) len = lps[len - 1] else { lps[i] = 0; i++ }\n        }\n    }\n    return lps\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 29-39",
            "explanation": "computeLps precomputes prefix-suffix overlap for the pattern in O(M) time."
          },
          {
            "step": 2,
            "lineRange": "Lines 11-14",
            "explanation": "Advance both pointers when text[i] matches pattern[j]."
          },
          {
            "step": 3,
            "lineRange": "Lines 18-24",
            "explanation": "On mismatch, jump pattern index j to lps[j-1] while leaving text pointer i stationary."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Naive substring matching takes O(N * M) worst-case time due to repeated back-tracking.",
      "KMP precomputes the LPS (Longest Prefix Suffix) array in O(M) time.",
      "The text pointer in KMP moves strictly forward, ensuring guaranteed O(N + M) total runtime.",
      "Essential for network packet inspection and DNA sequence searching."
    ],
    "practiceQuestions": [
      {
        "id": "pq_str_pat_1",
        "question": "Why does the Knuth-Morris-Pratt (KMP) algorithm guarantee O(N + M) runtime?",
        "options": [
          "The text pointer i never backtracks; on a mismatch, the pattern pointer jumps using the precomputed LPS table",
          "It sorts the text using QuickSort first",
          "It converts the text to a binary search tree",
          "It limits text length to 1,000 characters"
        ],
        "correctAnswerIndex": 0,
        "explanation": "By using the LPS array, KMP shifts the pattern forward and resumes searching from a known overlapping prefix without ever decrementing or rewinding the text pointer i."
      },
      {
        "id": "pq_str_pat_2",
        "question": "What does each entry LPS[i] represent in the KMP algorithm?",
        "options": [
          "The length of the longest proper prefix of pattern[0..i] that is also a suffix of pattern[0..i]",
          "The ASCII value of character at index i",
          "The number of times the pattern appeared in the text",
          "The memory address of the next character"
        ],
        "correctAnswerIndex": 0,
        "explanation": "LPS stands for Longest Proper Prefix which is also a Suffix; it records how many characters of the pattern prefix can be safely reused after a mismatch at position i."
      }
    ]
  },
  "tree_binary": {
    "lessonId": "tree_binary_l1",
    "subtopicId": "tree_binary",
    "title": "Core Theory & Invariants – Binary Tree Fundamentals",
    "subtitle": "Hierarchical node branching where each node has at most two children",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N) traversal",
    "spaceComplexity": "O(h) stack",
    "learningObjectives": [
      "Understand the hierarchical anatomy: Root, Leaf, Edge, Height, and Depth.",
      "Distinguish between Full, Complete, and Perfect Binary Trees.",
      "Calculate tree invariants: maximum nodes at level L = 2^L; maximum nodes for height h = 2^(h+1) - 1.",
      "Represent binary trees in memory using TreeNode objects."
    ],
    "sections": [
      {
        "id": "tree_anatomy",
        "type": "INTRODUCTION",
        "title": "What Is a Binary Tree?",
        "body": "A Binary Tree is a non-linear hierarchical data structure in which each node has at most two children, typically referred to as the 'left child' and the 'right child'.\n\nUnlike arrays and linked lists which represent linear sequential data, trees naturally represent hierarchies like folder file systems, HTML DOM trees, organizational charts, and decision logic.",
        "bulletPoints": [
          "Root: Topmost node without any parent.",
          "Leaf Node: Node with zero children (left == null && right == null).",
          "Edge: Link connecting parent to child.",
          "Height (h): Number of edges on the longest downward path from root to leaf."
        ]
      },
      {
        "id": "tree_classifications",
        "type": "CONCEPT_EXPLANATION",
        "title": "Tree Classifications",
        "body": "Trees are classified by structural completeness:\n\n1. Full Binary Tree: Every node has either 0 or 2 children (no node has only 1 child).\n2. Complete Binary Tree: All levels are completely filled except possibly the last level, and all nodes in the last level are packed as far left as possible (essential for Binary Heaps!).\n3. Perfect Binary Tree: All interior nodes have 2 children and all leaf nodes are at the exact same depth.",
        "bulletPoints": [
          "Maximum nodes at level L: 2^L",
          "Total nodes in perfect tree of height h: 2^(h + 1) - 1"
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "TreeNode Definition & Height Calculation",
        "language": "KOTLIN",
        "code": "class TreeNode<T>(\n    val value: T,\n    var left: TreeNode<T>? = null,\n    var right: TreeNode<T>? = null\n)\n\n// Calculate tree height in O(N) time and O(h) space\nfun <T> treeHeight(root: TreeNode<T>?): Int {\n    if (root == null) return -1 // Height of empty tree is -1 (or 0 if counting nodes)\n    val leftH = treeHeight(root.left)\n    val rightH = treeHeight(root.right)\n    return maxOf(leftH, rightH) + 1\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 1-5",
            "explanation": "TreeNode holds a value and two nullable child references (left and right)."
          },
          {
            "step": 2,
            "lineRange": "Lines 8-13",
            "explanation": "Recursive post-order height calculation: compute left and right child heights, then take max + 1."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Binary trees constrain each node to at most two children (left and right).",
      "Full trees have 0 or 2 children per node; complete trees fill left-to-right.",
      "Height of a balanced tree is O(log N); height of a degenerate skewed tree is O(N).",
      "Forms the structural foundation for BSTs, Heaps, AVL trees, and Tries."
    ],
    "practiceQuestions": [
      {
        "id": "pq_tree_bin_1",
        "question": "What is the maximum number of nodes possible at level L (where root is level 0) in a binary tree?",
        "options": [
          "2^L",
          "2L",
          "L^2",
          "log2(L)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Because each node can branch into at most 2 children, the number of potential nodes doubles at each depth level: Level 0 = 1, Level 1 = 2, Level 2 = 4, Level L = 2^L."
      },
      {
        "id": "pq_tree_bin_2",
        "question": "What defines a 'Complete Binary Tree'?",
        "options": [
          "All levels are completely filled except possibly the last level, where nodes are positioned as far left as possible",
          "Every node has exactly 2 children",
          "All leaves have identical values",
          "The tree has zero edges"
        ],
        "correctAnswerIndex": 0,
        "explanation": "A complete binary tree fills all levels completely except possibly the lowest, which must be packed contiguously from left to right without gaps."
      }
    ]
  },
  "tree_bst": {
    "lessonId": "tree_bst_l1",
    "subtopicId": "tree_bst",
    "title": "Core Theory & Invariants – Binary Search Tree (BST)",
    "subtitle": "The fundamental BST invariant: left < node < right for logarithmic searching",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(h) = O(log N) balanced, O(N) worst",
    "spaceComplexity": "O(h)",
    "learningObjectives": [
      "Master the foundational BST Invariant: all left descendants < node < all right descendants.",
      "Implement search(), insert(), and delete() operations in O(h) time.",
      "Understand In-Order Successor / Predecessor for two-child node deletions.",
      "Observe Degenerate (Skewed) BSTs and understand why self-balancing trees are needed."
    ],
    "sections": [
      {
        "id": "bst_invariant",
        "type": "INTRODUCTION",
        "title": "The Binary Search Tree Invariant",
        "body": "A Binary Search Tree (BST) is a binary tree where every node satisfies a strict mathematical ordering invariant:\n\n1. All nodes in the LEFT subtree have values STRICTLY LESS THAN the node's value.\n2. All nodes in the RIGHT subtree have values STRICTLY GREATER THAN the node's value.\n3. Both left and right subtrees must themselves also be valid Binary Search Trees.\n\nThis ordering property allows discarding half of the remaining tree with every comparison, mirroring Binary Search!",
        "bulletPoints": [
          "Balanced Tree: Height h = O(log N) -> Operations take O(log N) time.",
          "Skewed Tree: Height h = O(N) -> Operations degrade to O(N) linear time."
        ]
      },
      {
        "id": "bst_deletion_cases",
        "type": "CONCEPT_EXPLANATION",
        "title": "The Three Cases of BST Node Deletion",
        "body": "Deleting node X in a BST involves three structural possibilities:\n\n- Case 1 (Leaf Node): Node has 0 children -> Simply unlink it.\n- Case 2 (Single Child): Node has 1 child -> Bypass node by connecting its parent directly to its child.\n- Case 3 (Two Children): Node has 2 children -> Find node's In-Order Successor (smallest node in the right subtree), copy its value into X, and recursively delete the successor node from the right subtree!",
        "bulletPoints": [
          "In-Order Successor is guaranteed to have at most 1 child, making its removal trivial."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "BST Search & Insertion in Kotlin",
        "language": "KOTLIN",
        "code": "class BstNode(val value: Int, var left: BstNode? = null, var right: BstNode? = null)\n\n// O(h) Search: halving search space at each comparison\nfun searchBst(root: BstNode?, target: Int): BstNode? {\n    if (root == null || root.value == target) return root\n    return if (target < root.value) {\n        searchBst(root.left, target)\n    } else {\n        searchBst(root.right, target)\n    }\n}\n\n// O(h) Insert: preserves BST invariant\nfun insertBst(root: BstNode?, value: Int): BstNode {\n    if (root == null) return BstNode(value)\n    if (value < root.value) {\n        root.left = insertBst(root.left, value)\n    } else if (value > root.value) {\n        root.right = insertBst(root.right, value)\n    }\n    return root\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 4-11",
            "explanation": "searchBst compares target to root; branches left if smaller and right if larger."
          },
          {
            "step": 2,
            "lineRange": "Lines 14-22",
            "explanation": "insertBst recurses down to an empty leaf slot and anchors the new node while returning updated subtree."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "BST invariant: every left descendant < node < every right descendant.",
      "Search, insert, and delete take time proportional to tree height O(h).",
      "When balanced, height is O(log N); if inserted in sorted order, height degrades to O(N).",
      "Deleting a node with two children replaces it with its in-order successor."
    ],
    "practiceQuestions": [
      {
        "id": "pq_tree_bst_1",
        "question": "What is the worst-case time complexity of searching in an unbalanced (skewed) Binary Search Tree with N elements?",
        "options": [
          "O(N) Linear Time",
          "O(log N)",
          "O(1)",
          "O(N log N)"
        ],
        "correctAnswerIndex": 0,
        "explanation": "If elements are inserted in already-sorted order (e.g. 1, 2, 3, 4, 5), each node branches only to the right, forming a degenerate linked list of height N with O(N) search time."
      },
      {
        "id": "pq_tree_bst_2",
        "question": "Where is the In-Order Successor of a node X located in a Binary Search Tree?",
        "options": [
          "The leftmost node of X's right subtree (the smallest value greater than X)",
          "The root of the tree",
          "The rightmost node of X's left subtree",
          "X's immediate parent"
        ],
        "correctAnswerIndex": 0,
        "explanation": "The in-order successor is the next largest value in sorted sequence, which is found by moving one step right from X, then walking left as far as possible."
      }
    ]
  },
  "tree_traversal": {
    "lessonId": "tree_traversal_l1",
    "subtopicId": "tree_traversal",
    "title": "Core Theory & Invariants – Tree Traversals Overview",
    "subtitle": "Depth-First Search (DFS) vs. Breadth-First Search (BFS) level-order exploration",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(W) BFS queue, O(h) DFS stack",
    "learningObjectives": [
      "Differentiate between Depth-First Search (DFS) and Breadth-First Search (BFS).",
      "Implement Level-Order Traversal using a FIFO Queue.",
      "Compare memory consumption: BFS tracks tree width W vs DFS tracks tree height h.",
      "Understand where each traversal is optimal."
    ],
    "sections": [
      {
        "id": "traversals_overview",
        "type": "INTRODUCTION",
        "title": "DFS vs. BFS Strategies",
        "body": "Tree traversal is the process of visiting every node in a tree exactly once. There are two overarching strategies:\n\n1. Depth-First Search (DFS): Explores as deep as possible along each branch before backtracking. Subdivided into Inorder, Preorder, and Postorder. Uses a Stack (call stack).\n\n2. Breadth-First Search (BFS) / Level-Order: Explores the tree level by level, visiting all nodes at depth d before proceeding to depth d + 1. Uses a FIFO Queue.",
        "bulletPoints": [
          "DFS Space: O(h) where h is tree height.",
          "BFS Space: O(W) where W is maximum tree width (up to N / 2 nodes at leaf level!)."
        ]
      },
      {
        "id": "traversal_tradeoffs",
        "type": "CONCEPT_EXPLANATION",
        "title": "Choosing Between DFS and BFS",
        "body": "The choice between DFS and BFS depends on the problem structure:\n\n- Use BFS when finding the shortest path or closest node to the root (in an unweighted tree/graph), or when processing nodes level by level.\n- Use DFS when exploring all paths, checking connectivity, evaluating expressions, or when memory is constrained on wide, shallow trees (DFS uses O(h) memory vs BFS O(W)).",
        "bulletPoints": [
          "Deep, narrow trees: BFS consumes O(W) which is small; DFS call stack depth O(h) can be large.",
          "Wide, shallow trees: DFS consumes O(h) which is small; BFS queue O(W) can hold up to N/2 nodes."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Level-Order Traversal (BFS) Using a Queue",
        "language": "KOTLIN",
        "code": "class TreeNode(val value: Int, var left: TreeNode? = null, var right: TreeNode? = null)\n\nfun levelOrderTraversal(root: TreeNode?): List<List<Int>> {\n    val result = mutableListOf<List<Int>>()\n    if (root == null) return result\n    \n    val queue = ArrayDeque<TreeNode>()\n    queue.addLast(root)\n    \n    while (queue.isNotEmpty()) {\n        val levelSize = queue.size\n        val currentLevel = mutableListOf<Int>()\n        \n        repeat(levelSize) {\n            val node = queue.removeFirst()\n            currentLevel.add(node.value)\n            node.left?.let { queue.addLast(it) }\n            node.right?.let { queue.addLast(it) }\n        }\n        result.add(currentLevel)\n    }\n    return result\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 7-8",
            "explanation": "Initialize queue with root node."
          },
          {
            "step": 2,
            "lineRange": "Line 11",
            "explanation": "Snapshot current queue size to process all nodes of current level in batch."
          },
          {
            "step": 3,
            "lineRange": "Lines 16-18",
            "explanation": "Pop each node and enqueue its left and right children for the next level."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "DFS explores vertically down branches; BFS explores horizontally across levels.",
      "Level-order traversal requires a FIFO queue.",
      "All tree traversals visit every node once: O(N) time complexity.",
      "DFS memory is bounded by tree height O(h); BFS memory is bounded by tree width O(W)."
    ],
    "practiceQuestions": [
      {
        "id": "pq_tree_trv_1",
        "question": "Which data structure is required to implement Breadth-First Search (Level-Order) tree traversal?",
        "options": [
          "FIFO Queue",
          "LIFO Stack",
          "Binary Heap",
          "Hash Table"
        ],
        "correctAnswerIndex": 0,
        "explanation": "BFS visits nodes in strict arrival sequence across depth levels, requiring a FIFO Queue to enqueue child nodes and process them in order."
      },
      {
        "id": "pq_tree_trv_2",
        "question": "In a completely balanced binary tree with N nodes, what is the maximum number of nodes stored in the BFS queue at the leaf level?",
        "options": [
          "Approximately N / 2 nodes",
          "log2(N) nodes",
          "N^2 nodes",
          "1 node"
        ],
        "correctAnswerIndex": 0,
        "explanation": "In a balanced binary tree, the final leaf level contains roughly half of all nodes in the entire tree (N / 2), which represents the maximum width W stored in the queue."
      }
    ]
  },
  "tree_inorder": {
    "lessonId": "tree_inorder_l1",
    "subtopicId": "tree_inorder",
    "title": "Core Theory & Invariants – Inorder Traversal (LNR)",
    "subtitle": "Left-Node-Right recursion yielding strictly sorted values on Binary Search Trees",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(h) stack",
    "learningObjectives": [
      "Master the Left-Node-Right (LNR) recursive visitation sequence.",
      "Prove why Inorder traversal on a BST produces strictly ascending sorted order.",
      "Implement iterative Inorder traversal using an explicit Stack.",
      "Use Inorder to validate BST invariants (isSorted verification)."
    ],
    "sections": [
      {
        "id": "inorder_intro",
        "type": "INTRODUCTION",
        "title": "The LNR Sequence",
        "body": "Inorder Traversal visits nodes in Left-Node-Right order:\n1. Recursively traverse the entire LEFT subtree.\n2. Process the current NODE (visit/print/record).\n3. Recursively traverse the entire RIGHT subtree.\n\nBecause the left subtree holds all values smaller than the current node, and the right subtree holds all values larger, performing an Inorder traversal on a Binary Search Tree produces all elements in strictly ASCENDING SORTED ORDER!",
        "bulletPoints": [
          "LNR: Left -> Node -> Right.",
          "BST Invariant: Inorder traversal of any BST yields a sorted sequence."
        ]
      },
      {
        "id": "inorder_applications",
        "type": "CONCEPT_EXPLANATION",
        "title": "BST Validation & Inorder Successor",
        "body": "Because Inorder traversal produces values in strictly non-decreasing sequence on a BST, it provides a clean O(N) verification algorithm:\n\nAs you traverse in LNR order, maintain a variable prevVal. If the current node value is <= prevVal, the tree violates the BST invariant.\n\nFurthermore, finding the Inorder Successor of any node with a right subtree simply requires traversing one step right and then following left pointers to the leaf.",
        "bulletPoints": [
          "BST Invariant Check: curr.value > prev.value at every step.",
          "Kth Smallest Element: Perform inorder traversal and stop at the kth visited node."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Recursive & Iterative Inorder Traversal in Kotlin",
        "language": "KOTLIN",
        "code": "class TreeNode(val value: Int, var left: TreeNode? = null, var right: TreeNode? = null)\n\n// 1. Recursive Inorder Traversal\nfun inorderRecursive(root: TreeNode?, result: MutableList<Int> = mutableListOf()): List<Int> {\n    if (root == null) return result\n    inorderRecursive(root.left, result)  // L\n    result.add(root.value)              // N\n    inorderRecursive(root.right, result) // R\n    return result\n}\n\n// 2. Iterative Inorder Traversal with explicit Stack\nfun inorderIterative(root: TreeNode?): List<Int> {\n    val result = mutableListOf<Int>()\n    val stack = ArrayDeque<TreeNode>()\n    var curr = root\n    \n    while (curr != null || stack.isNotEmpty()) {\n        while (curr != null) {\n            stack.addLast(curr) // Go left as far as possible\n            curr = curr.left\n        }\n        curr = stack.removeLast()\n        result.add(curr.value) // Process node\n        curr = curr.right      // Switch to right subtree\n    }\n    return result\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 5-11",
            "explanation": "Recursive LNR: visit left child, record value, visit right child."
          },
          {
            "step": 2,
            "lineRange": "Lines 18-26",
            "explanation": "Iterative version pushes nodes while walking left, pops top node, records it, and moves right."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Inorder traversal visits in Left -> Node -> Right (LNR) order.",
      "Running Inorder traversal on a BST outputs values in ascending sorted order.",
      "Time complexity is O(N) as each node is visited once.",
      "Auxiliary space is bounded by tree height O(h) for the call stack."
    ],
    "practiceQuestions": [
      {
        "id": "pq_tree_in_1",
        "question": "What is the result of performing an Inorder traversal on a valid Binary Search Tree?",
        "options": [
          "Elements are produced in strictly ascending sorted order",
          "Elements are produced in reverse sorted order",
          "Root is always the very first element visited",
          "Leaves are visited before internal nodes"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Because a BST guarantees Left < Node < Right, visiting Left, then Node, then Right mathematically guarantees all values appear in ascending numerical order."
      },
      {
        "id": "pq_tree_in_2",
        "question": "In the iterative Inorder traversal algorithm, what is the purpose of the inner while loop?",
        "options": [
          "To push all left descendants onto the stack until reaching the leftmost node",
          "To sort the right subtree",
          "To delete leaf nodes",
          "To compute tree depth"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Inorder must process the smallest available node first; the inner loop pushes nodes onto the stack while traversing left until hitting null, so the top of the stack holds the leftmost node."
      }
    ]
  },
  "tree_preorder": {
    "lessonId": "tree_preorder_l1",
    "subtopicId": "tree_preorder",
    "title": "Core Theory & Invariants – Preorder Traversal (NLR)",
    "subtitle": "Node-Left-Right sequence for tree cloning, prefix expressions, and serialization",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(h) stack",
    "learningObjectives": [
      "Master the Node-Left-Right (NLR) visitation sequence.",
      "Use Preorder traversal to serialize trees into flat strings or lists.",
      "Clone/duplicate trees using top-down Preorder copying.",
      "Evaluate Prefix expressions (Polish notation)."
    ],
    "sections": [
      {
        "id": "preorder_intro",
        "type": "INTRODUCTION",
        "title": "The NLR Sequence",
        "body": "Preorder Traversal visits nodes in Node-Left-Right order:\n1. Process the current NODE first.\n2. Recursively traverse the LEFT subtree.\n3. Recursively traverse the RIGHT subtree.\n\nBecause the parent node is processed before any of its children, Preorder is inherently top-down. The root of the tree is ALWAYS the first element in a Preorder traversal!",
        "bulletPoints": [
          "NLR: Node -> Left -> Right.",
          "First Element: The very first element in any preorder traversal is guaranteed to be the tree root."
        ]
      },
      {
        "id": "preorder_use_cases",
        "type": "USE_CASES",
        "title": "Applications of Preorder Traversal",
        "body": "- Tree Serialization: Storing a tree structure to disk or JSON and deserializing it later.\n- Tree Duplication / Cloning: Making an exact copy of a tree requires creating the root first before attaching cloned children.\n- Prefix Expression Trees: Representing mathematical operators before operands (`+ A B`).",
        "bulletPoints": [
          "Time: O(N) visits every node once.",
          "Space: O(h) call stack depth."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Preorder Traversal in Kotlin",
        "language": "KOTLIN",
        "code": "class TreeNode(val value: Int, var left: TreeNode? = null, var right: TreeNode? = null)\n\nfun preorderTraversal(root: TreeNode?, result: MutableList<Int> = mutableListOf()): List<Int> {\n    if (root == null) return result\n    result.add(root.value)                // N: Process current node first\n    preorderTraversal(root.left, result)  // L: Traverse left subtree\n    preorderTraversal(root.right, result) // R: Traverse right subtree\n    return result\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Line 5",
            "explanation": "Record current node's value first before traversing children."
          },
          {
            "step": 2,
            "lineRange": "Lines 6-7",
            "explanation": "Recurse into left child followed by right child."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Preorder visits in Node -> Left -> Right (NLR) sequence.",
      "The root of the tree is always the first element visited.",
      "Essential for tree cloning, JSON/file serialization, and prefix expression evaluation.",
      "Operates in O(N) time with O(h) stack memory."
    ],
    "practiceQuestions": [
      {
        "id": "pq_tree_pre_1",
        "question": "Where is the root node located in a Preorder traversal output?",
        "options": [
          "At index 0 (the very first element)",
          "At the exact middle index",
          "At the last index",
          "It depends on whether the tree is balanced"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Because Preorder processes the Node before traversing Left and Right subtrees (NLR), the root of the tree is always evaluated and output first."
      },
      {
        "id": "pq_tree_pre_2",
        "question": "Why is Preorder traversal preferred when cloning or duplicating a binary tree?",
        "options": [
          "You must create the parent node before you can attach left and right child nodes to it",
          "Because it sorts the nodes automatically",
          "Because it consumes O(1) memory",
          "Because duplicate nodes can only be copied from leaves"
        ],
        "correctAnswerIndex": 0,
        "explanation": "A child node cannot be attached to a parent that does not yet exist; Preorder creates the parent node first (top-down), then recursively constructs and connects the children."
      }
    ]
  },
  "tree_postorder": {
    "lessonId": "tree_postorder_l1",
    "subtopicId": "tree_postorder",
    "title": "Core Theory & Invariants – Postorder Traversal (LRN)",
    "subtitle": "Left-Right-Node bottom-up processing for tree deletion, subtree metrics, and Postfix evaluation",
    "estimatedMinutes": 8,
    "xpReward": 40,
    "timeComplexity": "O(N)",
    "spaceComplexity": "O(h) stack",
    "learningObjectives": [
      "Master the Left-Right-Node (LRN) visitation sequence.",
      "Understand why bottom-up tree operations (calculating subtree size, height) require Postorder.",
      "Safely delete/deallocate trees from leaves up to root.",
      "Evaluate Postfix mathematical syntax trees."
    ],
    "sections": [
      {
        "id": "postorder_intro",
        "type": "INTRODUCTION",
        "title": "The LRN Sequence",
        "body": "Postorder Traversal visits nodes in Left-Right-Node order:\n1. Recursively traverse the LEFT subtree.\n2. Recursively traverse the RIGHT subtree.\n3. Process the current NODE last.\n\nBecause both children are fully processed before the parent is touched, Postorder is inherently bottom-up. The root of the tree is ALWAYS the final element visited!",
        "bulletPoints": [
          "LRN: Left -> Right -> Node.",
          "Bottom-Up: Information bubbles up from leaf nodes to root."
        ]
      },
      {
        "id": "postorder_use_cases",
        "type": "USE_CASES",
        "title": "Why Bottom-Up Processing Requires Postorder",
        "body": "- Deleting Trees: In C/C++, you must deallocate left and right children before freeing the parent node to prevent dangling pointers.\n- Directory Size Calculation: To find the total disk space of a folder, you must sum the sizes of all sub-folders and files first before outputting the folder's total size.\n- Lowest Common Ancestor (LCA): Subtree results must be gathered from both branches before root decides LCA.",
        "bulletPoints": [
          "Time: O(N) visits each node once.",
          "Space: O(h) recursion stack."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "Postorder Traversal in Kotlin",
        "language": "KOTLIN",
        "code": "class TreeNode(val value: Int, var left: TreeNode? = null, var right: TreeNode? = null)\n\nfun postorderTraversal(root: TreeNode?, result: MutableList<Int> = mutableListOf()): List<Int> {\n    if (root == null) return result\n    postorderTraversal(root.left, result)  // L: Traverse left subtree\n    postorderTraversal(root.right, result) // R: Traverse right subtree\n    result.add(root.value)                 // N: Process current node last\n    return result\n}",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 5-6",
            "explanation": "Recurse into left and right subtrees completely before inspecting current node."
          },
          {
            "step": 2,
            "lineRange": "Line 7",
            "explanation": "Process current node only after both children are processed (bottom-up)."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "Postorder visits in Left -> Right -> Node (LRN) order.",
      "The root of the tree is always the final element processed.",
      "Mandatory for bottom-up computations (subtree size, directory disk space, tree height).",
      "Enables safe leaf-to-root memory deallocation."
    ],
    "practiceQuestions": [
      {
        "id": "pq_tree_post_1",
        "question": "Why is Postorder traversal used when computing the total disk space of a folder directory tree?",
        "options": [
          "You must calculate the sizes of all sub-files and sub-folders before you can know the parent folder's total size",
          "Because postorder runs in O(1) time",
          "Because folders are sorted alphabetically",
          "Because postorder skips hidden files"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Calculating total directory size is a bottom-up problem: you cannot report a directory's size until all of its sub-directories and files have been completely summed."
      },
      {
        "id": "pq_tree_post_2",
        "question": "Where is the root node located in a Postorder traversal sequence?",
        "options": [
          "At the very last index of the output",
          "At index 0",
          "At the midpoint",
          "It is omitted entirely"
        ],
        "correctAnswerIndex": 0,
        "explanation": "Because Postorder traverses both Left and Right subtrees before processing the parent Node (LRN), the tree root is the last element recorded."
      }
    ]
  },
  "tree_avl": {
    "lessonId": "tree_avl_l1",
    "subtopicId": "tree_avl",
    "title": "Core Theory & Invariants – AVL Tree & Self-Balancing Trees",
    "subtitle": "Strict height-balanced invariants and the 4 tree rotation cases (LL, RR, LR, RL)",
    "estimatedMinutes": 10,
    "xpReward": 45,
    "timeComplexity": "O(log N) guaranteed in all cases",
    "spaceComplexity": "O(log N) stack",
    "learningObjectives": [
      "Understand the Balance Factor invariant: balance = height(left) - height(right) in {-1, 0, 1}.",
      "Master the four rotation cases: Left-Left (LL), Right-Right (RR), Left-Right (LR), Right-Left (RL).",
      "Learn why tree rotations execute in strictly O(1) pointer updates.",
      "Compare AVL Trees (strictly balanced, faster lookups) against Red-Black Trees (fewer rotations, faster inserts)."
    ],
    "sections": [
      {
        "id": "avl_intro",
        "type": "INTRODUCTION",
        "title": "Why Standard BSTs Fail at Scale",
        "body": "Standard Binary Search Trees have a major flaw: if data is inserted in sorted order (1, 2, 3, 4, 5), the tree degrades into a straight linked list of height N. Search time collapses from O(log N) to O(N)!\n\nInvented in 1962 by Georgy Adelson-Velsky and Evgenii Landis, the AVL Tree was the world's first self-balancing BST. It strictly enforces that the height difference between left and right subtrees of ANY node never exceeds 1.",
        "bulletPoints": [
          "Balance Factor (BF): `height(left) - height(right)`",
          "AVL Invariant: For every node, `BF in {-1, 0, 1}`."
        ]
      },
      {
        "id": "avl_rotations",
        "type": "CONCEPT_EXPLANATION",
        "title": "The 4 Rotation Cases",
        "body": "When an insertion causes a node's Balance Factor to become +2 or -2, the tree rebalances using O(1) pointer rotations:\n\n1. Left-Left (LL) Heavy: Node BF = +2, left child BF >= 0 -> Right Rotation.\n2. Right-Right (RR) Heavy: Node BF = -2, right child BF <= 0 -> Left Rotation.\n3. Left-Right (LR) Heavy: Node BF = +2, left child BF = -1 -> Left Rotate left child, then Right Rotate node.\n4. Right-Left (RL) Heavy: Node BF = -2, right child BF = +1 -> Right Rotate right child, then Left Rotate node.",
        "bulletPoints": [
          "Rotations preserve BST ordering while reducing subtree height by 1 in O(1) time."
        ]
      }
    ],
    "codeExamples": [
      {
        "title": "AVL Tree Left and Right Rotations in Kotlin",
        "language": "KOTLIN",
        "code": "class AvlNode(\n    val value: Int,\n    var left: AvlNode? = null,\n    var right: AvlNode? = null,\n    var height: Int = 1\n)\n\n// O(1) Right Rotation (fixes LL imbalance)\nfun rightRotate(y: AvlNode): AvlNode {\n    val x = y.left!!\n    val t2 = x.right\n    \n    // Perform rotation\n    x.right = y\n    y.left = t2\n    \n    // Update heights\n    y.height = maxOf(height(y.left), height(y.right)) + 1\n    x.height = maxOf(height(x.left), height(x.right)) + 1\n    \n    return x // New root of rotated subtree\n}\n\n// O(1) Left Rotation (fixes RR imbalance)\nfun leftRotate(x: AvlNode): AvlNode {\n    val y = x.right!!\n    val t2 = y.left\n    \n    // Perform rotation\n    y.left = x\n    x.right = t2\n    \n    // Update heights\n    x.height = maxOf(height(x.left), height(x.right)) + 1\n    y.height = maxOf(height(y.left), height(y.right)) + 1\n    \n    return y // New root of rotated subtree\n}\n\nprivate fun height(node: AvlNode?): Int = node?.height ?: 0",
        "stepByStepExplanation": [
          {
            "step": 1,
            "lineRange": "Lines 8-20",
            "explanation": "Right rotation pivots child x above y and reconnects middle subtree t2 to y.left in O(1)."
          },
          {
            "step": 2,
            "lineRange": "Lines 23-35",
            "explanation": "Left rotation pivots child y above x and reconnects middle subtree t2 to x.right in O(1)."
          },
          {
            "step": 3,
            "lineRange": "Lines 17-18",
            "explanation": "Recalculate heights for rotated nodes from their new children."
          }
        ]
      }
    ],
    "keyTakeaways": [
      "AVL trees maintain strict balance by ensuring |height(left) - height(right)| <= 1 at every node.",
      "Guarantees O(log N) search, insert, and delete operations in worst case.",
      "Rebalancing uses 4 rotation cases (LL, RR, LR, RL) that execute in O(1) pointer updates.",
      "AVL trees are strictly more balanced than Red-Black trees, making lookups faster."
    ],
    "practiceQuestions": [
      {
        "id": "pq_tree_avl_1",
        "question": "What is the permissible range for a node's Balance Factor in a valid AVL Tree?",
        "options": [
          "-1, 0, or +1",
          "-2, -1, 0, +1, or +2",
          "Strictly 0",
          "Any positive integer"
        ],
        "correctAnswerIndex": 0,
        "explanation": "An AVL tree requires that the height difference between left and right subtrees never exceeds 1, meaning Balance Factor must be strictly within {-1, 0, 1}."
      },
      {
        "id": "pq_tree_avl_2",
        "question": "Which rotation sequence resolves a Left-Right (LR) imbalance where a node has BF = +2 and its left child has BF = -1?",
        "options": [
          "Left rotate the left child, then Right rotate the parent node",
          "Single right rotation on the parent",
          "Single left rotation on the parent",
          "Double right rotation"
        ],
        "correctAnswerIndex": 0,
        "explanation": "An LR imbalance is a zig-zag shape. It is resolved by first left-rotating the left child to straighten it into an LL line, followed by a right rotation on the parent node."
      }
    ]
  }
};
