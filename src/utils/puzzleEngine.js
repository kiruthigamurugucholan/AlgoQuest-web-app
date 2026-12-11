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

export function validateStringInput(raw) {
  const text = String(raw ?? '').trim();
  if (!text) {
    return { valid: false, array: [], error: 'Please enter a non-empty string (e.g. HELLO).' };
  }
  if (text.length > 16) {
    return { valid: false, array: [], error: 'Maximum of 16 characters allowed for clear visualization.' };
  }
  return { valid: true, array: text.split(''), error: '' };
}

export function generateStringTraversalOperations(input) {
  const chars = Array.isArray(input) ? input : String(input ?? '').trim().split('');
  if (chars.length === 0) return [];
  const ops = [];
  for (let i = 0; i < chars.length; i++) {
    ops.push({
      id: i + 1,
      algorithmId: 'string_traversal',
      pass: i + 1,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Step ${i + 1}: Access '${chars[i]}' at Index ${i}`,
      prompt: `Select character '${chars[i]}' at index ${i} to visit it.`,
      array: [...chars],
      sortedEnd: i - 1,
      expectedIndex: i,
      targetIndex: i,
      keyValue: chars[i],
      explanation: `Accessed '${chars[i]}' at index ${i}${i === chars.length - 1 ? '. Traversal complete!' : '.'}`,
      hint: `Click index ${i} ('${chars[i]}').`,
    });
  }
  return ops;
}

export function generateStringReversalOperations(input) {
  const chars = Array.isArray(input) ? [...input] : String(input ?? '').trim().split('');
  if (chars.length === 0) return [];
  if (chars.length === 1) {
    return [
      {
        id: 1,
        algorithmId: 'string_reversal',
        pass: 1,
        type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
        title: `Single Character '${chars[0]}'`,
        prompt: `Single-character string is already reversed. Select index 0 to finish.`,
        array: [...chars],
        expectedArray: [...chars],
        sortedEnd: 0,
        expectedIndex: 0,
        targetIndex: 0,
        keyValue: chars[0],
        explanation: `Pointers meet at index 0. Reversed string: ${chars.join('')}.`,
        hint: `Click index 0.`,
      },
    ];
  }

  const ops = [];
  let stepId = 1;
  let left = 0;
  let right = chars.length - 1;

  while (left < right) {
    const before = [...chars];
    const tmp = chars[left];
    chars[left] = chars[right];
    chars[right] = tmp;

    ops.push({
      id: stepId++,
      algorithmId: 'string_reversal',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SWAP,
      title: `Swap Left [${left}] ('${before[left]}') & Right [${right}] ('${before[right]}')`,
      prompt: `Drag or click index ${left} ('${before[left]}') and index ${right} ('${before[right]}') to swap them.`,
      array: before,
      expectedArray: [...chars],
      sortedEnd: -1,
      fromIndex: left,
      toIndex: right,
      keyValue: before[left],
      explanation: `Swapped '${before[left]}' and '${before[right]}'. String is now "${chars.join('')}".`,
      hint: `Swap index ${left} and index ${right}.`,
    });

    left++;
    right--;
  }

  return ops;
}

export function generateStringPalindromeOperations(input) {
  const chars = Array.isArray(input) ? [...input] : String(input ?? '').trim().split('');
  if (chars.length === 0) return [];
  if (chars.length === 1) {
    return [
      {
        id: 1,
        algorithmId: 'string_palindrome',
        pass: 1,
        type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
        title: `Single Character '${chars[0]}'`,
        prompt: `Single-character string is a palindrome. Select index 0 to finish.`,
        array: [...chars],
        sortedEnd: 0,
        expectedIndex: 0,
        targetIndex: 0,
        keyValue: chars[0],
        isPalindrome: true,
        explanation: `'${chars[0]}' reads the same forward and backward → Palindrome!`,
        hint: `Click index 0.`,
      },
    ];
  }

  const ops = [];
  let stepId = 1;
  let left = 0;
  let right = chars.length - 1;

  while (left < right) {
    const isMatch = chars[left] === chars[right];
    ops.push({
      id: stepId++,
      algorithmId: 'string_palindrome',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.COMPARE_SEARCH,
      title: `Compare Left [${left}] ('${chars[left]}') & Right [${right}] ('${chars[right]}')`,
      prompt: `Do '${chars[left]}' and '${chars[right]}' match?`,
      array: [...chars],
      sortedEnd: -1,
      compareIndex: left,
      compareIndex2: right,
      keyValue: chars[right],
      expectedFound: isMatch,
      isPalindrome: isMatch,
      explanation: isMatch
        ? `'${chars[left]}' == '${chars[right]}' → Match! Move pointers inward.`
        : `'${chars[left]}' != '${chars[right]}' → Not a palindrome!`,
      hint: isMatch ? `Select "Match Found".` : `Select "Not a Match".`,
    });
    if (!isMatch) break;
    left++;
    right--;
  }

  return ops;
}

export function generateStringAnagramOperations(input1, input2) {
  let s1 = '';
  let s2 = '';
  if (typeof input2 === 'string') {
    s1 = String(input1 ?? '').trim();
    s2 = input2.trim();
  } else {
    const raw = Array.isArray(input1) ? input1.join('') : String(input1 ?? '');
    const parts = raw.split(',');
    s1 = (parts[0] ?? '').trim();
    s2 = (parts[1] ?? '').trim();
  }
  if (!s1 || !s2) return [];

  const ops = [];
  let stepId = 1;

  if (s1.length !== s2.length) {
    ops.push({
      id: stepId++,
      algorithmId: 'string_anagram',
      pass: 1,
      type: PUZZLE_OPERATION_TYPES.COMPARE_SEARCH,
      title: `Compare Lengths (${s1.length} vs ${s2.length})`,
      prompt: `"${s1}" has length ${s1.length} and "${s2}" has length ${s2.length}. Can they be anagrams?`,
      array: s1.split(''),
      sortedEnd: -1,
      compareIndex: 0,
      keyValue: s2,
      expectedFound: false,
      isAnagram: false,
      explanation: `Lengths differ (${s1.length} != ${s2.length}) → Not anagrams!`,
      hint: `Select "Not a Match".`,
    });
    return ops;
  }

  const freq1 = {};
  const freq2 = {};
  for (const ch of s1) freq1[ch] = (freq1[ch] || 0) + 1;
  for (const ch of s2) freq2[ch] = (freq2[ch] || 0) + 1;

  for (const ch of Object.keys(freq1)) {
    const c1 = freq1[ch];
    const c2 = freq2[ch] || 0;
    const match = c1 === c2;
    ops.push({
      id: stepId++,
      algorithmId: 'string_anagram',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.COMPARE_SEARCH,
      title: `Check Frequency of '${ch}'`,
      prompt: `In "${s1}", '${ch}' appears ${c1} time(s). In "${s2}", '${ch}' appears ${c2} time(s). Do they match?`,
      array: s1.split(''),
      sortedEnd: -1,
      compareIndex: s1.indexOf(ch),
      keyValue: c2,
      expectedFound: match,
      isAnagram: match,
      explanation: match
        ? `Frequency of '${ch}' matches (${c1} == ${c2}).`
        : `Frequency of '${ch}' differs (${c1} != ${c2}) → Not anagrams!`,
      hint: match ? `Select "Match Found".` : `Select "Not a Match".`,
    });
    if (!match) break;
  }

  return ops;
}

export function generateStringPatternMatchingOperations(textInput, patternInput) {
  let text = '';
  let pattern = '';
  if (typeof patternInput === 'string') {
    text = String(textInput ?? '').trim();
    pattern = patternInput.trim();
  } else {
    const raw = Array.isArray(textInput) ? textInput.join('') : String(textInput ?? '');
    const parts = raw.split(',');
    text = (parts[0] ?? '').trim();
    pattern = (parts[1] ?? '').trim();
  }
  if (!text || !pattern) return [];

  const n = text.length;
  const m = pattern.length;
  const ops = [];
  const matches = [];
  let stepId = 1;

  if (m > n) {
    ops.push({
      id: stepId,
      algorithmId: 'string_pattern_matching',
      pass: 1,
      type: PUZZLE_OPERATION_TYPES.COMPARE_SEARCH,
      title: `Pattern Longer Than Text (${m} > ${n})`,
      prompt: `Pattern "${pattern}" (length ${m}) is longer than text "${text}" (length ${n}). Can it match?`,
      array: text.split(''),
      sortedEnd: -1,
      compareIndex: 0,
      keyValue: pattern,
      expectedFound: false,
      matches: [],
      explanation: `Pattern length (${m}) > text length (${n}) → Not found.`,
      hint: `Select "Not a Match".`,
    });
    return ops;
  }

  for (let i = 0; i <= n - m; i++) {
    let j = 0;
    while (j < m && text[i + j] === pattern[j]) {
      j++;
    }
    const isMatch = j === m;
    if (isMatch) matches.push(i);

    ops.push({
      id: stepId++,
      algorithmId: 'string_pattern_matching',
      pass: i + 1,
      type: PUZZLE_OPERATION_TYPES.COMPARE_SEARCH,
      title: `Alignment at Index ${i}: "${text.slice(i, i + m)}" vs "${pattern}"`,
      prompt: `Does "${pattern}" match "${text}" starting at index ${i}?`,
      array: text.split(''),
      sortedEnd: -1,
      compareIndex: i,
      keyValue: pattern,
      expectedFound: isMatch,
      matches: [...matches],
      explanation: isMatch
        ? `Complete match at index ${i}! (Matches so far: [${matches.join(', ')}])`
        : `Mismatch at offset ${j} ('${text[i + j]}' != '${pattern[j]}'). Shift pattern to index ${i + 1}.`,
      hint: isMatch ? `Select "Match Found".` : `Select "Not a Match".`,
    });
  }

  return ops;
}

export function generateSinglyLinkedListOperations(input) {
  if (!Array.isArray(input) || input.length === 0) return [];
  return input.map((val, i) => ({
    id: i + 1,
    algorithmId: 'll_singly',
    pass: i + 1,
    type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
    title: i === 0 ? `Start at Head (${val})` : `Follow next → Node ${val}`,
    prompt: i === 0 ? `Select the head node (${val}) at index 0.` : `Select the next node (${val}) at index ${i}.`,
    array: [...input],
    sortedEnd: i - 1,
    expectedIndex: i,
    targetIndex: i,
    keyValue: val,
    explanation:
      i === input.length - 1
        ? `Visited node ${val}. Its next pointer is NULL, so traversal stops.`
        : `Visited node ${val}; follow next pointer to ${input[i + 1]}.`,
    hint: `Click node ${val} at index ${i}.`,
  }));
}

export function generateDoublyLinkedListOperations(input) {
  if (!Array.isArray(input) || input.length === 0) return [];
  const ops = [];
  let stepId = 1;
  // Forward traversal: head -> tail
  for (let i = 0; i < input.length; i++) {
    ops.push({
      id: stepId++,
      algorithmId: 'll_doubly',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Forward: ${i === 0 ? 'Head' : 'next →'} ${input[i]}`,
      prompt: `Forward traversal: select node ${input[i]} at index ${i}.`,
      array: [...input],
      sortedEnd: i - 1,
      expectedIndex: i,
      targetIndex: i,
      keyValue: input[i],
      direction: 'FORWARD',
      explanation:
        i === input.length - 1
          ? `Reached tail (${input[i]}). Next is NULL; now traverse backward via prev.`
          : `Visited ${input[i]} moving forward via next.`,
      hint: `Click index ${i} (${input[i]}).`,
    });
  }
  // Backward traversal: tail -> head
  for (let i = input.length - 1; i >= 0; i--) {
    ops.push({
      id: stepId++,
      algorithmId: 'll_doubly',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Backward: ${i === input.length - 1 ? 'Tail' : '← prev'} ${input[i]}`,
      prompt: `Backward traversal: select node ${input[i]} at index ${i}.`,
      array: [...input],
      sortedEnd: -1,
      expectedIndex: i,
      targetIndex: i,
      keyValue: input[i],
      direction: 'BACKWARD',
      explanation:
        i === 0
          ? `Reached head (${input[i]}). Prev is NULL; bidirectional traversal complete!`
          : `Visited ${input[i]} moving backward via prev.`,
      hint: `Click index ${i} (${input[i]}).`,
    });
  }
  return ops;
}

export function generateCircularLinkedListOperations(input) {
  if (!Array.isArray(input) || input.length === 0) return [];
  return input.map((val, i) => ({
    id: i + 1,
    algorithmId: 'll_circular',
    pass: i + 1,
    type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
    title: i === 0 ? `Start at Head (${val})` : `Ring next → Node ${val}`,
    prompt: i === 0 ? `Select head node (${val}) at index 0.` : `Select next node (${val}) at index ${i}.`,
    array: [...input],
    sortedEnd: i - 1,
    expectedIndex: i,
    targetIndex: i,
    keyValue: val,
    explanation:
      i === input.length - 1
        ? `Visited last node ${val}; its next pointer points back to Head (${input[0]}). Stop to avoid infinite loop!`
        : `Visited node ${val}; follow next pointer to ${input[i + 1]}.`,
    hint: `Click node ${val} at index ${i}.`,
  }));
}

export function generateLinkedListInsertionDeletionOperations(input, { mode = 'INSERT', value = 15, position = 2 } = {}) {
  if (!Array.isArray(input)) return [];
  const arr = [...input];
  const ops = [];
  let stepId = 1;

  if (mode === 'DELETE') {
    if (arr.length === 0 || position < 1 || position > arr.length) return [];
    const targetIdx = position - 1;
    const removedVal = arr[targetIdx];
    const updated = [...arr];
    updated.splice(targetIdx, 1);

    if (targetIdx > 0) {
      ops.push({
        id: stepId++,
        algorithmId: 'll_insertion_deletion',
        pass: 1,
        type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
        title: `Locate Predecessor (Position ${position - 1})`,
        prompt: `Select node ${arr[targetIdx - 1]} (index ${targetIdx - 1}) before the target node ${removedVal}.`,
        array: [...arr],
        sortedEnd: -1,
        expectedIndex: targetIdx - 1,
        targetIndex: targetIdx - 1,
        keyValue: arr[targetIdx - 1],
        explanation: `Located predecessor ${arr[targetIdx - 1]} at index ${targetIdx - 1}.`,
        hint: `Click index ${targetIdx - 1}.`,
      });
    }

    ops.push({
      id: stepId++,
      algorithmId: 'll_insertion_deletion',
      pass: 2,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Delete Node ${removedVal} (Position ${position})`,
      prompt: `Select node ${removedVal} (index ${targetIdx}) to unlink it.`,
      array: [...arr],
      expectedArray: updated,
      sortedEnd: -1,
      expectedIndex: targetIdx,
      targetIndex: targetIdx,
      keyValue: removedVal,
      explanation:
        targetIdx === 0
          ? `Updated head to ${updated[0] ?? 'NULL'}, removing ${removedVal}.`
          : `Rewired ${arr[targetIdx - 1]}.next to ${arr[targetIdx + 1] ?? 'NULL'}, removing ${removedVal}.`,
      hint: `Click index ${targetIdx} (${removedVal}).`,
    });
    return ops;
  }

  // INSERT (1-based position in 1..arr.length + 1)
  if (position < 1 || position > arr.length + 1) return [];
  const insertIdx = position - 1;
  const updated = [...arr];
  updated.splice(insertIdx, 0, value);

  if (arr.length > 0 && insertIdx > 0) {
    ops.push({
      id: stepId++,
      algorithmId: 'll_insertion_deletion',
      pass: 1,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Locate Predecessor for Insert(${value} at pos ${position})`,
      prompt: `Select node ${arr[insertIdx - 1]} (index ${insertIdx - 1}) whose next pointer will point to ${value}.`,
      array: [...arr],
      expectedArray: updated,
      sortedEnd: -1,
      expectedIndex: insertIdx - 1,
      targetIndex: insertIdx - 1,
      keyValue: arr[insertIdx - 1],
      explanation: `Set ${value}.next = ${arr[insertIdx] ?? 'NULL'}, then ${arr[insertIdx - 1]}.next = ${value}. Result: [${updated.join(' → ')}].`,
      hint: `Click index ${insertIdx - 1}.`,
    });
  } else {
    ops.push({
      id: stepId++,
      algorithmId: 'll_insertion_deletion',
      pass: 1,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Insert ${value} at Head (Position 1)`,
      prompt: `Confirm inserting ${value} at head. ${arr.length > 0 ? `Select current head (${arr[0]}) at index 0.` : 'List is empty.'}`,
      array: arr.length > 0 ? [...arr] : [value],
      expectedArray: updated,
      sortedEnd: -1,
      expectedIndex: 0,
      targetIndex: 0,
      keyValue: arr[0] ?? value,
      explanation: `Set ${value}.next = ${arr[0] ?? 'NULL'} and update head to ${value}. Result: [${updated.join(' → ')}].`,
      hint: `Click index 0.`,
    });
  }

  return ops;
}

