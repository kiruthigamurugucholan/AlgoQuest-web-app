// Exact 65 DSA Catalogue subtopics across 12 categories matching Android DsaTopicCatalogueRepository.kt

export const DSA_CATALOGUE_CATEGORIES = [
  { id: 'programming_basics', name: 'Programming Basics', order: 1 },
  { id: 'arrays', name: 'Arrays', order: 2 },
  { id: 'searching', name: 'Searching', order: 3 },
  { id: 'sorting', name: 'Sorting', order: 4 },
  { id: 'strings', name: 'Strings', order: 5 },
  { id: 'linked_lists', name: 'Linked Lists', order: 6 },
  { id: 'stack', name: 'Stack', order: 7 },
  { id: 'queue', name: 'Queue', order: 8 },
  { id: 'recursion', name: 'Recursion', order: 9 },
  { id: 'trees', name: 'Trees', order: 10 },
  { id: 'graphs', name: 'Graphs', order: 11 },
  { id: 'advanced_algorithms', name: 'Advanced Algorithms', order: 12 },
];

export const DSA_CATALOGUE_SUBTOPICS = [
  // 1. Programming Basics (5)
  { subtopicId: 'prog_intro_ds', categoryId: 'programming_basics', category: 'Programming Basics', title: 'Introduction to Data Structures', difficulty: 'EASY', xpReward: 80, estimatedMinutes: 8, visualizerSlug: 'prog_intro_ds' },
  { subtopicId: 'prog_intro_algo', categoryId: 'programming_basics', category: 'Programming Basics', title: 'Introduction to Algorithms', difficulty: 'EASY', xpReward: 80, estimatedMinutes: 10, visualizerSlug: 'prog_intro_algo' },
  { subtopicId: 'prog_time_complexity', categoryId: 'programming_basics', category: 'Programming Basics', title: 'Time Complexity', difficulty: 'EASY', xpReward: 100, estimatedMinutes: 12, visualizerSlug: 'prog_time_complexity' },
  { subtopicId: 'prog_space_complexity', categoryId: 'programming_basics', category: 'Programming Basics', title: 'Space Complexity', difficulty: 'EASY', xpReward: 100, estimatedMinutes: 10, visualizerSlug: 'prog_space_complexity' },
  { subtopicId: 'prog_big_o', categoryId: 'programming_basics', category: 'Programming Basics', title: 'Big O Notation', difficulty: 'EASY', xpReward: 120, estimatedMinutes: 15, visualizerSlug: 'prog_big_o' },

  // 2. Arrays (6)
  { subtopicId: 'array_traversal', categoryId: 'arrays', category: 'Arrays', title: 'Array Traversal', difficulty: 'EASY', xpReward: 80, estimatedMinutes: 8, visualizerSlug: 'array_traversal' },
  { subtopicId: 'array_insertion', categoryId: 'arrays', category: 'Arrays', title: 'Array Insertion', difficulty: 'EASY', xpReward: 90, estimatedMinutes: 10, visualizerSlug: 'array_insertion' },
  { subtopicId: 'array_deletion', categoryId: 'arrays', category: 'Arrays', title: 'Array Deletion', difficulty: 'EASY', xpReward: 90, estimatedMinutes: 10, visualizerSlug: 'array_deletion' },
  { subtopicId: 'array_operations', categoryId: 'arrays', category: 'Arrays', title: 'Array Operations', difficulty: 'EASY', xpReward: 100, estimatedMinutes: 12, visualizerSlug: 'array_operations' },
  { subtopicId: 'array_two_pointers', categoryId: 'arrays', category: 'Arrays', title: 'Two Pointers', difficulty: 'MEDIUM', xpReward: 150, estimatedMinutes: 15, visualizerSlug: 'two-pointers' },
  { subtopicId: 'array_sliding_window', categoryId: 'arrays', category: 'Arrays', title: 'Sliding Window', difficulty: 'MEDIUM', xpReward: 150, estimatedMinutes: 16, visualizerSlug: 'array_sliding_window' },

  // 3. Searching (4)
  { subtopicId: 'search_linear', categoryId: 'searching', category: 'Searching', title: 'Linear Search', difficulty: 'EASY', xpReward: 80, estimatedMinutes: 8, visualizerSlug: 'search_linear', quizSlug: 'linear_search' },
  { subtopicId: 'search_binary', categoryId: 'searching', category: 'Searching', title: 'Binary Search', difficulty: 'EASY', xpReward: 200, estimatedMinutes: 15, visualizerSlug: 'binary-search', hasQuiz: true, quizLessonId: 5, quizSlug: 'binary_search' },
  { subtopicId: 'search_jump', categoryId: 'searching', category: 'Searching', title: 'Jump Search', difficulty: 'MEDIUM', xpReward: 120, estimatedMinutes: 12, visualizerSlug: 'search_jump' },
  { subtopicId: 'search_interpolation', categoryId: 'searching', category: 'Searching', title: 'Interpolation Search', difficulty: 'HARD', xpReward: 160, estimatedMinutes: 15, visualizerSlug: 'search_interpolation' },

  // 4. Sorting (7)
  { subtopicId: 'sort_bubble', categoryId: 'sorting', category: 'Sorting', title: 'Bubble Sort', difficulty: 'EASY', xpReward: 100, estimatedMinutes: 12, visualizerSlug: 'bubble-sort', quizSlug: 'bubble_sort' },
  { subtopicId: 'sort_selection', categoryId: 'sorting', category: 'Sorting', title: 'Selection Sort', difficulty: 'EASY', xpReward: 100, estimatedMinutes: 12, visualizerSlug: 'sort_selection', quizSlug: 'selection_sort' },
  { subtopicId: 'sort_insertion', categoryId: 'sorting', category: 'Sorting', title: 'Insertion Sort', difficulty: 'EASY', xpReward: 110, estimatedMinutes: 14, visualizerSlug: 'sort_insertion', quizSlug: 'insertion_sort' },
  { subtopicId: 'sort_merge', categoryId: 'sorting', category: 'Sorting', title: 'Merge Sort', difficulty: 'MEDIUM', xpReward: 160, estimatedMinutes: 18, visualizerSlug: 'sort_merge', quizSlug: 'merge_sort' },
  { subtopicId: 'sort_quick', categoryId: 'sorting', category: 'Sorting', title: 'Quick Sort', difficulty: 'MEDIUM', xpReward: 180, estimatedMinutes: 20, visualizerSlug: 'sort_quick', quizSlug: 'quick_sort' },
  { subtopicId: 'sort_heap', categoryId: 'sorting', category: 'Sorting', title: 'Heap Sort', difficulty: 'HARD', xpReward: 200, estimatedMinutes: 18, visualizerSlug: 'sort_heap' },
  { subtopicId: 'sort_counting', categoryId: 'sorting', category: 'Sorting', title: 'Counting Sort', difficulty: 'MEDIUM', xpReward: 150, estimatedMinutes: 15, visualizerSlug: 'sort_counting' },

  // 5. Strings (5)
  { subtopicId: 'string_traversal', categoryId: 'strings', category: 'Strings', title: 'String Traversal', difficulty: 'EASY', xpReward: 80, estimatedMinutes: 8, visualizerSlug: 'string_traversal' },
  { subtopicId: 'string_reversal', categoryId: 'strings', category: 'Strings', title: 'String Reversal', difficulty: 'EASY', xpReward: 90, estimatedMinutes: 10, visualizerSlug: 'string_reversal' },
  { subtopicId: 'string_palindrome', categoryId: 'strings', category: 'Strings', title: 'Palindrome Checking', difficulty: 'EASY', xpReward: 100, estimatedMinutes: 10, visualizerSlug: 'string_palindrome' },
  { subtopicId: 'string_anagram', categoryId: 'strings', category: 'Strings', title: 'Anagram Checking', difficulty: 'MEDIUM', xpReward: 120, estimatedMinutes: 12, visualizerSlug: 'string_anagram' },
  { subtopicId: 'string_pattern_matching', categoryId: 'strings', category: 'Strings', title: 'Pattern Matching', difficulty: 'HARD', xpReward: 200, estimatedMinutes: 20, visualizerSlug: 'string_pattern_matching' },

  // 6. Linked Lists (5)
  { subtopicId: 'll_singly', categoryId: 'linked_lists', category: 'Linked Lists', title: 'Singly Linked List', difficulty: 'EASY', xpReward: 100, estimatedMinutes: 12, visualizerSlug: 'll_singly', quizSlug: 'linked_list' },
  { subtopicId: 'll_doubly', categoryId: 'linked_lists', category: 'Linked Lists', title: 'Doubly Linked List', difficulty: 'MEDIUM', xpReward: 130, estimatedMinutes: 15, visualizerSlug: 'll_doubly' },
  { subtopicId: 'll_circular', categoryId: 'linked_lists', category: 'Linked Lists', title: 'Circular Linked List', difficulty: 'MEDIUM', xpReward: 130, estimatedMinutes: 14, visualizerSlug: 'll_circular' },
  { subtopicId: 'll_insertion_deletion', categoryId: 'linked_lists', category: 'Linked Lists', title: 'Insertion and Deletion', difficulty: 'EASY', xpReward: 110, estimatedMinutes: 12, visualizerSlug: 'll_insertion_deletion' },
  { subtopicId: 'll_reversal', categoryId: 'linked_lists', category: 'Linked Lists', title: 'Linked List Reversal', difficulty: 'MEDIUM', xpReward: 160, estimatedMinutes: 16, visualizerSlug: 'll_reversal' },

  // 7. Stack (5)
  { subtopicId: 'stack_operations', categoryId: 'stack', category: 'Stack', title: 'Stack Operations', difficulty: 'EASY', xpReward: 90, estimatedMinutes: 10, visualizerSlug: 'stack_operations', quizSlug: 'stack' },
  { subtopicId: 'stack_push_pop', categoryId: 'stack', category: 'Stack', title: 'Push and Pop', difficulty: 'EASY', xpReward: 90, estimatedMinutes: 10, visualizerSlug: 'stack_push_pop' },
  { subtopicId: 'stack_infix_postfix', categoryId: 'stack', category: 'Stack', title: 'Infix to Postfix', difficulty: 'MEDIUM', xpReward: 150, estimatedMinutes: 16, visualizerSlug: 'stack_infix_postfix' },
  { subtopicId: 'stack_balanced_parentheses', categoryId: 'stack', category: 'Stack', title: 'Balanced Parentheses', difficulty: 'EASY', xpReward: 110, estimatedMinutes: 12, visualizerSlug: 'stack_balanced_parentheses' },
  { subtopicId: 'stack_applications', categoryId: 'stack', category: 'Stack', title: 'Applications of Stack', difficulty: 'MEDIUM', xpReward: 130, estimatedMinutes: 14, visualizerSlug: 'stack_applications' },

  // 8. Queue (4)
  { subtopicId: 'queue_simple', categoryId: 'queue', category: 'Queue', title: 'Simple Queue', difficulty: 'EASY', xpReward: 90, estimatedMinutes: 10, visualizerSlug: 'queue_simple', quizSlug: 'queue' },
  { subtopicId: 'queue_circular', categoryId: 'queue', category: 'Queue', title: 'Circular Queue', difficulty: 'MEDIUM', xpReward: 130, estimatedMinutes: 14, visualizerSlug: 'queue_circular' },
  { subtopicId: 'queue_priority', categoryId: 'queue', category: 'Queue', title: 'Priority Queue', difficulty: 'MEDIUM', xpReward: 160, estimatedMinutes: 16, visualizerSlug: 'queue_priority' },
  { subtopicId: 'queue_deque', categoryId: 'queue', category: 'Queue', title: 'Deque', difficulty: 'MEDIUM', xpReward: 140, estimatedMinutes: 14, visualizerSlug: 'queue_deque' },

  // 9. Recursion (5)
  { subtopicId: 'rec_intro', categoryId: 'recursion', category: 'Recursion', title: 'Introduction to Recursion', difficulty: 'EASY', xpReward: 100, estimatedMinutes: 12, visualizerSlug: 'rec_intro' },
  { subtopicId: 'rec_factorial', categoryId: 'recursion', category: 'Recursion', title: 'Factorial', difficulty: 'EASY', xpReward: 90, estimatedMinutes: 10, visualizerSlug: 'rec_factorial' },
  { subtopicId: 'rec_fibonacci', categoryId: 'recursion', category: 'Recursion', title: 'Fibonacci Series', difficulty: 'EASY', xpReward: 110, estimatedMinutes: 14, visualizerSlug: 'rec_fibonacci' },
  { subtopicId: 'rec_binary_search', categoryId: 'recursion', category: 'Recursion', title: 'Recursive Binary Search', difficulty: 'MEDIUM', xpReward: 130, estimatedMinutes: 14, visualizerSlug: 'rec_binary_search' },
  { subtopicId: 'rec_tower_of_hanoi', categoryId: 'recursion', category: 'Recursion', title: 'Tower of Hanoi', difficulty: 'HARD', xpReward: 180, estimatedMinutes: 18, visualizerSlug: 'rec_tower_of_hanoi' },

  // 10. Trees (7)
  { subtopicId: 'tree_binary', categoryId: 'trees', category: 'Trees', title: 'Binary Trees', difficulty: 'EASY', xpReward: 110, estimatedMinutes: 12, visualizerSlug: 'tree_binary', quizSlug: 'binary_tree' },
  { subtopicId: 'tree_bst', categoryId: 'trees', category: 'Trees', title: 'Binary Search Trees', difficulty: 'MEDIUM', xpReward: 150, estimatedMinutes: 16, visualizerSlug: 'tree_bst', quizSlug: 'binary_search_tree' },
  { subtopicId: 'tree_traversal', categoryId: 'trees', category: 'Trees', title: 'Tree Traversal', difficulty: 'EASY', xpReward: 110, estimatedMinutes: 12, visualizerSlug: 'tree_traversal' },
  { subtopicId: 'tree_inorder', categoryId: 'trees', category: 'Trees', title: 'Inorder Traversal', difficulty: 'EASY', xpReward: 110, estimatedMinutes: 12, visualizerSlug: 'tree_inorder' },
  { subtopicId: 'tree_preorder', categoryId: 'trees', category: 'Trees', title: 'Preorder Traversal', difficulty: 'EASY', xpReward: 110, estimatedMinutes: 12, visualizerSlug: 'tree_preorder' },
  { subtopicId: 'tree_postorder', categoryId: 'trees', category: 'Trees', title: 'Postorder Traversal', difficulty: 'EASY', xpReward: 110, estimatedMinutes: 12, visualizerSlug: 'tree_postorder' },
  { subtopicId: 'tree_avl', categoryId: 'trees', category: 'Trees', title: 'AVL Trees', difficulty: 'HARD', xpReward: 200, estimatedMinutes: 20, visualizerSlug: 'tree_avl' },

  // 11. Graphs (6)
  { subtopicId: 'graph_representation', categoryId: 'graphs', category: 'Graphs', title: 'Graph Representation', difficulty: 'EASY', xpReward: 110, estimatedMinutes: 12, visualizerSlug: 'graph_representation', quizSlug: 'graph' },
  { subtopicId: 'graph_bfs', categoryId: 'graphs', category: 'Graphs', title: 'Breadth First Search', difficulty: 'MEDIUM', xpReward: 160, estimatedMinutes: 16, visualizerSlug: 'graph_bfs', quizSlug: 'breadth_first_search' },
  { subtopicId: 'graph_dfs', categoryId: 'graphs', category: 'Graphs', title: 'Depth First Search', difficulty: 'MEDIUM', xpReward: 160, estimatedMinutes: 16, visualizerSlug: 'graph_dfs', quizSlug: 'depth_first_search' },
  { subtopicId: 'graph_shortest_path', categoryId: 'graphs', category: 'Graphs', title: 'Shortest Path', difficulty: 'MEDIUM', xpReward: 160, estimatedMinutes: 16, visualizerSlug: 'graph_shortest_path' },
  { subtopicId: 'graph_dijkstra', categoryId: 'graphs', category: 'Graphs', title: "Dijkstra's Algorithm", difficulty: 'HARD', xpReward: 200, estimatedMinutes: 20, visualizerSlug: 'graph_dijkstra', quizSlug: 'dijkstra' },
  { subtopicId: 'graph_mst', categoryId: 'graphs', category: 'Graphs', title: 'Minimum Spanning Tree', difficulty: 'HARD', xpReward: 200, estimatedMinutes: 20, visualizerSlug: 'graph_mst' },

  // 12. Advanced Algorithms (6)
  { subtopicId: 'adv_greedy', categoryId: 'advanced_algorithms', category: 'Advanced Algorithms', title: 'Greedy Algorithms', difficulty: 'HARD', xpReward: 150, estimatedMinutes: 15, visualizerSlug: 'adv_greedy' },
  { subtopicId: 'adv_dp', categoryId: 'advanced_algorithms', category: 'Advanced Algorithms', title: 'Dynamic Programming', difficulty: 'HARD', xpReward: 250, estimatedMinutes: 22, visualizerSlug: 'adv_dp' },
  { subtopicId: 'adv_backtracking', categoryId: 'advanced_algorithms', category: 'Advanced Algorithms', title: 'Backtracking', difficulty: 'HARD', xpReward: 220, estimatedMinutes: 20, visualizerSlug: 'adv_backtracking' },
  { subtopicId: 'adv_divide_conquer', categoryId: 'advanced_algorithms', category: 'Advanced Algorithms', title: 'Divide and Conquer', difficulty: 'MEDIUM', xpReward: 160, estimatedMinutes: 16, visualizerSlug: 'adv_divide_conquer' },
  { subtopicId: 'adv_hashing', categoryId: 'advanced_algorithms', category: 'Advanced Algorithms', title: 'Hashing', difficulty: 'MEDIUM', xpReward: 120, estimatedMinutes: 14, visualizerSlug: 'adv_hashing', quizSlug: 'hash_table' },
  { subtopicId: 'adv_heap_pq', categoryId: 'advanced_algorithms', category: 'Advanced Algorithms', title: 'Heap and Priority Queue', difficulty: 'HARD', xpReward: 200, estimatedMinutes: 18, visualizerSlug: 'adv_heap_pq', quizSlug: 'heap' },
];


