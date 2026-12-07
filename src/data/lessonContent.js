/**
 * Structured lesson content matching Android's DsaLessonContent model,
 * explicitly mapped by PHP numeric lesson IDs in algoquest_db.
 */
export const LESSON_CONTENT_BY_ID = {
  102: {
    androidLessonId: 'array_traversal_l1',
    title: 'Core Theory & Invariants – Array Traversal & Linear Search',
    subtitle: 'Visiting every element sequentially in contiguous memory and scanning for targets',
    learningObjectives: [
      'Understand contiguous memory addressing and cache locality during array traversal.',
      'Implement robust boundary-checked forward and reverse linear scans.',
      'Analyze time complexity (Best: O(1), Worst: O(N), Average: O(N)).',
      'Learn when Linear Search is preferred over Binary Search (unsorted or small datasets).',
    ],
    theorySections: [
      {
        heading: 'What Is Array Traversal?',
        explanation:
          'Array traversal is the foundational operation of visiting every element in an array exactly once from start to finish.\n\nBecause arrays are stored contiguously in physical RAM, sequential traversal takes advantage of CPU spatial cache locality: when you read array[0], the CPU hardware automatically loads the next several memory bytes into ultra-fast L1/L2 cache lines.',
        bulletPoints: [
          'Contiguous Memory: Elements arranged consecutively in address space.',
          'Direct Indexing: Reading array[i] is an O(1) pointer arithmetic operation.',
          'Sequential Access: Reading elements 0 through N-1 achieves maximum memory bus throughput.',
        ],
      },
      {
        heading: 'Linear Search Mechanics',
        explanation:
          'Linear Search checks elements sequentially against a target value until either a match is identified or the array boundaries are exhausted.\n\nUnlike Binary Search, Linear Search makes ZERO assumptions about element ordering — it works identically on unsorted, random, or duplicate datasets.',
        bulletPoints: [
          'Best Case O(1): Target is the very first element inspected (index 0).',
          'Worst Case O(N): Target is at the final index or completely absent from the collection.',
          'Average Case O(N): Target resides near the midpoint (N / 2 comparisons).',
        ],
        highlightNote: 'Linear search is the only universal search algorithm for arbitrary unsorted arrays.',
      },
    ],
    codeExample: {
      title: 'Array Traversal and Linear Search in Kotlin',
      language: 'KOTLIN',
      code: `fun linearSearch(arr: IntArray, target: Int): Int {
    for (i in arr.indices) {
        if (arr[i] == target) {
            return i // Found target at index i
        }
    }
    return -1 // Target not present
}

fun printAll(arr: IntArray) {
    for (element in arr) {
        print("$element ")
    }
}`,
      stepByStepExplanations: [
        'Line 2: arr.indices generates safe 0 until arr.size range avoiding IndexOutOfBoundsException.',
        'Lines 3-5: Compare current element to target; immediate return upon first match.',
        'Line 7: Return -1 sentinel value if entire array scanned without match.',
      ],
    },
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    keyTakeaways: [
      'Array traversal accesses contiguous memory, maximizing CPU cache line hit rates.',
      'Linear search operates on unsorted arrays with O(N) worst-case and O(1) space complexity.',
      'Sentinel return values (like -1) unambiguously indicate search misses.',
    ],
    practiceQuestions: [
      {
        id: 'pq_arr_trav_1',
        question: 'Under what scenario does Linear Search achieve its Best Case time complexity of O(1)?',
        options: [
          'When the target element is located at index 0',
          'When the array is already sorted in ascending order',
          'When the target is located in the exact middle of the array',
          'When the array contains exclusively positive integers',
        ],
        correctOptionIndex: 0,
        explanation:
          'If the target is the first element inspected, the loop terminates on iteration 0 after exactly 1 comparison = O(1).',
      },
      {
        id: 'pq_arr_trav_2',
        question: 'Why is sequential array traversal faster in hardware than traversing a linked list of the same length?',
        options: [
          'CPU cache locality loads adjacent array elements together into fast L1/L2 cache lines',
          'Arrays automatically parallelize iterations across all CPU cores',
          'Linked lists require dynamic memory encryption',
          'Array pointers use less voltage than node references',
        ],
        correctOptionIndex: 0,
        explanation:
          'Because arrays occupy contiguous RAM addresses, modern CPU prefetchers load contiguous blocks into high-speed L1/L2 cache, minimizing expensive DRAM access delays.',
      },
    ],
  },

  201: {
    subtitle: 'Converging Left and Right pointers on a sorted array',
    learningObjectives: [
      'Initialize Left at index 0 and Right at index n - 1',
      'Decide which pointer to move based on whether sum < target or sum > target',
      'Solve target-sum problems in O(n) time instead of O(n^2)',
    ],
    theorySections: [
      {
        heading: 'Why Sorted Order Enables Two Pointers',
        explanation:
          'When an array is sorted, increasing Left strictly increases the sum, and decreasing Right strictly decreases the sum. This monotonic property eliminates the need for nested loops.',
        bulletPoints: [
          'If arr[left] + arr[right] == target, we found the pair.',
          'If sum < target, increment left to increase the sum.',
          'If sum > target, decrement right to decrease the sum.',
        ],
        highlightNote: 'The array must be sorted before applying converging Two Pointers.',
      },
    ],
    codeExample: {
      language: 'Kotlin',
      code: `fun twoSumSorted(arr: IntArray, target: Int): Pair<Int, Int>? {
    var left = 0
    var right = arr.lastIndex
    while (left < right) {
        val sum = arr[left] + arr[right]
        when {
            sum == target -> return left to right
            sum < target -> left++
            else -> right--
        }
    }
    return null
}`,
      stepByStepExplanations: [
        'Start left at 0 and right at the last index.',
        'Compare arr[left] + arr[right] with target and move one pointer inward each iteration.',
      ],
    },
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    keyTakeaways: [
      'Converging Two Pointers reduces O(n^2) brute force to O(n) single-pass.',
      'Requires O(1) extra space.',
    ],
  },

  203: {
    subtitle: 'Maintaining a contiguous subarray window in O(n) time',
    learningObjectives: [
      'Reuse the previous window sum instead of recomputing from scratch',
      'Slide fixed-size and dynamic windows across an array',
    ],
    theorySections: [
      {
        heading: 'Fixed & Dynamic Sliding Windows',
        explanation:
          'Instead of recalculating the sum of k elements at every index, add the newly entering element and subtract the element leaving the window.',
        bulletPoints: [
          'Initial window computes the first k elements.',
          'Each slide performs 1 addition and 1 subtraction in O(1) time.',
        ],
        highlightNote: 'windowSum += arr[right] - arr[right - k]',
      },
    ],
    codeExample: {
      language: 'Kotlin',
      code: `fun maxWindowSum(arr: IntArray, k: Int): Int {
    var windowSum = 0
    for (i in 0 until k) windowSum += arr[i]
    var best = windowSum
    for (i in k until arr.size) {
        windowSum += arr[i] - arr[i - k]
        best = maxOf(best, windowSum)
    }
    return best
}`,
      stepByStepExplanations: [
        'Compute the sum of the first k elements.',
        'Slide the window right by adding arr[i] and subtracting arr[i - k].',
      ],
    },
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    keyTakeaways: [
      'Sliding Window avoids redundant overlapping work.',
      'Turns O(n * k) nested loops into O(n) time.',
    ],
  },

  1: {
    subtitle: 'Why Binary Search cuts 1,000,000 checks down to 20',
    learningObjectives: [
      'Contrast O(n) Linear Search with O(log n) Binary Search',
      'Understand why sorted data is required for halving the search space',
    ],
    theorySections: [
      {
        heading: 'The 1M Step Difference',
        explanation:
          'Linear Search inspects elements one by one, taking up to 1,000,000 checks for 1,000,000 items. Binary Search halves the remaining interval on every comparison, finishing in at most 20 checks.',
        bulletPoints: [
          'Linear Search works on unsorted or sorted arrays in O(n) time.',
          'Binary Search requires sorted order and runs in O(log n) time.',
        ],
        highlightNote: 'log2(1,000,000) is approximately 20.',
      },
    ],
    codeExample: {
      language: 'Kotlin',
      code: `fun linearSearch(arr: IntArray, target: Int): Int {
    for (i in arr.indices) {
        if (arr[i] == target) return i
    }
    return -1
}`,
      stepByStepExplanations: [
        'Check each index i from 0 to arr.size - 1.',
        'Return i immediately if arr[i] == target, or -1 if not found.',
      ],
    },
    timeComplexity: 'O(n) linear / O(log n) binary',
    spaceComplexity: 'O(1)',
    keyTakeaways: [
      'Sorting unlocks O(log n) Binary Search.',
      'Halving the search space scales effortlessly to millions of items.',
    ],
  },

  2: {
    subtitle: 'Loop invariants, overflow-safe midpoint, and boundary updates',
    learningObjectives: [
      'Maintain the invariant that target lies within [low..high]',
      'Compute mid = low + (high - low) / 2 safely without integer overflow',
    ],
    theorySections: [
      {
        heading: 'Binary Search Invariants',
        explanation:
          'At the start of each iteration, if the target exists in the array, it must lie within [low..high]. Comparing arr[mid] against target lets us safely discard half of the range.',
        bulletPoints: [
          'Use while (low <= high) so single-element ranges are checked.',
          'If arr[mid] < target, set low = mid + 1.',
          'If arr[mid] > target, set high = mid - 1.',
        ],
        highlightNote: 'mid = low + (high - low) / 2 prevents 32-bit integer overflow.',
      },
    ],
    codeExample: {
      language: 'Kotlin',
      code: `fun binarySearch(arr: IntArray, target: Int): Int {
    var low = 0
    var high = arr.lastIndex
    while (low <= high) {
        val mid = low + (high - low) / 2
        when {
            arr[mid] == target -> return mid
            arr[mid] < target -> low = mid + 1
            else -> high = mid - 1
        }
    }
    return -1
}`,
      stepByStepExplanations: [
        'Initialize low = 0 and high = arr.lastIndex.',
        'Compute overflow-safe mid and narrow [low..high] until found or low > high.',
      ],
    },
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    keyTakeaways: [
      'Always use low + (high - low) / 2 for the midpoint.',
      'Loop terminates when low > high, meaning the target is absent.',
    ],
  },

  4: {
    subtitle: 'Applying Binary Search to a rotated sorted array',
    learningObjectives: [
      'Identify which half of a rotated sorted array is strictly sorted',
      'Decide whether the target lies inside the sorted half',
    ],
    theorySections: [
      {
        heading: 'Finding the Sorted Half',
        explanation:
          'In a rotated sorted array such as [4, 5, 6, 7, 0, 1, 2], at least one half ([low..mid] or [mid..high]) is always strictly sorted. Check that sorted half first to decide which side to discard.',
        bulletPoints: [
          'If arr[low] <= arr[mid], the left half is sorted.',
          'Otherwise, the right half [mid..high] is sorted.',
        ],
        highlightNote: 'Even with rotation, each step still eliminates half the array in O(log n) time.',
      },
    ],
    codeExample: {
      language: 'Kotlin',
      code: `fun searchRotated(nums: IntArray, target: Int): Int {
    var low = 0
    var high = nums.lastIndex
    while (low <= high) {
        val mid = low + (high - low) / 2
        if (nums[mid] == target) return mid
        if (nums[low] <= nums[mid]) {
            if (target in nums[low]..nums[mid]) high = mid - 1 else low = mid + 1
        } else {
            if (target in nums[mid]..nums[high]) low = mid + 1 else high = mid - 1
        }
    }
    return -1
}`,
      stepByStepExplanations: [
        'Check if nums[mid] == target.',
        'Determine whether the left or right half is sorted, then check if target falls in that range.',
      ],
    },
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    keyTakeaways: [
      'One half of a rotated sorted array is always sorted.',
      'Binary Search still achieves O(log n) time.',
    ],
  },
};