export function generateLinkedListReversalOperations(input) {
  if (!Array.isArray(input) || input.length === 0) return [];
  const reversed = [...input].reverse();
  const ops = [];
  for (let i = 0; i < input.length; i++) {
    const prevVal = i === 0 ? 'NULL' : input[i - 1];
    const nextVal = i === input.length - 1 ? 'NULL' : input[i + 1];
    ops.push({
      id: i + 1,
      algorithmId: 'll_reversal',
      pass: i + 1,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Step ${i + 1}: Reverse ${input[i]}.next → ${prevVal}`,
      prompt: `Save next=${nextVal}, then select current node ${input[i]} (index ${i}) to point its next to ${prevVal}.`,
      array: [...input],
      expectedArray: i === input.length - 1 ? reversed : undefined,
      sortedEnd: i,
      expectedIndex: i,
      targetIndex: i,
      keyValue: input[i],
      explanation: `Saved next=${nextVal}, set ${input[i]}.next=${prevVal}, moved prev=${input[i]} and current=${nextVal}.${i === input.length - 1 ? ` Final head = ${input[i]} → [${reversed.join(' → ')}].` : ''
        }`,
      hint: `Click current node ${input[i]} at index ${i}.`,
    });
  }
  return ops;
}

export function generateStackOperations(input = [10, 20, 30]) {
  const vals = Array.isArray(input) && input.length > 0 ? input : [10, 20, 30];
  const stack = [];
  const ops = [];
  let stepId = 1;

  for (const v of vals) {
    stack.push(v);
    ops.push({
      id: stepId++,
      algorithmId: 'stack_operations',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `PUSH(${v})`,
      prompt: `Pushed ${v} onto the stack. Select the new TOP element (index ${stack.length - 1}).`,
      array: [...stack],
      sortedEnd: -1,
      expectedIndex: stack.length - 1,
      targetIndex: stack.length - 1,
      keyValue: v,
      explanation: `PUSH(${v}) → Stack: [${stack.join(', ')}], TOP = ${v}.`,
      hint: `Click index ${stack.length - 1} (${v}).`,
    });
  }

  if (stack.length > 0) {
    const topIdx = stack.length - 1;
    ops.push({
      id: stepId++,
      algorithmId: 'stack_operations',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `PEEK()`,
      prompt: `PEEK returns the TOP element without removing it. Select TOP (index ${topIdx}).`,
      array: [...stack],
      sortedEnd: -1,
      expectedIndex: topIdx,
      targetIndex: topIdx,
      keyValue: stack[topIdx],
      explanation: `PEEK() returned ${stack[topIdx]}. Stack unchanged: [${stack.join(', ')}].`,
      hint: `Click index ${topIdx}.`,
    });

    const popped = stack.pop();
    ops.push({
      id: stepId++,
      algorithmId: 'stack_operations',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `POP() → Removed ${popped}`,
      prompt: stack.length > 0
        ? `POP() removed ${popped}. Select the new TOP element (index ${stack.length - 1}).`
        : `POP() removed ${popped}. Stack is now empty.`,
      array: stack.length > 0 ? [...stack] : ['EMPTY'],
      expectedArray: [...stack],
      sortedEnd: -1,
      expectedIndex: Math.max(0, stack.length - 1),
      targetIndex: Math.max(0, stack.length - 1),
      keyValue: stack[stack.length - 1] ?? 'EMPTY',
      explanation: `POP() removed ${popped}. Stack is now [${stack.join(', ')}].`,
      hint: `Click index ${Math.max(0, stack.length - 1)}.`,
    });
  }

  return ops;
}

export function generateStackPushPopOperations(input = [10, 20, 30]) {
  const vals = Array.isArray(input) && input.length > 0 ? input : [10, 20, 30];
  const ops = [];
  let stepId = 1;
  const stack = [];
  for (const v of vals) {
    stack.push(v);
    ops.push({
      id: stepId++,
      algorithmId: 'stack_push_pop',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `top++ → Push ${v} at top=${stack.length - 1}`,
      prompt: `TOP incremented to ${stack.length - 1}. Select stack[${stack.length - 1}] (${v}).`,
      array: [...stack],
      sortedEnd: -1,
      expectedIndex: stack.length - 1,
      targetIndex: stack.length - 1,
      keyValue: v,
      explanation: `top = ${stack.length - 1}, stack[top] = ${v}.`,
      hint: `Click index ${stack.length - 1}.`,
    });
  }
  return ops;
}

export function generateInfixToPostfixOperations(expr = 'A+B*C') {
  const text = Array.isArray(expr) ? expr.join('') : String(expr ?? 'A+B*C').replace(/\s+/g, '');
  if (!text) return [];
  const prec = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3 };
  const stack = [];
  const output = [];
  const ops = [];
  let stepId = 1;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (/[A-Za-z0-9]/.test(ch)) {
      output.push(ch);
      ops.push({
        id: stepId++,
        algorithmId: 'stack_infix_postfix',
        pass: i + 1,
        type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
        title: `Operand '${ch}' → Output`,
        prompt: `'${ch}' is an operand. Select index ${i} to append it to postfix output.`,
        array: text.split(''),
        sortedEnd: i,
        expectedIndex: i,
        targetIndex: i,
        keyValue: ch,
        postfix: output.join(''),
        explanation: `Appended operand '${ch}'. Postfix so far: "${output.join('')}".`,
        hint: `Click index ${i} ('${ch}').`,
      });
    } else if (ch === '(') {
      stack.push(ch);
    } else if (ch === ')') {
      while (stack.length && stack[stack.length - 1] !== '(') {
        output.push(stack.pop());
      }
      if (stack.length && stack[stack.length - 1] === '(') stack.pop();
    } else {
      while (stack.length && stack[stack.length - 1] !== '(' && (prec[stack[stack.length - 1]] || 0) >= (prec[ch] || 0)) {
        output.push(stack.pop());
      }
      stack.push(ch);
      ops.push({
        id: stepId++,
        algorithmId: 'stack_infix_postfix',
        pass: i + 1,
        type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
        title: `Operator '${ch}' → Operator Stack`,
        prompt: `Processed operator '${ch}'. Select index ${i} to continue.`,
        array: text.split(''),
        sortedEnd: i,
        expectedIndex: i,
        targetIndex: i,
        keyValue: ch,
        postfix: output.join(''),
        explanation: `Stack: [${stack.join(', ')}], Postfix: "${output.join('')}".`,
        hint: `Click index ${i} ('${ch}').`,
      });
    }
  }
  while (stack.length) output.push(stack.pop());
  if (ops.length > 0) {
    ops[ops.length - 1].postfix = output.join('');
    ops[ops.length - 1].explanation += ` Final Postfix: "${output.join('')}".`;
  }
  return ops;
}

export function generateBalancedParenthesesOperations(expr = '{[()]}') {
  const text = Array.isArray(expr) ? expr.join('') : String(expr ?? '{[()]}').trim();
  if (!text) return [];
  const pairs = { ')': '(', '}': '{', ']': '[' };
  const stack = [];
  const ops = [];
  let stepId = 1;
  let balanced = true;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(' || ch === '{' || ch === '[') {
      stack.push(ch);
      ops.push({
        id: stepId++,
        algorithmId: 'stack_balanced_parentheses',
        pass: i + 1,
        type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
        title: `Char '${ch}' (Index ${i}): Push`,
        prompt: `'${ch}' is an opening bracket. Select index ${i} to push it onto the stack.`,
        array: text.split(''),
        sortedEnd: i,
        expectedIndex: i,
        targetIndex: i,
        keyValue: ch,
        isBalanced: balanced,
        explanation: `Pushed '${ch}'. Stack: [${stack.join(', ')}].`,
        hint: `Click index ${i} ('${ch}').`,
      });
    } else if (pairs[ch]) {
      const top = stack[stack.length - 1];
      const matches = top === pairs[ch];
      if (matches) stack.pop();
      else balanced = false;

      ops.push({
        id: stepId++,
        algorithmId: 'stack_balanced_parentheses',
        pass: i + 1,
        type: PUZZLE_OPERATION_TYPES.COMPARE_SEARCH,
        title: `Char '${ch}' (Index ${i}): Match Top '${top ?? 'EMPTY'}'?`,
        prompt: `Does closing '${ch}' match top of stack '${top ?? 'EMPTY'}'?`,
        array: text.split(''),
        sortedEnd: i,
        compareIndex: i,
        keyValue: pairs[ch],
        expectedFound: matches,
        isBalanced: balanced,
        explanation: matches
          ? `Matched '${top}' with '${ch}' and popped. Stack: [${stack.join(', ')}].`
          : `Mismatch! '${ch}' does not match '${top ?? 'EMPTY'}' → Not balanced.`,
        hint: matches ? `Select "Match Found".` : `Select "Not a Match".`,
      });
      if (!matches) break;
    }
  }

  if (balanced && stack.length > 0) {
    balanced = false;
    ops.push({
      id: stepId,
      algorithmId: 'stack_balanced_parentheses',
      pass: text.length + 1,
      type: PUZZLE_OPERATION_TYPES.COMPARE_SEARCH,
      title: `End of Expression: Stack Not Empty`,
      prompt: `Unclosed brackets remain: [${stack.join(', ')}]. Is the expression balanced?`,
      array: text.split(''),
      sortedEnd: text.length - 1,
      compareIndex: text.length - 1,
      keyValue: 'EMPTY',
      expectedFound: false,
      isBalanced: false,
      explanation: `Stack still contains [${stack.join(', ')}] → Not balanced!`,
      hint: `Select "Not a Match".`,
    });
  } else if (ops.length > 0) {
    ops[ops.length - 1].isBalanced = balanced && stack.length === 0;
  }

  return ops;
}

export function generateNextGreaterElementOperations(input = [4, 5, 2, 25]) {
  if (!Array.isArray(input) || input.length === 0) return [];
  const res = new Array(input.length).fill(-1);
  const stack = []; // indices
  const ops = [];
  let stepId = 1;

  for (let i = 0; i < input.length; i++) {
    while (stack.length > 0 && input[stack[stack.length - 1]] < input[i]) {
      const idx = stack.pop();
      res[idx] = input[i];
    }
    stack.push(i);
    ops.push({
      id: stepId++,
      algorithmId: 'stack_applications',
      pass: i + 1,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Process ${input[i]} (Index ${i})`,
      prompt: `Select ${input[i]} at index ${i} to update the monotonic decreasing stack.`,
      array: [...input],
      expectedArray: [...res],
      sortedEnd: i,
      expectedIndex: i,
      targetIndex: i,
      keyValue: input[i],
      explanation: `Processed ${input[i]}. Next Greater so far: [${res.join(', ')}].`,
      hint: `Click index ${i} (${input[i]}).`,
    });
  }

  return ops;
}