const PHP_LESSON_MAP = {
  array_operations: { topicId: 1, lessonId: 101 },
  array_traversal: { topicId: 1, lessonId: 102 },
  array_two_pointers: { topicId: 2, lessonId: 201 },
  array_sliding_window: { topicId: 2, lessonId: 203 },
  search_linear: { topicId: 3, lessonId: 1 },
  search_binary: { topicId: 3, lessonId: 2 },
};

const CURATED_RESOURCE_MAP = {
  array_traversal: 'array',
  array_insertion: 'array',
  array_deletion: 'array',
  array_operations: 'array',
  array_two_pointers: 'array',
  array_sliding_window: 'array',
  search_linear: 'linear_search',
  search_binary: 'binary_search',
  search_jump: 'binary_search',
  search_interpolation: 'binary_search',
  sort_bubble: 'bubble_sort',
  sort_selection: 'selection_sort',
  sort_insertion: 'insertion_sort',
  sort_merge: 'merge_sort',
  sort_quick: 'quick_sort',
  sort_heap: 'merge_sort',
  sort_counting: 'bubble_sort',
  ll_singly: 'linked_list',
  ll_doubly: 'linked_list',
  ll_circular: 'linked_list',
  ll_insertion_deletion: 'linked_list',
  ll_reversal: 'linked_list',
  stack_operations: 'stack',
  stack_push_pop: 'stack',
  stack_infix_postfix: 'stack',
  stack_balanced_parentheses: 'stack',
  stack_applications: 'stack',
  queue_simple: 'queue',
  queue_circular: 'queue',
  queue_priority: 'queue',
  queue_deque: 'queue',
  rec_intro: 'recursion',
  rec_factorial: 'recursion',
  rec_fibonacci: 'recursion',
  rec_binary_search: 'recursion',
  rec_tower_of_hanoi: 'recursion',
  tree_binary: 'binary_tree',
  tree_bst: 'tree',
  tree_traversal: 'tree',
  tree_inorder: 'tree',
  tree_preorder: 'tree',
  tree_postorder: 'tree',
  tree_avl: 'tree',
  graph_representation: 'graph',
  graph_bfs: 'bfs',
  graph_dfs: 'dfs',
  graph_shortest_path: 'bfs',
  graph_dijkstra: 'graph',
  graph_mst: 'graph',
  adv_greedy: 'greedy_algorithm',
  adv_dp: 'dynamic_programming',
  adv_backtracking: 'recursion',
  adv_divide_conquer: 'merge_sort',
  adv_hashing: 'hash_table',
  adv_heap_pq: 'tree',
};

export function getCatalogueLessonTarget(sub) {
  if (!sub) return { route: '/quest-map', phpLessonId: null, resourceSlug: null };
  const phpMatch = PHP_LESSON_MAP[sub.subtopicId];
  const resourceSlug = CURATED_RESOURCE_MAP[sub.subtopicId] || null;
  if (phpMatch) {
    return {
      route: `/lesson/${phpMatch.topicId}/${phpMatch.lessonId}`,
      topicId: phpMatch.topicId,
      phpLessonId: phpMatch.lessonId,
      resourceSlug,
    };
  }
  return {
    route: `/lesson/catalogue/${sub.subtopicId}${resourceSlug ? `?resource=${resourceSlug}` : ''}`,
    topicId: 'catalogue',
    phpLessonId: null,
    resourceSlug,
  };
}
