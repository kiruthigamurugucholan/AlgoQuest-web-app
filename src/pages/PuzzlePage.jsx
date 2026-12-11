import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  HelpCircle,
  Lock,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Pause,
  Play,
  Puzzle,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import {
  DSA_CATALOGUE_CATEGORIES,
  DSA_CATALOGUE_SUBTOPICS,
} from '../data/dsaCatalogue';
import {
  generateChallengeArray,
  PUZZLE_GENERATORS,
  PUZZLE_OPERATION_TYPES,
} from '../utils/puzzleEngine';

const LEARN_DEMO_ARRAY = [5, 10, 7, 9];
const LEARN_SPEEDS = [
  { label: '0.25x', ms: 4800 },
  { label: '0.5x', ms: 2600 },
  { label: '1x', ms: 1400 },
  { label: '1.5x', ms: 950 },
  { label: '2x', ms: 700 },
];

export default function PuzzlePage() {
  const [selectedAlgId, setSelectedAlgId] = useState('insertion-sort');
  const generator = PUZZLE_GENERATORS[selectedAlgId];
  const [stage, setStage] = useState(1); // 1: Learn, 2: Interactive Puzzles, 3: Final Challenge
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [expandedCat, setExpandedCat] = useState('sorting');

  const categoryGroups = useMemo(() => {
    const idMap = {
      'insertion-sort': 'sort_insertion',
      'bubble-sort': 'sort_bubble',
      'selection-sort': 'sort_selection',
      'merge-sort': 'sort_merge',
      'quick-sort': 'sort_quick',
      'heap-sort': 'sort_heap',
      'counting-sort': 'sort_counting',
    };
    const reverseMap = Object.fromEntries(Object.entries(idMap).map(([k, v]) => [v, k]));
    return DSA_CATALOGUE_CATEGORIES.map((cat) => {
      const items = DSA_CATALOGUE_SUBTOPICS
        .filter((s) => s.categoryId === cat.id)
        .map((s) => {
          const genId = reverseMap[s.subtopicId] || s.subtopicId;
          const gen = PUZZLE_GENERATORS[genId];
          return {
            id: genId,
            name: gen ? gen.name : s.title,
            available: Boolean(gen),
          };
        });
      return { ...cat, items };
    });
  }, []);

  // Stage 1: Learn state
  const learnInput = generator.inputType === 'string' ? (generator.defaultText || 'HELLO') : LEARN_DEMO_ARRAY;
  const learnSteps = useMemo(() => generator.generate(learnInput), [generator, learnInput]);
  const [learnIdx, setLearnIdx] = useState(0);
  const [learnPlaying, setLearnPlaying] = useState(false);
  const [learnSpeedIdx, setLearnSpeedIdx] = useState(2); // 1x default
  const [learnReplayKey, setLearnReplayKey] = useState(0);

  useEffect(() => {
    if (stage !== 1 || !learnPlaying) return;
    if (learnIdx >= learnSteps.length - 1) {
      setLearnPlaying(false);
      return;
    }
    const t = setTimeout(() => {
      setLearnIdx((i) => Math.min(learnSteps.length - 1, i + 1));
      // Pause automatically after advancing so the student can read the explanation
      setLearnPlaying(false);
    }, LEARN_SPEEDS[learnSpeedIdx].ms);
    return () => clearTimeout(t);
  }, [stage, learnPlaying, learnIdx, learnSteps.length, learnSpeedIdx]);

  // Stage 2: Interactive Puzzles state
  const [arrayInput, setArrayInput] = useState('5, 10, 7, 9');
  const [targetInput, setTargetInput] = useState('7');
  const validation = useMemo(() => generator.validateInput(arrayInput), [generator, arrayInput]);
  const parsedTarget = Number.isFinite(Number(targetInput)) ? Number(targetInput) : 7;
  const [ops, setOps] = useState(() => generator.generate([5, 10, 7, 9]));
  const [opIdx, setOpIdx] = useState(0);
  const [opUnlocked, setOpUnlocked] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [score, setScore] = useState(0);
  const [stage2Done, setStage2Done] = useState(false);
  const [dragFromIdx, setDragFromIdx] = useState(null);
  const [shiftSourceIdx, setShiftSourceIdx] = useState(null);
  const [keySelected, setKeySelected] = useState(false);

  // Stage 3: Final Challenge state
  const [challengeArr, setChallengeArr] = useState(() => generateChallengeArray());
  const [challengeOps, setChallengeOps] = useState(() => generator.generate(challengeArr));
  const [chIdx, setChIdx] = useState(0);
  const [chUnlocked, setChUnlocked] = useState(false);
  const [chFeedback, setChFeedback] = useState(null);
  const [chAttempts, setChAttempts] = useState(0);
  const [chScore, setChScore] = useState(0);
  const [chMistakes, setChMistakes] = useState([]);
  const [chDone, setChDone] = useState(false);

  const handleSelectAlgorithm = (algId) => {
    const nextGen = PUZZLE_GENERATORS[algId];
    setSelectedAlgId(algId);
    setLearnPlaying(false);
    setLearnIdx(0);
    const defaultInp = nextGen.inputType === 'string' ? (nextGen.defaultText || 'HELLO') : '5, 10, 7, 9';
    setArrayInput(defaultInp);
    const parsed = nextGen.validateInput(defaultInp);
    const baseArr = parsed.valid ? parsed.array : LEARN_DEMO_ARRAY;
    setOps(nextGen.generate(baseArr));
    setOpIdx(0);
    setOpUnlocked(false);
    setFeedback(null);
    setShowHint(false);
    setAttempts(0);
    setScore(0);
    setStage2Done(false);
    const nextCh = generateChallengeArray();
    setChallengeArr(nextCh);
    setChallengeOps(nextGen.generate(nextCh));
    setChIdx(0);
    setChUnlocked(false);
    setChFeedback(null);
    setChAttempts(0);
    setChScore(0);
    setChMistakes([]);
    setChDone(false);
  };

  const handleInputChange = (val) => {
    setArrayInput(val);
    setOps([]);
    setOpIdx(0);
    setOpUnlocked(false);
    setFeedback(null);
    setShowHint(false);
    setStage2Done(false);
  };

  const handleGeneratePuzzles = () => {
    if (!validation.valid) return;
    const generated = generator.generate(validation.array, parsedTarget);
    setOps(generated);
    setOpIdx(0);
    setOpUnlocked(false);
    setFeedback(null);
    setShowHint(false);
    setAttempts(0);
    setScore(0);
    setStage2Done(generated.length === 0);
  };

  const submitAnswer = (answer, isChallenge = false) => {
    const activeOps = isChallenge ? challengeOps : ops;
    const idx = isChallenge ? chIdx : opIdx;
    const unlocked = isChallenge ? chUnlocked : opUnlocked;
    const op = activeOps[idx];
    if (!op || unlocked) return;

    if (isChallenge) setChAttempts((a) => a + 1);
    else setAttempts((a) => a + 1);

    if (generator.validateAnswer(op, answer)) {
      if (isChallenge) {
        setChScore((s) => s + 100);
        setChUnlocked(true);
        setChFeedback({ type: 'correct', message: op.explanation });
      } else {
        setScore((s) => s + 100);
        setFeedback(null);
        setShowHint(false);
        if (idx + 1 >= ops.length) {
          setStage2Done(true);
        } else {
          setOpIdx(idx + 1);
        }
      }
    } else {
      const msg = 'Not quite — check the highlighted elements and try again.';
      if (isChallenge) {
        setChFeedback({ type: 'incorrect', message: msg });
        setChMistakes((m) => [...m, `${op.title}: ${op.explanation}`]);
      } else {
        setFeedback({ type: 'incorrect', message: msg });
      }
    }
  };

  const handleNextOp = (isChallenge = false) => {
    if (isChallenge) {
      if (!chUnlocked) return;
      if (chIdx + 1 >= challengeOps.length) setChDone(true);
      else {
        setChIdx((i) => i + 1);
        setChUnlocked(false);
        setChFeedback(null);
      }
    } else {
      if (!opUnlocked) return;
      if (opIdx + 1 >= ops.length) setStage2Done(true);
      else {
        setOpIdx((i) => i + 1);
        setOpUnlocked(false);
        setFeedback(null);
        setShowHint(false);
      }
    }
  };

  const startNewChallenge = () => {
    const nextArr = generateChallengeArray();
    setChallengeArr(nextArr);
    setChallengeOps(generator.generate(nextArr));
    setChIdx(0);
    setChUnlocked(false);
    setChFeedback(null);
    setChAttempts(0);
    setChScore(0);
    setChMistakes([]);
    setChDone(false);
  };

  const renderInteractiveBoard = (op, unlocked, onAnswer) => {
    const displayArr = unlocked && op.expectedArray ? op.expectedArray : op.array;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          {displayArr.map((val, idx) => {
            const isEmpty = val === null;
            const isKey = idx === op.keyIndex;
            const isCompare = idx === op.compareIndex;
            const isShiftTarget = !unlocked && op.type === PUZZLE_OPERATION_TYPES.SHIFT && idx === op.toIndex;
            const isShiftSource = !unlocked && op.type === PUZZLE_OPERATION_TYPES.SHIFT && idx === op.fromIndex;
            const isSorted = idx <= op.sortedEnd;

            let borderColor = 'var(--aq-border)';
            let bg = 'var(--aq-bg)';
            if (isShiftTarget) {
              borderColor = 'var(--aq-cyan)';
              bg = 'rgba(0, 210, 255, 0.14)';
            } else if (isEmpty) {
              borderColor = 'var(--aq-gold)';
              bg = 'rgba(255, 184, 77, 0.12)';
            } else if (isKey || (isShiftSource && shiftSourceIdx === idx)) {
              borderColor = 'var(--aq-purple-light)';
              bg = 'rgba(108, 92, 231, 0.28)';
            } else if (isCompare) {
              borderColor = 'var(--aq-cyan)';
              bg = 'rgba(0, 210, 255, 0.16)';
            } else if (isSorted) {
              borderColor = 'rgba(46, 204, 113, 0.45)';
            }

            return (
              <div
                key={idx}
                draggable={
                  !unlocked &&
                  ((op.type === PUZZLE_OPERATION_TYPES.SHIFT && idx === op.fromIndex) ||
                    (op.type === PUZZLE_OPERATION_TYPES.SWAP && idx === op.fromIndex) ||
                    (op.type === PUZZLE_OPERATION_TYPES.PLACE_MIN && idx === op.fromIndex) ||
                    (op.type === PUZZLE_OPERATION_TYPES.PLACE_PIVOT && idx === op.fromIndex))
                }
                onDragStart={() => setDragFromIdx(idx)}
                onDragEnd={() => setDragFromIdx(null)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (
                    (op.type === PUZZLE_OPERATION_TYPES.SHIFT ||
                      op.type === PUZZLE_OPERATION_TYPES.SWAP ||
                      op.type === PUZZLE_OPERATION_TYPES.PLACE_MIN ||
                      op.type === PUZZLE_OPERATION_TYPES.PLACE_PIVOT) &&
                    dragFromIdx !== null &&
                    dragFromIdx !== 'KEY'
                  ) {
                    const from = dragFromIdx;
                    setDragFromIdx(null);
                    setShiftSourceIdx(null);
                    onAnswer({ fromIndex: from, toIndex: idx });
                  } else if (op.type === PUZZLE_OPERATION_TYPES.INSERT && isEmpty && dragFromIdx === 'KEY') {
                    setDragFromIdx(null);
                    setKeySelected(false);
                    onAnswer({ targetIndex: idx });
                  }
                }}
                onClick={() => {
                  if (unlocked) return;
                  if (
                    op.type === PUZZLE_OPERATION_TYPES.SELECT_KEY ||
                    op.type === PUZZLE_OPERATION_TYPES.SELECT_MIN ||
                    op.type === PUZZLE_OPERATION_TYPES.DIVIDE ||
                    op.type === PUZZLE_OPERATION_TYPES.MERGE_PICK ||
                    op.type === PUZZLE_OPERATION_TYPES.SELECT_PIVOT
                  ) {
                    onAnswer({ selectedIndex: idx });
                  } else if (
                    op.type === PUZZLE_OPERATION_TYPES.SHIFT ||
                    op.type === PUZZLE_OPERATION_TYPES.SWAP ||
                    op.type === PUZZLE_OPERATION_TYPES.PLACE_MIN ||
                    op.type === PUZZLE_OPERATION_TYPES.PLACE_PIVOT
                  ) {
                    if (shiftSourceIdx === null && idx === op.fromIndex) {
                      setShiftSourceIdx(idx);
                    } else if (shiftSourceIdx !== null) {
                      const from = shiftSourceIdx;
                      setShiftSourceIdx(null);
                      onAnswer({ fromIndex: from, toIndex: idx });
                    }
                  } else if (op.type === PUZZLE_OPERATION_TYPES.INSERT && isEmpty) {
                    setKeySelected(false);
                    onAnswer({ targetIndex: idx });
                  }
                }}
                style={{
                  minWidth: 58,
                  height: 64,
                  borderRadius: 12,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: unlocked ? 'default' : isShiftSource ? 'grab' : 'pointer',
                  background: bg,
                  border: `2px ${isShiftTarget ? 'dashed' : 'solid'} ${borderColor}`,
                  transform: dragFromIdx === idx ? 'scale(1.08) translateY(-4px)' : 'scale(1)',
                  opacity: dragFromIdx === idx ? 0.75 : 1,
                  transition: 'transform 0.18s ease, opacity 0.18s ease, border-color 0.18s ease',
                }}
              >
                <span style={{ fontFamily: 'var(--aq-font-mono)', fontWeight: 700, fontSize: '1rem' }}>
                  {isEmpty ? 'EMPTY' : val}
                </span>
                <span style={{ fontSize: '0.68rem', color: isShiftTarget ? 'var(--aq-cyan)' : 'var(--aq-text-muted)' }}>
                  {isShiftTarget ? `→ [${idx}]` : `[${idx}]`}
                </span>
              </div>
            );
          })}
        </div>

        {/* Separate Key chip during SHIFT and INSERT */}
        {(op.type === PUZZLE_OPERATION_TYPES.SHIFT || op.type === PUZZLE_OPERATION_TYPES.INSERT) && !unlocked && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.84rem', color: 'var(--aq-text-muted)' }}>
              {op.type === PUZZLE_OPERATION_TYPES.SHIFT ? 'Held Key:' : 'Key to insert:'}
            </span>
            <div
              draggable={op.type === PUZZLE_OPERATION_TYPES.INSERT}
              onDragStart={() => setDragFromIdx('KEY')}
              onClick={() => {
                if (op.type === PUZZLE_OPERATION_TYPES.INSERT) {
                  setKeySelected((s) => !s);
                }
              }}
              style={{
                padding: '8px 16px',
                borderRadius: 10,
                background: keySelected ? 'var(--aq-cyan)' : 'var(--aq-purple)',
                color: keySelected ? '#0f1220' : '#fff',
                fontFamily: 'var(--aq-font-mono)',
                fontWeight: 700,
                cursor: op.type === PUZZLE_OPERATION_TYPES.INSERT ? 'grab' : 'default',
              }}
            >
              {op.keyValue}
            </div>
            {op.type === PUZZLE_OPERATION_TYPES.INSERT && (
              <span style={{ fontSize: '0.78rem', color: 'var(--aq-text-muted)' }}>
                (Drag key onto EMPTY slot, or click key then click EMPTY slot)
              </span>
            )}
          </div>
        )}

        {/* Compare buttons (Insertion Sort & Bubble Sort) */}
        {op.type === PUZZLE_OPERATION_TYPES.COMPARE && !unlocked && (
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="aq-btn-primary" onClick={() => onAnswer({ shiftRequired: true })}>
              Shift Required ({op.array[op.compareIndex]} &gt; {op.keyValue})
            </button>
            <button className="aq-btn-secondary" onClick={() => onAnswer({ shiftRequired: false })}>
              No Shift ({op.array[op.compareIndex]} &le; {op.keyValue})
            </button>
          </div>
        )}
        {op.type === PUZZLE_OPERATION_TYPES.COMPARE_ADJACENT && !unlocked && (
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="aq-btn-primary" onClick={() => onAnswer({ swapRequired: true })}>
              Swap Required ({op.array[op.compareIndex]} &gt; {op.array[op.compareIndex2]})
            </button>
            <button className="aq-btn-secondary" onClick={() => onAnswer({ swapRequired: false })}>
              No Swap ({op.array[op.compareIndex]} &le; {op.array[op.compareIndex2]})
            </button>
          </div>
        )}
        {op.type === PUZZLE_OPERATION_TYPES.COMPARE_PIVOT && !unlocked && (
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="aq-btn-primary" onClick={() => onAnswer({ swapRequired: true })}>
              Move Left ({op.array[op.compareIndex]} &le; {op.keyValue})
            </button>
            <button className="aq-btn-secondary" onClick={() => onAnswer({ swapRequired: false })}>
              Keep Right ({op.array[op.compareIndex]} &gt; {op.keyValue})
            </button>
          </div>
        )}
        {op.type === PUZZLE_OPERATION_TYPES.COMPARE_SEARCH && !unlocked && (
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="aq-btn-primary" onClick={() => onAnswer({ found: true })}>
              Match Found ({op.array[op.compareIndex]} == {op.keyValue})
            </button>
            <button className="aq-btn-secondary" onClick={() => onAnswer({ found: false })}>
              Not a Match ({op.array[op.compareIndex]} != {op.keyValue})
            </button>
          </div>
        )}
        {op.type === PUZZLE_OPERATION_TYPES.COMPARE_BINARY && !unlocked && (
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="aq-btn-secondary" onClick={() => onAnswer({ decision: 'LEFT' })}>
              Search Left
            </button>
            <button className="aq-btn-primary" onClick={() => onAnswer({ decision: 'FOUND' })}>
              Found ({op.array[op.compareIndex]} == {op.keyValue})
            </button>
            <button className="aq-btn-secondary" onClick={() => onAnswer({ decision: 'RIGHT' })}>
              Search Right
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="aq-page" style={{ display: 'flex', gap: 20, alignItems: 'flex-start', position: 'relative' }}>
      {/* Left Sidebar: 12 DSA Categories */}
      {!sidebarCollapsed && (
        <aside
          className="aq-card"
          style={{
            width: 265,
            minWidth: 240,
            maxHeight: 'calc(100vh - 110px)',
            overflowY: 'auto',
            padding: 12,
            display: mobileSidebarOpen ? 'flex' : undefined,
            flexDirection: 'column',
            gap: 6,
            position: mobileSidebarOpen ? 'fixed' : 'sticky',
            top: mobileSidebarOpen ? 70 : 16,
            left: mobileSidebarOpen ? 16 : undefined,
            zIndex: mobileSidebarOpen ? 50 : 1,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--aq-cyan)', textTransform: 'uppercase' }}>
              DSA Categories
            </span>
            <button
              className="aq-btn-secondary"
              style={{ padding: '4px 8px' }}
              onClick={() => {
                setSidebarCollapsed(true);
                setMobileSidebarOpen(false);
              }}
              title="Collapse sidebar"
            >
              <PanelLeftClose size={14} />
            </button>
          </div>
          {categoryGroups.map((cat) => {
            const isOpen = expandedCat === cat.id;
            const hasActive = cat.items.some((it) => it.id === selectedAlgId);
            return (
              <div key={cat.id} style={{ borderBottom: '1px solid var(--aq-border)', paddingBottom: 4 }}>
                <button
                  onClick={() => setExpandedCat(isOpen ? '' : cat.id)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: hasActive ? 'rgba(108, 92, 231, 0.14)' : 'transparent',
                    border: 'none',
                    color: hasActive ? 'var(--aq-purple-light)' : 'var(--aq-text-primary)',
                    padding: '7px 8px',
                    borderRadius: 8,
                    cursor: 'pointer',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    textAlign: 'left',
                  }}
                >
                  <span>{cat.name} ({cat.items.length})</span>
                  {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                {isOpen && cat.items.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3, padding: '4px 0 4px 10px' }}>
                    {cat.items.map((it) => (
                      <button
                        key={it.id}
                        disabled={!it.available}
                        onClick={() => {
                          if (!it.available) return;
                          handleSelectAlgorithm(it.id);
                          setMobileSidebarOpen(false);
                        }}
                        style={{
                          textAlign: 'left',
                          padding: '6px 10px',
                          borderRadius: 8,
                          border: 'none',
                          cursor: it.available ? 'pointer' : 'not-allowed',
                          opacity: it.available ? 1 : 0.45,
                          fontSize: '0.8rem',
                          background: selectedAlgId === it.id ? 'var(--aq-purple)' : 'transparent',
                          color: selectedAlgId === it.id ? '#fff' : 'var(--aq-text-secondary)',
                          fontWeight: selectedAlgId === it.id ? 600 : 400,
                        }}
                      >
                        {it.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </aside>
      )}

      {/* Main Content Area */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {sidebarCollapsed && (
              <button
                className="aq-btn-secondary"
                style={{ padding: '6px 10px' }}
                onClick={() => setSidebarCollapsed(false)}
                title="Expand sidebar"
              >
                <PanelLeftOpen size={16} />
              </button>
            )}
            <button
              className="aq-btn-secondary"
              style={{ padding: '6px 10px' }}
              onClick={() => {
                setSidebarCollapsed(false);
                setMobileSidebarOpen((o) => !o);
              }}
              title="Toggle categories"
            >
              <Menu size={16} />
            </button>
            <Puzzle size={22} color="var(--aq-purple-light)" />
            <div>
              <h1 style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0 }}>{generator.name} • Interactive Learning</h1>
              <p style={{ fontSize: '0.84rem', color: 'var(--aq-text-muted)', margin: 0 }}>
                {generator.description}
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button className={stage === 1 ? 'aq-btn-primary' : 'aq-btn-secondary'} onClick={() => setStage(1)}>
              <BookOpen size={15} /> 1. Learn
            </button>
            <button className={stage === 2 ? 'aq-btn-primary' : 'aq-btn-secondary'} onClick={() => setStage(2)}>
              <Puzzle size={15} /> 2. Puzzles
            </button>
            <button className={stage === 3 ? 'aq-btn-primary' : 'aq-btn-secondary'} onClick={() => setStage(3)}>
              <Trophy size={15} /> 3. Challenge
            </button>
          </div>
        </div>

        {/* STAGE 1: LEARN */}
        {stage === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="aq-card">
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>What is {generator.name}?</h2>
              <p style={{ marginTop: 8, color: 'var(--aq-text-secondary)', fontSize: '0.92rem', lineHeight: 1.55 }}>
                {selectedAlgId === 'bubble-sort'
                  ? 'Bubble Sort repeatedly compares adjacent elements and swaps them if they are in the wrong order. After each pass, the largest unsorted element bubbles to the end of the array.'
                  : selectedAlgId === 'selection-sort'
                    ? 'Selection Sort divides the array into a sorted prefix and an unsorted suffix. On each pass, it scans the unsorted portion to find the minimum element and places it at the beginning of the unsorted portion.'
                    : selectedAlgId === 'merge-sort'
                      ? 'Merge Sort uses divide-and-conquer: it recursively splits the array in half down to single elements, then merges sorted halves by repeatedly picking the smaller front element. Time: O(n log n), Space: O(n).'
                      : selectedAlgId === 'quick-sort'
                        ? 'Quick Sort picks a pivot (the last element), partitions the array so elements <= pivot move left and > pivot stay right, places the pivot in its final position, and recurses. Avg Time: O(n log n), Space: O(log n).'
                        : selectedAlgId === 'heap-sort'
                          ? 'Heap Sort builds a Max Heap (where every parent >= its children), repeatedly swaps the root maximum with the last unsorted element, reduces the heap size, and heapifies. Time: O(n log n), Auxiliary Space: O(1).'
                          : selectedAlgId === 'counting-sort'
                            ? 'Counting Sort is non-comparison-based: it finds min and max, uses a min-offset frequency array to count occurrences (handling duplicates & negatives), and reconstructs the sorted output. Time: O(n + k), Space: O(n + k).'
                            : selectedAlgId === 'search_linear'
                              ? 'Linear Search checks each element from index 0 to n - 1 until the target is found or the array ends. Best: O(1), Average/Worst: O(n).'
                              : selectedAlgId === 'search_binary'
                                ? 'Binary Search requires a sorted array. It compares the middle element with the target and halves the search range each step. Best: O(1), Average/Worst: O(log n).'
                                : selectedAlgId === 'search_jump'
                                  ? 'Jump Search requires a sorted array. It jumps ahead by √n blocks until it passes the target, then performs a linear scan inside that block. Time: O(√n), Space: O(1).'
                                  : selectedAlgId === 'search_interpolation'
                                    ? 'Interpolation Search requires a sorted array. It estimates the probe position using the values at low and high indices. Best/Avg (uniform): O(log log n), Worst: O(n).'
                                    : selectedAlgId === 'string_traversal'
                                      ? 'String Traversal visits each character sequentially from index 0 to n - 1. Time complexity: O(n), Auxiliary Space: O(1).'
                                      : selectedAlgId === 'string_reversal'
                                        ? 'String Reversal uses two pointers (left at 0, right at n - 1) and swaps characters inward until they meet or cross. Time complexity: O(n), Space: O(1) in-place or O(n) for a new string.'
                                        : selectedAlgId === 'string_palindrome'
                                          ? 'A palindrome reads the same forward and backward. Two pointers start at 0 and n - 1, comparing characters inward. Time: O(n), Auxiliary Space: O(1).'
                                          : selectedAlgId === 'string_anagram'
                                            ? 'Two strings are anagrams if they have identical character frequencies regardless of order. Count frequencies in both strings (case-sensitive) and compare. Time: O(n), Space: O(k).'
                                            : selectedAlgId === 'string_pattern_matching'
                                              ? 'Naive String Pattern Matching aligns a pattern of length m at each starting index 0..n-m in a text of length n, comparing characters left to right. Worst-case Time: O(n × m), Auxiliary Space: O(1).'
                                              : selectedAlgId === 'll_singly'
                                                ? 'A Singly Linked List stores nodes with data and a next pointer. Traversal starts at head and follows next until reaching NULL. Time: O(n), Auxiliary Space: O(1).'
                                                : selectedAlgId === 'll_doubly'
                                                  ? 'A Doubly Linked List stores nodes with data, prev, and next pointers, allowing forward traversal (head → tail) and backward traversal (tail → head). Time: O(n), Auxiliary Space: O(1).'
                                                  : selectedAlgId === 'll_circular'
                                                    ? 'A Circular Linked List connects the last node’s next pointer back to head, forming a ring. Traversal starts at head and stops upon returning to head. Time: O(n), Auxiliary Space: O(1).'
                                                    : selectedAlgId === 'll_insertion_deletion'
                                                      ? 'Linked List Insertion and Deletion rewire next pointers without shifting elements. Head operations take O(1); middle/tail operations take O(n) to locate the predecessor.'
                                                      : selectedAlgId === 'll_reversal'
                                                        ? 'Iterative Linked List Reversal uses three pointers (prev = NULL, current = head, next) to save next, reverse current.next = prev, and advance prev and current. Time: O(n), Auxiliary Space: O(1).'
                                                        : selectedAlgId === 'stack_operations'
                                                          ? 'A Stack is a LIFO (Last In, First Out) structure. PUSH adds to TOP, POP removes TOP, and PEEK reads TOP. All three take O(1) time.'
                                                          : selectedAlgId === 'stack_push_pop'
                                                            ? 'The TOP pointer tracks the index of the top element (-1 when empty). PUSH increments TOP; POP decrements TOP. Watch for Overflow and Underflow.'
                                                            : selectedAlgId === 'stack_infix_postfix'
                                                              ? 'Infix to Postfix uses an operator stack based on precedence (+,- < *,/ < ^) and parentheses to output a postfix expression in O(n) time.'
                                                              : selectedAlgId === 'stack_balanced_parentheses'
                                                                ? 'Balanced Parentheses pushes opening brackets (, {, [ onto a stack and pops matching closing brackets ), }, ]. Balanced if all match and stack ends empty. Time: O(n), Space: O(n).'
                                                                : selectedAlgId === 'stack_applications'
                                                                  ? 'Next Greater Element uses a monotonic decreasing stack: when a larger element arrives, it pops smaller waiting indices and sets their answer (default -1). Time: O(n), Space: O(n).'
                                                                  : selectedAlgId === 'queue_simple'
                                                                    ? 'A Simple Queue is FIFO (First In, First Out): ENQUEUE adds at REAR, DEQUEUE removes from FRONT, and PEEK reads FRONT in O(1) time.'
                                                                    : selectedAlgId === 'queue_circular'
                                                                      ? 'A Circular Queue connects the last slot back to index 0 using modulo arithmetic: (REAR + 1) % capacity and (FRONT + 1) % capacity, reusing freed slots. Empty: size == 0, Full: size == capacity.'
                                                                      : selectedAlgId === 'queue_priority'
                                                                        ? 'A Priority Queue removes elements by priority (smaller number = higher priority, FIFO tie-breaking for equal priorities). In an array-based implementation, extraction and peek take O(n) time.'
                                                                        : selectedAlgId === 'queue_deque'
                                                                          ? 'A Double-Ended Queue (Deque) supports INSERT_FRONT, INSERT_REAR, DELETE_FRONT, and DELETE_REAR using circular modulo indices: (REAR + 1) % capacity and (FRONT - 1 + capacity) % capacity.'
                                                                          : selectedAlgId === 'rec_intro'
                                                                            ? 'Recursion solves a problem by calling itself on smaller inputs until reaching a Base Case, pushing and popping stack frames on the call stack.'
                                                                            : selectedAlgId === 'rec_factorial'
                                                                              ? 'Factorial Recursion computes n! = n × (n - 1)! down to the base case 0! = 1, then unwinds the stack multiplying each frame.'
                                                                              : selectedAlgId === 'rec_fibonacci'
                                                                                ? 'Fibonacci Tree Recursion computes F(n) = F(n - 1) + F(n - 2) with base cases F(0) = 0 and F(1) = 1, forming a branching call tree.'
                                                                                : selectedAlgId === 'rec_binary_search'
                                                                                  ? 'Recursive Binary Search passes updated low and high bounds on the call stack, halving the sorted search range at each recursive frame.'
                                                                                  : selectedAlgId === 'rec_tower_of_hanoi'
                                                                                    ? 'Tower of Hanoi moves 3 disks from Peg A to Peg C using Peg B in 2^3 - 1 = 7 moves, never placing a larger disk on a smaller disk.'
                                                                                    : selectedAlgId === 'tree_binary'
                                                                                      ? 'A Binary Tree has a root, internal nodes, leaves, and at most two children per node (left = 2i+1, right = 2i+2). Height (in nodes) is the longest root-to-leaf path.'
                                                                                      : selectedAlgId === 'tree_bst'
                                                                                        ? 'A Binary Search Tree keeps smaller values in the left subtree and larger values in the right subtree, enabling O(h) search.'
                                                                                        : selectedAlgId === 'tree_traversal'
                                                                                          ? 'Level-Order BFS uses a queue to visit tree nodes level by level from left to right in O(n) time.'
                                                                                          : selectedAlgId === 'tree_inorder'
                                                                                            ? 'Inorder Traversal (LNR) visits Left subtree, Node, then Right subtree. On a BST, it produces sorted output.'
                                                                                            : selectedAlgId === 'tree_preorder'
                                                                                              ? 'Preorder Traversal (NLR) visits Node first, then Left subtree, then Right subtree (top-down).'
                                                                                              : selectedAlgId === 'tree_postorder'
                                                                                                ? 'Postorder Traversal (LRN) visits Left subtree, Right subtree, then Node (bottom-up).'
                                                                                                : selectedAlgId === 'tree_avl'
                                                                                                  ? 'An AVL Tree maintains |height(left) - height(right)| <= 1. A Left-Left imbalance (BF = +2) is fixed with a Right Rotation.'
                                                                                                  : selectedAlgId === 'graph_representation'
                                                                                                    ? 'An Adjacency List stores each vertex with a list of its neighbors. Undirected edges appear in both vertices’ lists. Space: O(V + E).'
                                                                                                    : selectedAlgId === 'graph_bfs'
                                                                                                      ? 'Graph BFS uses a queue and visited set to explore vertices level by level from a source. Time: O(V + E), Space: O(V).'
                                                                                                      : selectedAlgId === 'graph_dfs'
                                                                                                        ? 'Graph DFS explores as deep as possible along each branch before backtracking. Time: O(V + E), Space: O(V).'
                                                                                                        : selectedAlgId === 'graph_shortest_path'
                                                                                                          ? 'Unweighted Shortest Path uses BFS with parent pointers to reconstruct the minimum-edge path from source to destination.'
                                                                                                          : selectedAlgId === 'graph_dijkstra'
                                                                                                            ? "Dijkstra's Algorithm finds shortest paths in graphs with non-negative edge weights using greedy min-distance selection and edge relaxation."
                                                                                                            : selectedAlgId === 'graph_mst'
                                                                                                              ? "Kruskal's MST sorts edges by ascending weight and uses Union-Find (DSU) to add edges without forming cycles until V - 1 edges are chosen."
                                                                                                              : selectedAlgId === 'adv_greedy'
                                                                                                                ? 'Fractional Knapsack sorts items by descending value/weight ratio, taking whole items while capacity allows and a fraction of the next item.'
                                                                                                                : selectedAlgId === 'adv_dp'
                                                                                                                  ? 'Dynamic Programming stores overlapping subproblem results in a bottom-up table (e.g. Fibonacci & 0/1 Knapsack) to avoid redundant work.'
                                                                                                                  : selectedAlgId === 'adv_backtracking'
                                                                                                                    ? '4-Queens Backtracking places one queen per row on a 4×4 board, pruning column/diagonal conflicts and backtracking when stuck.'
                                                                                                                    : selectedAlgId === 'adv_divide_conquer'
                                                                                                                      ? 'Divide and Conquer splits an array recursively into halves, solves base cases, and merges sorted subarrays in O(n log n) time.'
                                                                                                                      : selectedAlgId === 'adv_hashing'
                                                                                                                        ? 'Hashing maps keys to bucket indices via key % tableSize and resolves collisions using linked-list chaining.'
                                                                                                                        : selectedAlgId === 'adv_heap_pq'
                                                                                                                          ? 'A Binary Heap is stored in a flat array where parent(i) = floor((i-1)/2), left(i) = 2i+1, and right(i) = 2i+2.'
                                                                                                                          : 'Insertion Sort builds a sorted portion one element at a time. On each pass, it picks the next unsorted element (the key), compares it leftward against sorted elements, shifts larger elements one slot right, and inserts the key into its proper place.'}
              </p>
            </div>

            {learnSteps[learnIdx] && (
              <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="aq-badge aq-badge-purple">{learnSteps[learnIdx].title}</span>
                  <span style={{ fontFamily: 'var(--aq-font-mono)', fontSize: '0.85rem', color: 'var(--aq-cyan)' }}>
                    Step {learnIdx + 1} of {learnSteps.length}
                  </span>
                </div>
                <div key={learnReplayKey}>
                  {renderInteractiveBoard(learnSteps[learnIdx], true, () => { })}
                </div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aq-text-secondary)', lineHeight: 1.55 }}>
                  {learnSteps[learnIdx].explanation}
                </p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                  <button className="aq-btn-secondary" disabled={learnIdx === 0} onClick={() => { setLearnPlaying(false); setLearnIdx((i) => Math.max(0, i - 1)); }}>
                    <ChevronLeft size={15} /> Previous Step
                  </button>
                  <button className="aq-btn-primary" disabled={learnIdx >= learnSteps.length - 1} onClick={() => setLearnPlaying((p) => !p)}>
                    {learnPlaying ? <><Pause size={15} /> Pause</> : <><Play size={15} /> Play</>}
                  </button>
                  <button className="aq-btn-secondary" disabled={learnIdx >= learnSteps.length - 1} onClick={() => { setLearnPlaying(false); setLearnIdx((i) => Math.min(learnSteps.length - 1, i + 1)); }}>
                    Next Step <ChevronRight size={15} />
                  </button>
                  <button className="aq-btn-secondary" onClick={() => { setLearnPlaying(false); setLearnReplayKey((k) => k + 1); }}>
                    <RotateCcw size={15} /> Replay Current Step
                  </button>
                  <button className="aq-btn-secondary" onClick={() => { setLearnPlaying(false); setLearnIdx(0); }}>
                    Reset
                  </button>
                  <div style={{ display: 'flex', gap: 4, alignItems: 'center', marginLeft: 'auto', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.78rem', color: 'var(--aq-text-muted)', marginRight: 4 }}>Speed:</span>
                    {LEARN_SPEEDS.map((sp, i) => (
                      <button
                        key={sp.label}
                        className={learnSpeedIdx === i ? 'aq-btn-primary' : 'aq-btn-secondary'}
                        style={{ padding: '4px 8px', fontSize: '0.76rem', fontFamily: 'var(--aq-font-mono)' }}
                        onClick={() => setLearnSpeedIdx(i)}
                      >
                        {sp.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STAGE 2: INTERACTIVE PUZZLES */}
        {stage === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="aq-card" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'flex-end' }}>
              <div style={{ flex: '1 1 260px' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--aq-text-muted)', marginBottom: 6 }}>
                  Custom Array (comma-separated integers)
                </label>
                <input
                  className="aq-input"
                  value={arrayInput}
                  style={!validation.valid ? { borderColor: '#ff5c8a' } : undefined}
                  onChange={(e) => handleInputChange(e.target.value)}
                />
                {!validation.valid && (
                  <div style={{ marginTop: 6, fontSize: '0.78rem', color: '#ff5c8a' }}>{validation.error}</div>
                )}
              </div>
              {generator.hasTarget && (
                <div style={{ flex: '0 1 110px' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--aq-text-muted)', marginBottom: 6 }}>
                    Target
                  </label>
                  <input
                    className="aq-input"
                    value={targetInput}
                    onChange={(e) => {
                      setTargetInput(e.target.value);
                      handleInputChange(arrayInput);
                    }}
                  />
                </div>
              )}
              <button className="aq-btn-primary" disabled={!validation.valid} onClick={handleGeneratePuzzles}>
                <Sparkles size={15} /> Generate Puzzles
              </button>
              <span className="aq-badge aq-badge-gold">Score: {score} • Attempts: {attempts}</span>
            </div>

            {ops.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {ops.map((op, idx) => {
                  const isCompletedBox = stage2Done || idx < opIdx;
                  const isActiveBox = !stage2Done && idx === opIdx;
                  const isLockedBox = !stage2Done && idx > opIdx;
                  const isIncorrectBox = isActiveBox && feedback?.type === 'incorrect';

                  const borderColor = isCompletedBox
                    ? 'var(--aq-green)'
                    : isIncorrectBox
                      ? '#ff5c8a'
                      : isActiveBox
                        ? 'var(--aq-purple-light)'
                        : 'var(--aq-border)';

                  return (
                    <div
                      key={op.id}
                      className="aq-card"
                      style={{
                        borderColor,
                        opacity: isLockedBox ? 0.55 : 1,
                        background: isCompletedBox ? 'rgba(46, 204, 113, 0.06)' : undefined,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 12,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          {isCompletedBox && <CheckCircle2 size={18} color="var(--aq-green)" />}
                          {isLockedBox && <Lock size={16} color="var(--aq-text-muted)" />}
                          <span className="aq-badge aq-badge-purple">Step {idx + 1} of {ops.length}</span>
                          <span className="aq-badge">{op.type}</span>
                        </div>
                        <span style={{ fontSize: '0.78rem', fontWeight: 600, color: isCompletedBox ? 'var(--aq-green)' : isActiveBox ? 'var(--aq-cyan)' : 'var(--aq-text-muted)' }}>
                          {isCompletedBox ? 'Completed' : isActiveBox ? 'Active' : 'Locked'}
                        </span>
                      </div>

                      <div>
                        <h2 style={{ fontSize: '1.05rem', fontWeight: 700, margin: 0 }}>{op.title}</h2>
                        <p style={{ marginTop: 4, color: 'var(--aq-text-secondary)', fontSize: '0.9rem' }}>{op.prompt}</p>
                      </div>

                      {isCompletedBox && (
                        <>
                          {renderInteractiveBoard(op, true, () => { })}
                          <div style={{ fontSize: '0.86rem', color: 'var(--aq-green)' }}>{op.explanation}</div>
                        </>
                      )}

                      {isActiveBox && (
                        <>
                          {renderInteractiveBoard(op, false, (ans) => submitAnswer(ans, false))}
                          {showHint && <div style={{ fontSize: '0.86rem', color: 'var(--aq-gold)' }}>Hint: {op.hint}</div>}
                          {isIncorrectBox && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', color: '#ff5c8a' }}>
                              <XCircle size={16} />
                              <span>{feedback.message}</span>
                            </div>
                          )}
                          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                            <button className="aq-btn-secondary" onClick={() => setShowHint((h) => !h)}>
                              <HelpCircle size={15} /> Hint
                            </button>
                            {isIncorrectBox && (
                              <button className="aq-btn-secondary" onClick={() => setFeedback(null)}>
                                <RotateCcw size={15} /> Retry
                              </button>
                            )}
                          </div>
                        </>
                      )}

                      {isLockedBox && (
                        <div style={{ fontSize: '0.84rem', color: 'var(--aq-text-muted)' }}>
                          Complete the previous step to unlock this operation.
                        </div>
                      )}
                    </div>
                  );
                })}

                {stage2Done && (
                  <div className="aq-card" style={{ borderColor: 'var(--aq-green)', background: 'rgba(46, 204, 113, 0.08)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--aq-green)', fontWeight: 700 }}>
                      <CheckCircle2 size={20} /> All Guided Puzzle Boxes Complete!
                    </div>
                    <p style={{ marginTop: 8, fontFamily: 'var(--aq-font-mono)' }}>
                      Final Sorted Array: [{(ops[ops.length - 1].expectedArray || ops[ops.length - 1].array).join(', ')}]
                    </p>
                    <button className="aq-btn-primary" style={{ marginTop: 10 }} onClick={() => setStage(3)}>
                      Proceed to Final Challenge <ArrowRight size={15} />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="aq-card" style={{ color: 'var(--aq-text-muted)' }}>
                {!validation.valid ? `Invalid Array Input: ${validation.error}` : 'Click Generate Puzzles to begin.'}
              </div>
            )}
          </div>
        )}

        {/* STAGE 3: FINAL CHALLENGE */}
        {stage === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="aq-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <div>
                <h2 style={{ fontSize: '1.08rem', fontWeight: 700, margin: 0 }}>Final Challenge</h2>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--aq-text-muted)' }}>
                  Array: [{challengeArr.join(', ')}] • Score: {chScore} • Attempts: {chAttempts}
                </p>
              </div>
              <button className="aq-btn-secondary" onClick={startNewChallenge}>
                <RotateCcw size={15} /> New Challenge
              </button>
            </div>

            {chDone ? (
              <div className="aq-card" style={{ borderColor: 'var(--aq-green)', background: 'rgba(46, 204, 113, 0.08)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--aq-green)', fontWeight: 700 }}>
                  <Trophy size={20} /> Challenge Complete!
                </div>
                <p style={{ marginTop: 8, fontFamily: 'var(--aq-font-mono)' }}>
                  Final Sorted Array: [{[...challengeArr].sort((a, b) => a - b).join(', ')}]
                </p>
                <p style={{ marginTop: 4, fontSize: '0.88rem', color: 'var(--aq-text-secondary)' }}>
                  Completed Operations: {challengeOps.length} • Attempts: {chAttempts} • Final Score: {chScore}
                </p>
                {chMistakes.length > 0 && (
                  <div style={{ marginTop: 10 }}>
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#ff5c8a' }}>Mistakes Review:</div>
                    <ul style={{ margin: '4px 0 0 18px', fontSize: '0.84rem', color: 'var(--aq-text-secondary)' }}>
                      {chMistakes.map((m, i) => <li key={i}>{m}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            ) : challengeOps[chIdx] && (
              <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="aq-badge aq-badge-purple">Operation {chIdx + 1} of {challengeOps.length}</span>
                  <span className="aq-badge">{challengeOps[chIdx].type}</span>
                </div>
                <div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: 0 }}>{challengeOps[chIdx].title}</h3>
                  <p style={{ marginTop: 4, color: 'var(--aq-text-secondary)', fontSize: '0.92rem' }}>{challengeOps[chIdx].prompt}</p>
                </div>
                {renderInteractiveBoard(challengeOps[chIdx], chUnlocked, (ans) => submitAnswer(ans, true))}
                {chFeedback && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', color: chFeedback.type === 'correct' ? 'var(--aq-green)' : '#ff5c8a' }}>
                    {chFeedback.type === 'correct' ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                    <span>{chFeedback.message}</span>
                  </div>
                )}
                {chUnlocked && (
                  <button className="aq-btn-primary" style={{ alignSelf: 'flex-start', background: 'var(--aq-green)', color: '#0f1220' }} onClick={() => handleNextOp(true)}>
                    Next Operation <ArrowRight size={15} />
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