export function generateSimpleQueueOperations(input = [10, 20, 30]) {
  const vals = Array.isArray(input) && input.length > 0 ? input : [10, 20, 30];
  const queue = [];
  const ops = [];
  let stepId = 1;

  for (const v of vals) {
    queue.push(v);
    ops.push({
      id: stepId++,
      algorithmId: 'queue_simple',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `ENQUEUE(${v})`,
      prompt: `Enqueued ${v} at REAR (index ${queue.length - 1}). Select REAR.`,
      array: [...queue],
      sortedEnd: -1,
      expectedIndex: queue.length - 1,
      targetIndex: queue.length - 1,
      keyValue: v,
      explanation: `ENQUEUE(${v}) → Queue: [${queue.join(', ')}], FRONT = 0 (${queue[0]}), REAR = ${queue.length - 1} (${v}).`,
      hint: `Click index ${queue.length - 1} (${v}).`,
    });
  }

  if (queue.length > 0) {
    ops.push({
      id: stepId++,
      algorithmId: 'queue_simple',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `PEEK()`,
      prompt: `PEEK returns FRONT without removing it. Select FRONT (index 0).`,
      array: [...queue],
      sortedEnd: -1,
      expectedIndex: 0,
      targetIndex: 0,
      keyValue: queue[0],
      explanation: `PEEK() returned ${queue[0]}. Queue unchanged: [${queue.join(', ')}].`,
      hint: `Click index 0.`,
    });

    const removed = queue.shift();
    ops.push({
      id: stepId++,
      algorithmId: 'queue_simple',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `DEQUEUE() → Removed ${removed}`,
      prompt: queue.length > 0
        ? `DEQUEUE() removed ${removed}. Select the new FRONT (index 0, value ${queue[0]}).`
        : `DEQUEUE() removed ${removed}. Queue is now empty.`,
      array: queue.length > 0 ? [...queue] : ['EMPTY'],
      expectedArray: [...queue],
      sortedEnd: -1,
      expectedIndex: 0,
      targetIndex: 0,
      keyValue: queue[0] ?? 'EMPTY',
      explanation: `DEQUEUE() removed ${removed}. Queue is now [${queue.join(', ')}].`,
      hint: `Click index 0.`,
    });
  }

  return ops;
}

