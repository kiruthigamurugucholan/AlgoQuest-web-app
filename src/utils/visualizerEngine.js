import { BASICS_AND_ARRAYS_ALGORITHMS } from './visualizer/basicsAndArrays.js';
import { SEARCHING_AND_SORTING_ALGORITHMS } from './visualizer/searchingAndSorting.js';
import { STRINGS_AND_LISTS_ALGORITHMS } from './visualizer/stringsAndLists.js';
import { STACK_AND_QUEUE_ALGORITHMS } from './visualizer/stackAndQueue.js';
import { RECURSION_AND_TREES_ALGORITHMS } from './visualizer/recursionAndTrees.js';
import { GRAPHS_AND_ADVANCED_ALGORITHMS } from './visualizer/graphsAndAdvanced.js';

export function validateNumberArrayInput(
  raw,
  { minElements = 2, maxElements = 12, minVal = -999, maxVal = 999 } = {}
) {
  const text = String(raw ?? '');
  if (!text.trim()) {
    return {
      valid: false,
      array: [],
      error: 'Please enter comma-separated numbers (e.g. 5, 10, 7, 9).',
    };
  }

  const rawParts = text.split(',');
  if (!rawParts[0].trim()) {
    return { valid: false, array: [], error: 'Remove the leading comma.' };
  }
  if (!rawParts[rawParts.length - 1].trim()) {
    return { valid: false, array: [], error: 'Remove the trailing comma.' };
  }

  const parts = rawParts.map((s) => s.trim());
  if (parts.some((p) => p.length === 0)) {
    return {
      valid: false,
      array: [],
      error: 'Empty value between commas is not allowed.',
    };
  }

  const parsed = [];
  for (const part of parts) {
    if (/\s/.test(part)) {
      return {
        valid: false,
        array: [],
        error: 'Values must be separated by commas, not spaces (e.g. 5, 10, 7, 9).',
      };
    }
    if (!/^-?\d+$/.test(part)) {
      return {
        valid: false,
        array: [],
        error: `'${part}' is not a valid integer.`,
      };
    }
    const num = Number(part);
    if (num < minVal || num > maxVal) {
      return {
        valid: false,
        array: [],
        error: `Values must be between ${minVal} and ${maxVal}.`,
      };
    }
    parsed.push(num);
  }

  if (parsed.length < minElements) {
    return {
      valid: false,
      array: [],
      error: `Please enter at least ${minElements} numbers (e.g. 2, 5, 8).`,
    };
  }
  if (parsed.length > maxElements) {
    return {
      valid: false,
      array: [],
      error: `Maximum of ${maxElements} numbers allowed for clear visualization.`,
    };
  }

  return { valid: true, array: parsed, error: '' };
}

export function parseNumberArray(raw) {
  const res = validateNumberArrayInput(raw);
  return res.valid ? res.array : [];
}

export const VISUALIZER_CATEGORIES = [
  'Programming Basics',
  'Arrays',
  'Searching',
  'Sorting',
  'Strings',
  'Linked Lists',
  'Stack',
  'Queue',
  'Recursion',
  'Trees',
  'Graphs',
  'Advanced Algorithms',
];

export const VISUALIZER_ALGORITHMS = {
  ...BASICS_AND_ARRAYS_ALGORITHMS,
  ...SEARCHING_AND_SORTING_ALGORITHMS,
  ...STRINGS_AND_LISTS_ALGORITHMS,
  ...STACK_AND_QUEUE_ALGORITHMS,
  ...RECURSION_AND_TREES_ALGORITHMS,
  ...GRAPHS_AND_ADVANCED_ALGORITHMS,
};

const SLUG_ALIASES = {
  search_binary: 'binary-search',
  'binary-search': 'binary-search',
  search_linear: 'linear-search',
  sort_bubble: 'bubble-sort',
  'bubble-sort': 'bubble-sort',
  sort_selection: 'selection-sort',
  sort_insertion: 'insertion-sort',
  array_two_pointers: 'two-pointers',
  'two-pointers': 'two-pointers',
  array_sliding_window: 'sliding-window',
  stack_operations: 'stack-lifo',
  stack_array: 'stack-lifo',
  queue_simple: 'queue-fifo',
  ll_singly: 'linked-list',
  tree_bst: 'bst-search',
  graph_bfs: 'graph-bfs',
  rec_factorial: 'recursion-factorial',
  adv_dp: 'dp-fibonacci',
};

export function getAlgorithmByIdOrSlug(idOrSlug) {
  if (!idOrSlug) return VISUALIZER_ALGORITHMS['binary-search'];
  if (VISUALIZER_ALGORITHMS[idOrSlug]) return VISUALIZER_ALGORITHMS[idOrSlug];
  const mapped = SLUG_ALIASES[idOrSlug];
  if (mapped && VISUALIZER_ALGORITHMS[mapped]) return VISUALIZER_ALGORITHMS[mapped];
  const byAndroidId = Object.values(VISUALIZER_ALGORITHMS).find(
    (alg) => alg.androidId === idOrSlug
  );
  return byAndroidId || VISUALIZER_ALGORITHMS['binary-search'];
}
