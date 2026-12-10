import { validateNumberArrayInput } from './visualizerEngine.js';

export const PUZZLE_OPERATION_TYPES = {
  SELECT_KEY: 'SELECT_KEY',
  COMPARE: 'COMPARE',
  SHIFT: 'SHIFT',
  INSERT: 'INSERT',
  COMPARE_ADJACENT: 'COMPARE_ADJACENT',
  SWAP: 'SWAP',
  SELECT_MIN: 'SELECT_MIN',
  PLACE_MIN: 'PLACE_MIN',
  DIVIDE: 'DIVIDE',
  MERGE_PICK: 'MERGE_PICK',
  SELECT_PIVOT: 'SELECT_PIVOT',
  COMPARE_PIVOT: 'COMPARE_PIVOT',
  PLACE_PIVOT: 'PLACE_PIVOT',
  COMPARE_SEARCH: 'COMPARE_SEARCH',
  COMPARE_BINARY: 'COMPARE_BINARY',
};

/**
 * Generates granular Insertion Sort operations for Stage 2 (Interactive Puzzles)
 * and Stage 1 (Learn) from any valid integer array.
 *
 * Operations per pass i = 1..n-1:
 * 1. SELECT_KEY: user selects index i (key = arr[i]).
 * 2. COMPARE: user compares key with arr[j] and decides if shift is required (arr[j] > key).
 * 3. SHIFT (only if arr[j] > key): user moves arr[j] one position right to j + 1.
 *    (Repeats COMPARE + SHIFT while j >= 0 && arr[j] > key.)
 * 4. INSERT (only if at least one shift occurred): user places key into the empty slot j + 1.
 */