export function generateCircularQueueOperations(input = [10, 20, 30, 40], capacity = 5) {
  const vals = Array.isArray(input) && input.length > 0 ? input : [10, 20, 30, 40];
  const cap = Math.max(capacity, vals.length);
  const ring = new Array(cap).fill(null);
  let front = 0;
  let rear = -1;
  let size = 0;
  const ops = [];
  let stepId = 1;

  for (const v of vals) {
    if (size === cap) break;
    rear = (rear + 1) % cap;
    ring[rear] = v;
    size++;
    ops.push({
      id: stepId++,
      algorithmId: 'queue_circular',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `ENQUEUE(${v}) at REAR=${rear}`,
      prompt: `Enqueued ${v} at (REAR + 1) % ${cap} = ${rear}. Select slot ${rear}.`,
      array: [...ring],
      sortedEnd: -1,
      expectedIndex: rear,
      targetIndex: rear,
      keyValue: v,
      front,
      rear,
      size,
      explanation: `ENQUEUE(${v}) → FRONT=${front}, REAR=${rear}, size=${size}/${cap}.`,
      hint: `Click index ${rear}.`,
    });
  }

  if (size > 0) {
    const removed = ring[front];
    ring[front] = null;
    front = (front + 1) % cap;
    size--;
    ops.push({
      id: stepId++,
      algorithmId: 'queue_circular',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `DEQUEUE() → Removed ${removed}`,
      prompt: `FRONT moved to (FRONT + 1) % ${cap} = ${front}. Select new FRONT slot ${front}.`,
      array: [...ring],
      expectedArray: [...ring],
      sortedEnd: -1,
      expectedIndex: front,
      targetIndex: front,
      keyValue: ring[front] ?? 'EMPTY',
      front,
      rear,
      size,
      explanation: `DEQUEUE() removed ${removed}. FRONT=${front}, REAR=${rear}, size=${size}/${cap}. Freed slot can be reused!`,
      hint: `Click index ${front}.`,
    });
  }

  return ops;
}

export function generatePriorityQueueOperations(input = [3, 1, 2, 1]) {
  if (!Array.isArray(input) || input.length === 0) return [];
  const items = input.map((p, idx) => ({ value: p, priority: p, order: idx }));
  const ops = [];
  const extracted = [];
  let stepId = 1;

  while (items.length > 0) {
    let bestIdx = 0;
    for (let i = 1; i < items.length; i++) {
      if (
        items[i].priority < items[bestIdx].priority ||
        (items[i].priority === items[bestIdx].priority && items[i].order < items[bestIdx].order)
      ) {
        bestIdx = i;
      }
    }
    const chosen = items[bestIdx];
    const currentPriorities = items.map((x) => x.priority);
    items.splice(bestIdx, 1);
    extracted.push(chosen.value);

    ops.push({
      id: stepId++,
      algorithmId: 'queue_priority',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Extract Highest Priority (p=${chosen.priority})`,
      prompt: `Smaller number = higher priority (FIFO tie-break). Select the next element to extract.`,
      array: currentPriorities,
      expectedArray: [...extracted],
      sortedEnd: -1,
      expectedIndex: bestIdx,
      targetIndex: bestIdx,
      keyValue: chosen.priority,
      explanation: `Extracted priority ${chosen.priority} (index ${bestIdx}). Extraction order so far: [${extracted.join(' → ')}].`,
      hint: `Click index ${bestIdx} (priority ${chosen.priority}).`,
    });
  }

  return ops;
}

export function generateDequeOperations(input = [10, 20, 5], capacity = 5) {
  if (!Array.isArray(input) || input.length === 0) return [];
  const cap = Math.max(capacity, input.length);
  const ring = new Array(cap).fill(null);
  let front = 0;
  let rear = -1;
  let size = 0;
  const ops = [];
  let stepId = 1;

  for (let i = 0; i < input.length; i++) {
    const v = input[i];
    if (size === cap) break;
    if (i % 2 === 0) {
      // INSERT_REAR
      rear = (rear + 1) % cap;
      ring[rear] = v;
      size++;
      ops.push({
        id: stepId++,
        algorithmId: 'queue_deque',
        pass: stepId,
        type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
        title: `INSERT_REAR(${v}) at ${rear}`,
        prompt: `Inserted ${v} at REAR = (REAR + 1) % ${cap} = ${rear}. Select index ${rear}.`,
        array: [...ring],
        sortedEnd: -1,
        expectedIndex: rear,
        targetIndex: rear,
        keyValue: v,
        front,
        rear,
        size,
        explanation: `INSERT_REAR(${v}) → FRONT=${front}, REAR=${rear}, size=${size}/${cap}.`,
        hint: `Click index ${rear}.`,
      });
    } else {
      // INSERT_FRONT
      front = (front - 1 + cap) % cap;
      ring[front] = v;
      size++;
      ops.push({
        id: stepId++,
        algorithmId: 'queue_deque',
        pass: stepId,
        type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
        title: `INSERT_FRONT(${v}) at ${front}`,
        prompt: `Inserted ${v} at FRONT = (FRONT - 1 + ${cap}) % ${cap} = ${front}. Select index ${front}.`,
        array: [...ring],
        sortedEnd: -1,
        expectedIndex: front,
        targetIndex: front,
        keyValue: v,
        front,
        rear,
        size,
        explanation: `INSERT_FRONT(${v}) → FRONT=${front}, REAR=${rear}, size=${size}/${cap}.`,
        hint: `Click index ${front}.`,
      });
    }
  }

  return ops;
}

export function generateRecursionIntroOperations(nInput = 3) {
  const n = Math.max(0, Math.min(6, Array.isArray(nInput) ? (nInput[0] ?? 3) : Number(nInput) || 3));
  const stack = [];
  const ops = [];
  let stepId = 1;

  for (let k = n; k >= 0; k--) {
    stack.push(k);
    const isBase = k === 0;
    ops.push({
      id: stepId++,
      algorithmId: 'rec_intro',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: isBase ? `Base Case: f(0)` : `Push Frame: f(${k})`,
      prompt: isBase
        ? `Reached base case f(0). Select top frame (index ${stack.length - 1}) to begin unwinding.`
        : `Pushed f(${k}) onto call stack. Select top frame (index ${stack.length - 1}).`,
      array: [...stack],
      sortedEnd: -1,
      expectedIndex: stack.length - 1,
      targetIndex: stack.length - 1,
      keyValue: k,
      explanation: isBase ? `Base case f(0) returns; now pop frames!` : `f(${k}) calls f(${k - 1}).`,
      hint: `Click index ${stack.length - 1}.`,
    });
  }
  return ops;
}

export function generateFactorialOperations(nInput = 4) {
  const n = Math.max(0, Math.min(6, Array.isArray(nInput) ? (nInput[0] ?? 4) : Number(nInput) || 4));
  const ops = [];
  let stepId = 1;
  const frames = [];
  for (let k = n; k >= 0; k--) frames.push(k);

  let acc = 1;
  for (let i = frames.length - 1; i >= 0; i--) {
    const k = frames[i];
    if (k > 0) acc *= k;
    ops.push({
      id: stepId++,
      algorithmId: 'rec_factorial',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: k === 0 ? `Base Case: 0! = 1` : `Unwind: ${k}! = ${acc}`,
      prompt: `Select frame ${k} (index ${i}) to ${k === 0 ? 'return 1' : `compute ${k} × ${acc / k}! = ${acc}`}.`,
      array: [...frames],
      expectedArray: [acc],
      sortedEnd: -1,
      expectedIndex: i,
      targetIndex: i,
      keyValue: k,
      result: acc,
      explanation: k === 0 ? `0! = 1 (base case).` : `${k}! = ${k} × ${k - 1}! = ${acc}.`,
      hint: `Click index ${i}.`,
    });
  }
  return ops;
}

export function generateFibonacciOperations(nInput = 4) {
  const n = Math.max(0, Math.min(5, Array.isArray(nInput) ? (nInput[0] ?? 4) : Number(nInput) || 4));
  const ops = [];
  let stepId = 1;
  function fib(k) {
    if (k <= 1) {
      ops.push({
        id: stepId++,
        algorithmId: 'rec_fibonacci',
        pass: stepId,
        type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
        title: `Base Case: F(${k}) = ${k}`,
        prompt: `F(${k}) is a base case returning ${k}. Select index 0.`,
        array: [k],
        expectedArray: [k],
        sortedEnd: -1,
        expectedIndex: 0,
        targetIndex: 0,
        keyValue: k,
        explanation: `Base case F(${k}) = ${k}.`,
        hint: `Click index 0.`,
      });
      return k;
    }
    const left = fib(k - 1);
    const right = fib(k - 2);
    const sum = left + right;
    ops.push({
      id: stepId++,
      algorithmId: 'rec_fibonacci',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Combine: F(${k}) = F(${k - 1}) + F(${k - 2}) = ${sum}`,
      prompt: `F(${k - 1})=${left} + F(${k - 2})=${right} = ${sum}. Select index 0.`,
      array: [sum, left, right],
      expectedArray: [sum],
      sortedEnd: -1,
      expectedIndex: 0,
      targetIndex: 0,
      keyValue: sum,
      explanation: `F(${k}) = ${left} + ${right} = ${sum}.`,
      hint: `Click index 0.`,
    });
    return sum;
  }
  fib(n);
  return ops;
}

