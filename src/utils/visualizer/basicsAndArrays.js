// Programming Basics (5) + Arrays (6) visualizer scenarios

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

export const BASICS_AND_ARRAYS_ALGORITHMS = {
  'prog-intro-ds': {
    id: 'prog-intro-ds',
    androidId: 'prog_intro_ds',
    name: 'Memory Allocation & Contiguity',
    category: 'Programming Basics',
    vizType: 'ARRAY',
    timeComplexity: 'O(1) access',
    spaceComplexity: 'O(N) memory',
    defaultArray: '10, 20, 30, 40, 50',
    defaultTarget: '2',
    hasTarget: true,
    targetLabel: 'Target Index',
    supportsCustomInput: true,
    code: `fun accessByIndex(arr: IntArray, idx: Int): Int {\n    // baseAddress + idx * 4 bytes\n    return arr[idx]\n}`,
    templates: {
      Kotlin: {
        code: `fun accessByIndex(arr: IntArray, idx: Int): Int {\n    // address = base + idx * sizeof(Int)\n    return arr[idx]\n}`,
        lines: { INIT: 1, COMPUTE: 2, ACCESS: 3 },
      },
      Python: {
        code: `def access_by_index(arr, idx):\n    # O(1) direct offset lookup\n    return arr[idx]`,
        lines: { INIT: 1, COMPUTE: 2, ACCESS: 3 },
      },
      Java: {
        code: `public static int accessByIndex(int[] arr, int idx) {\n    // baseAddress + idx * 4 bytes\n    return arr[idx];\n}`,
        lines: { INIT: 1, COMPUTE: 2, ACCESS: 3 },
      },
    },
    generateSteps(arrInput, targetInput) {
      const arr = arrInput.length ? arrInput : [10, 20, 30, 40, 50];
      const idx = Math.max(0, Math.min(arr.length - 1, Number.isFinite(targetInput) ? Math.floor(targetInput) : 2));
      const baseAddr = 1000;
      const addr = baseAddr + idx * 4;
      return [
        makeStep({
          action: 'INIT',
          array: arr,
          pointers: { 0: 'BASE' },
          variables: { baseAddress: baseAddr, length: arr.length, elementSize: '4B' },
          codeLine: 1,
          what: `Allocate contiguous memory block starting at address ${baseAddr} for ${arr.length} integers.`,
          why: 'Contiguous memory places every element side by side in RAM without gaps.',
          stateChange: `Allocated ${arr.length * 4} bytes at [${baseAddr}..${baseAddr + arr.length * 4 - 1}].`,
          next: `Compute address for index ${idx}.`,
          takeaway: 'Contiguous layout is what enables O(1) random access in arrays.',
        }),
        makeStep({
          action: 'COMPUTE',
          array: arr,
          highlighted: [idx],
          pointers: { 0: 'BASE', [idx]: `idx=${idx}` },
          variables: { idx, formula: `${baseAddr} + ${idx}*4`, address: addr },
          codeLine: 2,
          what: `Compute memory address: ${baseAddr} + (${idx} × 4) = ${addr}.`,
          why: 'Because each integer occupies 4 bytes, any index address is found in a single arithmetic step.',
          stateChange: `Target address resolved to ${addr}.`,
          next: `Read value stored at address ${addr}.`,
          takeaway: 'Address arithmetic takes constant O(1) time regardless of array size.',
        }),
        makeStep({
          action: 'ACCESS',
          array: arr,
          highlighted: [idx],
          foundIndex: idx,
          pointers: { [idx]: 'READ' },
          variables: { idx, address: addr, value: arr[idx] },
          codeLine: 3,
          what: `Direct O(1) read at index ${idx} (address ${addr}) returns ${arr[idx]}.`,
          why: 'CPU jumps straight to the computed address without scanning earlier elements.',
          stateChange: `Returned arr[${idx}] = ${arr[idx]}.`,
          next: 'Operation complete.',
          takeaway: 'Arrays provide O(1) random access via base + index × element_size.',
        }),
      ];
    },
  },

  'prog-intro-algo': {
    id: 'prog-intro-algo',
    androidId: 'prog_intro_algo',
    name: 'Algorithm Pipeline Execution',
    category: 'Programming Basics',
    vizType: 'ARRAY',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    defaultArray: '4, 9, 2, 11, 6',
    hasTarget: false,
    supportsCustomInput: true,
    code: `fun findMax(arr: IntArray): Int {\n    var best = arr[0]\n    for (i in 1 until arr.size) {\n        if (arr[i] > best) best = arr[i]\n    }\n    return best\n}`,
    templates: {
      Kotlin: {
        code: `fun findMax(arr: IntArray): Int {\n    var best = arr[0]\n    for (i in 1 until arr.size) {\n        if (arr[i] > best) best = arr[i]\n    }\n    return best\n}`,
        lines: { INIT: 2, STEP: 4, COMPLETE: 6 },
      },
      Python: {
        code: `def find_max(arr):\n    best = arr[0]\n    for x in arr[1:]:\n        if x > best:\n            best = x\n    return best`,
        lines: { INIT: 2, STEP: 4, COMPLETE: 6 },
      },
      Java: {
        code: `public static int findMax(int[] arr) {\n    int best = arr[0];\n    for (int i = 1; i < arr.length; i++) {\n        if (arr[i] > best) best = arr[i];\n    }\n    return best;\n}`,
        lines: { INIT: 2, STEP: 4, COMPLETE: 6 },
      },
    },
    generateSteps(arrInput) {
      const arr = arrInput.length ? arrInput : [4, 9, 2, 11, 6];
      let best = arr[0];
      let bestIdx = 0;
      const steps = [
        makeStep({
          action: 'INIT',
          array: arr,
          highlighted: [0],
          pointers: { 0: 'BEST' },
          variables: { best, i: 0 },
          codeLine: 2,
          what: `Input received: [${arr.join(', ')}]. Initialize best = arr[0] (${best}).`,
          why: 'Every algorithm transforms well-defined input into deterministic output step by step.',
          stateChange: `best = ${best}.`,
          next: 'Process remaining elements sequentially.',
          takeaway: 'Algorithms require clear initialization, finite steps, and termination.',
        }),
      ];
      for (let i = 1; i < arr.length; i++) {
        const updated = arr[i] > best;
        if (updated) {
          best = arr[i];
          bestIdx = i;
        }
        steps.push(
          makeStep({
            action: 'STEP',
            array: arr,
            highlighted: [i],
            pointers: { [bestIdx]: 'BEST', [i]: 'CUR' },
            variables: { i, 'arr[i]': arr[i], best },
            codeLine: 4,
            what: updated
              ? `arr[${i}] (${arr[i]}) > previous best, update best = ${best}.`
              : `arr[${i}] (${arr[i]}) <= best (${best}), keep best = ${best}.`,
            why: 'Loop invariant: best always holds the maximum of all visited elements.',
            stateChange: updated ? `best updated to ${best}.` : `best remains ${best}.`,
            next: i + 1 < arr.length ? `Inspect index ${i + 1}.` : 'Return final output.',
            takeaway: 'Single-pass linear scan maintains O(N) time and O(1) space.',
          })
        );
      }
      steps.push(
        makeStep({
          action: 'COMPLETE',
          array: arr,
          foundIndex: bestIdx,
          highlighted: [bestIdx],
          pointers: { [bestIdx]: 'OUTPUT' },
          variables: { output: best },
          codeLine: 6,
          what: `Output produced: maximum value is ${best} at index ${bestIdx}.`,
          why: 'All N elements were processed in finite steps.',
          stateChange: `Returned ${best}.`,
          next: 'Algorithm complete.',
          takeaway: 'Input -> Process -> Output with O(N) time and O(1) space.',
        })
      );
      return steps;
    },
  },

  'prog-time-complexity': {
    id: 'prog-time-complexity',
    androidId: 'prog_time_complexity',
    name: 'Asymptotic Scaling Simulation',
    category: 'Programming Basics',
    vizType: 'FLOWCHART',
    timeComplexity: 'O(1) to O(N^2)',
    spaceComplexity: 'O(1)',
    defaultArray: '10, 100, 1000',
    hasTarget: false,
    supportsCustomInput: false,
    code: `// Compare operation counts as N grows\n// O(1) -> 1 op\n// O(log N) -> ~10 ops for N=1000\n// O(N) -> 1000 ops\n// O(N^2) -> 1,000,000 ops`,
    templates: {
      Kotlin: {
        code: `// Operation count comparison for input size N\nfun constantOp(n: Int) = 1\nfun logOp(n: Int) = kotlin.math.ceil(kotlin.math.log2(n.toDouble())).toInt()\nfun linearOp(n: Int) = n\nfun quadraticOp(n: Int) = n * n`,
        lines: { INIT: 1, STEP: 3, COMPLETE: 5 },
      },
      Python: {
        code: `import math\ndef compare_ops(n):\n    return {"O(1)": 1, "O(log N)": math.ceil(math.log2(n)), "O(N)": n, "O(N^2)": n * n}`,
        lines: { INIT: 2, STEP: 3, COMPLETE: 3 },
      },
      Java: {
        code: `// For N = 1000:\n// O(1) = 1, O(log N) = 10\n// O(N) = 1000, O(N^2) = 1,000,000`,
        lines: { INIT: 1, STEP: 2, COMPLETE: 3 },
      },
    },
    generateSteps() {
      return [
        makeStep({
          action: 'INIT',
          array: [1, 4, 10, 100],
          flowchartSteps: [
            { label: 'N = 10', detail: 'O(1): 1 | O(log N): 4 | O(N): 10 | O(N²): 100' },
          ],
          variables: { N: 10, 'O(1)': 1, 'O(log N)': 4, 'O(N)': 10, 'O(N^2)': 100 },
          codeLine: 1,
          what: 'At small input N = 10, O(1)=1, O(log N)≈4, O(N)=10, and O(N²)=100 operations.',
          why: 'For tiny inputs, different time complexities all appear fast.',
          stateChange: 'Evaluated scaling at N = 10.',
          next: 'Scale input size 10× to N = 100.',
          takeaway: 'Differences in growth rate become clear as N grows.',
        }),
        makeStep({
          action: 'STEP',
          array: [1, 7, 100, 10000],
          flowchartSteps: [
            { label: 'N = 10', detail: 'O(1): 1 | O(log N): 4 | O(N): 10 | O(N²): 100' },
            { label: 'N = 100', detail: 'O(1): 1 | O(log N): 7 | O(N): 100 | O(N²): 10,000' },
          ],
          variables: { N: 100, 'O(1)': 1, 'O(log N)': 7, 'O(N)': 100, 'O(N^2)': 10000 },
          codeLine: 3,
          what: 'At N = 100, O(log N) only rises to 7 while O(N²) jumps to 10,000 operations.',
          why: 'Quadratic growth multiplies work by 100× when input grows by 10×.',
          stateChange: 'Evaluated scaling at N = 100.',
          next: 'Scale input size to N = 1,000.',
          takeaway: 'O(log N) scales extraordinarily well compared to O(N²).',
        }),
        makeStep({
          action: 'COMPLETE',
          array: [1, 10, 1000, 1000000],
          flowchartSteps: [
            { label: 'N = 10', detail: 'O(1): 1 | O(log N): 4 | O(N): 10 | O(N²): 100' },
            { label: 'N = 100', detail: 'O(1): 1 | O(log N): 7 | O(N): 100 | O(N²): 10,000' },
            { label: 'N = 1,000', detail: 'O(1): 1 | O(log N): 10 | O(N): 1,000 | O(N²): 1,000,000' },
          ],
          variables: { N: 1000, 'O(1)': 1, 'O(log N)': 10, 'O(N)': 1000, 'O(N^2)': 1000000 },
          codeLine: 5,
          what: 'At N = 1,000, O(log N) takes 10 steps while O(N²) requires 1,000,000 steps.',
          why: 'Asymptotic analysis measures how runtime scales with input size rather than hardware speed.',
          stateChange: 'Completed scaling comparison.',
          next: 'Simulation complete.',
          takeaway: 'Always aim for O(log N) or O(N log N) over O(N²) on large datasets.',
        }),
      ];
    },
  },

  'prog-space-complexity': {
    id: 'prog-space-complexity',
    androidId: 'prog_space_complexity',
    name: 'Fixed vs Auxiliary Memory Allocation',
    category: 'Programming Basics',
    vizType: 'FLOWCHART',
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(1) vs O(N)',
    defaultArray: '1, 2, 3, 4',
    hasTarget: false,
    supportsCustomInput: false,
    code: `// O(1) In-place vs O(N) Auxiliary Copy\nfun sumInPlace(arr: IntArray): Int { var s = 0; for (x in arr) s += x; return s }\nfun copyArray(arr: IntArray): IntArray = arr.clone()`,
    templates: {
      Kotlin: {
        code: `fun sumInPlace(arr: IntArray): Int {\n    var sum = 0 // O(1) auxiliary space\n    for (x in arr) sum += x\n    return sum\n}\nfun copyArray(arr: IntArray): IntArray = IntArray(arr.size) { arr[it] } // O(N)`,
        lines: { INIT: 1, STEP: 2, COMPLETE: 6 },
      },
      Python: {
        code: `def sum_in_place(arr):\n    total = 0  # O(1) auxiliary\n    for x in arr:\n        total += x\n    return total\ndef copy_array(arr):\n    return list(arr)  # O(N) auxiliary`,
        lines: { INIT: 1, STEP: 2, COMPLETE: 7 },
      },
      Java: {
        code: `int sumInPlace(int[] arr) {\n    int sum = 0; // O(1) auxiliary\n    for (int x : arr) sum += x;\n    return sum;\n}\nint[] copyArray(int[] arr) { return arr.clone(); } // O(N)`,
        lines: { INIT: 1, STEP: 2, COMPLETE: 6 },
      },
    },
    generateSteps() {
      return [
        makeStep({
          action: 'INIT',
          array: [1, 2, 3, 4],
          flowchartSteps: [
            { label: 'Input Array (N=4)', detail: 'Already allocated by caller: 4 × 4B = 16B' },
          ],
          variables: { N: 4, inputSpace: 'O(N)', auxiliarySpace: '0B' },
          codeLine: 1,
          what: 'Separate input memory from auxiliary (extra) memory allocated by the algorithm.',
          why: 'Space complexity usually focuses on auxiliary space beyond the input.',
          stateChange: 'Input size N = 4 noted.',
          next: 'Compare O(1) in-place accumulator vs O(N) copy.',
          takeaway: 'Auxiliary space measures extra memory created during execution.',
        }),
        makeStep({
          action: 'STEP',
          array: [10],
          flowchartSteps: [
            { label: 'In-Place Accumulator', detail: 'Single variable sum = 10 → O(1) auxiliary' },
          ],
          variables: { sum: 10, extraVars: 1, auxiliarySpace: 'O(1)' },
          codeLine: 2,
          what: 'In-place sum uses only one integer variable regardless of whether N is 4 or 4,000,000.',
          why: 'Constant number of scalar variables gives O(1) auxiliary space.',
          stateChange: 'Allocated 1 scalar variable (O(1)).',
          next: 'Compare against allocating a new N-element array.',
          takeaway: 'In-place algorithms use O(1) extra memory.',
        }),
        makeStep({
          action: 'COMPLETE',
          array: [1, 2, 3, 4],
          flowchartSteps: [
            { label: 'In-Place Sum', detail: '1 variable → O(1) auxiliary space' },
            { label: 'Array Copy / Merge', detail: 'N new elements → O(N) auxiliary space' },
          ],
          variables: { inPlace: 'O(1)', copyArray: 'O(N)' },
          codeLine: 6,
          what: 'Cloning or allocating a new array of size N requires O(N) auxiliary space.',
          why: 'Memory usage grows linearly with N.',
          stateChange: 'Completed O(1) vs O(N) comparison.',
          next: 'Simulation complete.',
          takeaway: 'Trade-off: algorithms like Merge Sort use O(N) extra space for O(N log N) speed.',
        }),
      ];
    },
  },

  'prog-big-o': {
    id: 'prog-big-o',
    androidId: 'prog_big_o',
    name: 'Big O Notation Boundary Growth',
    category: 'Programming Basics',
    vizType: 'FLOWCHART',
    timeComplexity: 'Worst-case upper bound',
    spaceComplexity: 'O(1)',
    defaultArray: '10, 50, 100',
    hasTarget: false,
    supportsCustomInput: false,
    code: `// Drop constants & lower-order terms:\n// f(N) = 3N^2 + 5N + 12  ==>  O(N^2)`,
    templates: {
      Kotlin: {
        code: `// Example: f(N) = 3*N*N + 5*N + 12\n// Step 1: Drop constants (3, 5, 12)\n// Step 2: Keep dominant term -> O(N^2)`,
        lines: { INIT: 1, STEP: 2, COMPLETE: 3 },
      },
      Python: {
        code: `# f(N) = 3*N**2 + 5*N + 12\n# Drop constants & lower terms\n# Dominant term => O(N^2)`,
        lines: { INIT: 1, STEP: 2, COMPLETE: 3 },
      },
      Java: {
        code: `// f(N) = 3*N*N + 5*N + 12\n// Drop constants -> N^2 + N\n// Dominant term -> O(N^2)`,
        lines: { INIT: 1, STEP: 2, COMPLETE: 3 },
      },
    },
    generateSteps() {
      return [
        makeStep({
          action: 'INIT',
          array: [300, 50, 12],
          flowchartSteps: [{ label: 'Raw Cost: 3N² + 5N + 12', detail: 'At N=10: 300 + 50 + 12 = 362' }],
          variables: { '3N^2': 300, '5N': 50, constant: 12, N: 10 },
          codeLine: 1,
          what: 'Start with exact operation count f(N) = 3N² + 5N + 12.',
          why: 'Programs contain constant setup work, linear loops, and nested loops.',
          stateChange: 'Listed all polynomial terms.',
          next: 'Drop lower-order terms and constant multipliers.',
          takeaway: 'Big O captures the asymptotic worst-case upper bound.',
        }),
        makeStep({
          action: 'STEP',
          array: [30000, 500, 12],
          flowchartSteps: [{ label: 'At N=100', detail: '3N² = 30,000 (98.3%) vs 5N = 500 vs 12' }],
          variables: { '3N^2': 30000, '5N': 500, constant: 12, N: 100 },
          codeLine: 2,
          what: 'At N = 100, 3N² accounts for 98.3% of operations; 5N and 12 become negligible.',
          why: 'Lower-order terms shrink relative to the fastest-growing term as N → ∞.',
          stateChange: 'Dropped 5N + 12.',
          next: 'Drop the constant coefficient 3.',
          takeaway: 'Always drop non-dominant terms in Big O notation.',
        }),
        makeStep({
          action: 'COMPLETE',
          array: [1],
          flowchartSteps: [
            { label: 'Dominant Term', detail: '3N² + 5N + 12 → O(N²)' },
            { label: 'Hierarchy', detail: 'O(1) < O(log N) < O(N) < O(N log N) < O(N²) < O(2^N)' },
          ],
          variables: { bigO: 'O(N^2)' },
          codeLine: 3,
          what: 'Drop constant factor 3 → final complexity is O(N²).',
          why: 'Constant factors depend on hardware/compiler, whereas growth order is universal.',
          stateChange: 'Simplified to O(N²).',
          next: 'Simulation complete.',
          takeaway: 'Drop constants and lower-order terms: 3N² + 5N + 12 = O(N²).',
        }),
      ];
    },
  },

  'array-traversal': {
    id: 'array-traversal',
    androidId: 'array_traversal',
    name: 'Array Traversal & Scanning',
    category: 'Arrays',
    vizType: 'ARRAY',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    defaultArray: '10, 25, 30, 45, 50',
    hasTarget: false,
    supportsCustomInput: true,
    code: `for (i in arr.indices) {\n    visit(arr[i])\n}`,
    templates: {
      Kotlin: { code: `for (i in arr.indices) {\n    println(arr[i])\n}`, lines: { INIT: 1, VISIT: 2, COMPLETE: 1 } },
      Python: { code: `for i, val in enumerate(arr):\n    print(val)`, lines: { INIT: 1, VISIT: 2, COMPLETE: 1 } },
      Java: { code: `for (int i = 0; i < arr.length; i++) {\n    System.out.println(arr[i]);\n}`, lines: { INIT: 1, VISIT: 2, COMPLETE: 1 } },
    },
    generateSteps(arrInput) {
      const arr = arrInput.length ? arrInput : [10, 25, 30, 45, 50];
      const steps = [
        makeStep({
          action: 'INIT',
          array: arr,
          pointers: { 0: 'i' },
          variables: { i: 0, length: arr.length, sum: 0 },
          codeLine: 1,
          what: `Initialize traversal index i = 0 across ${arr.length} elements.`,
          why: 'Sequential traversal visits every index from 0 to N - 1.',
          stateChange: 'Index i set to 0.',
          next: 'Visit each element one by one.',
          takeaway: 'Linear traversal takes O(N) time and O(1) extra space.',
        }),
      ];
      let sum = 0;
      arr.forEach((val, i) => {
        sum += val;
        steps.push(
          makeStep({
            action: 'VISIT',
            array: arr,
            highlighted: [i],
            sorted: Array.from({ length: i }, (_, k) => k),
            pointers: { [i]: 'i' },
            variables: { i, 'arr[i]': val, runningSum: sum },
            codeLine: 2,
            what: `Visit index ${i}: arr[${i}] = ${val}. Running sum = ${sum}.`,
            why: 'Each element is read directly in O(1) time via its index.',
            stateChange: `Visited arr[${i}] (${val}).`,
            next: i + 1 < arr.length ? `Advance i to ${i + 1}.` : 'Finish traversal.',
            takeaway: 'Each element is visited once for total O(N) work.',
          })
        );
      });
      steps.push(
        makeStep({
          action: 'COMPLETE',
          array: arr,
          sorted: arr.map((_, k) => k),
          variables: { visitedCount: arr.length, totalSum: sum },
          codeLine: 1,
          what: `Traversal complete. Visited all ${arr.length} elements (sum = ${sum}).`,
          why: 'Loop terminated after index N - 1.',
          stateChange: 'All elements visited.',
          next: 'Algorithm complete.',
          takeaway: 'Array traversal is O(N) time and O(1) space.',
        })
      );
      return steps;
    },
  },

  'array-insertion': {
    id: 'array-insertion',
    androidId: 'array_insertion',
    name: 'Array Insertion & Element Shifting',
    category: 'Arrays',
    vizType: 'ARRAY',
    timeComplexity: 'O(N) shifts',
    spaceComplexity: 'O(1)',
    defaultArray: '10, 20, 40, 50',
    defaultTarget: '30',
    hasTarget: true,
    targetLabel: 'Value to Insert (at index 2)',
    supportsCustomInput: true,
    code: `// Insert val at pos=2 by shifting right\nfor (i in arr.size - 1 downTo pos + 1) arr[i] = arr[i - 1]\narr[pos] = val`,
    templates: {
      Kotlin: {
        code: `fun insertAt(arr: MutableList<Int>, pos: Int, valToInsert: Int) {\n    arr.add(0)\n    for (i in arr.lastIndex downTo pos + 1) arr[i] = arr[i - 1]\n    arr[pos] = valToInsert\n}`,
        lines: { INIT: 2, SHIFT: 3, INSERT: 4 },
      },
      Python: {
        code: `def insert_at(arr, pos, val):\n    arr.append(None)\n    for i in range(len(arr) - 1, pos, -1):\n        arr[i] = arr[i - 1]\n    arr[pos] = val`,
        lines: { INIT: 2, SHIFT: 4, INSERT: 5 },
      },
      Java: {
        code: `// Shift elements right from end to pos\nfor (int i = n; i > pos; i--) arr[i] = arr[i - 1];\narr[pos] = val;`,
        lines: { INIT: 1, SHIFT: 2, INSERT: 3 },
      },
    },
    generateSteps(arrInput, targetInput) {
      const base = arrInput.length ? [...arrInput] : [10, 20, 40, 50];
      const val = Number.isFinite(targetInput) ? targetInput : 30;
      const pos = Math.min(2, base.length);
      const arr = [...base, '_'];
      const steps = [
        makeStep({
          action: 'INIT',
          array: [...arr],
          pointers: { [pos]: 'POS', [arr.length - 1]: 'FREE' },
          variables: { insertPos: pos, insertVal: val },
          codeLine: 2,
          what: `Prepare to insert ${val} at index ${pos}. Extra slot '_' appended at end.`,
          why: 'Contiguous arrays must shift elements right from the back to open index 2.',
          stateChange: `Reserved free slot at index ${arr.length - 1}.`,
          next: 'Shift elements right from the end down to pos.',
          takeaway: 'Inserting in the middle requires shifting O(N) elements.',
        }),
      ];
      for (let i = arr.length - 1; i > pos; i--) {
        arr[i] = arr[i - 1];
        arr[i - 1] = '_';
        steps.push(
          makeStep({
            action: 'SHIFT',
            array: [...arr],
            highlighted: [i, i - 1],
            pointers: { [i]: 'DST', [i - 1]: 'GAP' },
            variables: { moved: arr[i], from: i - 1, to: i },
            codeLine: 3,
            what: `Shift ${arr[i]} right from index ${i - 1} to index ${i}.`,
            why: 'Shifting right-to-left prevents overwriting elements we still need to move.',
            stateChange: `arr[${i}] = ${arr[i]}.`,
            next: i - 1 > pos ? 'Shift next element.' : `Write ${val} into index ${pos}.`,
            takeaway: 'Right-to-left shifting preserves existing array values.',
          })
        );
      }
      arr[pos] = val;
      steps.push(
        makeStep({
          action: 'INSERT',
          array: [...arr],
          foundIndex: pos,
          highlighted: [pos],
          pointers: { [pos]: 'NEW' },
          variables: { insertPos: pos, value: val },
          codeLine: 4,
          what: `Insert ${val} into vacated index ${pos}. Final array: [${arr.join(', ')}].`,
          why: 'Index pos is now open and receives the new value in O(1).',
          stateChange: `arr[${pos}] = ${val}.`,
          next: 'Insertion complete.',
          takeaway: 'Middle/front array insertion is O(N) due to shifting.',
        })
      );
      return steps;
    },
  },

  'array-deletion': {
    id: 'array-deletion',
    androidId: 'array_deletion',
    name: 'Array Deletion & Memory Compaction',
    category: 'Arrays',
    vizType: 'ARRAY',
    timeComplexity: 'O(N) shifts',
    spaceComplexity: 'O(1)',
    defaultArray: '10, 20, 30, 40, 50',
    defaultTarget: '1',
    hasTarget: true,
    targetLabel: 'Index to Delete',
    supportsCustomInput: true,
    code: `for (i in pos until n - 1) arr[i] = arr[i + 1]\nn--`,
    templates: {
      Kotlin: { code: `for (i in pos until arr.lastIndex) {\n    arr[i] = arr[i + 1]\n}\n// Logical size becomes n - 1`, lines: { INIT: 1, SHIFT: 2, COMPLETE: 4 } },
      Python: { code: `for i in range(pos, len(arr) - 1):\n    arr[i] = arr[i + 1]\narr.pop()`, lines: { INIT: 1, SHIFT: 2, COMPLETE: 3 } },
      Java: { code: `for (int i = pos; i < n - 1; i++) {\n    arr[i] = arr[i + 1];\n}\nn--;`, lines: { INIT: 1, SHIFT: 2, COMPLETE: 4 } },
    },
    generateSteps(arrInput, targetInput) {
      const arr = arrInput.length ? [...arrInput] : [10, 20, 30, 40, 50];
      const pos = Math.max(0, Math.min(arr.length - 1, Number.isFinite(targetInput) ? Math.floor(targetInput) : 1));
      const deleted = arr[pos];
      const steps = [
        makeStep({
          action: 'INIT',
          array: [...arr],
          highlighted: [pos],
          pointers: { [pos]: 'DEL' },
          variables: { deleteIndex: pos, deletedValue: deleted },
          codeLine: 1,
          what: `Target deletion at index ${pos} (value ${deleted}).`,
          why: 'Removing an element leaves a gap that must be closed to keep memory contiguous.',
          stateChange: `Marked arr[${pos}] = ${deleted} for removal.`,
          next: 'Shift trailing elements left by 1.',
          takeaway: 'Deleting from an array requires shifting subsequent elements left.',
        }),
      ];
      for (let i = pos; i < arr.length - 1; i++) {
        arr[i] = arr[i + 1];
        steps.push(
          makeStep({
            action: 'SHIFT',
            array: [...arr],
            highlighted: [i, i + 1],
            pointers: { [i]: 'DST', [i + 1]: 'SRC' },
            variables: { moved: arr[i], from: i + 1, to: i },
            codeLine: 2,
            what: `Shift ${arr[i]} left from index ${i + 1} to index ${i}.`,
            why: 'Left-to-right shifting compacts the array without losing remaining elements.',
            stateChange: `arr[${i}] = ${arr[i]}.`,
            next: i + 1 < arr.length - 1 ? 'Shift next element.' : 'Shrink logical size by 1.',
            takeaway: 'Shifting takes O(N) time in the worst case (deleting index 0).',
          })
        );
      }
      const compacted = arr.slice(0, arr.length - 1);
      steps.push(
        makeStep({
          action: 'COMPLETE',
          array: compacted,
          sorted: compacted.map((_, idx) => idx),
          variables: { removed: deleted, newLength: compacted.length },
          codeLine: 3,
          what: `Deletion complete. Removed ${deleted}; compacted array: [${compacted.join(', ')}].`,
          why: 'Logical length decreased by 1 and contiguity is preserved.',
          stateChange: `Array length reduced to ${compacted.length}.`,
          next: 'Operation complete.',
          takeaway: 'Array deletion is O(N) except at the very end (O(1)).',
        })
      );
      return steps;
    },
  },

  'array-operations': {
    id: 'array-operations',
    androidId: 'array_operations',
    name: 'Direct Index Access & In-Place Mutation',
    category: 'Arrays',
    vizType: 'ARRAY',
    timeComplexity: 'O(1) random access',
    spaceComplexity: 'O(1)',
    defaultArray: '15, 25, 35, 45',
    defaultTarget: '2',
    hasTarget: true,
    targetLabel: 'Index to Read & Mutate',
    supportsCustomInput: true,
    code: `val x = arr[idx]\narr[idx] = x * 2`,
    templates: {
      Kotlin: { code: `val current = arr[idx]\narr[idx] = current * 2`, lines: { INIT: 1, MUTATE: 2 } },
      Python: { code: `current = arr[idx]\narr[idx] = current * 2`, lines: { INIT: 1, MUTATE: 2 } },
      Java: { code: `int current = arr[idx];\narr[idx] = current * 2;`, lines: { INIT: 1, MUTATE: 2 } },
    },
    generateSteps(arrInput, targetInput) {
      const arr = arrInput.length ? [...arrInput] : [15, 25, 35, 45];
      const idx = Math.max(0, Math.min(arr.length - 1, Number.isFinite(targetInput) ? Math.floor(targetInput) : 2));
      const oldVal = arr[idx];
      const newVal = oldVal * 2;
      const mutated = [...arr];
      mutated[idx] = newVal;
      return [
        makeStep({
          action: 'INIT',
          array: arr,
          highlighted: [idx],
          pointers: { [idx]: 'READ' },
          variables: { idx, 'arr[idx]': oldVal },
          codeLine: 1,
          what: `Read arr[${idx}] directly in O(1): value = ${oldVal}.`,
          why: 'Direct index lookup computes memory offset immediately.',
          stateChange: `Read current = ${oldVal}.`,
          next: `Update arr[${idx}] in place to ${newVal}.`,
          takeaway: 'Index read is O(1).',
        }),
        makeStep({
          action: 'MUTATE',
          array: mutated,
          highlighted: [idx],
          foundIndex: idx,
          pointers: { [idx]: 'UPDATED' },
          variables: { idx, oldValue: oldVal, newValue: newVal },
          codeLine: 2,
          what: `Mutate arr[${idx}] in place from ${oldVal} to ${newVal}.`,
          why: 'Overwriting an existing slot requires no shifting or extra memory.',
          stateChange: `arr[${idx}] = ${newVal}.`,
          next: 'Operation complete.',
          takeaway: 'In-place index read and update are both O(1) time and O(1) space.',
        }),
      ];
    },
  },

  'two-pointers': {
    id: 'two-pointers',
    androidId: 'array_two_pointers',
    name: 'Two Pointers',
    category: 'Arrays',
    vizType: 'ARRAY',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    defaultArray: '1, 3, 4, 6, 8, 11, 15',
    defaultTarget: '14',
    hasTarget: true,
    supportsCustomInput: true,
    code: `fun twoSumSorted(arr: IntArray, target: Int): Pair<Int, Int>? {\n    var left = 0\n    var right = arr.lastIndex\n    while (left < right) {\n        val sum = arr[left] + arr[right]\n        if (sum == target) return Pair(left, right)\n        if (sum < target) left++ else right--\n    }\n    return null\n}`,
    generateSteps(arrInput, targetInput) {
      const arr = [...arrInput].sort((a, b) => a - b);
      const target = Number.isFinite(targetInput) ? targetInput : arr[1] + arr[arr.length - 2];
      const steps = [];
      let left = 0;
      let right = arr.length - 1;
      steps.push(
        makeStep({
          action: 'INIT',
          array: arr,
          pointers: { [left]: 'L', [right]: 'R' },
          variables: { left, right, target },
          codeLine: 2,
          what: `Initialize left = 0 and right = ${right} to find two elements summing to ${target}.`,
          why: 'Starting from opposite ends of a sorted array lets us adjust the sum monotonically.',
          stateChange: `Pointers set to L=0, R=${right}.`,
          next: 'Compute arr[left] + arr[right] and compare with target.',
          takeaway: 'Two Pointers reduces pair-sum search from O(N^2) to O(N).',
        })
      );
      while (left < right) {
        const sum = arr[left] + arr[right];
        steps.push(
          makeStep({
            action: 'COMPARE',
            array: arr,
            pointers: { [left]: 'L', [right]: 'R' },
            highlighted: [left, right],
            variables: { left, right, sum, target },
            codeLine: 5,
            what: `Compute arr[${left}] (${arr[left]}) + arr[${right}] (${arr[right]}) = ${sum}.`,
            why: 'Comparing the current pair sum with target tells us which pointer to move.',
            stateChange: `Current sum = ${sum}.`,
            next: sum === target ? 'Return matching pair.' : sum < target ? 'Increment left.' : 'Decrement right.',
            takeaway: 'Sorted order ensures moving left increases sum and moving right decreases sum.',
          })
        );
        if (sum === target) {
          steps.push(
            makeStep({
              action: 'FOUND',
              array: arr,
              pointers: { [left]: 'L', [right]: 'R' },
              highlighted: [left, right],
              sorted: [left, right],
              foundIndex: left,
              variables: { left, right, sum, target },
              codeLine: 6,
              what: `Found pair (${arr[left]}, ${arr[right]}) at indices ${left} and ${right} summing to ${target}.`,
              why: 'The pair sum matched target exactly.',
              stateChange: `Pair located at [${left}, ${right}].`,
              next: 'Algorithm complete.',
              takeaway: 'Two Pointers solved the pair sum in O(N) time and O(1) space.',
            })
          );
          return steps;
        }
        if (sum < target) {
          left++;
          steps.push(
            makeStep({
              action: 'MOVE_LEFT',
              array: arr,
              pointers: { [left]: 'L', [right]: 'R' },
              variables: { left, right, target },
              codeLine: 7,
              what: `${sum} < ${target}, so move left pointer right to index ${left}.`,
              why: 'A larger value is needed to reach target.',
              stateChange: `left updated to ${left}.`,
              next: 'Recompute sum.',
              takeaway: 'Moving left forward increases the pair sum.',
            })
          );
        } else {
          right--;
          steps.push(
            makeStep({
              action: 'MOVE_RIGHT',
              array: arr,
              pointers: { [left]: 'L', [right]: 'R' },
              variables: { left, right, target },
              codeLine: 7,
              what: `${sum} > ${target}, so move right pointer left to index ${right}.`,
              why: 'A smaller value is needed to reach target.',
              stateChange: `right updated to ${right}.`,
              next: 'Recompute sum.',
              takeaway: 'Moving right backward decreases the pair sum.',
            })
          );
        }
      }
      steps.push(
        makeStep({
          action: 'NOT_FOUND',
          array: arr,
          variables: { left, right, target },
          codeLine: 9,
          what: `No pair sums to ${target}.`,
          why: 'Pointers met without finding a matching sum.',
          stateChange: 'Returned null.',
          next: 'Algorithm complete.',
          takeaway: 'Exhausted all candidates in O(N) time.',
        })
      );
      return steps;
    },
  },

  'sliding-window': {
    id: 'sliding-window',
    androidId: 'array_sliding_window',
    name: 'Sliding Window',
    category: 'Arrays',
    vizType: 'ARRAY',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    defaultArray: '2, 1, 5, 1, 3, 2',
    defaultTarget: '3',
    hasTarget: true,
    targetLabel: 'Window Size (k)',
    supportsCustomInput: true,
    code: `fun maxWindowSum(arr: IntArray, k: Int): Int {\n    var windowSum = arr.take(k).sum()\n    var maxSum = windowSum\n    for (i in k until arr.size) {\n        windowSum += arr[i] - arr[i - k]\n        maxSum = maxOf(maxSum, windowSum)\n    }\n    return maxSum\n}`,
    generateSteps(arrInput, targetInput) {
      const k = Math.max(1, Math.min(arrInput.length, Number.isFinite(targetInput) ? targetInput : 3));
      const steps = [];
      let windowSum = 0;
      for (let i = 0; i < k; i++) windowSum += arrInput[i];
      let maxSum = windowSum;
      const initIdx = Array.from({ length: k }, (_, i) => i);
      steps.push(
        makeStep({
          action: 'INIT',
          array: arrInput,
          highlighted: initIdx,
          pointers: { 0: 'START', [k - 1]: 'END' },
          variables: { k, windowSum, maxSum },
          codeLine: 2,
          what: `Build initial window [0..${k - 1}] of size ${k}. Initial sum = ${windowSum}.`,
          why: 'Computing the first window once lets us slide in O(1) per step.',
          stateChange: `maxSum initialized to ${maxSum}.`,
          next: 'Slide window right by 1 element.',
          takeaway: 'Sliding Window avoids recomputing overlapping sums.',
        })
      );
      for (let i = k; i < arrInput.length; i++) {
        const outgoing = arrInput[i - k];
        const incoming = arrInput[i];
        windowSum = windowSum - outgoing + incoming;
        maxSum = Math.max(maxSum, windowSum);
        const start = i - k + 1;
        const indices = Array.from({ length: k }, (_, idx) => start + idx);
        steps.push(
          makeStep({
            action: 'SLIDE',
            array: arrInput,
            highlighted: indices,
            pointers: { [start]: 'START', [i]: 'END' },
            variables: { outgoing, incoming, windowSum, maxSum },
            codeLine: 5,
            what: `Slide window to [${start}..${i}]: subtract ${outgoing}, add ${incoming} => sum = ${windowSum}.`,
            why: 'Updating by +incoming - outgoing takes O(1) regardless of k.',
            stateChange: `maxSum = ${maxSum}.`,
            next: i + 1 < arrInput.length ? 'Slide window again.' : 'Return maxSum.',
            takeaway: 'Every element enters and leaves the window once: O(N) total.',
          })
        );
      }
      steps.push(
        makeStep({
          action: 'COMPLETE',
          array: arrInput,
          variables: { k, maxSum },
          codeLine: 8,
          what: `Maximum subarray sum of size ${k} is ${maxSum}.`,
          why: 'All contiguous windows of size k were evaluated.',
          stateChange: `Final maxSum = ${maxSum}.`,
          next: 'Algorithm complete.',
          takeaway: 'Sliding Window achieves O(N) time and O(1) space.',
        })
      );
      return steps;
    },
  },
};