export function generateInsertionSortOperations(input) {
  if (!Array.isArray(input) || input.length < 2) return [];

  const arr = [...input];
  const ops = [];
  let stepId = 1;

  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];

    // 1. Select Key
    ops.push({
      id: stepId++,
      algorithmId: 'insertion-sort',
      pass: i,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Pass ${i}: Select Key`,
      prompt: `Select the next unsorted element (index ${i}) as the key.`,
      array: [...arr],
      sortedEnd: i - 1,
      keyIndex: i,
      keyValue: key,
      compareIndex: null,
      emptyIndex: null,
      expectedIndex: i,
      explanation: `In Pass ${i}, elements 0..${i - 1} are already sorted. We pick ${key} at index ${i} as the key.`,
      hint: `The first element of the unsorted portion is at index ${i}.`,
    });

    let j = i - 1;
    let shiftedAny = false;
    // Track visual array with null at the vacated slot during shifts
    const visual = [...arr];

    while (j >= 0) {
      const comparedVal = visual[j];
      const needsShift = comparedVal > key;

      // 2. Compare
      ops.push({
        id: stepId++,
        algorithmId: 'insertion-sort',
        pass: i,
        type: PUZZLE_OPERATION_TYPES.COMPARE,
        title: `Pass ${i}: Compare Key (${key}) with ${comparedVal}`,
        prompt: `Is ${comparedVal} (index ${j}) greater than key ${key}?`,
        array: [...visual],
        sortedEnd: i - 1,
        keyIndex: shiftedAny ? null : i,
        keyValue: key,
        compareIndex: j,
        emptyIndex: shiftedAny ? j + 1 : null,
        expectedShiftRequired: needsShift,
        explanation: needsShift
          ? `${comparedVal} > ${key}, so ${comparedVal} must shift right to make room for ${key}.`
          : `${comparedVal} <= ${key}, so ${key} is already in the right place relative to ${comparedVal}. No shift needed.`,
        hint: `Compare ${comparedVal} and ${key}: shift only if ${comparedVal} > ${key}.`,
      });

      if (!needsShift) {
        break;
      }

      // 3. Shift (lift key out of array if first shift so key is never shown inside array during SHIFT)
      if (!shiftedAny) {
        visual[i] = null;
      }
      const beforeShift = [...visual];
      visual[j + 1] = comparedVal;
      visual[j] = null; // empty slot moves left after every shift
      shiftedAny = true;

      ops.push({
        id: stepId++,
        algorithmId: 'insertion-sort',
        pass: i,
        type: PUZZLE_OPERATION_TYPES.SHIFT,
        title: `Pass ${i}: Shift ${comparedVal} Right`,
        prompt: `Move ${comparedVal} from index ${j} to index ${j + 1}.`,
        array: [...beforeShift],
        expectedArray: [...visual],
        sortedEnd: i - 1,
        keyIndex: null,
        keyValue: key,
        compareIndex: j,
        fromIndex: j,
        toIndex: j + 1,
        emptyIndex: j,
        explanation: `Shifted ${comparedVal} from index ${j} to index ${j + 1}, opening index ${j}.`,
        hint: `Drag or move ${comparedVal} (index ${j}) one slot to the right (index ${j + 1}).`,
      });

      arr[j + 1] = comparedVal;
      j--;
    }

    // 4. Insert (only if at least one shift occurred)
    if (shiftedAny) {
      const targetIdx = j + 1;
      const beforeInsert = [...visual];
      arr[targetIdx] = key;
      visual[targetIdx] = key;

      ops.push({
        id: stepId++,
        algorithmId: 'insertion-sort',
        pass: i,
        type: PUZZLE_OPERATION_TYPES.INSERT,
        title: `Pass ${i}: Insert Key (${key})`,
        prompt: `Place key ${key} into the empty slot at index ${targetIdx}.`,
        array: [...beforeInsert],
        expectedArray: [...visual],
        sortedEnd: i,
        keyIndex: null,
        keyValue: key,
        compareIndex: null,
        emptyIndex: targetIdx,
        targetIndex: targetIdx,
        explanation: `Inserted key ${key} into index ${targetIdx}. Elements 0..${i} are now sorted!`,
        hint: `Place ${key} into the highlighted empty slot at index ${targetIdx}.`,
      });
    }
  }

  return ops;
}

export function validateOperationAnswer(op, answer) {
  if (!op) return false;
  switch (op.type) {
    case PUZZLE_OPERATION_TYPES.SELECT_KEY:
      return answer?.selectedIndex === op.expectedIndex;
    case PUZZLE_OPERATION_TYPES.COMPARE:
      return answer?.shiftRequired === op.expectedShiftRequired;
    case PUZZLE_OPERATION_TYPES.SHIFT:
      return answer?.fromIndex === op.fromIndex && answer?.toIndex === op.toIndex;
    case PUZZLE_OPERATION_TYPES.INSERT:
      return answer?.targetIndex === op.targetIndex;
    case PUZZLE_OPERATION_TYPES.COMPARE_ADJACENT:
      return answer?.swapRequired === op.expectedSwapRequired;
    case PUZZLE_OPERATION_TYPES.SWAP:
      return (
        (answer?.fromIndex === op.fromIndex && answer?.toIndex === op.toIndex) ||
        (answer?.fromIndex === op.toIndex && answer?.toIndex === op.fromIndex)
      );
    case PUZZLE_OPERATION_TYPES.SELECT_MIN:
      return answer?.selectedIndex === op.targetIndex;
    case PUZZLE_OPERATION_TYPES.PLACE_MIN:
      return (
        (answer?.fromIndex === op.fromIndex && answer?.toIndex === op.toIndex) ||
        (answer?.fromIndex === op.toIndex && answer?.toIndex === op.fromIndex)
      );
    case PUZZLE_OPERATION_TYPES.DIVIDE:
    case PUZZLE_OPERATION_TYPES.MERGE_PICK:
    case PUZZLE_OPERATION_TYPES.SELECT_PIVOT:
      return answer?.selectedIndex === op.targetIndex;
    case PUZZLE_OPERATION_TYPES.COMPARE_PIVOT:
      return answer?.swapRequired === op.expectedSwapRequired;
    case PUZZLE_OPERATION_TYPES.COMPARE_SEARCH:
      return answer?.found === op.expectedFound;
    case PUZZLE_OPERATION_TYPES.COMPARE_BINARY:
      return answer?.decision === op.expectedDecision; // 'FOUND' | 'LEFT' | 'RIGHT'
    case PUZZLE_OPERATION_TYPES.PLACE_PIVOT:
      return (
        (answer?.fromIndex === op.fromIndex && answer?.toIndex === op.toIndex) ||
        (answer?.fromIndex === op.toIndex && answer?.toIndex === op.fromIndex)
      );
    default:
      return false;
  }
}

export function generateMergeSortOperations(input) {
  if (!Array.isArray(input) || input.length < 2) return [];
  const arr = [...input];
  const ops = [];
  let stepId = 1;

  function sort(l, r) {
    if (l >= r) return;
    const mid = Math.floor((l + r) / 2);

    ops.push({
      id: stepId++,
      algorithmId: 'merge-sort',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.DIVIDE,
      title: `Divide [${l}..${r}]`,
      prompt: `Select the midpoint index (${mid}) to split [${l}..${r}] into [${l}..${mid}] and [${mid + 1}..${r}].`,
      array: [...arr],
      sortedEnd: -1,
      targetIndex: mid,
      keyValue: arr[mid],
      explanation: `Divided subarray [${l}..${r}] at midpoint ${mid} into [${l}..${mid}] and [${mid + 1}..${r}].`,
      hint: `Midpoint = floor((${l} + ${r}) / 2) = ${mid}.`,
    });

    sort(l, mid);
    sort(mid + 1, r);

    const left = arr.slice(l, mid + 1);
    const right = arr.slice(mid + 1, r + 1);
    let li = 0;
    let ri = 0;
    let k = l;

    while (li < left.length && ri < right.length) {
      const leftIdx = l + li;
      const rightIdx = mid + 1 + ri;
      const pickLeft = left[li] <= right[ri];
      const chosenIdx = pickLeft ? leftIdx : rightIdx;
      const chosenVal = pickLeft ? left[li] : right[ri];

      ops.push({
        id: stepId++,
        algorithmId: 'merge-sort',
        pass: stepId,
        type: PUZZLE_OPERATION_TYPES.MERGE_PICK,
        title: `Merge [${l}..${r}]: Pick Smaller`,
        prompt: `Compare ${left[li]} (index ${leftIdx}) and ${right[ri]} (index ${rightIdx}). Select the smaller element.`,
        array: [...arr],
        sortedEnd: -1,
        compareIndex: leftIdx,
        compareIndex2: rightIdx,
        targetIndex: chosenIdx,
        keyValue: chosenVal,
        explanation: `${chosenVal} is smaller (or equal), so it is placed next in the merged subarray.`,
        hint: `Select ${chosenVal} at index ${chosenIdx}.`,
      });

      if (pickLeft) li++;
      else ri++;
      k++;
    }

    const merged = [...left, ...right].sort((a, b) => a - b);
    for (let idx = 0; idx < merged.length; idx++) {
      arr[l + idx] = merged[idx];
    }
    if (ops.length > 0) {
      ops[ops.length - 1].expectedArray = [...arr];
    }
  }

  sort(0, arr.length - 1);
  return ops;
}

export function generateQuickSortOperations(input) {
  if (!Array.isArray(input) || input.length < 2) return [];
  const arr = [...input];
  const ops = [];
  let stepId = 1;

  function sort(low, high) {
    if (low >= high) return;
    const pivot = arr[high];

    ops.push({
      id: stepId++,
      algorithmId: 'quick-sort',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_PIVOT,
      title: `Partition [${low}..${high}]: Select Pivot`,
      prompt: `Select the last element (index ${high}, value ${pivot}) as the pivot.`,
      array: [...arr],
      sortedEnd: -1,
      targetIndex: high,
      keyValue: pivot,
      explanation: `Selected ${pivot} at index ${high} as the pivot for [${low}..${high}].`,
      hint: `The pivot is the last element at index ${high}.`,
    });

    let i = low;
    for (let j = low; j < high; j++) {
      const needsSwap = arr[j] <= pivot;
      ops.push({
        id: stepId++,
        algorithmId: 'quick-sort',
        pass: stepId,
        type: PUZZLE_OPERATION_TYPES.COMPARE_PIVOT,
        title: `Compare ${arr[j]} with Pivot (${pivot})`,
        prompt: `Is ${arr[j]} <= pivot ${pivot}?`,
        array: [...arr],
        sortedEnd: -1,
        compareIndex: j,
        keyIndex: high,
        keyValue: pivot,
        expectedSwapRequired: needsSwap,
        explanation: needsSwap
          ? `${arr[j]} <= ${pivot}, so ${arr[j]} belongs in the left partition.`
          : `${arr[j]} > ${pivot}, so ${arr[j]} stays in the right partition.`,
        hint: `Swap/move to left partition if ${arr[j]} <= ${pivot}.`,
      });

      if (needsSwap) {
        if (i !== j) {
          const before = [...arr];
          const tmp = arr[i];
          arr[i] = arr[j];
          arr[j] = tmp;
          ops.push({
            id: stepId++,
            algorithmId: 'quick-sort',
            pass: stepId,
            type: PUZZLE_OPERATION_TYPES.SWAP,
            title: `Swap ${before[i]} & ${before[j]}`,
            prompt: `Swap index ${i} (${before[i]}) and index ${j} (${before[j]}).`,
            array: before,
            expectedArray: [...arr],
            sortedEnd: -1,
            fromIndex: i,
            toIndex: j,
            explanation: `Swapped ${before[i]} and ${before[j]} to grow the <= pivot partition.`,
            hint: `Drag or tap index ${i} and index ${j}.`,
          });
        }
        i++;
      }
    }

    if (i !== high) {
      const before = [...arr];
      const tmp = arr[i];
      arr[i] = arr[high];
      arr[high] = tmp;
      ops.push({
        id: stepId++,
        algorithmId: 'quick-sort',
        pass: stepId,
        type: PUZZLE_OPERATION_TYPES.PLACE_PIVOT,
        title: `Place Pivot (${pivot})`,
        prompt: `Move pivot ${pivot} (index ${high}) to its final partition index ${i}.`,
        array: before,
        expectedArray: [...arr],
        sortedEnd: -1,
        fromIndex: high,
        toIndex: i,
        keyValue: pivot,
        explanation: `Placed pivot ${pivot} at index ${i}. Left <= ${pivot}, Right > ${pivot}.`,
        hint: `Drag or tap index ${high} and index ${i}.`,
      });
    }

    sort(low, i - 1);
    sort(i + 1, high);
  }

  sort(0, arr.length - 1);
  return ops;
}

export function generateHeapSortOperations(input) {
  if (!Array.isArray(input) || input.length < 2) return [];
  const arr = [...input];
  const ops = [];
  let stepId = 1;
  const n = arr.length;

  function heapify(heapSize, rootIdx) {
    let largest = rootIdx;
    const left = 2 * rootIdx + 1;
    const right = 2 * rootIdx + 2;

    if (left < heapSize && arr[left] > arr[largest]) largest = left;
    if (right < heapSize && arr[right] > arr[largest]) largest = right;

    if (largest !== rootIdx) {
      ops.push({
        id: stepId++,
        algorithmId: 'heap-sort',
        pass: stepId,
        type: PUZZLE_OPERATION_TYPES.SELECT_MIN,
        title: `Heapify (size ${heapSize}): Pick Largest`,
        prompt: `Select the largest node among parent [${rootIdx}]=${arr[rootIdx]} and its children.`,
        array: [...arr],
        sortedEnd: -1,
        targetIndex: largest,
        keyValue: arr[largest],
        explanation: `${arr[largest]} at index ${largest} is the largest in this subtree.`,
        hint: `Select index ${largest} (${arr[largest]}).`,
      });

      const before = [...arr];
      const tmp = arr[rootIdx];
      arr[rootIdx] = arr[largest];
      arr[largest] = tmp;

      ops.push({
        id: stepId++,
        algorithmId: 'heap-sort',
        pass: stepId,
        type: PUZZLE_OPERATION_TYPES.SWAP,
        title: `Heapify: Swap [${rootIdx}] & [${largest}]`,
        prompt: `Swap parent ${before[rootIdx]} (index ${rootIdx}) with ${before[largest]} (index ${largest}).`,
        array: before,
        expectedArray: [...arr],
        sortedEnd: -1,
        fromIndex: rootIdx,
        toIndex: largest,
        explanation: `Swapped ${before[rootIdx]} and ${before[largest]} to restore Max Heap property.`,
        hint: `Drag or tap index ${rootIdx} and index ${largest}.`,
      });

      heapify(heapSize, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  for (let end = n - 1; end > 0; end--) {
    const before = [...arr];
    const tmp = arr[0];
    arr[0] = arr[end];
    arr[end] = tmp;

    ops.push({
      id: stepId++,
      algorithmId: 'heap-sort',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SWAP,
      title: `Extract Max (${before[0]})`,
      prompt: `Swap root max ${before[0]} (index 0) with last unsorted element ${before[end]} (index ${end}).`,
      array: before,
      expectedArray: [...arr],
      sortedEnd: -1,
      fromIndex: 0,
      toIndex: end,
      explanation: `Moved max ${before[0]} to its final sorted position at index ${end}.`,
      hint: `Drag or tap index 0 and index ${end}.`,
    });

    heapify(end, 0);
  }

  return ops;
}

export function generateCountingSortOperations(input) {
  if (!Array.isArray(input) || input.length < 2) return [];
  const arr = [...input];
  const ops = [];
  let stepId = 1;

  let minIdx = 0;
  let maxIdx = 0;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[minIdx]) minIdx = i;
    if (arr[i] > arr[maxIdx]) maxIdx = i;
  }

  const minVal = arr[minIdx];
  const maxVal = arr[maxIdx];
  const range = maxVal - minVal + 1;

  ops.push({
    id: stepId++,
    algorithmId: 'counting-sort',
    pass: 1,
    type: PUZZLE_OPERATION_TYPES.SELECT_MIN,
    title: `Find Minimum (${minVal})`,
    prompt: `Select the minimum value in the array to set the offset.`,
    array: [...arr],
    sortedEnd: -1,
    targetIndex: minIdx,
    keyValue: minVal,
    explanation: `Minimum is ${minVal} (offset = ${minVal}), maximum is ${maxVal}, count array size = ${range}.`,
    hint: `Select ${minVal} at index ${minIdx}.`,
  });

  ops.push({
    id: stepId++,
    algorithmId: 'counting-sort',
    pass: 2,
    type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
    title: `Find Maximum (${maxVal})`,
    prompt: `Select the maximum value in the array to determine range (${range}).`,
    array: [...arr],
    sortedEnd: -1,
    expectedIndex: maxIdx,
    targetIndex: maxIdx,
    keyValue: maxVal,
    explanation: `Range is ${maxVal} - (${minVal}) + 1 = ${range} count buckets.`,
    hint: `Select ${maxVal} at index ${maxIdx}.`,
  });

  const sorted = [...arr].sort((a, b) => a - b);
  ops.push({
    id: stepId++,
    algorithmId: 'counting-sort',
    pass: 3,
    type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
    title: `Reconstruct Sorted Output`,
    prompt: `Confirm the reconstructed sorted array from counts: [${sorted.join(', ')}]. Select index 0 to finish.`,
    array: [...sorted],
    expectedArray: [...sorted],
    sortedEnd: sorted.length - 1,
    expectedIndex: 0,
    targetIndex: 0,
    keyValue: sorted[0],
    explanation: `Reconstructed [${sorted.join(', ')}] in O(n + k) time using frequency counts!`,
    hint: `Tap index 0 (${sorted[0]}) to complete Counting Sort.`,
  });

  return ops;
}

export function generateBubbleSortOperations(input) {
  if (!Array.isArray(input) || input.length < 2) return [];
  const arr = [...input];
  const ops = [];
  let stepId = 1;

  for (let pass = 0; pass < arr.length - 1; pass++) {
    let swappedInPass = false;
    const sortedStart = arr.length - pass;

    for (let j = 0; j < arr.length - 1 - pass; j++) {
      const a = arr[j];
      const b = arr[j + 1];
      const needsSwap = a > b;

      ops.push({
        id: stepId++,
        algorithmId: 'bubble-sort',
        pass: pass + 1,
        type: PUZZLE_OPERATION_TYPES.COMPARE_ADJACENT,
        title: `Pass ${pass + 1}: Compare ${a} & ${b}`,
        prompt: `Should ${a} (index ${j}) and ${b} (index ${j + 1}) swap?`,
        array: [...arr],
        sortedEnd: -1,
        sortedStart,
        compareIndex: j,
        compareIndex2: j + 1,
        expectedSwapRequired: needsSwap,
        explanation: needsSwap
          ? `${a} > ${b}, so a swap is required to bubble ${a} rightward.`
          : `${a} <= ${b}, so they are already in order. No swap needed.`,
        hint: `Compare ${a} and ${b}: swap only if ${a} > ${b}.`,
      });

      if (needsSwap) {
        const before = [...arr];
        arr[j] = b;
        arr[j + 1] = a;
        swappedInPass = true;

        ops.push({
          id: stepId++,
          algorithmId: 'bubble-sort',
          pass: pass + 1,
          type: PUZZLE_OPERATION_TYPES.SWAP,
          title: `Pass ${pass + 1}: Swap ${a} & ${b}`,
          prompt: `Drag ${a} (index ${j}) onto ${b} (index ${j + 1}) to swap them.`,
          array: before,
          expectedArray: [...arr],
          sortedEnd: -1,
          sortedStart,
          fromIndex: j,
          toIndex: j + 1,
          explanation: `Swapped ${a} and ${b} so ${a} moves toward the sorted end.`,
          hint: `Drag index ${j} (${a}) onto index ${j + 1} (${b}).`,
        });
      }
    }

    if (!swappedInPass) break;
  }

  return ops;
}

export function generateSelectionSortOperations(input) {
  if (!Array.isArray(input) || input.length < 2) return [];
  const arr = [...input];
  const ops = [];
  let stepId = 1;

  for (let i = 0; i < arr.length - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }

    ops.push({
      id: stepId++,
      algorithmId: 'selection-sort',
      pass: i + 1,
      type: PUZZLE_OPERATION_TYPES.SELECT_MIN,
      title: `Pass ${i + 1}: Find Minimum`,
      prompt: `Select the smallest element in the unsorted portion (indices ${i}..${arr.length - 1}).`,
      array: [...arr],
      sortedEnd: i - 1,
      targetIndex: minIdx,
      keyValue: arr[minIdx],
      explanation: `${arr[minIdx]} at index ${minIdx} is the minimum element in indices ${i}..${arr.length - 1}.`,
      hint: `Scan indices ${i}..${arr.length - 1} for the smallest value.`,
    });

    if (minIdx !== i) {
      const before = [...arr];
      const minVal = arr[minIdx];
      arr[minIdx] = arr[i];
      arr[i] = minVal;

      ops.push({
        id: stepId++,
        algorithmId: 'selection-sort',
        pass: i + 1,
        type: PUZZLE_OPERATION_TYPES.PLACE_MIN,
        title: `Pass ${i + 1}: Place Minimum (${minVal})`,
        prompt: `Move ${minVal} (index ${minIdx}) to the first unsorted position (index ${i}).`,
        array: before,
        expectedArray: [...arr],
        sortedEnd: i,
        fromIndex: minIdx,
        toIndex: i,
        keyValue: minVal,
        explanation: `Placed ${minVal} at index ${i}. Elements 0..${i} are now sorted.`,
        hint: `Drag ${minVal} (index ${minIdx}) onto index ${i}.`,
      });
    }
  }

  return ops;
}

export function generateLinearSearchOperations(input, target = 7) {
  if (!Array.isArray(input) || input.length < 2) return [];
  const ops = [];
  let stepId = 1;

  for (let i = 0; i < input.length; i++) {
    ops.push({
      id: stepId++,
      algorithmId: 'search_linear',
      pass: i + 1,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Step ${i + 1}: Check Index ${i}`,
      prompt: `Select index ${i} (${input[i]}) to check against target ${target}.`,
      array: [...input],
      sortedEnd: -1,
      expectedIndex: i,
      targetIndex: i,
      keyValue: input[i],
      explanation: `Selected index ${i} (value ${input[i]}) to compare with target ${target}.`,
      hint: `Click index ${i}.`,
    });

    const isMatch = input[i] === target;
    ops.push({
      id: stepId++,
      algorithmId: 'search_linear',
      pass: i + 1,
      type: PUZZLE_OPERATION_TYPES.COMPARE_SEARCH,
      title: `Compare ${input[i]} with Target ${target}`,
      prompt: `Does ${input[i]} (index ${i}) match target ${target}?`,
      array: [...input],
      sortedEnd: -1,
      compareIndex: i,
      keyValue: target,
      expectedFound: isMatch,
      explanation: isMatch
        ? `Found target ${target} at index ${i}!`
        : `${input[i]} != ${target}, so continue to the next element.`,
      hint: isMatch ? `Select "Match Found".` : `Select "Not a Match".`,
    });

    if (isMatch) break;
  }

  return ops;
}