export function generateRecursiveBinarySearchOperations(input = [2, 5, 8, 12, 16], target = 12) {
  return generateBinarySearchOperations(input, target).map((op) => ({
    ...op,
    algorithmId: 'rec_binary_search',
  }));
}

export function generateTowerOfHanoiOperations(nInput = 3) {
  const n = Math.max(1, Math.min(3, Array.isArray(nInput) ? (nInput[0] ?? 3) : Number(nInput) || 3));
  const ops = [];
  let stepId = 1;
  function hanoi(disks, from, aux, to) {
    if (disks === 0) return;
    hanoi(disks - 1, from, to, aux);
    ops.push({
      id: stepId++,
      algorithmId: 'rec_tower_of_hanoi',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Move Disk ${disks}: ${from} → ${to}`,
      prompt: `Move Disk ${disks} from Peg ${from} to Peg ${to}. Select Disk ${disks} (index 0).`,
      array: [disks],
      expectedArray: [disks],
      sortedEnd: -1,
      expectedIndex: 0,
      targetIndex: 0,
      keyValue: disks,
      move: `${from}->${to}`,
      explanation: `Moved Disk ${disks} from ${from} to ${to} (smaller never under larger).`,
      hint: `Click index 0.`,
    });
    hanoi(disks - 1, aux, from, to);
  }
  hanoi(n, 'A', 'B', 'C');
  return ops;
}

export function generateBinaryTreeAnatomyOperations(input = [10, 5, 20, 3, 7, 15, 30]) {
  if (!Array.isArray(input) || input.length === 0) return [];
  const height = Math.floor(Math.log2(input.length)) + 1;
  return [
    {
      id: 1,
      algorithmId: 'tree_binary',
      pass: 1,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Identify Root Node (${input[0]})`,
      prompt: `Select the root node at index 0.`,
      array: [...input],
      sortedEnd: -1,
      expectedIndex: 0,
      targetIndex: 0,
      keyValue: input[0],
      height,
      explanation: `Root is ${input[0]} (index 0). Tree height (in nodes) = ${height}.`,
      hint: `Click index 0.`,
    },
    ...(input.length > 1
      ? [
          {
            id: 2,
            algorithmId: 'tree_binary',
            pass: 2,
            type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
            title: `Identify Left Child of Root (${input[1]})`,
            prompt: `Left child of index i is 2*i + 1. Select left child of root.`,
            array: [...input],
            sortedEnd: -1,
            expectedIndex: 1,
            targetIndex: 1,
            keyValue: input[1],
            height,
            explanation: `Left child of ${input[0]} is ${input[1]} at index 1.`,
            hint: `Click index 1.`,
          },
        ]
      : []),
  ];
}

export function generateBstSearchOperations(input = [10, 5, 20, 3, 7, 15, 30], target = 15) {
  if (!Array.isArray(input) || input.length === 0) return [];
  const ops = [];
  let idx = 0;
  let stepId = 1;
  while (idx < input.length && input[idx] !== null) {
    const val = input[idx];
    const decision = val === target ? 'FOUND' : target < val ? 'LEFT' : 'RIGHT';
    ops.push({
      id: stepId++,
      algorithmId: 'tree_bst',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.COMPARE_BINARY,
      title: `BST Node ${val} (Index ${idx}) vs Target ${target}`,
      prompt: `Compare target ${target} with node ${val}. Which branch?`,
      array: [...input],
      sortedEnd: -1,
      compareIndex: idx,
      keyValue: target,
      expectedDecision: decision,
      explanation:
        decision === 'FOUND'
          ? `Found ${target} at index ${idx}!`
          : decision === 'LEFT'
          ? `${target} < ${val}, go left (index ${2 * idx + 1}).`
          : `${target} > ${val}, go right (index ${2 * idx + 2}).`,
      hint: decision === 'FOUND' ? 'Select "Found".' : decision === 'LEFT' ? 'Select "Search Left".' : 'Select "Search Right".',
    });
    if (decision === 'FOUND') break;
    idx = decision === 'LEFT' ? 2 * idx + 1 : 2 * idx + 2;
  }
  return ops;
}

export function generateTreeLevelOrderOperations(input = [10, 5, 20, 3, 7, 15, 30]) {
  if (!Array.isArray(input) || input.length === 0) return [];
  return input.map((val, i) => ({
    id: i + 1,
    algorithmId: 'tree_traversal',
    pass: i + 1,
    type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
    title: `BFS Visit ${val} (Index ${i})`,
    prompt: `Level-order BFS visits left-to-right. Select next node ${val} (index ${i}).`,
    array: [...input],
    sortedEnd: i - 1,
    expectedIndex: i,
    targetIndex: i,
    keyValue: val,
    explanation: `Dequeued and visited ${val} (index ${i}).`,
    hint: `Click index ${i}.`,
  }));
}

function generateDfsOrderOperations(input, orderType, algId) {
  if (!Array.isArray(input) || input.length === 0) return [];
  const order = [];
  function dfs(i) {
    if (i >= input.length || input[i] === null) return;
    if (orderType === 'NLR') order.push(i);
    dfs(2 * i + 1);
    if (orderType === 'LNR') order.push(i);
    dfs(2 * i + 2);
    if (orderType === 'LRN') order.push(i);
  }
  dfs(0);
  return order.map((nodeIdx, step) => ({
    id: step + 1,
    algorithmId: algId,
    pass: step + 1,
    type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
    title: `${orderType} Step ${step + 1}: Visit ${input[nodeIdx]}`,
    prompt: `Select the next ${orderType} node: ${input[nodeIdx]} (index ${nodeIdx}).`,
    array: [...input],
    expectedArray: order.map((k) => input[k]),
    sortedEnd: -1,
    expectedIndex: nodeIdx,
    targetIndex: nodeIdx,
    keyValue: input[nodeIdx],
    explanation: `Visited ${input[nodeIdx]} in ${orderType} order.`,
    hint: `Click index ${nodeIdx} (${input[nodeIdx]}).`,
  }));
}

export function generateTreeInorderOperations(input = [10, 5, 20, 3, 7, 15, 30]) {
  return generateDfsOrderOperations(input, 'LNR', 'tree_inorder');
}

export function generateTreePreorderOperations(input = [10, 5, 20, 3, 7, 15, 30]) {
  return generateDfsOrderOperations(input, 'NLR', 'tree_preorder');
}

export function generateTreePostorderOperations(input = [10, 5, 20, 3, 7, 15, 30]) {
  return generateDfsOrderOperations(input, 'LRN', 'tree_postorder');
}

export function generateAvlRightRotationOperations(input = [30, 20, 10]) {
  if (!Array.isArray(input) || input.length < 3) return [];
  const [z, y, x] = input;
  const balanced = [y, x, z];
  return [
    {
      id: 1,
      algorithmId: 'tree_avl',
      pass: 1,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Identify Unbalanced Node (${z})`,
      prompt: `Left-Left imbalance at ${z} (balance factor = +2). Select ${z} (index 0).`,
      array: [z, y, x],
      sortedEnd: -1,
      expectedIndex: 0,
      targetIndex: 0,
      keyValue: z,
      explanation: `Node ${z} has balance factor +2. Perform Right Rotation around ${z}.`,
      hint: `Click index 0 (${z}).`,
    },
    {
      id: 2,
      algorithmId: 'tree_avl',
      pass: 2,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `New Root After Right Rotation (${y})`,
      prompt: `After right rotation, ${y} becomes the new root. Select ${y} (index 0).`,
      array: balanced,
      expectedArray: balanced,
      sortedEnd: 2,
      expectedIndex: 0,
      targetIndex: 0,
      keyValue: y,
      explanation: `Right rotation complete: [${balanced.join(', ')}] is balanced (BF = 0) and preserves BST order!`,
      hint: `Click index 0 (${y}).`,
    },
  ];
}

const DEFAULT_GRAPH_ADJ = [
  [1, 2],
  [0, 3],
  [0, 3, 4],
  [1, 2, 4],
  [2, 3],
];

export function generateGraphRepresentationOperations(input = [0, 1, 2, 3, 4]) {
  const vertices = Array.isArray(input) && input.length > 0 ? input : [0, 1, 2, 3, 4];
  return vertices.slice(0, 3).map((v, i) => ({
    id: i + 1,
    algorithmId: 'graph_representation',
    pass: i + 1,
    type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
    title: `Inspect Vertex ${v} Adjacency List`,
    prompt: `Select vertex ${v} (index ${i}) to inspect its undirected neighbors: [${(DEFAULT_GRAPH_ADJ[v] || []).join(', ')}].`,
    array: [...vertices],
    sortedEnd: -1,
    expectedIndex: i,
    targetIndex: i,
    keyValue: v,
    explanation: `Vertex ${v} connects to [${(DEFAULT_GRAPH_ADJ[v] || []).join(', ')}]. Undirected edges appear in both lists.`,
    hint: `Click index ${i}.`,
  }));
}

export function generateGraphBfsOperations(input = [0, 1, 2, 3, 4], adj = DEFAULT_GRAPH_ADJ) {
  const n = adj.length;
  const visited = new Array(n).fill(false);
  const queue = [0];
  visited[0] = true;
  const order = [];
  while (queue.length > 0) {
    const u = queue.shift();
    order.push(u);
    for (const v of adj[u] || []) {
      if (!visited[v]) {
        visited[v] = true;
        queue.push(v);
      }
    }
  }
  return order.map((u, step) => ({
    id: step + 1,
    algorithmId: 'graph_bfs',
    pass: step + 1,
    type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
    title: `BFS Dequeue & Visit Vertex ${u}`,
    prompt: `Select next BFS vertex ${u} (index ${u}).`,
    array: [0, 1, 2, 3, 4].slice(0, n),
    expectedArray: order,
    sortedEnd: -1,
    expectedIndex: u,
    targetIndex: u,
    keyValue: u,
    explanation: `Visited ${u} in level-by-level BFS order: [${order.slice(0, step + 1).join(' → ')}].`,
    hint: `Click vertex ${u}.`,
  }));
}

export function generateGraphDfsOperations(input = [0, 1, 2, 3, 4], adj = DEFAULT_GRAPH_ADJ) {
  const n = adj.length;
  const visited = new Array(n).fill(false);
  const order = [];
  function dfs(u) {
    visited[u] = true;
    order.push(u);
    for (const v of adj[u] || []) {
      if (!visited[v]) dfs(v);
    }
  }
  dfs(0);
  return order.map((u, step) => ({
    id: step + 1,
    algorithmId: 'graph_dfs',
    pass: step + 1,
    type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
    title: `DFS Visit Vertex ${u}`,
    prompt: `Select next DFS vertex ${u} (index ${u}).`,
    array: [0, 1, 2, 3, 4].slice(0, n),
    expectedArray: order,
    sortedEnd: -1,
    expectedIndex: u,
    targetIndex: u,
    keyValue: u,
    explanation: `Visited ${u} in DFS order: [${order.slice(0, step + 1).join(' → ')}].`,
    hint: `Click vertex ${u}.`,
  }));
}

export function generateGraphShortestPathOperations(input = [0, 1, 2, 3, 4], target = 4, adj = DEFAULT_GRAPH_ADJ) {
  const n = adj.length;
  const dist = new Array(n).fill(-1);
  const parent = new Array(n).fill(-1);
  const queue = [0];
  dist[0] = 0;
  while (queue.length > 0) {
    const u = queue.shift();
    if (u === target) break;
    for (const v of adj[u] || []) {
      if (dist[v] === -1) {
        dist[v] = dist[u] + 1;
        parent[v] = u;
        queue.push(v);
      }
    }
  }
  const path = [];
  if (target < n && dist[target] !== -1) {
    for (let cur = target; cur !== -1; cur = parent[cur]) path.unshift(cur);
  }
  if (path.length === 0) {
    return [
      {
        id: 1,
        algorithmId: 'graph_shortest_path',
        pass: 1,
        type: PUZZLE_OPERATION_TYPES.COMPARE_SEARCH,
        title: `Target ${target} Unreachable`,
        prompt: `Is vertex ${target} reachable from source 0?`,
        array: [0, 1, 2, 3, 4].slice(0, n),
        sortedEnd: -1,
        compareIndex: 0,
        keyValue: target,
        expectedFound: false,
        path: [],
        explanation: `Vertex ${target} is unreachable from source 0.`,
        hint: `Select "Not a Match".`,
      },
    ];
  }
  return path.map((u, step) => ({
    id: step + 1,
    algorithmId: 'graph_shortest_path',
    pass: step + 1,
    type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
    title: `Shortest Path Step ${step + 1}: Vertex ${u}`,
    prompt: `Select vertex ${u} along the shortest path (${path.length - 1} edges).`,
    array: [0, 1, 2, 3, 4].slice(0, n),
    expectedArray: path,
    sortedEnd: -1,
    expectedIndex: u,
    targetIndex: u,
    keyValue: u,
    path,
    explanation: `Shortest path: [${path.join(' → ')}] (${path.length - 1} edges).`,
    hint: `Click vertex ${u}.`,
  }));
}

export function generateDijkstraOperations(
  edges = [
    [0, 1, 4],
    [0, 2, 1],
    [2, 1, 2],
    [1, 3, 1],
    [2, 3, 5],
    [3, 4, 3],
  ],
  n = 5
) {
  if (!Array.isArray(edges) || edges.some((e) => Array.isArray(e) && e[2] < 0)) {
    return [];
  }
  // If called from UI with number array, use default weighted edges
  const weighted = Array.isArray(edges[0])
    ? edges
    : [
        [0, 1, 4],
        [0, 2, 1],
        [2, 1, 2],
        [1, 3, 1],
        [2, 3, 5],
        [3, 4, 3],
      ];
  const dist = new Array(n).fill(Infinity);
  const used = new Array(n).fill(false);
  dist[0] = 0;
  const ops = [];
  let stepId = 1;

  for (let iter = 0; iter < n; iter++) {
    let u = -1;
    for (let i = 0; i < n; i++) {
      if (!used[i] && (u === -1 || dist[i] < dist[u])) u = i;
    }
    if (u === -1 || dist[u] === Infinity) break;
    used[u] = true;
    for (const [a, b, w] of weighted) {
      if (a === u && dist[u] + w < dist[b]) dist[b] = dist[u] + w;
      if (b === u && dist[u] + w < dist[a]) dist[a] = dist[u] + w;
    }
    ops.push({
      id: stepId++,
      algorithmId: 'graph_dijkstra',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Pick Min-Distance Vertex ${u} (dist=${dist[u]})`,
      prompt: `Select unvisited vertex ${u} with minimum distance ${dist[u]} to relax its edges.`,
      array: dist.map((d) => (d === Infinity ? -1 : d)),
      expectedArray: dist.map((d) => (d === Infinity ? -1 : d)),
      sortedEnd: -1,
      expectedIndex: u,
      targetIndex: u,
      keyValue: dist[u],
      explanation: `Relaxed edges from ${u}. Distances: [${dist.map((d) => (d === Infinity ? '∞' : d)).join(', ')}].`,
      hint: `Click index ${u}.`,
    });
  }
  return ops;
}

