// Strings (5) + Linked Lists (5) visualizer scenarios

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

export const STRINGS_AND_LISTS_ALGORITHMS = {
  'string-traversal': {
    id: 'string-traversal',
    androidId: 'string_traversal',
    name: 'String Traversal & ASCII Inspection',
    category: 'Strings',
    vizType: 'STRING',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    defaultArray: 'A, L, G, O',
    inputType: 'string',
    defaultText: 'ALGO',
    hasTarget: false,
    supportsCustomInput: true,
    code: `for (i in s.indices) {\n    val code = s[i].code\n}`,
    templates: {
      Kotlin: { code: `for (i in s.indices) {\n    println("\${s[i]} -> ASCII \${s[i].code}")\n}`, lines: { INIT: 1, VISIT: 2, COMPLETE: 1 } },
      Python: { code: `for i, ch in enumerate(s):\n    print(ch, ord(ch))`, lines: { INIT: 1, VISIT: 2, COMPLETE: 1 } },
      Java: { code: `for (int i = 0; i < s.length(); i++) {\n    System.out.println(s.charAt(i) + " -> " + (int)s.charAt(i));\n}`, lines: { INIT: 1, VISIT: 2, COMPLETE: 1 } },
    },
    generateSteps(_arr, _target, rawText) {
      const str = (rawText && rawText.trim()) ? rawText.trim().slice(0, 10) : 'ALGO';
      const chars = str.split('');
      const steps = [
        makeStep({
          action: 'INIT',
          array: chars,
          pointers: { 0: 'i' },
          variables: { string: str, length: chars.length },
          codeLine: 1,
          what: `Initialize character scan on "${str}" (${chars.length} characters).`,
          why: 'Strings are indexed sequences of characters with O(1) index access.',
          stateChange: 'i = 0.',
          next: 'Inspect each character and its ASCII/Unicode code.',
          takeaway: 'String traversal takes O(N) time and O(1) space.',
        }),
      ];
      chars.forEach((ch, i) => {
        steps.push(
          makeStep({
            action: 'VISIT',
            array: chars,
            highlighted: [i],
            sorted: Array.from({ length: i }, (_, k) => k),
            pointers: { [i]: 'i' },
            variables: { i, char: ch, ascii: ch.charCodeAt(0) },
            codeLine: 2,
            what: `s[${i}] = '${ch}' (ASCII ${ch.charCodeAt(0)}).`,
            why: 'Each character maps to an integer code point.',
            stateChange: `Inspected '${ch}'.`,
            next: i + 1 < chars.length ? `Move to index ${i + 1}.` : 'Finish scan.',
            takeaway: 'Character inspection is O(1) per character.',
          })
        );
      });
      steps.push(
        makeStep({
          action: 'COMPLETE',
          array: chars,
          sorted: chars.map((_, i) => i),
          variables: { string: str, visited: chars.length },
          codeLine: 1,
          what: `Completed traversal of "${str}".`,
          why: 'All characters inspected.',
          stateChange: 'Done.',
          next: 'Algorithm complete.',
          takeaway: 'Linear string scan is O(N) time, O(1) space.',
        })
      );
      return steps;
    },
  },

  'string-reversal': {
    id: 'string-reversal',
    androidId: 'string_reversal',
    name: 'Two-Pointer In-Place Reversal',
    category: 'Strings',
    vizType: 'STRING',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    defaultArray: 'Q, U, E, S, T',
    inputType: 'string',
    defaultText: 'QUEST',
    hasTarget: false,
    supportsCustomInput: true,
    code: `var l = 0; var r = chars.lastIndex\nwhile (l < r) { swap(chars, l++, r--) }`,
    templates: {
      Kotlin: { code: `var l = 0; var r = chars.lastIndex\nwhile (l < r) {\n    val tmp = chars[l]; chars[l] = chars[r]; chars[r] = tmp\n    l++; r--\n}`, lines: { INIT: 1, SWAP: 3, COMPLETE: 2 } },
      Python: { code: `l, r = 0, len(chars) - 1\nwhile l < r:\n    chars[l], chars[r] = chars[r], chars[l]\n    l += 1; r -= 1`, lines: { INIT: 1, SWAP: 3, COMPLETE: 2 } },
      Java: { code: `int l = 0, r = chars.length - 1;\nwhile (l < r) {\n    char tmp = chars[l]; chars[l++] = chars[r]; chars[r--] = tmp;\n}`, lines: { INIT: 1, SWAP: 3, COMPLETE: 2 } },
    },
    generateSteps(_arr, _target, rawText) {
      const chars = ((rawText && rawText.trim()) ? rawText.trim().slice(0, 10) : 'QUEST').split('');
      let l = 0;
      let r = chars.length - 1;
      const steps = [
        makeStep({
          action: 'INIT',
          array: [...chars],
          pointers: { [l]: 'L', [r]: 'R' },
          variables: { l, r, word: chars.join('') },
          codeLine: 1,
          what: `Initialize two pointers L=0 ('${chars[l]}') and R=${r} ('${chars[r]}').`,
          why: 'Swapping outer characters inward reverses the string in O(1) extra space.',
          stateChange: `L=0, R=${r}.`,
          next: 'Swap chars[L] and chars[R].',
          takeaway: 'In-place reversal uses O(N/2) = O(N) time and O(1) space.',
        }),
      ];
      while (l < r) {
        [chars[l], chars[r]] = [chars[r], chars[l]];
        steps.push(
          makeStep({
            action: 'SWAP',
            array: [...chars],
            highlighted: [l, r],
            pointers: { [l]: 'L', [r]: 'R' },
            variables: { l, r, current: chars.join('') },
            codeLine: 3,
            what: `Swapped index ${l} and ${r} -> "${chars.join('')}".`,
            why: 'Symmetric ends are now in their reversed positions.',
            stateChange: `Word is now "${chars.join('')}".`,
            next: l + 1 < r - 1 ? 'Move pointers inward.' : 'Finish reversal.',
            takeaway: 'Each swap fixes two characters at once.',
          })
        );
        l++;
        r--;
      }
      steps.push(
        makeStep({
          action: 'COMPLETE',
          array: [...chars],
          sorted: chars.map((_, i) => i),
          variables: { reversed: chars.join('') },
          codeLine: 2,
          what: `Reversal complete: "${chars.join('')}".`,
          why: 'Pointers met in the middle.',
          stateChange: 'Fully reversed.',
          next: 'Algorithm complete.',
          takeaway: 'Two-pointer string reversal is O(N) time and O(1) auxiliary space.',
        })
      );
      return steps;
    },
  },

  'string-palindrome': {
    id: 'string-palindrome',
    androidId: 'string_palindrome',
    name: 'Symmetric Palindrome Checking',
    category: 'Strings',
    vizType: 'STRING',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    defaultArray: 'R, A, C, E, C, A, R',
    inputType: 'string',
    defaultText: 'RACECAR',
    hasTarget: false,
    supportsCustomInput: true,
    code: `while (l < r) {\n    if (s[l] != s[r]) return false\n    l++; r--\n}\nreturn true`,
    templates: {
      Kotlin: { code: `fun isPalindrome(s: String): Boolean {\n    var l = 0; var r = s.lastIndex\n    while (l < r) {\n        if (s[l] != s[r]) return false\n        l++; r--\n    }\n    return true\n}`, lines: { INIT: 2, COMPARE: 4, COMPLETE: 7 } },
      Python: { code: `def is_palindrome(s):\n    l, r = 0, len(s) - 1\n    while l < r:\n        if s[l] != s[r]: return False\n        l += 1; r -= 1\n    return True`, lines: { INIT: 2, COMPARE: 4, COMPLETE: 6 } },
      Java: { code: `boolean isPalindrome(String s) {\n    int l = 0, r = s.length() - 1;\n    while (l < r) {\n        if (s.charAt(l) != s.charAt(r)) return false;\n        l++; r--;\n    }\n    return true;\n}`, lines: { INIT: 2, COMPARE: 4, COMPLETE: 7 } },
    },
    generateSteps(_arr, _target, rawText) {
      const s = ((rawText && rawText.trim()) ? rawText.trim().slice(0, 12) : 'RACECAR').toUpperCase();
      const chars = s.split('');
      let l = 0;
      let r = chars.length - 1;
      const matched = [];
      const steps = [
        makeStep({
          action: 'INIT',
          array: chars,
          pointers: { [l]: 'L', [r]: 'R' },
          variables: { string: s, l, r },
          codeLine: 2,
          what: `Check if "${s}" is a palindrome using L=0 and R=${r}.`,
          why: 'A palindrome reads identical from both ends inward.',
          stateChange: `L=0, R=${r}.`,
          next: 'Compare s[L] and s[R].',
          takeaway: 'Avoids reversing and allocating a second string (O(1) space).',
        }),
      ];
      while (l < r) {
        const eq = chars[l] === chars[r];
        if (eq) matched.push(l, r);
        steps.push(
          makeStep({
            action: eq ? 'COMPARE' : 'MISMATCH',
            array: chars,
            highlighted: [l, r],
            sorted: eq ? [...matched] : [],
            pointers: { [l]: 'L', [r]: 'R' },
            variables: { l, r, 's[l]': chars[l], 's[r]': chars[r], match: eq },
            codeLine: 4,
            what: eq ? `'${chars[l]}' == '${chars[r]}' at (${l}, ${r}).` : `Mismatch: '${chars[l]}' != '${chars[r]}' -> NOT a palindrome!`,
            why: eq ? 'Symmetric characters match.' : 'A single mismatch proves it is not a palindrome.',
            stateChange: eq ? 'Continue inward.' : 'Return false.',
            next: eq ? 'Advance L and retreat R.' : 'Algorithm complete.',
            takeaway: eq ? 'O(N) worst-case checks.' : 'Early exit in O(1) on mismatch.',
          })
        );
        if (!eq) return steps;
        l++;
        r--;
      }
      steps.push(
        makeStep({
          action: 'COMPLETE',
          array: chars,
          sorted: chars.map((_, i) => i),
          variables: { string: s, isPalindrome: true },
          codeLine: 7,
          what: `"${s}" is a valid palindrome!`,
          why: 'All mirrored character pairs matched.',
          stateChange: 'Returned true.',
          next: 'Algorithm complete.',
          takeaway: 'Two-pointer palindrome check is O(N) time and O(1) space.',
        })
      );
      return steps;
    },
  },

  'string-anagram': {
    id: 'string-anagram',
    androidId: 'string_anagram',
    name: 'Anagram Character Frequency Matching',
    category: 'Strings',
    vizType: 'STRING',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1) alphabet',
    defaultArray: 'L, I, S, T, E, N',
    hasTarget: false,
    supportsCustomInput: false,
    code: `// Compare "LISTEN" vs "SILENT" via character frequency counts`,
    templates: {
      Kotlin: { code: `fun isAnagram(s: String, t: String): Boolean {\n    if (s.length != t.length) return false\n    val freq = IntArray(26)\n    for (i in s.indices) { freq[s[i]-'A']++; freq[t[i]-'A']-- }\n    return freq.all { it == 0 }\n}`, lines: { INIT: 2, COUNT: 4, COMPLETE: 5 } },
      Python: { code: `def is_anagram(s, t):\n    if len(s) != len(t): return False\n    freq = [0] * 26\n    for a, b in zip(s, t):\n        freq[ord(a)-65] += 1; freq[ord(b)-65] -= 1\n    return all(c == 0 for c in freq)`, lines: { INIT: 2, COUNT: 5, COMPLETE: 6 } },
      Java: { code: `boolean isAnagram(String s, String t) {\n    if (s.length() != t.length()) return false;\n    int[] freq = new int[26];\n    for (int i = 0; i < s.length(); i++) { freq[s.charAt(i)-'A']++; freq[t.charAt(i)-'A']--; }\n    for (int c : freq) if (c != 0) return false;\n    return true;\n}`, lines: { INIT: 2, COUNT: 4, COMPLETE: 6 } },
    },
    generateSteps() {
      const s = 'LISTEN';
      const t = 'SILENT';
      return [
        makeStep({
          action: 'INIT',
          array: s.split(''),
          variables: { s, t, lengthsEqual: true },
          codeLine: 2,
          what: `Check if "${s}" and "${t}" are anagrams (both length 6).`,
          why: 'Two strings are anagrams iff they have identical character frequencies.',
          stateChange: 'Lengths match (6 == 6).',
          next: 'Increment counts for LISTEN and decrement for SILENT.',
          takeaway: 'Frequency counting avoids O(N log N) sorting.',
        }),
        makeStep({
          action: 'COUNT',
          array: t.split(''),
          highlighted: [0, 1, 2, 3, 4, 5],
          variables: { 'E': 0, 'I': 0, 'L': 0, 'N': 0, 'S': 0, 'T': 0 },
          codeLine: 4,
          what: 'Count +1 for each char in "LISTEN" and -1 for each char in "SILENT".',
          why: 'Matching characters cancel out to 0 in the 26-letter frequency table.',
          stateChange: 'All 26 frequency buckets balanced to 0.',
          next: 'Verify all counts equal 0.',
          takeaway: 'Fixed alphabet size (26) gives O(1) space.',
        }),
        makeStep({
          action: 'COMPLETE',
          array: s.split(''),
          sorted: [0, 1, 2, 3, 4, 5],
          variables: { isAnagram: true },
          codeLine: 5,
          what: 'All frequencies are 0 -> "LISTEN" and "SILENT" are anagrams!',
          why: 'Exact same multiset of characters.',
          stateChange: 'Returned true.',
          next: 'Algorithm complete.',
          takeaway: 'Anagram check takes O(N) time and O(1) space.',
        }),
      ];
    },
  },

  'string-pattern-matching': {
    id: 'string-pattern-matching',
    androidId: 'string_pattern_matching',
    name: 'Sliding Window Pattern Matching',
    category: 'Strings',
    vizType: 'STRING',
    timeComplexity: 'O(N * M)',
    spaceComplexity: 'O(1)',
    defaultArray: 'A, B, A, B, C, A, B, C',
    hasTarget: false,
    supportsCustomInput: false,
    code: `// Find pattern "ABC" in text "ABABCABC"`,
    templates: {
      Kotlin: { code: `fun findPattern(text: String, pat: String): Int {\n    for (i in 0..text.length - pat.length) {\n        if (text.substring(i, i + pat.length) == pat) return i\n    }\n    return -1\n}`, lines: { INIT: 2, CHECK: 3, FOUND: 3 } },
      Python: { code: `def find_pattern(text, pat):\n    for i in range(len(text) - len(pat) + 1):\n        if text[i:i+len(pat)] == pat: return i\n    return -1`, lines: { INIT: 2, CHECK: 3, FOUND: 3 } },
      Java: { code: `int findPattern(String text, String pat) {\n    for (int i = 0; i <= text.length() - pat.length(); i++) {\n        if (text.regionMatches(i, pat, 0, pat.length())) return i;\n    }\n    return -1;\n}`, lines: { INIT: 2, CHECK: 3, FOUND: 3 } },
    },
    generateSteps() {
      const text = 'ABABCABC'.split('');
      const pat = 'ABC';
      const steps = [
        makeStep({
          action: 'INIT',
          array: text,
          pointers: { 0: 'i' },
          variables: { text: 'ABABCABC', pattern: pat },
          codeLine: 2,
          what: 'Slide pattern "ABC" (M=3) across text "ABABCABC" (N=8).',
          why: 'Naive pattern matching checks each alignment window [i..i+M-1].',
          stateChange: 'Start at i = 0.',
          next: 'Check window [0..2].',
          takeaway: 'Checks at most N - M + 1 alignments.',
        }),
      ];
      for (let i = 0; i <= text.length - 3; i++) {
        const sub = text.slice(i, i + 3).join('');
        const match = sub === pat;
        steps.push(
          makeStep({
            action: match ? 'FOUND' : 'CHECK',
            array: text,
            highlighted: [i, i + 1, i + 2],
            foundIndex: match ? i : null,
            pointers: { [i]: 'i', [i + 2]: 'END' },
            variables: { i, window: sub, pattern: pat, match },
            codeLine: 3,
            what: match ? `Window "${sub}" at index ${i} matches "${pat}"!` : `Window "${sub}" at index ${i} != "${pat}".`,
            why: match ? 'All M characters matched.' : 'Mismatch — slide window right by 1.',
            stateChange: match ? `Pattern found at index ${i}.` : 'Shift alignment.',
            next: match ? 'Algorithm complete.' : `Check index ${i + 1}.`,
            takeaway: 'O(N * M) worst-case time, O(1) space.',
          })
        );
        if (match) return steps;
      }
      return steps;
    },
  },

  'linked-list': {
    id: 'linked-list',
    androidId: 'll_singly',
    name: 'Singly Linked List Traversal',
    category: 'Linked Lists',
    vizType: 'LINKED_LIST',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    defaultArray: '10, 20, 30, 40',
    hasTarget: false,
    supportsCustomInput: true,
    code: `var curr = head\nwhile (curr != null) {\n    visit(curr.value)\n    curr = curr.next\n}`,
    templates: {
      Kotlin: { code: `var curr = head\nwhile (curr != null) {\n    print(curr.value)\n    curr = curr.next\n}`, lines: { INIT: 1, TRAVERSE: 3, COMPLETE: 2 } },
      Python: { code: `curr = head\nwhile curr is not None:\n    print(curr.val)\n    curr = curr.next`, lines: { INIT: 1, TRAVERSE: 3, COMPLETE: 2 } },
      Java: { code: `Node curr = head;\nwhile (curr != null) {\n    System.out.println(curr.val);\n    curr = curr.next;\n}`, lines: { INIT: 1, TRAVERSE: 3, COMPLETE: 2 } },
    },
    generateSteps(arrInput) {
      const arr = arrInput.length ? arrInput : [10, 20, 30, 40];
      const steps = [
        makeStep({
          action: 'INIT',
          array: arr,
          pointers: { 0: 'HEAD/CURR' },
          variables: { curr: arr[0], nodes: arr.length },
          codeLine: 1,
          what: `Start traversal at head node (${arr[0]}).`,
          why: 'Linked lists lack random index access, so traversal follows next pointers from head.',
          stateChange: `curr = Node(${arr[0]}).`,
          next: 'Visit current node and follow curr.next.',
          takeaway: 'Singly linked list traversal is O(N) time and O(1) space.',
        }),
      ];
      arr.forEach((val, i) => {
        steps.push(
          makeStep({
            action: 'TRAVERSE',
            array: arr,
            highlighted: [i],
            sorted: Array.from({ length: i }, (_, k) => k),
            pointers: { [i]: 'CURR' },
            variables: { nodeIndex: i, val, next: i + 1 < arr.length ? arr[i + 1] : 'null' },
            codeLine: 3,
            what: `Visit node ${val}; next pointer -> ${i + 1 < arr.length ? arr[i + 1] : 'null'}.`,
            why: 'Each node stores a data value and a reference to the next node.',
            stateChange: `Processed ${val}.`,
            next: i + 1 < arr.length ? `Follow next to ${arr[i + 1]}.` : 'Reached null tail.',
            takeaway: 'Pointer-chasing visits each node once.',
          })
        );
      });
      steps.push(
        makeStep({
          action: 'COMPLETE',
          array: arr,
          sorted: arr.map((_, i) => i),
          variables: { curr: 'null', visited: arr.length },
          codeLine: 2,
          what: 'curr reached null. Traversal complete!',
          why: 'The last node points to null, terminating the loop.',
          stateChange: 'Reached end of list.',
          next: 'Algorithm complete.',
          takeaway: 'Singly linked list traversal takes O(N) time.',
        })
      );
      return steps;
    },
  },

  'll-doubly': {
    id: 'll-doubly',
    androidId: 'll_doubly',
    name: 'Doubly Linked List Bidirectional Traversal',
    category: 'Linked Lists',
    vizType: 'LINKED_LIST',
    isDoubly: true,
    timeComplexity: 'O(N) traversal',
    spaceComplexity: 'O(1)',
    defaultArray: '10, 20, 30, 40',
    hasTarget: false,
    supportsCustomInput: false,
    code: `// Traverse forward via .next, then backward via .prev`,
    templates: {
      Kotlin: { code: `var curr = head\nwhile (curr?.next != null) curr = curr.next // forward\nwhile (curr != null) curr = curr.prev       // backward`, lines: { INIT: 1, FORWARD: 2, BACKWARD: 3 } },
      Python: { code: `curr = head\nwhile curr.next: curr = curr.next\nwhile curr: curr = curr.prev`, lines: { INIT: 1, FORWARD: 2, BACKWARD: 3 } },
      Java: { code: `Node curr = head;\nwhile (curr.next != null) curr = curr.next;\nwhile (curr != null) curr = curr.prev;`, lines: { INIT: 1, FORWARD: 2, BACKWARD: 3 } },
    },
    generateSteps() {
      const arr = [10, 20, 30, 40];
      return [
        makeStep({
          action: 'INIT',
          array: arr,
          isDoubly: true,
          pointers: { 0: 'HEAD' },
          variables: { direction: 'forward', curr: 10 },
          codeLine: 1,
          what: 'Doubly linked list nodes store both prev and next pointers.',
          why: 'Bidirectional links allow moving forward and backward.',
          stateChange: 'Start at head (10).',
          next: 'Walk forward to tail (40).',
          takeaway: 'Extra prev pointer enables O(1) deletion given a node reference.',
        }),
        makeStep({
          action: 'FORWARD',
          array: arr,
          isDoubly: true,
          highlighted: [0, 1, 2, 3],
          pointers: { 3: 'TAIL' },
          variables: { direction: 'forward', curr: 40 },
          codeLine: 2,
          what: 'Traversed forward via .next: 10 → 20 → 30 → 40 (tail).',
          why: 'Following next pointers reaches the tail node.',
          stateChange: 'curr is at tail (40).',
          next: 'Walk backward via .prev pointers.',
          takeaway: 'Forward scan takes O(N) time.',
        }),
        makeStep({
          action: 'BACKWARD',
          array: arr,
          isDoubly: true,
          sorted: [0, 1, 2, 3],
          pointers: { 0: 'HEAD' },
          variables: { direction: 'backward', curr: 'null' },
          codeLine: 3,
          what: 'Traversed backward via .prev: 40 → 30 → 20 → 10 → null.',
          why: 'prev pointers let us reverse-traverse without recursion or a stack.',
          stateChange: 'Bidirectional traversal complete.',
          next: 'Algorithm complete.',
          takeaway: 'Doubly linked lists support O(N) traversal in both directions.',
        }),
      ];
    },
  },

  'll-circular': {
    id: 'll-circular',
    androidId: 'll_circular',
    name: 'Circular Linked List Ring Traversal',
    category: 'Linked Lists',
    vizType: 'LINKED_LIST',
    isCircular: true,
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    defaultArray: '10, 20, 30, 40',
    hasTarget: false,
    supportsCustomInput: false,
    code: `var curr = head\ndo { visit(curr); curr = curr.next } while (curr != head)`,
    templates: {
      Kotlin: { code: `var curr = head ?: return\ndo {\n    print(curr.value)\n    curr = curr.next!!\n} while (curr != head)`, lines: { INIT: 1, STEP: 3, COMPLETE: 5 } },
      Python: { code: `curr = head\nwhile True:\n    print(curr.val)\n    curr = curr.next\n    if curr == head: break`, lines: { INIT: 1, STEP: 3, COMPLETE: 5 } },
      Java: { code: `Node curr = head;\ndo {\n    System.out.println(curr.val);\n    curr = curr.next;\n} while (curr != head);`, lines: { INIT: 1, STEP: 3, COMPLETE: 5 } },
    },
    generateSteps() {
      const arr = [10, 20, 30, 40];
      return [
        makeStep({
          action: 'INIT',
          array: arr,
          isCircular: true,
          pointers: { 0: 'HEAD' },
          variables: { curr: 10, tailNext: 10 },
          codeLine: 1,
          what: 'Circular list: tail node (40) points back to head (10) instead of null.',
          why: 'Circular rings support round-robin scheduling without resetting to head.',
          stateChange: 'Start do-while loop at head (10).',
          next: 'Visit nodes until curr == head again.',
          takeaway: 'Use do-while (stop when curr == head) to avoid infinite loops.',
        }),
        makeStep({
          action: 'STEP',
          array: arr,
          isCircular: true,
          highlighted: [0, 1, 2, 3],
          pointers: { 3: 'TAIL→HEAD' },
          variables: { visited: '10 → 20 → 30 → 40' },
          codeLine: 3,
          what: 'Visited 10 → 20 → 30 → 40. Tail.next wraps back to head (10).',
          why: 'Every node has a non-null successor.',
          stateChange: 'curr wrapped back to head.',
          next: 'Loop condition curr != head is false -> stop.',
          takeaway: 'Checking curr == head terminates after one full cycle.',
        }),
        makeStep({
          action: 'COMPLETE',
          array: arr,
          isCircular: true,
          sorted: [0, 1, 2, 3],
          pointers: { 0: 'HEAD' },
          variables: { cycleCompleted: true },
          codeLine: 5,
          what: 'Completed full ring traversal and stopped back at head.',
          why: 'curr == head condition ended the cycle.',
          stateChange: 'Traversal complete.',
          next: 'Algorithm complete.',
          takeaway: 'Circular linked list traversal is O(N) time, O(1) space.',
        }),
      ];
    },
  },

  'll-insertion-deletion': {
    id: 'll-insertion-deletion',
    androidId: 'll_insertion_deletion',
    name: 'Node Insertion & Deletion Pointer Rewiring',
    category: 'Linked Lists',
    vizType: 'LINKED_LIST',
    timeComplexity: 'O(1) pointer updates',
    spaceComplexity: 'O(1)',
    defaultArray: '10, 30, 40',
    hasTarget: false,
    supportsCustomInput: false,
    code: `newNode.next = prev.next\nprev.next = newNode`,
    templates: {
      Kotlin: { code: `// Insert 20 after 10\nnewNode.next = prev.next\nprev.next = newNode\n// Delete 30\nprev.next = target.next`, lines: { INIT: 1, INSERT: 3, DELETE: 5 } },
      Python: { code: `# Insert 20 after 10\nnew_node.next = prev.next\nprev.next = new_node\n# Delete 30\nprev.next = target.next`, lines: { INIT: 1, INSERT: 3, DELETE: 5 } },
      Java: { code: `// Insert 20 after 10\nnewNode.next = prev.next;\nprev.next = newNode;\n// Delete 30\nprev.next = target.next;`, lines: { INIT: 1, INSERT: 3, DELETE: 5 } },
    },
    generateSteps() {
      return [
        makeStep({
          action: 'INIT',
          array: [10, 30, 40],
          pointers: { 0: 'PREV' },
          variables: { list: '10 → 30 → 40' },
          codeLine: 1,
          what: 'Initial list: 10 → 30 → 40. Insert 20 after 10.',
          why: 'No shifting needed — just rewire two next pointers.',
          stateChange: 'prev = Node(10).',
          next: 'Link Node(20).next = 30, then 10.next = 20.',
          takeaway: 'Pointer rewiring is O(1) once prev is known.',
        }),
        makeStep({
          action: 'INSERT',
          array: [10, 20, 30, 40],
          highlighted: [1],
          pointers: { 0: 'PREV', 1: 'NEW' },
          variables: { inserted: 20, list: '10 → 20 → 30 → 40' },
          codeLine: 3,
          what: 'Inserted 20 after 10 -> list is now 10 → 20 → 30 → 40.',
          why: 'Setting newNode.next before prev.next avoids losing the rest of the list.',
          stateChange: '10 → 20 → 30 → 40.',
          next: 'Delete node 30 by bypassing it.',
          takeaway: 'Always wire newNode.next before updating prev.next.',
        }),
        makeStep({
          action: 'DELETE',
          array: [10, 20, 40],
          sorted: [0, 1, 2],
          pointers: { 1: '20→40' },
          variables: { deleted: 30, list: '10 → 20 → 40' },
          codeLine: 5,
          what: 'Deleted 30 by setting Node(20).next = Node(40) -> 10 → 20 → 40.',
          why: 'Bypassing a node removes it in O(1) without moving elements.',
          stateChange: 'Final list: 10 → 20 → 40.',
          next: 'Operation complete.',
          takeaway: 'Linked list insertion/deletion after a known node is O(1).',
        }),
      ];
    },
  },

  'll-reversal': {
    id: 'll-reversal',
    androidId: 'll_reversal',
    name: 'In-Place Iterative List Reversal',
    category: 'Linked Lists',
    vizType: 'LINKED_LIST',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    defaultArray: '10, 20, 30, 40',
    hasTarget: false,
    supportsCustomInput: false,
    code: `var prev: Node? = null; var curr = head\nwhile (curr != null) {\n    val nxt = curr.next; curr.next = prev; prev = curr; curr = nxt\n}`,
    templates: {
      Kotlin: { code: `var prev: Node? = null\nvar curr = head\nwhile (curr != null) {\n    val nxt = curr.next\n    curr.next = prev\n    prev = curr\n    curr = nxt\n}\nreturn prev`, lines: { INIT: 2, REVERSE: 5, COMPLETE: 9 } },
      Python: { code: `prev, curr = None, head\nwhile curr:\n    nxt = curr.next\n    curr.next = prev\n    prev = curr\n    curr = nxt\nreturn prev`, lines: { INIT: 1, REVERSE: 4, COMPLETE: 7 } },
      Java: { code: `Node prev = null, curr = head;\nwhile (curr != null) {\n    Node nxt = curr.next;\n    curr.next = prev;\n    prev = curr;\n    curr = nxt;\n}\nreturn prev;`, lines: { INIT: 1, REVERSE: 4, COMPLETE: 8 } },
    },
    generateSteps() {
      const orig = [10, 20, 30, 40];
      const steps = [
        makeStep({
          action: 'INIT',
          array: orig,
          pointers: { 0: 'CURR' },
          variables: { prev: 'null', curr: 10 },
          codeLine: 2,
          what: 'Initialize prev = null, curr = 10 on 10 → 20 → 30 → 40.',
          why: 'Three-pointer technique (prev, curr, next) reverses links in place.',
          stateChange: 'prev = null, curr = 10.',
          next: 'Flip curr.next to point to prev.',
          takeaway: 'O(1) auxiliary space reversal.',
        }),
      ];
      for (let i = 0; i < orig.length; i++) {
        const reversedPrefix = orig.slice(0, i + 1).reverse();
        const remaining = orig.slice(i + 1);
        steps.push(
          makeStep({
            action: 'REVERSE',
            array: [...reversedPrefix, ...remaining],
            highlighted: [0],
            sorted: Array.from({ length: i + 1 }, (_, k) => k),
            pointers: { 0: 'PREV', ...(remaining.length ? { [i + 1]: 'CURR' } : {}) },
            variables: { prev: orig[i], curr: remaining[0] ?? 'null' },
            codeLine: 5,
            what: `Flipped ${orig[i]}.next -> ${i === 0 ? 'null' : orig[i - 1]}. Reversed prefix: [${reversedPrefix.join(' → ')}].`,
            why: 'Saving nxt before overwriting curr.next preserves access to the remaining list.',
            stateChange: `prev = ${orig[i]}.`,
            next: remaining.length ? `Process ${remaining[0]}.` : 'Return prev as new head.',
            takeaway: 'Each node pointer is reversed exactly once -> O(N) time.',
          })
        );
      }
      steps.push(
        makeStep({
          action: 'COMPLETE',
          array: [...orig].reverse(),
          sorted: [0, 1, 2, 3],
          pointers: { 0: 'NEW HEAD' },
          variables: { newHead: 40 },
          codeLine: 9,
          what: 'Reversal complete: 40 → 30 → 20 → 10 → null.',
          why: 'prev now points to the original tail, which is the new head.',
          stateChange: 'List reversed in place.',
          next: 'Algorithm complete.',
          takeaway: 'Iterative reversal is O(N) time and O(1) space.',
        })
      );
      return steps;
    },
  },
};