export function generateBinarySearchOperations(input, target = 7) {
  if (!Array.isArray(input) || input.length < 2) return [];
  const arr = [...input].sort((a, b) => a - b);
  const ops = [];
  let stepId = 1;
  let low = 0;
  let high = arr.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    ops.push({
      id: stepId++,
      algorithmId: 'search_binary',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Range [${low}..${high}]: Pick Middle`,
      prompt: `Select the middle index (${mid}) of [${low}..${high}].`,
      array: [...arr],
      sortedEnd: -1,
      expectedIndex: mid,
      targetIndex: mid,
      keyValue: arr[mid],
      explanation: `Middle index = floor((${low} + ${high}) / 2) = ${mid} (value ${arr[mid]}).`,
      hint: `Click index ${mid}.`,
    });

    const decision = arr[mid] === target ? 'FOUND' : arr[mid] < target ? 'RIGHT' : 'LEFT';
    ops.push({
      id: stepId++,
      algorithmId: 'search_binary',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.COMPARE_BINARY,
      title: `Compare Mid (${arr[mid]}) with Target ${target}`,
      prompt: `Compare ${arr[mid]} with target ${target}. Which way should the search go?`,
      array: [...arr],
      sortedEnd: -1,
      compareIndex: mid,
      keyValue: target,
      expectedDecision: decision,
      explanation:
        decision === 'FOUND'
          ? `Found target ${target} at index ${mid}!`
          : decision === 'RIGHT'
          ? `${arr[mid]} < ${target}, so search the right half [${mid + 1}..${high}].`
          : `${arr[mid]} > ${target}, so search the left half [${low}..${mid - 1}].`,
      hint:
        decision === 'FOUND'
          ? 'Select "Found".'
          : decision === 'RIGHT'
          ? 'Select "Search Right".'
          : 'Select "Search Left".',
    });

    if (decision === 'FOUND') break;
    if (decision === 'RIGHT') low = mid + 1;
    else high = mid - 1;
  }

  return ops;
}

export function generateJumpSearchOperations(input, target = 7) {
  if (!Array.isArray(input) || input.length === 0) return [];
  const arr = [...input].sort((a, b) => a - b);
  const n = arr.length;
  const stepSize = Math.max(1, Math.floor(Math.sqrt(n)));
  const ops = [];
  let stepId = 1;
  let prev = 0;
  let curr = stepSize;

  while (prev < n && arr[Math.min(curr, n) - 1] < target) {
    const checkIdx = Math.min(curr, n) - 1;
    ops.push({
      id: stepId++,
      algorithmId: 'search_jump',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Block Jump (√${n} ≈ ${stepSize}): Check Index ${checkIdx}`,
      prompt: `Select block end index ${checkIdx} (value ${arr[checkIdx]}) to compare with target ${target}.`,
      array: [...arr],
      sortedEnd: -1,
      expectedIndex: checkIdx,
      targetIndex: checkIdx,
      keyValue: arr[checkIdx],
      explanation: `${arr[checkIdx]} < ${target}, so jump to the next block.`,
      hint: `Click index ${checkIdx}.`,
    });
    prev = curr;
    curr += stepSize;
    if (prev >= n) return ops;
  }

  const end = Math.min(curr, n);
  for (let i = prev; i < end; i++) {
    ops.push({
      id: stepId++,
      algorithmId: 'search_jump',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Linear Scan in Block: Index ${i}`,
      prompt: `Select index ${i} (${arr[i]}) to check against target ${target}.`,
      array: [...arr],
      sortedEnd: -1,
      expectedIndex: i,
      targetIndex: i,
      keyValue: arr[i],
      explanation: `Scanning index ${i} (value ${arr[i]}) within block [${prev}..${end - 1}].`,
      hint: `Click index ${i}.`,
    });

    const isMatch = arr[i] === target;
    ops.push({
      id: stepId++,
      algorithmId: 'search_jump',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.COMPARE_SEARCH,
      title: `Compare ${arr[i]} with Target ${target}`,
      prompt: `Does ${arr[i]} (index ${i}) match target ${target}?`,
      array: [...arr],
      sortedEnd: -1,
      compareIndex: i,
      keyValue: target,
      expectedFound: isMatch,
      explanation: isMatch ? `Found target ${target} at index ${i}!` : `${arr[i]} != ${target}, continue scanning.`,
      hint: isMatch ? `Select "Match Found".` : `Select "Not a Match".`,
    });

    if (isMatch) break;
  }

  return ops;
}

export function generateInterpolationSearchOperations(input, target = 7) {
  if (!Array.isArray(input) || input.length === 0) return [];
  const arr = [...input].sort((a, b) => a - b);
  const ops = [];
  let stepId = 1;
  let low = 0;
  let high = arr.length - 1;

  while (low <= high && target >= arr[low] && target <= arr[high]) {
    const pos =
      arr[high] === arr[low]
        ? low
        : low + Math.floor(((target - arr[low]) * (high - low)) / (arr[high] - arr[low]));

    ops.push({
      id: stepId++,
      algorithmId: 'search_interpolation',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Range [${low}..${high}]: Estimate Position`,
      prompt: `Select estimated probe index ${pos} (value ${arr[pos]}).`,
      array: [...arr],
      sortedEnd: -1,
      expectedIndex: pos,
      targetIndex: pos,
      keyValue: arr[pos],
      explanation: `Estimated probe index = ${pos} using values at low=${low} (${arr[low]}) and high=${high} (${arr[high]}).`,
      hint: `Click index ${pos}.`,
    });

    const decision = arr[pos] === target ? 'FOUND' : arr[pos] < target ? 'RIGHT' : 'LEFT';
    ops.push({
      id: stepId++,
      algorithmId: 'search_interpolation',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.COMPARE_BINARY,
      title: `Compare Probe (${arr[pos]}) with Target ${target}`,
      prompt: `Compare ${arr[pos]} with target ${target}. Which way?`,
      array: [...arr],
      sortedEnd: -1,
      compareIndex: pos,
      keyValue: target,
      expectedDecision: decision,
      explanation:
        decision === 'FOUND'
          ? `Found target ${target} at index ${pos}!`
          : decision === 'RIGHT'
          ? `${arr[pos]} < ${target}, search right [${pos + 1}..${high}].`
          : `${arr[pos]} > ${target}, search left [${low}..${pos - 1}].`,
      hint:
        decision === 'FOUND' ? 'Select "Found".' : decision === 'RIGHT' ? 'Select "Search Right".' : 'Select "Search Left".',
    });

    if (decision === 'FOUND') break;
    if (decision === 'RIGHT') low = pos + 1;
    else high = pos - 1;
  }

  return ops;
}