export function generateKruskalMstOperations(
  edges = [
    [0, 1, 4],
    [0, 2, 1],
    [2, 1, 2],
    [1, 3, 1],
    [2, 3, 5],
    [3, 4, 3],
  ],
  n = 5
) {
  const weighted = Array.isArray(edges[0])
    ? [...edges]
    : [
        [0, 1, 4],
        [0, 2, 1],
        [2, 1, 2],
        [1, 3, 1],
        [2, 3, 5],
        [3, 4, 3],
      ];
  weighted.sort((a, b) => a[2] - b[2]);
  const parent = Array.from({ length: n }, (_, i) => i);
  function find(x) {
    return parent[x] === x ? x : (parent[x] = find(parent[x]));
  }
  const ops = [];
  let totalWeight = 0;
  let mstEdges = 0;
  let stepId = 1;

  for (const [u, v, w] of weighted) {
    const ru = find(u);
    const rv = find(v);
    const accept = ru !== rv;
    if (accept) {
      parent[ru] = rv;
      totalWeight += w;
      mstEdges++;
    }
    ops.push({
      id: stepId++,
      algorithmId: 'graph_mst',
      pass: stepId,
      type: PUZZLE_OPERATION_TYPES.COMPARE_SEARCH,
      title: `Edge (${u}–${v}, w=${w})`,
      prompt: `Should edge (${u}–${v}) with weight ${w} be added to the MST?`,
      array: [u, v, w],
      sortedEnd: -1,
      compareIndex: 2,
      keyValue: w,
      expectedFound: accept,
      totalWeight,
      mstEdges,
      explanation: accept
        ? `Added (${u}–${v}, w=${w}). Total MST weight = ${totalWeight} (${mstEdges}/${n - 1} edges).`
        : `Rejected (${u}–${v}, w=${w}) because it forms a cycle!`,
      hint: accept ? `Select "Match Found" (Accept).` : `Select "Not a Match" (Reject Cycle).`,
    });
    if (mstEdges === n - 1) break;
  }
  return ops;
}

