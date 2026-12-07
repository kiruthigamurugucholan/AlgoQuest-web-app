import { VISUALIZER_ALGORITHMS } from './visualizerEngine.js';

export const CODE_TEMPLATES = {
  'binary-search': {
    Kotlin: {
      code: `fun binarySearch(arr: IntArray, target: Int): Int {
    var low = 0
    var high = arr.lastIndex
    while (low <= high) {
        val mid = low + (high - low) / 2
        if (arr[mid] == target) return mid
        if (arr[mid] < target) low = mid + 1
        else high = mid - 1
    }
    return -1
}`,
      lines: { INIT: [2, 3], COMPARE: [5, 7], FOUND: [6], UPDATE: [7, 8], NOT_FOUND: [10] },
      explanations: {
        INIT: 'Initialize low = 0 and high = arr.lastIndex.',
        COMPARE: 'Compute mid = low + (high - low) / 2 and compare arr[mid] with target.',
        FOUND: 'arr[mid] == target is true, so return mid.',
        UPDATE: 'Narrow the search bounds (low = mid + 1 or high = mid - 1).',
        NOT_FOUND: 'Loop ended with low > high; return -1.',
      },
    },
    Python: {
      code: `def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`,
      lines: { INIT: [2], COMPARE: [4, 7], FOUND: [6], UPDATE: [8, 10], NOT_FOUND: [11] },
      explanations: {
        INIT: 'Initialize low, high = 0, len(arr) - 1.',
        COMPARE: 'Compute mid = (low + high) // 2 and compare arr[mid] with target.',
        FOUND: 'arr[mid] == target is True, so return mid.',
        UPDATE: 'Update low = mid + 1 or high = mid - 1 to discard half the range.',
        NOT_FOUND: 'Loop ended with low > high; return -1.',
      },
    },
    Java: {
      code: `public static int binarySearch(int[] arr, int target) {
    int low = 0, high = arr.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
      lines: { INIT: [2], COMPARE: [4, 6], FOUND: [5], UPDATE: [6, 7], NOT_FOUND: [9] },
      explanations: {
        INIT: 'Initialize low = 0 and high = arr.length - 1.',
        COMPARE: 'Compute mid = low + (high - low) / 2 using integer division and compare arr[mid] with target.',
        FOUND: 'arr[mid] == target is true, so return mid.',
        UPDATE: 'Update low = mid + 1 or high = mid - 1 to discard half the range.',
        NOT_FOUND: 'Loop ended with low > high; return -1.',
      },
    },
  },
  'bubble-sort': {
    Kotlin: {
      code: `fun bubbleSort(arr: IntArray) {
    for (i in 0 until arr.size - 1) {
        for (j in 0 until arr.size - i - 1) {
            if (arr[j] > arr[j + 1]) {
                val tmp = arr[j]
                arr[j] = arr[j + 1]
                arr[j + 1] = tmp
            }
        }
    }
}`,
      lines: { INIT: 2, COMPARE: 4, SWAP: 5, COMPLETE: 10 },
    },
    Python: {
      code: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr`,
      lines: { INIT: 3, COMPARE: 5, SWAP: 6, COMPLETE: 7 },
    },
    Java: {
      code: `public static void bubbleSort(int[] arr) {
    for (int i = 0; i < arr.length - 1; i++) {
        for (int j = 0; j < arr.length - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int tmp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = tmp;
            }
        }
    }
}`,
      lines: { INIT: 2, COMPARE: 4, SWAP: 5, COMPLETE: 10 },
    },
  },
  'two-pointers': {
    Kotlin: {
      code: `fun twoPointers(arr: IntArray, target: Int): Pair<Int, Int>? {
    var left = 0
    var right = arr.lastIndex
    while (left < right) {
        val sum = arr[left] + arr[right]
        if (sum == target) return left to right
        if (sum < target) left++ else right--
    }
    return null
}`,
      lines: { INITIALIZE: 2, COMPARE: 5, FOUND: 6, COMPLETE: 9 },
    },
    Python: {
      code: `def two_pointers(arr, target):
    left, right = 0, len(arr) - 1
    while left < right:
        s = arr[left] + arr[right]
        if s == target:
            return [left, right]
        elif s < target:
            left += 1
        else:
            right -= 1
    return None`,
      lines: { INITIALIZE: 2, COMPARE: 4, FOUND: 6, COMPLETE: 11 },
    },
    Java: {
      code: `public static int[] twoPointers(int[] arr, int target) {
    int left = 0, right = arr.length - 1;
    while (left < right) {
        int sum = arr[left] + arr[right];
        if (sum == target) return new int[]{left, right};
        if (sum < target) left++; else right--;
    }
    return null;
}`,
      lines: { INITIALIZE: 2, COMPARE: 4, FOUND: 5, COMPLETE: 8 },
    },
  },
};

export function getTemplateFor(algId, language, fallbackCode) {
  const entry = CODE_TEMPLATES[algId]?.[language];
  if (entry) return entry;
  const fromAlgorithm = VISUALIZER_ALGORITHMS[algId]?.templates?.[language];
  if (fromAlgorithm) return fromAlgorithm;
  return { code: fallbackCode, lines: {} };
}