export function generateChallengeArray() {
  const len = 5;
  return Array.from({ length: len }, () => Math.floor(Math.random() * 25) + 1);
}

export const PUZZLE_GENERATORS = {
  'insertion-sort': {
    id: 'insertion-sort',
    name: 'Insertion Sort',
    description: 'Master key selection, comparisons, shifts, and insertions step by step.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 2, maxElements: 12 }),
    generate: generateInsertionSortOperations,
    validateAnswer: validateOperationAnswer,
  },
  'bubble-sort': {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    description: 'Compare adjacent pairs and bubble larger elements to the end.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 2, maxElements: 12 }),
    generate: generateBubbleSortOperations,
    validateAnswer: validateOperationAnswer,
  },
  'selection-sort': {
    id: 'selection-sort',
    name: 'Selection Sort',
    description: 'Find the minimum element in the unsorted portion and place it in front.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 2, maxElements: 12 }),
    generate: generateSelectionSortOperations,
    validateAnswer: validateOperationAnswer,
  },
  'merge-sort': {
    id: 'merge-sort',
    name: 'Merge Sort',
    description: 'Divide the array in half recursively and merge sorted subarrays.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 2, maxElements: 12 }),
    generate: generateMergeSortOperations,
    validateAnswer: validateOperationAnswer,
  },
  'quick-sort': {
    id: 'quick-sort',
    name: 'Quick Sort',
    description: 'Partition around a pivot (last element) and sort both sides recursively.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 2, maxElements: 12 }),
    generate: generateQuickSortOperations,
    validateAnswer: validateOperationAnswer,
  },
  'heap-sort': {
    id: 'heap-sort',
    name: 'Heap Sort',
    description: 'Build a Max Heap and repeatedly extract the maximum element.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 2, maxElements: 12 }),
    generate: generateHeapSortOperations,
    validateAnswer: validateOperationAnswer,
  },
  'counting-sort': {
    id: 'counting-sort',
    name: 'Counting Sort',
    description: 'Count occurrences with a min-offset frequency array and reconstruct.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 2, maxElements: 12 }),
    generate: generateCountingSortOperations,
    validateAnswer: validateOperationAnswer,
  },
  search_linear: {
    id: 'search_linear',
    name: 'Linear Search',
    hasTarget: true,
    defaultTarget: 7,
    description: 'Scan elements sequentially from left to right until the target is found.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 2, maxElements: 12 }),
    generate: generateLinearSearchOperations,
    validateAnswer: validateOperationAnswer,
  },
  search_binary: {
    id: 'search_binary',
    name: 'Binary Search',
    hasTarget: true,
    defaultTarget: 7,
    description: 'Search a sorted array by halving the search range around the middle element.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 2, maxElements: 12 }),
    generate: generateBinarySearchOperations,
    validateAnswer: validateOperationAnswer,
  },
  search_jump: {
    id: 'search_jump',
    name: 'Jump Search',
    hasTarget: true,
    defaultTarget: 7,
    description: 'Jump ahead by √n blocks in a sorted array, then linearly scan the block.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 2, maxElements: 12 }),
    generate: generateJumpSearchOperations,
    validateAnswer: validateOperationAnswer,
  },
  search_interpolation: {
    id: 'search_interpolation',
    name: 'Interpolation Search',
    hasTarget: true,
    defaultTarget: 7,
    description: 'Estimate the probe position using low/high values in a sorted array.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 2, maxElements: 12 }),
    generate: generateInterpolationSearchOperations,
    validateAnswer: validateOperationAnswer,
  },
};