export function generateFractionalKnapsackOperations() {
  const items = [
    { id: 1, w: 10, v: 60, ratio: 6 },
    { id: 2, w: 20, v: 100, ratio: 5 },
    { id: 3, w: 30, v: 120, ratio: 4 },
  ];
  let cap = 50;
  let total = 0;
  const ops = [];
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const take = Math.min(cap, it.w);
    const gained = (take / it.w) * it.v;
    cap -= take;
    total += gained;
    ops.push({
      id: i + 1,
      algorithmId: 'adv_greedy',
      pass: i + 1,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Pick Item ${it.id} (ratio=${it.ratio}, take=${take}/${it.w})`,
      prompt: `Select item ${i} (value/weight = ${it.ratio}) to add ${gained} to knapsack.`,
      array: items.map((x) => x.ratio),
      sortedEnd: i,
      expectedIndex: i,
      targetIndex: i,
      keyValue: it.ratio,
      totalValue: total,
      explanation: `Took ${take}/${it.w} of Item ${it.id} (+${gained}). Remaining cap=${cap}, Total=${total}.`,
      hint: `Click index ${i}.`,
    });
  }
  return ops;
}

export function generateDpOperations(nInput = 5) {
  const n = Math.max(2, Math.min(8, Array.isArray(nInput) ? (nInput[0] ?? 5) : Number(nInput) || 5));
  const dp = [0, 1];
  const ops = [];
  for (let i = 2; i <= n; i++) {
    dp.push(dp[i - 1] + dp[i - 2]);
    ops.push({
      id: i - 1,
      algorithmId: 'adv_dp',
      pass: i - 1,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `DP[${i}] = DP[${i - 1}] + DP[${i - 2}] = ${dp[i]}`,
      prompt: `Computed DP[${i}] = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}. Select DP[${i}] (index ${i}).`,
      array: [...dp],
      expectedArray: [...dp],
      sortedEnd: i,
      expectedIndex: i,
      targetIndex: i,
      keyValue: dp[i],
      explanation: `Stored DP[${i}] = ${dp[i]} in bottom-up table (no recomputation).`,
      hint: `Click index ${i}.`,
    });
  }
  return ops;
}

export function generateFourQueensOperations() {
  const cols = [1, 3, 0, 2];
  return cols.map((col, row) => ({
    id: row + 1,
    algorithmId: 'adv_backtracking',
    pass: row + 1,
    type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
    title: `Row ${row}: Place Queen at Col ${col}`,
    prompt: `Select safe column ${col} (index ${col}) for Queen in Row ${row}.`,
    array: [0, 1, 2, 3],
    expectedArray: cols,
    sortedEnd: -1,
    expectedIndex: col,
    targetIndex: col,
    keyValue: col,
    explanation: `Placed Queen at (${row}, ${col}) with no column or diagonal conflict.`,
    hint: `Click column ${col}.`,
  }));
}

export function generateDivideConquerMergeOperations(input = [38, 27, 43, 10]) {
  return generateMergeSortOperations(input).map((op) => ({
    ...op,
    algorithmId: 'adv_divide_conquer',
  }));
}

export function generateHashingOperations(input = [12, 22, 7, 17], tableSize = 5) {
  const vals = Array.isArray(input) && input.length > 0 ? input : [12, 22, 7, 17];
  const buckets = Array.from({ length: tableSize }, () => []);
  return vals.map((k, step) => {
    const h = ((k % tableSize) + tableSize) % tableSize;
    buckets[h].push(k);
    return {
      id: step + 1,
      algorithmId: 'adv_hashing',
      pass: step + 1,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Hash(${k}) = ${k} % ${tableSize} = ${h}`,
      prompt: `Select bucket ${h} (index ${h}) to insert key ${k}${buckets[h].length > 1 ? ' (collision chaining!)' : ''}.`,
      array: buckets.map((b) => b.length),
      sortedEnd: -1,
      expectedIndex: h,
      targetIndex: h,
      keyValue: k,
      explanation: `Inserted ${k} into bucket ${h}: [${buckets[h].join(' → ')}].`,
      hint: `Click bucket ${h}.`,
    };
  });
}

