// Searching (4) + Sorting (7) visualizer scenarios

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

export const SEARCHING_AND_SORTING_ALGORITHMS = {
  'binary-search': {
    id: 'binary-search',
    androidId: 'search_binary',
    name: 'Binary Search',
    category: 'Searching',
    vizType: 'SEARCH',
    timeComplexity: 'O(log N)',
    spaceComplexity: 'O(1)',
    defaultArray: '2, 7, 11, 15, 22, 38, 45',
    defaultTarget: '38',
    hasTarget: true,
    supportsCustomInput: true,
    code: `fun binarySearch(arr: IntArray, target: Int): Int {\n    var low = 0\n    var high = arr.lastIndex\n    while (low <= high) {\n        val mid = low + (high - low) / 2\n        if (arr[mid] == target) return mid\n        if (arr[mid] < target) low = mid + 1\n        else high = mid - 1\n    }\n    return -1\n}`,
    generateSteps(arrInput, targetInput) {
      const arr = [...arrInput].sort((a, b) => a - b);
      const target = Number.isFinite(targetInput) ? targetInput : arr[Math.floor(arr.length / 2)];
      const steps = [];
      let low = 0;
      let high = arr.length - 1;
      const eliminated = new Set();

      steps.push(
        makeStep({
          action: 'INIT',
          array: arr,
          pointers: { [low]: 'L', [high]: 'H' },
          variables: { low, high, target },
          codeLine: 2,
          codeExplanation: 'Initialize low to 0 and high to the last index of the sorted array.',
          what: `Initialize low = 0, high = ${high}, target = ${target}.`,
          why: `Binary Search starts with the full sorted range [0..${high}] so it can repeatedly check the midpoint.`,
          stateChange: `Search bounds set to [0..${high}].`,
          next: 'Compute the midpoint index mid and inspect arr[mid].',
          takeaway: 'Every comparison cuts the remaining search space in half.',
        })
      );

      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        steps.push(
          makeStep({
            action: 'COMPARE',
            array: arr,
            pointers: { [low]: 'L', [mid]: 'M', [high]: 'H' },
            highlighted: [mid],
            eliminated: [...eliminated],
            variables: { low, mid, high, 'arr[mid]': arr[mid], target },
            codeLine: 4,
            codeExplanation: 'Calculate mid and compare arr[mid] with target.',
            what: `Compare arr[${mid}] (${arr[mid]}) with target ${target}.`,
            why: `Checking the midpoint (index ${mid}) lets Binary Search decide which half of the sorted array can be safely discarded.`,
            stateChange: `Midpoint set to index ${mid} (value ${arr[mid]}).`,
            next: arr[mid] === target ? 'Return mid as the found index.' : 'Update low or high to discard half the range.',
            takeaway: 'Every comparison cuts the remaining search space in half.',
          })
        );

        if (arr[mid] === target) {
          steps.push(
            makeStep({
              action: 'FOUND',
              array: arr,
              pointers: { [mid]: 'FOUND' },
              highlighted: [mid],
              eliminated: [...eliminated],
              foundIndex: mid,
              variables: { foundIndex: mid, target },
              codeLine: 5,
              what: `The target value ${target} was found at index ${mid}.`,
              why: `The middle element at index ${mid} matched the target (${target}), so the search terminated successfully.`,
              stateChange: `Target located at index ${mid}.`,
              next: 'Algorithm complete.',
              takeaway: 'When arr[mid] == target, Binary Search returns the middle index in O(log N) time.',
            })
          );
          return steps;
        }

        if (arr[mid] < target) {
          for (let i = low; i <= mid; i++) eliminated.add(i);
          low = mid + 1;
          steps.push(
            makeStep({
              action: 'UPDATE',
              array: arr,
              pointers: low <= high ? { [low]: 'L', [high]: 'H' } : {},
              eliminated: [...eliminated],
              variables: { low, high, target },
              codeLine: 6,
              what: `${arr[mid]} < ${target}, so move low to ${low}.`,
              why: 'Because the sorted order guarantees the target cannot be in the left half, updating low eliminates it.',
              stateChange: `Left half [0..${mid}] eliminated; new range [${low}..${high}].`,
              next: low <= high ? 'Compute the new midpoint.' : 'Terminate search.',
              takeaway: 'Every comparison cuts the remaining search space in half.',
            })
          );
        } else {
          for (let i = mid; i <= high; i++) eliminated.add(i);
          high = mid - 1;
          steps.push(
            makeStep({
              action: 'UPDATE',
              array: arr,
              pointers: low <= high ? { [low]: 'L', [high]: 'H' } : {},
              eliminated: [...eliminated],
              variables: { low, high, target },
              codeLine: 7,
              what: `${arr[mid]} > ${target}, so move high to ${high}.`,
              why: 'Because the sorted order guarantees the target cannot be in the right half, updating high eliminates it.',
              stateChange: `Right half [${mid}..end] eliminated; new range [${low}..${high}].`,
              next: low <= high ? 'Compute the new midpoint.' : 'Terminate search.',
              takeaway: 'Every comparison cuts the remaining search space in half.',
            })
          );
        }
      }

      steps.push(
        makeStep({
          action: 'NOT_FOUND',
          array: arr,
          eliminated: arr.map((_, idx) => idx),
          variables: { low, high, target, result: -1 },
          codeLine: 9,
          what: `Target ${target} was not found in the array. Return -1.`,
          why: 'low crossed high, meaning the search range is empty.',
          stateChange: 'Returned -1.',
          next: 'Algorithm complete.',
          takeaway: 'Binary Search terminates in O(log N) even when the target is absent.',
        })
      );
      return steps;
    },
  },

  'linear-search': {
    id: 'linear-search',
    androidId: 'search_linear',
    name: 'Linear Search',
    category: 'Searching',
    vizType: 'SEARCH',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    defaultArray: '14, 7, 29, 3, 18, 42',
    defaultTarget: '18',
    hasTarget: true,
    supportsCustomInput: true,
    code: `fun linearSearch(arr: IntArray, target: Int): Int {\n    for (i in arr.indices) {\n        if (arr[i] == target) return i\n    }\n    return -1\n}`,
    templates: {
      Kotlin: { code: `fun linearSearch(arr: IntArray, target: Int): Int {\n    for (i in arr.indices) {\n        if (arr[i] == target) return i\n    }\n    return -1\n}`, lines: { INIT: 1, CHECK: 3, FOUND: 3, NOT_FOUND: 5 } },
      Python: { code: `def linear_search(arr, target):\n    for i, val in enumerate(arr):\n        if val == target:\n            return i\n    return -1`, lines: { INIT: 1, CHECK: 3, FOUND: 4, NOT_FOUND: 5 } },
      Java: { code: `public static int linearSearch(int[] arr, int target) {\n    for (int i = 0; i < arr.length; i++) {\n        if (arr[i] == target) return i;\n    }\n    return -1;\n}`, lines: { INIT: 1, CHECK: 3, FOUND: 3, NOT_FOUND: 5 } },
    },
    generateSteps(arrInput, targetInput) {
      const target = Number.isFinite(targetInput) ? targetInput : arrInput[Math.floor(arrInput.length / 2)];
      const steps = [
        makeStep({
          action: 'INIT',
          array: arrInput,
          pointers: { 0: 'i' },
          variables: { i: 0, target },
          codeLine: 1,
          what: `Start scanning from index 0 for target ${target}.`,
          why: 'Linear Search works on unsorted arrays by checking elements one by one.',
          stateChange: `Index i = 0, target = ${target}.`,
          next: 'Compare arr[0] with target.',
          takeaway: 'No sorting prerequisite is needed for Linear Search.',
        }),
      ];
      for (let i = 0; i < arrInput.length; i++) {
        const match = arrInput[i] === target;
        steps.push(
          makeStep({
            action: match ? 'FOUND' : 'CHECK',
            array: arrInput,
            pointers: { [i]: match ? 'FOUND' : 'i' },
            highlighted: [i],
            eliminated: Array.from({ length: i }, (_, idx) => idx),
            foundIndex: match ? i : null,
            variables: { i, 'arr[i]': arrInput[i], target },
            codeLine: 3,
            what: match ? `arr[${i}] (${arrInput[i]}) == ${target}. Found at index ${i}!` : `arr[${i}] (${arrInput[i]}) != ${target}.`,
            why: match ? 'Current element matches target.' : 'Not a match, continue scanning.',
            stateChange: match ? `Located at index ${i}.` : `Checked index ${i}.`,
            next: match ? 'Algorithm complete.' : `Move to index ${i + 1}.`,
            takeaway: 'Linear Search runs in O(N) worst-case time.',
          })
        );
        if (match) return steps;
      }
      steps.push(
        makeStep({
          action: 'NOT_FOUND',
          array: arrInput,
          eliminated: arrInput.map((_, idx) => idx),
          variables: { target, result: -1 },
          codeLine: 5,
          what: `Target ${target} not found after checking all ${arrInput.length} elements.`,
          why: 'Loop finished without finding target.',
          stateChange: 'Returned -1.',
          next: 'Algorithm complete.',
          takeaway: 'Worst-case Linear Search inspects all N elements.',
        })
      );
      return steps;
    },
  },

  'search-jump': {
    id: 'search-jump',
    androidId: 'search_jump',
    name: 'Jump Search',
    category: 'Searching',
    vizType: 'SEARCH',
    timeComplexity: 'O(√N)',
    spaceComplexity: 'O(1)',
    defaultArray: '2, 5, 8, 12, 16, 23, 38, 56, 72',
    defaultTarget: '23',
    hasTarget: true,
    supportsCustomInput: true,
    code: `fun jumpSearch(arr: IntArray, target: Int): Int {\n    val step = kotlin.math.sqrt(arr.size.toDouble()).toInt()\n    var prev = 0\n    while (arr[minOf(step, arr.size) - 1] < target) { ... }\n    ...\n}`,
    templates: {
      Kotlin: {
        code: `fun jumpSearch(arr: IntArray, target: Int): Int {\n    val n = arr.size\n    var step = kotlin.math.sqrt(n.toDouble()).toInt().coerceAtLeast(1)\n    var prev = 0\n    while (arr[minOf(step, n) - 1] < target) {\n        prev = step; step += kotlin.math.sqrt(n.toDouble()).toInt()\n        if (prev >= n) return -1\n    }\n    for (i in prev until minOf(step, n)) if (arr[i] == target) return i\n    return -1\n}`,
        lines: { INIT: 3, JUMP: 5, LINEAR: 9, FOUND: 9, NOT_FOUND: 10 },
      },
      Python: {
        code: `import math\ndef jump_search(arr, target):\n    n = len(arr)\n    block = max(1, int(math.sqrt(n)))\n    prev, step = 0, block\n    while arr[min(step, n) - 1] < target:\n        prev = step; step += block\n        if prev >= n: return -1\n    for i in range(prev, min(step, n)):\n        if arr[i] == target: return i\n    return -1`,
        lines: { INIT: 4, JUMP: 6, LINEAR: 9, FOUND: 10, NOT_FOUND: 11 },
      },
      Java: {
        code: `public static int jumpSearch(int[] arr, int target) {\n    int n = arr.length, block = Math.max(1, (int)Math.sqrt(n));\n    int prev = 0, step = block;\n    while (arr[Math.min(step, n) - 1] < target) {\n        prev = step; step += block;\n        if (prev >= n) return -1;\n    }\n    for (int i = prev; i < Math.min(step, n); i++) if (arr[i] == target) return i;\n    return -1;\n}`,
        lines: { INIT: 2, JUMP: 4, LINEAR: 8, FOUND: 8, NOT_FOUND: 9 },
      },
    },
    generateSteps(arrInput, targetInput) {
      const arr = [...arrInput].sort((a, b) => a - b);
      const n = arr.length;
      const target = Number.isFinite(targetInput) ? targetInput : arr[Math.floor(n / 2)];
      const block = Math.max(1, Math.floor(Math.sqrt(n)));
      let prev = 0;
      let step = block;
      const steps = [
        makeStep({
          action: 'INIT',
          array: arr,
          pointers: { 0: 'PREV' },
          variables: { n, blockSize: block, target },
          codeLine: 3,
          what: `Sorted array of size ${n}. Optimal jump block size = √${n} ≈ ${block}.`,
          why: 'Jumping by √N elements skips large blocks before doing a short linear scan.',
          stateChange: `block = ${block}, prev = 0.`,
          next: 'Jump forward by block size until block end >= target.',
          takeaway: 'Jump Search balances block hops and linear scan for O(√N) time.',
        }),
      ];

      while (arr[Math.min(step, n) - 1] < target) {
        const edge = Math.min(step, n) - 1;
        steps.push(
          makeStep({
            action: 'JUMP',
            array: arr,
            highlighted: [edge],
            eliminated: Array.from({ length: prev }, (_, i) => i),
            pointers: { [prev]: 'PREV', [edge]: 'EDGE' },
            variables: { prev, step, 'arr[edge]': arr[edge], target },
            codeLine: 5,
            what: `arr[${edge}] (${arr[edge]}) < ${target}, so jump to next block starting at ${step}.`,
            why: 'Since the array is sorted, target cannot be inside this block.',
            stateChange: `prev = ${step}, step = ${step + block}.`,
            next: 'Check next block boundary.',
            takeaway: 'Each jump skips √N elements at once.',
          })
        );
        prev = step;
        step += block;
        if (prev >= n) {
          steps.push(
            makeStep({
              action: 'NOT_FOUND',
              array: arr,
              eliminated: arr.map((_, i) => i),
              variables: { prev, target, result: -1 },
              codeLine: 10,
              what: `Jumped past end of array; ${target} not found.`,
              why: 'All blocks had values smaller than target.',
              stateChange: 'Returned -1.',
              next: 'Algorithm complete.',
              takeaway: 'Terminates in O(√N).',
            })
          );
          return steps;
        }
      }

      const end = Math.min(step, n);
      for (let i = prev; i < end; i++) {
        const match = arr[i] === target;
        steps.push(
          makeStep({
            action: match ? 'FOUND' : 'LINEAR',
            array: arr,
            highlighted: [i],
            foundIndex: match ? i : null,
            eliminated: Array.from({ length: prev }, (_, k) => k),
            pointers: { [i]: match ? 'FOUND' : 'SCAN' },
            variables: { i, 'arr[i]': arr[i], blockEnd: end - 1, target },
            codeLine: 9,
            what: match ? `Found target ${target} at index ${i} inside block [${prev}..${end - 1}].` : `Linear scan inside block: arr[${i}] (${arr[i]}) != ${target}.`,
            why: 'Target lies within the current block, so scan sequentially.',
            stateChange: match ? `Found at index ${i}.` : `Checked index ${i}.`,
            next: match ? 'Algorithm complete.' : 'Check next index in block.',
            takeaway: 'Linear scan runs at most √N steps.',
          })
        );
        if (match) return steps;
      }

      steps.push(
        makeStep({
          action: 'NOT_FOUND',
          array: arr,
          eliminated: arr.map((_, i) => i),
          variables: { target, result: -1 },
          codeLine: 10,
          what: `Target ${target} not found in block [${prev}..${end - 1}]. Return -1.`,
          why: 'Finished scanning the candidate block.',
          stateChange: 'Returned -1.',
          next: 'Algorithm complete.',
          takeaway: 'Jump Search complexity is O(√N) time, O(1) space.',
        })
      );
      return steps;
    },
  },

  'search-interpolation': {
    id: 'search-interpolation',
    androidId: 'search_interpolation',
    name: 'Interpolation Search',
    category: 'Searching',
    vizType: 'SEARCH',
    timeComplexity: 'O(log log N) avg',
    spaceComplexity: 'O(1)',
    defaultArray: '10, 20, 30, 40, 50, 60, 70, 80',
    defaultTarget: '60',
    hasTarget: true,
    supportsCustomInput: true,
    code: `val pos = low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low])`,
    templates: {
      Kotlin: {
        code: `fun interpolationSearch(arr: IntArray, target: Int): Int {\n    var low = 0; var high = arr.lastIndex\n    while (low <= high && target >= arr[low] && target <= arr[high]) {\n        if (arr[low] == arr[high]) return if (arr[low] == target) low else -1\n        val pos = low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low])\n        if (arr[pos] == target) return pos\n        if (arr[pos] < target) low = pos + 1 else high = pos - 1\n    }\n    return -1\n}`,
        lines: { INIT: 2, PROBE: 5, FOUND: 6, UPDATE: 7, NOT_FOUND: 9 },
      },
      Python: {
        code: `def interpolation_search(arr, target):\n    low, high = 0, len(arr) - 1\n    while low <= high and arr[low] <= target <= arr[high]:\n        if arr[low] == arr[high]: return low if arr[low] == target else -1\n        pos = low + ((target - arr[low]) * (high - low)) // (arr[high] - arr[low])\n        if arr[pos] == target: return pos\n        if arr[pos] < target: low = pos + 1\n        else: high = pos - 1\n    return -1`,
        lines: { INIT: 2, PROBE: 5, FOUND: 6, UPDATE: 7, NOT_FOUND: 9 },
      },
      Java: {
        code: `public static int interpolationSearch(int[] arr, int target) {\n    int low = 0, high = arr.length - 1;\n    while (low <= high && target >= arr[low] && target <= arr[high]) {\n        if (arr[low] == arr[high]) return arr[low] == target ? low : -1;\n        int pos = low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low]);\n        if (arr[pos] == target) return pos;\n        if (arr[pos] < target) low = pos + 1; else high = pos - 1;\n    }\n    return -1;\n}`,
        lines: { INIT: 2, PROBE: 5, FOUND: 6, UPDATE: 7, NOT_FOUND: 9 },
      },
    },
    generateSteps(arrInput, targetInput) {
      const arr = [...arrInput].sort((a, b) => a - b);
      const target = Number.isFinite(targetInput) ? targetInput : arr[Math.floor(arr.length * 0.7)];
      let low = 0;
      let high = arr.length - 1;
      const eliminated = new Set();
      const steps = [
        makeStep({
          action: 'INIT',
          array: arr,
          pointers: { [low]: 'L', [high]: 'H' },
          variables: { low, high, target },
          codeLine: 2,
          what: `Initialize Interpolation Search bounds [${low}..${high}] for target ${target}.`,
          why: 'Interpolation estimates where target lies based on value distribution.',
          stateChange: `Range set to [${low}..${high}].`,
          next: 'Compute probe index pos.',
          takeaway: 'Achieves O(log log N) on uniformly distributed sorted data.',
        }),
      ];
      while (low <= high && target >= arr[low] && target <= arr[high]) {
        const pos =
          arr[low] === arr[high]
            ? low
            : low + Math.floor(((target - arr[low]) * (high - low)) / (arr[high] - arr[low]));
        steps.push(
          makeStep({
            action: 'PROBE',
            array: arr,
            highlighted: [pos],
            eliminated: [...eliminated],
            pointers: { [low]: 'L', [pos]: 'POS', [high]: 'H' },
            variables: { low, pos, high, 'arr[pos]': arr[pos], target },
            codeLine: 5,
            what: `Formula estimates pos = ${pos} (arr[${pos}] = ${arr[pos]}).`,
            why: 'Proportional estimation jumps near the target instead of always picking the middle.',
            stateChange: `Probed index ${pos}.`,
            next: arr[pos] === target ? 'Target found!' : 'Adjust search range.',
            takeaway: 'Uniform spacing lets pos land directly on the target in 1–2 probes.',
          })
        );
        if (arr[pos] === target) {
          steps.push(
            makeStep({
              action: 'FOUND',
              array: arr,
              highlighted: [pos],
              foundIndex: pos,
              eliminated: [...eliminated],
              pointers: { [pos]: 'FOUND' },
              variables: { foundIndex: pos, target },
              codeLine: 6,
              what: `Target ${target} found at index ${pos}!`,
              why: 'arr[pos] matched target.',
              stateChange: `Located at index ${pos}.`,
              next: 'Algorithm complete.',
              takeaway: 'Interpolation Search is O(log log N) average, O(N) worst case.',
            })
          );
          return steps;
        }
        if (arr[pos] < target) {
          for (let i = low; i <= pos; i++) eliminated.add(i);
          low = pos + 1;
        } else {
          for (let i = pos; i <= high; i++) eliminated.add(i);
          high = pos - 1;
        }
        steps.push(
          makeStep({
            action: 'UPDATE',
            array: arr,
            eliminated: [...eliminated],
            pointers: low <= high ? { [low]: 'L', [high]: 'H' } : {},
            variables: { low, high, target },
            codeLine: 7,
            what: `Updated bounds to [${low}..${high}].`,
            why: 'Discard the half that cannot contain target.',
            stateChange: `New range [${low}..${high}].`,
            next: 'Recompute probe position.',
            takeaway: 'Bounds shrink toward the target.',
          })
        );
      }
      steps.push(
        makeStep({
          action: 'NOT_FOUND',
          array: arr,
          eliminated: arr.map((_, i) => i),
          variables: { target, result: -1 },
          codeLine: 9,
          what: `Target ${target} not found. Return -1.`,
          why: 'Target is outside current range or bounds crossed.',
          stateChange: 'Returned -1.',
          next: 'Algorithm complete.',
          takeaway: 'Interpolation Search returns -1 if absent.',
        })
      );
      return steps;
    },
  },

  'bubble-sort': {
    id: 'bubble-sort',
    androidId: 'sort_bubble',
    name: 'Bubble Sort',
    category: 'Sorting',
    vizType: 'SORT',
    timeComplexity: 'O(N^2)',
    spaceComplexity: 'O(1)',
    defaultArray: '34, 12, 25, 8, 19',
    hasTarget: false,
    supportsCustomInput: true,
    code: `fun bubbleSort(arr: IntArray) {\n    for (i in 0 until arr.size - 1) {\n        for (j in 0 until arr.size - i - 1) {\n            if (arr[j] > arr[j + 1]) {\n                val tmp = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = tmp\n            }\n        }\n    }\n}`,
    generateSteps(arrInput) {
      const arr = [...arrInput];
      const n = arr.length;
      const steps = [];
      const sorted = [];
      steps.push(
        makeStep({
          action: 'INIT',
          array: [...arr],
          variables: { n, pass: 0 },
          codeLine: 2,
          what: `Start Bubble Sort on [${arr.join(', ')}].`,
          why: 'Bubble Sort repeatedly swaps adjacent out-of-order elements.',
          stateChange: 'No elements sorted yet.',
          next: 'Begin Pass 1.',
          takeaway: 'Each pass bubbles the largest unsorted element to the right.',
        })
      );
      for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
          steps.push(
            makeStep({
              action: 'COMPARE',
              array: [...arr],
              highlighted: [j, j + 1],
              sorted: [...sorted],
              pointers: { [j]: 'j', [j + 1]: 'j+1' },
              variables: { pass: i + 1, j, 'arr[j]': arr[j], 'arr[j+1]': arr[j + 1] },
              codeLine: 4,
              what: `Compare arr[${j}] (${arr[j]}) and arr[${j + 1}] (${arr[j + 1]}).`,
              why: 'If left > right, swapping pushes the larger value right.',
              stateChange: arr[j] > arr[j + 1] ? 'Out of order — will swap.' : 'Already in order.',
              next: arr[j] > arr[j + 1] ? 'Swap elements.' : 'Advance j.',
              takeaway: 'Adjacent comparisons require O(N^2) work in the worst case.',
            })
          );
          if (arr[j] > arr[j + 1]) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            steps.push(
              makeStep({
                action: 'SWAP',
                array: [...arr],
                highlighted: [j, j + 1],
                sorted: [...sorted],
                pointers: { [j]: 'j', [j + 1]: 'j+1' },
                variables: { pass: i + 1, swapped: `${arr[j + 1]} ↔ ${arr[j]}` },
                codeLine: 5,
                what: `Swapped indices ${j} and ${j + 1} -> [${arr.join(', ')}].`,
                why: 'Moving the larger element right maintains progress toward sorted order.',
                stateChange: `Array is now [${arr.join(', ')}].`,
                next: 'Continue scanning.',
                takeaway: 'Bubble Sort is stable and in-place (O(1) space).',
              })
            );
          }
        }
        sorted.push(n - 1 - i);
      }
      sorted.push(0);
      steps.push(
        makeStep({
          action: 'COMPLETE',
          array: [...arr],
          sorted: arr.map((_, idx) => idx),
          variables: { finalArray: `[${arr.join(', ')}]` },
          codeLine: 8,
          what: `Sorting complete! Final array: [${arr.join(', ')}].`,
          why: 'All passes finished and every element is in ascending order.',
          stateChange: 'Array is fully sorted.',
          next: 'Algorithm complete.',
          takeaway: 'Bubble Sort runs in O(N^2) time and O(1) space.',
        })
      );
      return steps;
    },
  },

  'selection-sort': {
    id: 'selection-sort',
    androidId: 'sort_selection',
    name: 'Selection Sort',
    category: 'Sorting',
    vizType: 'SORT',
    timeComplexity: 'O(N^2)',
    spaceComplexity: 'O(1)',
    defaultArray: '29, 10, 14, 37, 13',
    hasTarget: false,
    supportsCustomInput: true,
    code: `for (i in 0 until n - 1) {\n    var minIdx = i\n    for (j in i + 1 until n) if (arr[j] < arr[minIdx]) minIdx = j\n    swap(arr[i], arr[minIdx])\n}`,
    templates: {
      Kotlin: { code: `for (i in 0 until arr.size - 1) {\n    var minIdx = i\n    for (j in i + 1 until arr.size) {\n        if (arr[j] < arr[minIdx]) minIdx = j\n    }\n    val tmp = arr[i]; arr[i] = arr[minIdx]; arr[minIdx] = tmp\n}`, lines: { INIT: 1, SCAN: 4, SWAP: 6, COMPLETE: 1 } },
      Python: { code: `for i in range(len(arr) - 1):\n    min_idx = i\n    for j in range(i + 1, len(arr)):\n        if arr[j] < arr[min_idx]: min_idx = j\n    arr[i], arr[min_idx] = arr[min_idx], arr[i]`, lines: { INIT: 1, SCAN: 4, SWAP: 5, COMPLETE: 1 } },
      Java: { code: `for (int i = 0; i < n - 1; i++) {\n    int minIdx = i;\n    for (int j = i + 1; j < n; j++) if (arr[j] < arr[minIdx]) minIdx = j;\n    int tmp = arr[i]; arr[i] = arr[minIdx]; arr[minIdx] = tmp;\n}`, lines: { INIT: 1, SCAN: 3, SWAP: 4, COMPLETE: 1 } },
    },
    generateSteps(arrInput) {
      const arr = [...arrInput];
      const n = arr.length;
      const steps = [];
      const sorted = [];
      steps.push(
        makeStep({
          action: 'INIT',
          array: [...arr],
          variables: { n },
          codeLine: 1,
          what: `Start Selection Sort on [${arr.join(', ')}].`,
          why: 'Selection Sort repeatedly finds the minimum of the unsorted suffix and places it at index i.',
          stateChange: 'Sorted prefix is empty.',
          next: 'Find minimum for index 0.',
          takeaway: 'Minimizes total number of swaps (at most N - 1).',
        })
      );
      for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
          if (arr[j] < arr[minIdx]) minIdx = j;
          steps.push(
            makeStep({
              action: 'SCAN',
              array: [...arr],
              highlighted: [j, minIdx],
              sorted: [...sorted],
              pointers: { [i]: 'i', [minIdx]: 'MIN', [j]: 'j' },
              variables: { i, j, minIdx, minVal: arr[minIdx] },
              codeLine: 3,
              what: `Scan j=${j}: current minimum in [${i}..${n - 1}] is arr[${minIdx}] = ${arr[minIdx]}.`,
              why: 'We must inspect every unsorted element to be sure we found the true minimum.',
              stateChange: `minIdx = ${minIdx}.`,
              next: j + 1 < n ? 'Inspect next element.' : `Swap arr[${i}] with arr[${minIdx}].`,
              takeaway: 'Inner loop always runs N - i - 1 times -> O(N^2).',
            })
          );
        }
        if (minIdx !== i) [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        sorted.push(i);
        steps.push(
          makeStep({
            action: 'SWAP',
            array: [...arr],
            highlighted: [i, minIdx],
            sorted: [...sorted],
            pointers: { [i]: 'PLACED' },
            variables: { i, placedValue: arr[i] },
            codeLine: 4,
            what: `Placed ${arr[i]} at sorted index ${i}.`,
            why: 'Smallest remaining element now sits in its final position.',
            stateChange: `Prefix [0..${i}] is sorted.`,
            next: i + 1 < n - 1 ? `Find minimum for index ${i + 1}.` : 'Finish sorting.',
            takeaway: 'Selection Sort performs at most N - 1 swaps.',
          })
        );
      }
      steps.push(
        makeStep({
          action: 'COMPLETE',
          array: [...arr],
          sorted: arr.map((_, idx) => idx),
          variables: { finalArray: `[${arr.join(', ')}]` },
          codeLine: 1,
          what: `Selection Sort complete: [${arr.join(', ')}].`,
          why: 'All elements are placed in ascending order.',
          stateChange: 'Array is fully sorted.',
          next: 'Algorithm complete.',
          takeaway: 'Selection Sort is O(N^2) time and O(1) space.',
        })
      );
      return steps;
    },
  },

  'insertion-sort': {
    id: 'insertion-sort',
    androidId: 'sort_insertion',
    name: 'Insertion Sort',
    category: 'Sorting',
    vizType: 'SORT',
    timeComplexity: 'O(N^2) avg, O(N) best',
    spaceComplexity: 'O(1)',
    defaultArray: '12, 11, 13, 5, 6',
    hasTarget: false,
    supportsCustomInput: true,
    code: `for (i in 1 until n) {\n    val key = arr[i]; var j = i - 1\n    while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j]; j-- }\n    arr[j + 1] = key\n}`,
    templates: {
      Kotlin: { code: `for (i in 1 until arr.size) {\n    val key = arr[i]\n    var j = i - 1\n    while (j >= 0 && arr[j] > key) {\n        arr[j + 1] = arr[j]\n        j--\n    }\n    arr[j + 1] = key\n}`, lines: { INIT: 1, INSERT: 8, COMPLETE: 1 } },
      Python: { code: `for i in range(1, len(arr)):\n    key = arr[i]\n    j = i - 1\n    while j >= 0 and arr[j] > key:\n        arr[j + 1] = arr[j]\n        j -= 1\n    arr[j + 1] = key`, lines: { INIT: 1, INSERT: 7, COMPLETE: 1 } },
      Java: { code: `for (int i = 1; i < n; i++) {\n    int key = arr[i], j = i - 1;\n    while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j]; j--; }\n    arr[j + 1] = key;\n}`, lines: { INIT: 1, INSERT: 4, COMPLETE: 1 } },
    },
    generateSteps(arrInput) {
      const arr = [...arrInput];
      const n = arr.length;
      const steps = [
        makeStep({
          action: 'INIT',
          array: [...arr],
          sorted: [0],
          pointers: { 0: 'SORTED' },
          variables: { n },
          codeLine: 1,
          what: `Treat arr[0] (${arr[0]}) as a 1-element sorted prefix.`,
          why: 'Insertion Sort grows a sorted prefix by inserting each next element into place.',
          stateChange: '[0..0] is sorted.',
          next: 'Insert arr[1] into the sorted prefix.',
          takeaway: 'Runs in O(N) on nearly sorted data.',
        }),
      ];
      for (let i = 1; i < n; i++) {
        const key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
          arr[j + 1] = arr[j];
          j--;
        }
        arr[j + 1] = key;
        steps.push(
          makeStep({
            action: 'INSERT',
            array: [...arr],
            highlighted: [j + 1],
            sorted: Array.from({ length: i + 1 }, (_, idx) => idx),
            pointers: { [j + 1]: 'KEY' },
            variables: { i, key, insertedAt: j + 1 },
            codeLine: 4,
            what: `Insert key = ${key} at index ${j + 1} -> [${arr.join(', ')}].`,
            why: 'All larger elements in the sorted prefix shifted right by 1.',
            stateChange: `Prefix [0..${i}] is now sorted.`,
            next: i + 1 < n ? `Insert arr[${i + 1}].` : 'Finish sorting.',
            takeaway: 'Insertion Sort is stable and adaptive.',
          })
        );
      }
      steps.push(
        makeStep({
          action: 'COMPLETE',
          array: [...arr],
          sorted: arr.map((_, idx) => idx),
          variables: { finalArray: `[${arr.join(', ')}]` },
          codeLine: 1,
          what: `Insertion Sort complete: [${arr.join(', ')}].`,
          why: 'All elements inserted into sorted order.',
          stateChange: 'Array is fully sorted.',
          next: 'Algorithm complete.',
          takeaway: 'Insertion Sort is O(N^2) worst case, O(N) best case.',
        })
      );
      return steps;
    },
  },

  'sort-merge': {
    id: 'sort-merge',
    androidId: 'sort_merge',
    name: 'Merge Sort',
    category: 'Sorting',
    vizType: 'SORT',
    timeComplexity: 'O(N log N)',
    spaceComplexity: 'O(N)',
    defaultArray: '38, 27, 43, 3, 9, 82, 10',
    hasTarget: false,
    supportsCustomInput: true,
    code: `fun mergeSort(arr: IntArray): IntArray {\n    if (arr.size <= 1) return arr\n    val mid = arr.size / 2\n    return merge(mergeSort(arr.sliceArray(0 until mid)), mergeSort(arr.sliceArray(mid until arr.size)))\n}`,
    templates: {
      Kotlin: { code: `fun mergeSort(arr: IntArray): IntArray {\n    if (arr.size <= 1) return arr\n    val mid = arr.size / 2\n    val left = mergeSort(arr.sliceArray(0 until mid))\n    val right = mergeSort(arr.sliceArray(mid until arr.size))\n    return merge(left, right)\n}`, lines: { INIT: 1, DIVIDE: 3, MERGE: 6, COMPLETE: 6 } },
      Python: { code: `def merge_sort(arr):\n    if len(arr) <= 1: return arr\n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    return merge(left, right)`, lines: { INIT: 1, DIVIDE: 3, MERGE: 6, COMPLETE: 6 } },
      Java: { code: `void mergeSort(int[] arr, int l, int r) {\n    if (l >= r) return;\n    int mid = l + (r - l) / 2;\n    mergeSort(arr, l, mid);\n    mergeSort(arr, mid + 1, r);\n    merge(arr, l, mid, r);\n}`, lines: { INIT: 1, DIVIDE: 3, MERGE: 6, COMPLETE: 6 } },
    },
    generateSteps(arrInput) {
      const arr = [...arrInput];
      const steps = [
        makeStep({
          action: 'INIT',
          array: [...arr],
          variables: { n: arr.length },
          codeLine: 1,
          what: `Start Merge Sort on [${arr.join(', ')}].`,
          why: 'Divide-and-conquer splits the array into halves until size 1, then merges sorted halves.',
          stateChange: 'Initial unsorted array.',
          next: 'Divide array recursively.',
          takeaway: 'Guaranteed O(N log N) worst-case time.',
        }),
      ];

      function sortRange(l, r) {
        if (l >= r) return;
        const mid = Math.floor((l + r) / 2);
        steps.push(
          makeStep({
            action: 'DIVIDE',
            array: [...arr],
            highlighted: Array.from({ length: r - l + 1 }, (_, i) => l + i),
            pointers: { [l]: 'L', [mid]: 'MID', [r]: 'R' },
            variables: { l, mid, r },
            codeLine: 3,
            what: `Divide subarray [${l}..${r}] at mid = ${mid} into [${l}..${mid}] and [${mid + 1}..${r}].`,
            why: 'Halving creates log₂(N) recursion levels.',
            stateChange: `Split [${l}..${r}] into two halves.`,
            next: 'Sort both halves and merge.',
            takeaway: 'Divide step takes O(1) index calculation.',
          })
        );
        sortRange(l, mid);
        sortRange(mid + 1, r);
        const left = arr.slice(l, mid + 1);
        const right = arr.slice(mid + 1, r + 1);
        let i = 0, j = 0, k = l;
        while (i < left.length && j < right.length) {
          arr[k++] = left[i] <= right[j] ? left[i++] : right[j++];
        }
        while (i < left.length) arr[k++] = left[i++];
        while (j < right.length) arr[k++] = right[j++];
        steps.push(
          makeStep({
            action: 'MERGE',
            array: [...arr],
            highlighted: Array.from({ length: r - l + 1 }, (_, idx) => l + idx),
            pointers: { [l]: 'L', [r]: 'R' },
            variables: { mergedRange: `[${l}..${r}]`, result: `[${arr.slice(l, r + 1).join(', ')}]` },
            codeLine: 6,
            what: `Merged [${left.join(', ')}] and [${right.join(', ')}] -> [${arr.slice(l, r + 1).join(', ')}].`,
            why: 'Comparing front elements of two sorted halves produces a sorted combined range in O(N).',
            stateChange: `Subarray [${l}..${r}] is now sorted.`,
            next: 'Continue merging parent ranges.',
            takeaway: 'Merging uses O(N) auxiliary space and O(N) time per level.',
          })
        );
      }

      sortRange(0, arr.length - 1);
      steps.push(
        makeStep({
          action: 'COMPLETE',
          array: [...arr],
          sorted: arr.map((_, i) => i),
          variables: { finalArray: `[${arr.join(', ')}]` },
          codeLine: 6,
          what: `Merge Sort complete: [${arr.join(', ')}].`,
          why: 'All subarrays merged into final sorted order.',
          stateChange: 'Array is fully sorted.',
          next: 'Algorithm complete.',
          takeaway: 'Merge Sort is stable, O(N log N) time, and O(N) auxiliary space.',
        })
      );
      return steps;
    },
  },

  'sort-quick': {
    id: 'sort-quick',
    androidId: 'sort_quick',
    name: 'Quick Sort',
    category: 'Sorting',
    vizType: 'SORT',
    timeComplexity: 'O(N log N) avg',
    spaceComplexity: 'O(log N) stack',
    defaultArray: '10, 7, 8, 9, 1, 5',
    hasTarget: false,
    supportsCustomInput: true,
    code: `fun quickSort(arr: IntArray, low: Int, high: Int) {\n    if (low < high) {\n        val pi = partition(arr, low, high)\n        quickSort(arr, low, pi - 1)\n        quickSort(arr, pi + 1, high)\n    }\n}`,
    templates: {
      Kotlin: { code: `fun quickSort(arr: IntArray, low: Int, high: Int) {\n    if (low < high) {\n        val pi = partition(arr, low, high)\n        quickSort(arr, low, pi - 1)\n        quickSort(arr, pi + 1, high)\n    }\n}`, lines: { INIT: 1, PARTITION: 3, COMPLETE: 1 } },
      Python: { code: `def quick_sort(arr, low, high):\n    if low < high:\n        pi = partition(arr, low, high)\n        quick_sort(arr, low, pi - 1)\n        quick_sort(arr, pi + 1, high)`, lines: { INIT: 1, PARTITION: 3, COMPLETE: 1 } },
      Java: { code: `void quickSort(int[] arr, int low, int high) {\n    if (low < high) {\n        int pi = partition(arr, low, high);\n        quickSort(arr, low, pi - 1);\n        quickSort(arr, pi + 1, high);\n    }\n}`, lines: { INIT: 1, PARTITION: 3, COMPLETE: 1 } },
    },
    generateSteps(arrInput) {
      const arr = [...arrInput];
      const sorted = new Set();
      const steps = [
        makeStep({
          action: 'INIT',
          array: [...arr],
          variables: { n: arr.length },
          codeLine: 1,
          what: `Start Quick Sort (Lomuto partition) on [${arr.join(', ')}].`,
          why: 'Quick Sort picks a pivot and places smaller elements left and larger elements right.',
          stateChange: 'Initial array ready.',
          next: 'Partition around last element pivot.',
          takeaway: 'Average O(N log N) in-place sorting.',
        }),
      ];

      function qs(low, high) {
        if (low > high) return;
        if (low === high) {
          sorted.add(low);
          return;
        }
        const pivot = arr[high];
        let i = low - 1;
        for (let j = low; j < high; j++) {
          if (arr[j] <= pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
          }
        }
        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        const pi = i + 1;
        sorted.add(pi);
        steps.push(
          makeStep({
            action: 'PARTITION',
            array: [...arr],
            highlighted: [pi],
            sorted: [...sorted],
            pointers: { [low]: 'L', [pi]: 'PIVOT', [high]: 'H' },
            variables: { low, high, pivot, pivotIndex: pi },
            codeLine: 3,
            what: `Partitioned [${low}..${high}] around pivot ${pivot} -> pivot placed at final index ${pi}.`,
            why: 'Everything left of pivot is <= pivot; everything right is > pivot.',
            stateChange: `arr[${pi}] = ${pivot} is in final sorted spot.`,
            next: 'Recursively sort left and right partitions.',
            takeaway: 'Each partition fixes the pivot in its final position.',
          })
        );
        qs(low, pi - 1);
        qs(pi + 1, high);
      }

      qs(0, arr.length - 1);
      steps.push(
        makeStep({
          action: 'COMPLETE',
          array: [...arr],
          sorted: arr.map((_, i) => i),
          variables: { finalArray: `[${arr.join(', ')}]` },
          codeLine: 1,
          what: `Quick Sort complete: [${arr.join(', ')}].`,
          why: 'All partitions reduced to size <= 1.',
          stateChange: 'Array is fully sorted.',
          next: 'Algorithm complete.',
          takeaway: 'Quick Sort is O(N log N) average, O(N^2) worst case, O(log N) stack.',
        })
      );
      return steps;
    },
  },

  'sort-heap': {
    id: 'sort-heap',
    androidId: 'sort_heap',
    name: 'Heap Sort',
    category: 'Sorting',
    vizType: 'SORT',
    timeComplexity: 'O(N log N)',
    spaceComplexity: 'O(1) in-place',
    defaultArray: '12, 11, 13, 5, 6, 7',
    hasTarget: false,
    supportsCustomInput: true,
    code: `// 1. Build Max-Heap\n// 2. Repeatedly swap root (max) to end and heapify`,
    templates: {
      Kotlin: { code: `fun heapSort(arr: IntArray) {\n    val n = arr.size\n    for (i in n / 2 - 1 downTo 0) heapify(arr, n, i)\n    for (i in n - 1 downTo 1) {\n        val t = arr[0]; arr[0] = arr[i]; arr[i] = t\n        heapify(arr, i, 0)\n    }\n}`, lines: { INIT: 2, HEAPIFY: 3, EXTRACT: 5, COMPLETE: 7 } },
      Python: { code: `def heap_sort(arr):\n    n = len(arr)\n    for i in range(n // 2 - 1, -1, -1): heapify(arr, n, i)\n    for i in range(n - 1, 0, -1):\n        arr[0], arr[i] = arr[i], arr[0]\n        heapify(arr, i, 0)`, lines: { INIT: 2, HEAPIFY: 3, EXTRACT: 5, COMPLETE: 6 } },
      Java: { code: `void heapSort(int[] arr) {\n    int n = arr.length;\n    for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);\n    for (int i = n - 1; i > 0; i--) {\n        int t = arr[0]; arr[0] = arr[i]; arr[i] = t;\n        heapify(arr, i, 0);\n    }\n}`, lines: { INIT: 2, HEAPIFY: 3, EXTRACT: 5, COMPLETE: 7 } },
    },
    generateSteps(arrInput) {
      const arr = [...arrInput];
      const n = arr.length;
      const steps = [
        makeStep({
          action: 'INIT',
          array: [...arr],
          variables: { n },
          codeLine: 2,
          what: `Start Heap Sort on [${arr.join(', ')}].`,
          why: 'Build a max-heap in place, then extract the max root to the end.',
          stateChange: 'Initial array.',
          next: 'Build Max-Heap bottom-up.',
          takeaway: 'Heap Sort achieves O(N log N) time with O(1) auxiliary space.',
        }),
      ];

      function heapify(size, i) {
        let largest = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        if (l < size && arr[l] > arr[largest]) largest = l;
        if (r < size && arr[r] > arr[largest]) largest = r;
        if (largest !== i) {
          [arr[i], arr[largest]] = [arr[largest], arr[i]];
          heapify(size, largest);
        }
      }

      for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i);
      steps.push(
        makeStep({
          action: 'HEAPIFY',
          array: [...arr],
          highlighted: [0],
          pointers: { 0: 'MAX' },
          variables: { maxRoot: arr[0] },
          codeLine: 3,
          what: `Built Max-Heap: [${arr.join(', ')}]. Largest element ${arr[0]} is at root (index 0).`,
          why: 'Max-heap property guarantees arr[parent] >= arr[children].',
          stateChange: `Root arr[0] = ${arr[0]}.`,
          next: 'Swap root with end of heap and sift down.',
          takeaway: 'Building a heap takes O(N) time.',
        })
      );

      const sorted = [];
      for (let i = n - 1; i > 0; i--) {
        [arr[0], arr[i]] = [arr[i], arr[0]];
        sorted.push(i);
        heapify(i, 0);
        steps.push(
          makeStep({
            action: 'EXTRACT',
            array: [...arr],
            highlighted: [0, i],
            sorted: [...sorted],
            pointers: { 0: 'ROOT', [i]: 'PLACED' },
            variables: { extracted: arr[i], remainingHeap: i },
            codeLine: 5,
            what: `Swapped max ${arr[i]} to index ${i} and re-heapified [0..${i - 1}].`,
            why: 'Each extraction places the next largest value at the back.',
            stateChange: `arr[${i}] = ${arr[i]} is final.`,
            next: i > 1 ? 'Extract next max.' : 'Finish sorting.',
            takeaway: 'Sift-down takes O(log N) per extraction.',
          })
        );
      }
      steps.push(
        makeStep({
          action: 'COMPLETE',
          array: [...arr],
          sorted: arr.map((_, i) => i),
          variables: { finalArray: `[${arr.join(', ')}]` },
          codeLine: 7,
          what: `Heap Sort complete: [${arr.join(', ')}].`,
          why: 'All elements extracted from max-heap.',
          stateChange: 'Array is fully sorted.',
          next: 'Algorithm complete.',
          takeaway: 'Guaranteed O(N log N) time and O(1) space.',
        })
      );
      return steps;
    },
  },

  'sort-counting': {
    id: 'sort-counting',
    androidId: 'sort_counting',
    name: 'Counting Sort',
    category: 'Sorting',
    vizType: 'SORT',
    timeComplexity: 'O(N + K)',
    spaceComplexity: 'O(K)',
    defaultArray: '4, 2, 2, 8, 3, 3, 1',
    hasTarget: false,
    supportsCustomInput: true,
    code: `// Count frequencies of each value, then reconstruct sorted array`,
    templates: {
      Kotlin: { code: `fun countingSort(arr: IntArray) {\n    val maxVal = arr.maxOrNull() ?: return\n    val count = IntArray(maxVal + 1)\n    for (x in arr) count[x]++\n    var idx = 0\n    for (v in 0..maxVal) repeat(count[v]) { arr[idx++] = v }\n}`, lines: { INIT: 2, COUNT: 4, REBUILD: 6, COMPLETE: 6 } },
      Python: { code: `def counting_sort(arr):\n    max_val = max(arr)\n    count = [0] * (max_val + 1)\n    for x in arr: count[x] += 1\n    res = []\n    for v, c in enumerate(count): res.extend([v] * c)\n    return res`, lines: { INIT: 2, COUNT: 4, REBUILD: 6, COMPLETE: 7 } },
      Java: { code: `void countingSort(int[] arr) {\n    int max = Arrays.stream(arr).max().getAsInt();\n    int[] count = new int[max + 1];\n    for (int x : arr) count[x]++;\n    int idx = 0;\n    for (int v = 0; v <= max; v++) while (count[v]-- > 0) arr[idx++] = v;\n}`, lines: { INIT: 2, COUNT: 4, REBUILD: 6, COMPLETE: 6 } },
    },
    generateSteps(arrInput) {
      const arr = arrInput.map((x) => Math.max(0, Math.min(20, Math.floor(x))));
      const maxVal = Math.max(...arr);
      const count = Array(maxVal + 1).fill(0);
      const steps = [
        makeStep({
          action: 'INIT',
          array: [...arr],
          variables: { n: arr.length, maxVal, buckets: maxVal + 1 },
          codeLine: 2,
          what: `Initialize frequency array of size ${maxVal + 1} for non-negative integers [0..${maxVal}].`,
          why: 'Counting Sort avoids comparisons by tallying occurrences of each integer.',
          stateChange: `Created ${maxVal + 1} zeroed buckets.`,
          next: 'Tally each element frequency.',
          takeaway: 'Non-comparison sort runs in linear O(N + K) time.',
        }),
      ];
      arr.forEach((x) => count[x]++);
      steps.push(
        makeStep({
          action: 'COUNT',
          array: [...count],
          variables: { counts: count.map((c, v) => (c > 0 ? `${v}:${c}` : null)).filter(Boolean).join(', ') },
          codeLine: 4,
          what: `Frequency histogram: ${count.map((c, v) => (c > 0 ? `${v}×${c}` : null)).filter(Boolean).join(', ')}.`,
          why: 'Bucket i stores how many times value i appeared.',
          stateChange: 'Tallied all N elements.',
          next: 'Reconstruct sorted array from counts.',
          takeaway: 'Counting pass takes O(N) time.',
        })
      );
      const rebuilt = [];
      for (let v = 0; v <= maxVal; v++) {
        for (let c = 0; c < count[v]; c++) rebuilt.push(v);
      }
      steps.push(
        makeStep({
          action: 'COMPLETE',
          array: rebuilt,
          sorted: rebuilt.map((_, i) => i),
          variables: { finalArray: `[${rebuilt.join(', ')}]` },
          codeLine: 6,
          what: `Reconstructed sorted array: [${rebuilt.join(', ')}].`,
          why: 'Iterating buckets 0..maxVal emits values in ascending order.',
          stateChange: 'Array is fully sorted.',
          next: 'Algorithm complete.',
          takeaway: 'Counting Sort is O(N + K) time and O(K) space when K is small.',
        })
      );
      return steps;
    },
  },
};