export function generateBinaryHeapArrayOperations(input = [50, 30, 40, 10, 20]) {
  if (!Array.isArray(input) || input.length === 0) return [];
  return [
    {
      id: 1,
      algorithmId: 'adv_heap_pq',
      pass: 1,
      type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
      title: `Heap Root (${input[0]})`,
      prompt: `Select the Max Heap root at index 0.`,
      array: [...input],
      sortedEnd: -1,
      expectedIndex: 0,
      targetIndex: 0,
      keyValue: input[0],
      explanation: `Root is at index 0 (${input[0]}). Left child = 2i+1, Right child = 2i+2.`,
      hint: `Click index 0.`,
    },
    ...(input.length > 2
      ? [
          {
            id: 2,
            algorithmId: 'adv_heap_pq',
            pass: 2,
            type: PUZZLE_OPERATION_TYPES.SELECT_KEY,
            title: `Right Child of Root (${input[2]})`,
            prompt: `Right child of index 0 is 2*0 + 2 = 2. Select index 2.`,
            array: [...input],
            sortedEnd: -1,
            expectedIndex: 2,
            targetIndex: 2,
            keyValue: input[2],
            explanation: `Right child of ${input[0]} is ${input[2]} at index 2.`,
            hint: `Click index 2.`,
          },
        ]
      : []),
  ];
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
  string_traversal: {
    id: 'string_traversal',
    name: 'String Traversal',
    inputType: 'string',
    defaultText: 'HELLO',
    description: 'Visit every character of a string sequentially from index 0 to n - 1.',
    validateInput: validateStringInput,
    generate: generateStringTraversalOperations,
    validateAnswer: validateOperationAnswer,
  },
  string_reversal: {
    id: 'string_reversal',
    name: 'String Reversal',
    inputType: 'string',
    defaultText: 'HELLO',
    description: 'Use two pointers (left and right) to swap characters until they meet.',
    validateInput: validateStringInput,
    generate: generateStringReversalOperations,
    validateAnswer: validateOperationAnswer,
  },
  string_palindrome: {
    id: 'string_palindrome',
    name: 'String Palindrome',
    inputType: 'string',
    defaultText: 'LEVEL',
    description: 'Check whether a string reads the same forward and backward using two pointers.',
    validateInput: validateStringInput,
    generate: generateStringPalindromeOperations,
    validateAnswer: validateOperationAnswer,
  },
  string_anagram: {
    id: 'string_anagram',
    name: 'String Anagram',
    inputType: 'string',
    defaultText: 'LISTEN, SILENT',
    description: 'Compare character frequencies of two strings to check if they are anagrams.',
    validateInput: (raw) => {
      const parts = String(raw ?? '').split(',').map((s) => s.trim()).filter(Boolean);
      if (parts.length !== 2) {
        return { valid: false, array: [], error: 'Enter two strings separated by a comma (e.g. LISTEN, SILENT).' };
      }
      return { valid: true, array: raw.split(''), error: '' };
    },
    generate: generateStringAnagramOperations,
    validateAnswer: validateOperationAnswer,
  },
  string_pattern_matching: {
    id: 'string_pattern_matching',
    name: 'String Pattern Matching',
    inputType: 'string',
    defaultText: 'ABABCABAB, ABAB',
    description: 'Naive pattern matching: align pattern at each index and check for matches.',
    validateInput: (raw) => {
      const parts = String(raw ?? '').split(',').map((s) => s.trim()).filter(Boolean);
      if (parts.length !== 2) {
        return { valid: false, array: [], error: 'Enter text and pattern separated by a comma (e.g. ABABCABAB, ABAB).' };
      }
      return { valid: true, array: raw.split(''), error: '' };
    },
    generate: generateStringPatternMatchingOperations,
    validateAnswer: validateOperationAnswer,
  },
  ll_singly: {
    id: 'll_singly',
    name: 'Singly Linked List',
    description: 'Traverse nodes from head to NULL using next pointers.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 12 }),
    generate: generateSinglyLinkedListOperations,
    validateAnswer: validateOperationAnswer,
  },
  ll_doubly: {
    id: 'll_doubly',
    name: 'Doubly Linked List',
    description: 'Traverse forward (head → tail) via next and backward (tail → head) via prev.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 12 }),
    generate: generateDoublyLinkedListOperations,
    validateAnswer: validateOperationAnswer,
  },
  ll_circular: {
    id: 'll_circular',
    name: 'Circular Linked List',
    description: 'Traverse the ring from head until next points back to head.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 12 }),
    generate: generateCircularLinkedListOperations,
    validateAnswer: validateOperationAnswer,
  },
  ll_insertion_deletion: {
    id: 'll_insertion_deletion',
    name: 'LL Insertion & Deletion',
    description: 'Rewire next pointers to insert or delete nodes at head, middle, or tail.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 12 }),
    generate: generateLinkedListInsertionDeletionOperations,
    validateAnswer: validateOperationAnswer,
  },
  ll_reversal: {
    id: 'll_reversal',
    name: 'LL Iterative Reversal',
    description: 'Reverse a singly linked list in-place using prev, current, and next pointers.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 12 }),
    generate: generateLinkedListReversalOperations,
    validateAnswer: validateOperationAnswer,
  },
  stack_operations: {
    id: 'stack_operations',
    name: 'Stack Operations',
    description: 'Master LIFO Push, Pop, and Peek operations.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 12 }),
    generate: generateStackOperations,
    validateAnswer: validateOperationAnswer,
  },
  stack_push_pop: {
    id: 'stack_push_pop',
    name: 'Stack Push & Pop Pointer',
    description: 'Track the TOP pointer index during Push and Pop.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 12 }),
    generate: generateStackPushPopOperations,
    validateAnswer: validateOperationAnswer,
  },
  stack_infix_postfix: {
    id: 'stack_infix_postfix',
    name: 'Infix to Postfix',
    inputType: 'string',
    defaultText: 'A+B*C',
    description: 'Convert infix expressions to postfix using an operator stack.',
    validateInput: validateStringInput,
    generate: generateInfixToPostfixOperations,
    validateAnswer: validateOperationAnswer,
  },
  stack_balanced_parentheses: {
    id: 'stack_balanced_parentheses',
    name: 'Balanced Parentheses',
    inputType: 'string',
    defaultText: '{[()]}',
    description: 'Validate matching (), {}, [] brackets using a stack.',
    validateInput: validateStringInput,
    generate: generateBalancedParenthesesOperations,
    validateAnswer: validateOperationAnswer,
  },
  stack_applications: {
    id: 'stack_applications',
    name: 'Next Greater Element',
    description: 'Find the first greater element to the right using a monotonic decreasing stack.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 12 }),
    generate: generateNextGreaterElementOperations,
    validateAnswer: validateOperationAnswer,
  },
  queue_simple: {
    id: 'queue_simple',
    name: 'Simple Queue (FIFO)',
    description: 'Enqueue at REAR and Dequeue/Peek at FRONT in FIFO order.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 12 }),
    generate: generateSimpleQueueOperations,
    validateAnswer: validateOperationAnswer,
  },
  queue_circular: {
    id: 'queue_circular',
    name: 'Circular Queue',
    description: 'Reuse freed slots using modulo wrap-around: (ptr + 1) % capacity.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 12 }),
    generate: generateCircularQueueOperations,
    validateAnswer: validateOperationAnswer,
  },
  queue_priority: {
    id: 'queue_priority',
    name: 'Priority Queue',
    description: 'Extract highest-priority elements (smaller number = higher priority, FIFO tie-break).',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 12 }),
    generate: generatePriorityQueueOperations,
    validateAnswer: validateOperationAnswer,
  },
  queue_deque: {
    id: 'queue_deque',
    name: 'Double-Ended Queue (Deque)',
    description: 'Insert and delete at both FRONT and REAR using circular modulo indices.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 12 }),
    generate: generateDequeOperations,
    validateAnswer: validateOperationAnswer,
  },
  rec_intro: {
    id: 'rec_intro',
    name: 'Recursion Base Case & Stack',
    description: 'Trace recursive call stack frames and base-case unwinding.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 6 }),
    generate: generateRecursionIntroOperations,
    validateAnswer: validateOperationAnswer,
  },
  rec_factorial: {
    id: 'rec_factorial',
    name: 'Factorial Unwinding',
    description: 'Compute n! = n × (n-1)! with base case 0! = 1.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 6 }),
    generate: generateFactorialOperations,
    validateAnswer: validateOperationAnswer,
  },
  rec_fibonacci: {
    id: 'rec_fibonacci',
    name: 'Fibonacci Tree Recursion',
    description: 'Trace branching F(n) = F(n-1) + F(n-2) calls down to F(0)=0, F(1)=1.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 5 }),
    generate: generateFibonacciOperations,
    validateAnswer: validateOperationAnswer,
  },
  rec_binary_search: {
    id: 'rec_binary_search',
    name: 'Recursive Binary Search',
    hasTarget: true,
    defaultTarget: 12,
    description: 'Trace recursive low/high/mid stack frames on a sorted array.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 2, maxElements: 12 }),
    generate: generateRecursiveBinarySearchOperations,
    validateAnswer: validateOperationAnswer,
  },
  rec_tower_of_hanoi: {
    id: 'rec_tower_of_hanoi',
    name: 'Tower of Hanoi (3 Disks)',
    description: 'Move 3 disks from Peg A to Peg C using Peg B without placing larger on smaller.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 3 }),
    generate: generateTowerOfHanoiOperations,
    validateAnswer: validateOperationAnswer,
  },
  tree_binary: {
    id: 'tree_binary',
    name: 'Binary Tree Anatomy',
    description: 'Explore root, parent, child, leaf nodes, and tree height.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 15 }),
    generate: generateBinaryTreeAnatomyOperations,
    validateAnswer: validateOperationAnswer,
  },
  tree_bst: {
    id: 'tree_bst',
    name: 'BST Search',
    hasTarget: true,
    defaultTarget: 15,
    description: 'Search a Binary Search Tree by comparing target with each node.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 15 }),
    generate: generateBstSearchOperations,
    validateAnswer: validateOperationAnswer,
  },
  tree_traversal: {
    id: 'tree_traversal',
    name: 'Tree Level-Order BFS',
    description: 'Visit tree nodes level by level from left to right using a queue.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 15 }),
    generate: generateTreeLevelOrderOperations,
    validateAnswer: validateOperationAnswer,
  },
  tree_inorder: {
    id: 'tree_inorder',
    name: 'Inorder Traversal (LNR)',
    description: 'Traverse Left → Node → Right (produces sorted output on a BST).',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 15 }),
    generate: generateTreeInorderOperations,
    validateAnswer: validateOperationAnswer,
  },
  tree_preorder: {
    id: 'tree_preorder',
    name: 'Preorder Traversal (NLR)',
    description: 'Traverse Node → Left → Right (top-down root-first order).',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 15 }),
    generate: generateTreePreorderOperations,
    validateAnswer: validateOperationAnswer,
  },
  tree_postorder: {
    id: 'tree_postorder',
    name: 'Postorder Traversal (LRN)',
    description: 'Traverse Left → Right → Node (bottom-up children-first order).',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 15 }),
    generate: generateTreePostorderOperations,
    validateAnswer: validateOperationAnswer,
  },
  tree_avl: {
    id: 'tree_avl',
    name: 'AVL Right Rotation',
    description: 'Rebalance a Left-Left AVL imbalance using a right rotation.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 3, maxElements: 7 }),
    generate: generateAvlRightRotationOperations,
    validateAnswer: validateOperationAnswer,
  },
  graph_representation: {
    id: 'graph_representation',
    name: 'Graph Adjacency List',
    description: 'Inspect vertices, undirected edges, and adjacency lists.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 10 }),
    generate: generateGraphRepresentationOperations,
    validateAnswer: validateOperationAnswer,
  },
  graph_bfs: {
    id: 'graph_bfs',
    name: 'Graph BFS',
    description: 'Traverse a graph level by level using a queue.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 10 }),
    generate: generateGraphBfsOperations,
    validateAnswer: validateOperationAnswer,
  },
  graph_dfs: {
    id: 'graph_dfs',
    name: 'Graph DFS',
    description: 'Explore graph paths deeply and backtrack when stuck.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 10 }),
    generate: generateGraphDfsOperations,
    validateAnswer: validateOperationAnswer,
  },
  graph_shortest_path: {
    id: 'graph_shortest_path',
    name: 'Unweighted Shortest Path',
    hasTarget: true,
    defaultTarget: 4,
    description: 'Find the shortest unweighted path using BFS and parent pointers.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 10 }),
    generate: generateGraphShortestPathOperations,
    validateAnswer: validateOperationAnswer,
  },
  graph_dijkstra: {
    id: 'graph_dijkstra',
    name: "Dijkstra's Shortest Path",
    description: 'Find shortest weighted paths using greedy min-distance relaxation.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 10 }),
    generate: generateDijkstraOperations,
    validateAnswer: validateOperationAnswer,
  },
  graph_mst: {
    id: 'graph_mst',
    name: "Kruskal's MST",
    description: 'Build a Minimum Spanning Tree by sorting edges and avoiding cycles via Union-Find.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 10 }),
    generate: generateKruskalMstOperations,
    validateAnswer: validateOperationAnswer,
  },
  adv_greedy: {
    id: 'adv_greedy',
    name: 'Fractional Knapsack',
    description: 'Greedily pick items by descending value/weight ratio.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 10 }),
    generate: generateFractionalKnapsackOperations,
    validateAnswer: validateOperationAnswer,
  },
  adv_dp: {
    id: 'adv_dp',
    name: 'DP: Fibonacci & 0/1 Knapsack',
    description: 'Store overlapping subproblem results in a bottom-up DP table.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 8 }),
    generate: generateDpOperations,
    validateAnswer: validateOperationAnswer,
  },
  adv_backtracking: {
    id: 'adv_backtracking',
    name: '4-Queens Backtracking',
    description: 'Place 4 queens on a 4×4 board with no row, column, or diagonal conflicts.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 4 }),
    generate: generateFourQueensOperations,
    validateAnswer: validateOperationAnswer,
  },
  adv_divide_conquer: {
    id: 'adv_divide_conquer',
    name: 'D&C Merge Pipeline',
    description: 'Split arrays recursively and merge sorted halves.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 2, maxElements: 12 }),
    generate: generateDivideConquerMergeOperations,
    validateAnswer: validateOperationAnswer,
  },
  adv_hashing: {
    id: 'adv_hashing',
    name: 'Hashing & Chaining',
    description: 'Map keys to buckets using key % size and resolve collisions via chaining.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 10 }),
    generate: generateHashingOperations,
    validateAnswer: validateOperationAnswer,
  },
  adv_heap_pq: {
    id: 'adv_heap_pq',
    name: 'Binary Heap Array',
    description: 'Navigate parent (i-1)/2 and child 2i+1, 2i+2 indices in a heap array.',
    validateInput: (raw) => validateNumberArrayInput(raw, { minElements: 1, maxElements: 12 }),
    generate: generateBinaryHeapArrayOperations,
    validateAnswer: validateOperationAnswer,
  },
};
