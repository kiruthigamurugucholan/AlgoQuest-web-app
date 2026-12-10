import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Bug,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Code2,
  Lightbulb,
  Loader2,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Search,
  Send,
  Shuffle,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { learningService } from '../services/learningService';
import { aiService } from '../services/aiService';
import { useAuth } from '../context/AuthContext';
import { getQuestById, markQuestVisualizeCompleted } from '../utils/dailyQuest';
import {
  getAlgorithmByIdOrSlug,
  parseNumberArray,
  validateNumberArrayInput,
  VISUALIZER_ALGORITHMS,
  VISUALIZER_CATEGORIES,
} from '../utils/visualizerEngine';
import { getTemplateFor } from '../utils/codeTemplates';
import MarkdownMessage from '../components/ai/MarkdownMessage';
import VisualizerStage from '../components/visualizer/VisualizerStage';

const QUICK_AI_ACTIONS = [
  { key: 'EXPLAIN_LINE', label: 'Explain This Line', icon: Search },
  { key: 'EXPLAIN_STEP', label: 'Explain This Step', icon: Lightbulb },
  { key: 'DEBUG_CODE', label: 'Debug My Code', icon: Bug },
  { key: 'GIVE_HINT', label: 'Give Me a Hint', icon: Sparkles },
  { key: 'EXPLAIN_COMPLEXITY', label: 'Time Complexity', icon: Clock },
];

const ALGORITHM_LIST = Object.values(VISUALIZER_ALGORITHMS);
const SPEEDS = [
  { label: '0.5x', ms: 1600 },
  { label: '1x', ms: 900 },
  { label: '1.5x', ms: 600 },
  { label: '2x', ms: 400 },
];

export default function VisualizerLab() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const questIdParam = searchParams.get('quest');
  const activeQuest = questIdParam ? getQuestById(questIdParam) : null;
  const initialAlg = getAlgorithmByIdOrSlug(
    searchParams.get('alg') || location.state?.algorithmId
  );

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedId, setSelectedId] = useState(initialAlg.id);
  const [algSearch, setAlgSearch] = useState('');
  const [algPanelOpen, setAlgPanelOpen] = useState(() => (typeof window !== 'undefined' ? window.innerWidth > 960 : true));
  const [expandedCats, setExpandedCats] = useState(() => ({ [initialAlg.category]: true }));
  const [backendAlgorithms, setBackendAlgorithms] = useState([]);
  const [arrayInput, setArrayInput] = useState(
    initialAlg.inputType === 'string'
      ? initialAlg.defaultText || 'ALGO'
      : initialAlg.defaultArray
  );
  const [targetInput, setTargetInput] = useState(initialAlg.defaultTarget || '');
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(1);
  const [showExplanation, setShowExplanation] = useState(true);
  const [showCode, setShowCode] = useState(true);
  const [language, setLanguage] = useState('Kotlin');
  const [editMode, setEditMode] = useState(false);
  const [editableCode, setEditableCode] = useState(
    getTemplateFor('binary-search', 'Kotlin', VISUALIZER_ALGORITHMS['binary-search'].code).code
  );
  const [traceActive, setTraceActive] = useState(false);

  // Inline Ask AI Panel state
  const [aiPanelOpen, setAiPanelOpen] = useState(false);
  const [selectedAiAction, setSelectedAiAction] = useState('EXPLAIN_STEP');
  const [aiMessages, setAiMessages] = useState([]);
  const [aiFollowUpInput, setAiFollowUpInput] = useState('');
  const [aiSending, setAiSending] = useState(false);
  const [aiError, setAiError] = useState('');
  const [lastFailedAiReq, setLastFailedAiReq] = useState(null);
  const aiBottomRef = useRef(null);

  useEffect(() => {
    learningService
      .getAlgorithms()
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.algorithms || [];
        setBackendAlgorithms(list);
      })
      .catch(() => {});
  }, []);

  const algorithm = VISUALIZER_ALGORITHMS[selectedId];

  const [isInitialized, setIsInitialized] = useState(true);

  const arrayValidation = useMemo(() => {
    if (algorithm.inputType === 'string' || algorithm.supportsCustomInput === false) {
      return { valid: true, array: [], error: '' };
    }
    return validateNumberArrayInput(arrayInput, {
      minElements: algorithm.minElements ?? 2,
      maxElements: algorithm.maxElements ?? 12,
    });
  }, [algorithm, arrayInput]);

  const steps = useMemo(() => {
    if (algorithm.inputType === 'string') {
      return algorithm.generateSteps([], NaN, arrayInput);
    }
    if (algorithm.supportsCustomInput !== false && (!isInitialized || !arrayValidation.valid)) {
      return [];
    }
    const validArr = arrayValidation.valid
      ? arrayValidation.array
      : parseNumberArray(algorithm.defaultArray);
    const targetNum = Number(targetInput);
    return algorithm.generateSteps(validArr, targetNum, arrayInput);
  }, [algorithm, arrayInput, targetInput, arrayValidation, isInitialized]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIdx >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => {
      setStepIdx((i) => Math.min(steps.length - 1, i + 1));
    }, SPEEDS[speedIdx].ms);
    return () => clearTimeout(timer);
  }, [isPlaying, stepIdx, steps.length, speedIdx]);

  const handleSelectAlgorithm = (algId) => {
    const next = VISUALIZER_ALGORITHMS[algId];
    setSelectedId(algId);
    setArrayInput(next.inputType === 'string' ? next.defaultText || 'ALGO' : next.defaultArray);
    setTargetInput(next.defaultTarget || '');
    setStepIdx(0);
    setIsPlaying(false);
    setEditableCode(getTemplateFor(algId, language, next.code).code);
    setEditMode(false);
    setAiMessages([]);
    setAiError('');
    setLastFailedAiReq(null);
  };

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    setEditableCode(getTemplateFor(selectedId, lang, algorithm.code).code);
    setEditMode(false);
  };

  const handleRandomize = () => {
    const len = 6;
    const nums = Array.from({ length: len }, () => Math.floor(Math.random() * 45) + 3);
    const finalArr = selectedId === 'binary-search' || selectedId === 'two-pointers' || selectedId === 'bst-search'
      ? [...nums].sort((a, b) => a - b)
      : nums;
    setArrayInput(finalArr.join(', '));
    if (algorithm.hasTarget) {
      if (selectedId === 'two-pointers') {
        const i = 1;
        const j = finalArr.length - 2;
        setTargetInput(String(finalArr[i] + finalArr[j]));
      } else {
        setTargetInput(String(finalArr[Math.floor(Math.random() * finalArr.length)]));
      }
    }
    setStepIdx(0);
    setIsPlaying(false);
  };

  const handleInitialize = () => {
    if (algorithm.inputType !== 'string' && algorithm.supportsCustomInput !== false && !arrayValidation.valid) {
      return;
    }
    setIsInitialized(true);
    setStepIdx(0);
    setIsPlaying(false);
  };

  const hasSteps = steps.length > 0;
  const safeStepIdx = hasSteps ? Math.min(Math.max(stepIdx, 0), steps.length - 1) : 0;
  const currentStep = hasSteps ? steps[safeStepIdx] : null;
  const isFinalStep = hasSteps && safeStepIdx === steps.length - 1;
  const [questVizDone, setQuestVizDone] = useState(false);

  useEffect(() => {
    if (activeQuest && isFinalStep && selectedId === activeQuest.visualizerId) {
      markQuestVisualizeCompleted(user?.id || user?.email || 'guest', activeQuest.questId);
      setQuestVizDone(true);
    }
  }, [activeQuest, isFinalStep, selectedId, user]);
  const templateObj = getTemplateFor(selectedId, language, algorithm.code);
  const rawLine = currentStep ? (templateObj.lines[currentStep.action] ?? currentStep.codeLine) : null;
  const activeCodeLines = rawLine != null ? (Array.isArray(rawLine) ? rawLine : [rawLine]) : [];
  const activeCodeLabel = activeCodeLines.length > 0 ? activeCodeLines.join(', ') : '—';
  const activeCodeExplanation = currentStep
    ? (templateObj.explanations?.[currentStep.action] ?? currentStep.codeExplanation)
    : (!arrayValidation.valid
        ? arrayValidation.error
        : 'Click Initialize to generate visualization steps.');
  const displayedCode = editMode ? editableCode : templateObj.code;
  const codeLines = displayedCode.split('\n');
  const activeLineText = activeCodeLines
    .map((n) => codeLines[Number(n) - 1])
    .filter((line) => typeof line === 'string')
    .join('\n') || undefined;

  useEffect(() => {
    if (aiPanelOpen) {
      aiBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiPanelOpen, aiMessages, aiSending]);

  const buildVisualizerContext = (actionType) => {
    const parsedTarget =
      algorithm.hasTarget && targetInput.trim() !== ''
        ? (Number.isFinite(Number(targetInput)) ? Number(targetInput) : targetInput)
        : undefined;

    return {
      algorithm: algorithm.name,
      id: algorithm.id,
      slug: algorithm.androidId || algorithm.id,
      category: algorithm.category,
      input: arrayInput,
      array: currentStep?.array ?? [],
      target: parsedTarget,
      currentStep: hasSteps ? safeStepIdx + 1 : 0,
      totalSteps: steps.length,
      step: `${hasSteps ? safeStepIdx + 1 : 0} of ${steps.length}`,
      operation: currentStep?.action ?? 'IDLE',
      variables: currentStep?.variables ?? {},
      pointers: currentStep?.pointers ?? {},
      highlighted: currentStep?.highlighted ?? [],
      eliminated: currentStep?.eliminated ?? [],
      sorted: currentStep?.sorted ?? [],
      foundIndex: currentStep?.foundIndex ?? -1,
      stateChange: currentStep?.stateChange ?? '',
      what: currentStep?.what ?? '',
      why: currentStep?.why ?? '',
      next: currentStep?.next ?? '',
      takeaway: currentStep?.takeaway ?? '',
      codeExplanation: activeCodeExplanation,
      language,
      codeLine: activeCodeLabel,
      activeLineText,
      code: displayedCode,
      timeComplexity: algorithm.timeComplexity,
      spaceComplexity: algorithm.spaceComplexity,
      ...(actionType ? { action_type: actionType } : {}),
    };
  };

  const getPromptForAction = (actionType) => {
    switch (actionType) {
      case 'EXPLAIN_LINE':
        return `Explain the active ${language} code line(s) (Line ${activeCodeLabel}${activeLineText ? `: \`${activeLineText.trim()}\`` : ''}) in ${algorithm.name} at Step ${stepIdx + 1} of ${steps.length}.`;
      case 'DEBUG_CODE':
        return `Examine my displayed ${language} code and the current ${algorithm.name} visualization state (Step ${stepIdx + 1} of ${steps.length}) for any potential bugs, edge cases, or off-by-one issues. Do not claim to have executed the code.`;
      case 'GIVE_HINT':
        return `Give me a helpful hint about what happens next from Step ${stepIdx + 1} of ${steps.length} (${currentStep.action}) in ${algorithm.name} without immediately revealing the entire remaining solution.`;
      case 'EXPLAIN_COMPLEXITY':
        return `Explain the time complexity (${algorithm.timeComplexity}) and space complexity (${algorithm.spaceComplexity}) of ${algorithm.name}, including how the current operation (${currentStep.action}) contributes to it.`;
      case 'EXPLAIN_STEP':
      default:
        return `Explain what happens and why at Step ${stepIdx + 1} of ${steps.length} (${currentStep.action}) in ${algorithm.name} using the current array, target, variables, and pointers.`;
    }
  };

  const sendVisualizerAiRequest = async ({ promptText, displayLabel, actionType, isRetry = false }) => {
    const trimmed = (promptText || '').trim();
    if (!trimmed || aiSending) return;

    setAiError('');
    setLastFailedAiReq(null);
    if (actionType) {
      setSelectedAiAction(actionType);
    }

    const historyPayload = aiMessages
      .filter((m) => m.isComplete !== false && m.content && m.content.trim().length > 0)
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content }));

    const assistantId = Date.now() + 1;
    if (isRetry) {
      setAiMessages((prev) => [...prev, { id: assistantId, role: 'assistant', content: '', isComplete: false }]);
    } else {
      const userMsg = { id: Date.now(), role: 'user', content: displayLabel || trimmed, isComplete: true };
      setAiMessages((prev) => [...prev, userMsg, { id: assistantId, role: 'assistant', content: '', isComplete: false }]);
    }
    setAiSending(true);

    const contextPayload = { visualizer_context: buildVisualizerContext(actionType || selectedAiAction) };

    try {
      let finalReply = '';
      try {
        finalReply = await aiService.chatStream(
          trimmed,
          historyPayload,
          contextPayload,
          (partial) => {
            setAiMessages((prev) =>
              prev.map((m) => (m.id === assistantId ? { ...m, content: partial } : m))
            );
          }
        );
      } catch {
        const res = await aiService.chatFlask(trimmed, historyPayload, contextPayload);
        finalReply = res?.answer || res?.reply || res?.response || res?.message || '';
        setAiMessages((prev) =>
          prev.map((m) => (m.id === assistantId ? { ...m, content: finalReply } : m))
        );
      }

      if (!finalReply) {
        throw new Error('Empty response from AI server.');
      }

      setAiMessages((prev) =>
        prev.map((m) => (m.id === assistantId ? { ...m, isComplete: true } : m))
      );

      aiService.saveToPhpHistory(trimmed, contextPayload).catch(() => {});
    } catch (err) {
      setAiMessages((prev) => prev.filter((m) => m.id !== assistantId));
      setLastFailedAiReq({ promptText: trimmed, displayLabel, actionType });
      setAiError(err.message || 'AI Ally could not respond. Ensure Flask (port 5001) and Ollama are running.');
    } finally {
      setAiSending(false);
    }
  };

  const handleQuickAction = (actionKey) => {
    const actionMeta = QUICK_AI_ACTIONS.find((a) => a.key === actionKey);
    sendVisualizerAiRequest({
      promptText: getPromptForAction(actionKey),
      displayLabel: actionMeta ? actionMeta.label : actionKey,
      actionType: actionKey,
    });
  };

  const handleOpenAskAi = () => {
    setIsPlaying(false);
    setAiPanelOpen(true);
    if (aiMessages.length === 0 && !aiSending) {
      handleQuickAction('EXPLAIN_STEP');
    }
  };

  const handleFollowUpSubmit = (e) => {
    e.preventDefault();
    const q = aiFollowUpInput.trim();
    if (!q || aiSending) return;
    setAiFollowUpInput('');
    sendVisualizerAiRequest({
      promptText: q,
      displayLabel: q,
      actionType: selectedAiAction,
    });
  };

  return (
    <div className="aq-page" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12 }}>
        <div>
          <span className="aq-badge aq-badge-cyan" style={{ marginBottom: 8 }}>Interactive DSA Tutor</span>
          <h1 className="aq-title">Visualizer Lab</h1>
          <p className="aq-subtitle" style={{ marginTop: 4 }}>
            {ALGORITHM_LIST.length} interactive algorithms with synchronized step-by-step explanations.
            {backendAlgorithms.length > 0 && ` (${backendAlgorithms.length} registered on server)`}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span className="aq-badge aq-badge-purple">{algorithm.category}</span>
          <button
            type="button"
            className="aq-btn-secondary aq-btn-sm"
            onClick={() => setAlgPanelOpen((o) => !o)}
          >
            <Search size={14} /> {algPanelOpen ? 'Hide Algorithms' : `Algorithms (${ALGORITHM_LIST.length})`}
          </button>
        </div>
      </div>

      {activeQuest && (
        <div
          className="aq-card"
          style={{
            borderColor: questVizDone ? 'rgba(50, 201, 151, 0.45)' : 'rgba(40, 199, 217, 0.4)',
            background: questVizDone
              ? 'linear-gradient(135deg, rgba(50, 201, 151, 0.12), var(--aq-surface))'
              : 'linear-gradient(135deg, rgba(40, 199, 217, 0.1), var(--aq-surface))',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
            padding: '14px 18px',
          }}
        >
          <span style={{ fontSize: '0.9rem', color: questVizDone ? 'var(--aq-green)' : 'var(--aq-cyan)', fontWeight: 600 }}>
            {questVizDone
              ? `Daily Quest Step 3 Complete (${activeQuest.algorithmName})!`
              : `Daily Quest Mode: Step through ${activeQuest.algorithmName} to the final step (${stepIdx + 1}/${steps.length}).`}
          </span>
          <button className="aq-btn-primary aq-btn-sm" onClick={() => navigate('/daily-quest')}>
            {questVizDone ? 'Finish Daily Quest' : 'Back to Daily Quest'}
          </button>
        </div>
      )}

      {/* Visualizer Secondary Algorithm Panel + Workspace */}
      <div className="aq-viz-shell" style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
        {algPanelOpen && (
          <aside
            className="aq-card aq-viz-panel"
            aria-label="Algorithm navigation panel"
            style={{
              width: 276,
              flexShrink: 0,
              padding: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              maxHeight: 'calc(100vh - 150px)',
              position: 'sticky',
              top: 20,
              overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '0.88rem', color: 'var(--aq-cyan)', letterSpacing: '0.02em' }}>
                Algorithms ({ALGORITHM_LIST.length})
              </strong>
              <button
                type="button"
                className="aq-btn-ghost"
                aria-label="Close algorithm panel"
                onClick={() => setAlgPanelOpen(false)}
                style={{ padding: 4 }}
              >
                <X size={15} />
              </button>
            </div>

            <div style={{ position: 'relative' }}>
              <input
                className="aq-input"
                placeholder="Search algorithms..."
                value={algSearch}
                onChange={(e) => setAlgSearch(e.target.value)}
                style={{ padding: '8px 10px 8px 30px', fontSize: '0.82rem' }}
              />
              <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--aq-text-muted)' }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {VISUALIZER_CATEGORIES.map((cat) => {
                const q = algSearch.trim().toLowerCase();
                const catAlgs = ALGORITHM_LIST.filter((a) => a.category === cat);
                const matching = q
                  ? catAlgs.filter((a) => a.name.toLowerCase().includes(q) || a.category.toLowerCase().includes(q))
                  : catAlgs;
                if (q && matching.length === 0) return null;
                const isExpanded = q ? true : Boolean(expandedCats[cat]);

                return (
                  <div
                    key={cat}
                    style={{
                      border: '1px solid var(--aq-border)',
                      borderRadius: 'var(--aq-radius-sm)',
                      background: 'var(--aq-bg-elevated)',
                      overflow: 'hidden',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedCats((prev) => ({ ...prev, [cat]: !prev[cat] }))}
                      style={{
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '8px 10px',
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--aq-text-primary)',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        textAlign: 'left',
                      }}
                    >
                      <span>{cat}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--aq-text-muted)', fontSize: '0.74rem' }}>
                        <span>({matching.length})</span>
                        {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                      </span>
                    </button>

                    {isExpanded && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 3, padding: '0 6px 6px' }}>
                        {matching.map((alg) => {
                          const isSel = selectedId === alg.id;
                          return (
                            <button
                              key={alg.id}
                              type="button"
                              onClick={() => {
                                handleSelectAlgorithm(alg.id);
                                setSelectedCategory(alg.category);
                                if (window.innerWidth <= 960) setAlgPanelOpen(false);
                              }}
                              style={{
                                width: '100%',
                                textAlign: 'left',
                                padding: '7px 9px',
                                borderRadius: 7,
                                border: 'none',
                                fontSize: '0.78rem',
                                fontWeight: isSel ? 700 : 500,
                                color: isSel ? '#fff' : 'var(--aq-text-secondary)',
                                background: isSel
                                  ? 'linear-gradient(135deg, var(--aq-purple), #6042E5)'
                                  : 'transparent',
                                cursor: 'pointer',
                              }}
                            >
                              {alg.name}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>
        )}

        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 18 }}>

      {/* Input Controls */}
      <div className="aq-card" style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'flex-end' }}>
        <div style={{ flex: '2 1 240px' }}>
          <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--aq-text-muted)', marginBottom: 6 }}>
            {algorithm.inputType === 'string'
              ? 'Input Text'
              : algorithm.supportsCustomInput === false
              ? 'Preset Demonstration Input'
              : 'Input Array (comma-separated)'}
          </label>
          <input
            className="aq-input"
            value={arrayInput}
            disabled={algorithm.supportsCustomInput === false}
            style={!arrayValidation.valid ? { borderColor: '#ff5c8a' } : undefined}
            onChange={(e) => {
              setArrayInput(e.target.value);
              setStepIdx(0);
              setIsPlaying(false);
              setIsInitialized(false);
            }}
          />
          {!arrayValidation.valid && (
            <div style={{ marginTop: 6, fontSize: '0.78rem', color: '#ff5c8a' }}>
              {arrayValidation.error}
            </div>
          )}
        </div>
        {algorithm.hasTarget && (
          <div style={{ flex: '1 1 120px' }}>
            <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--aq-text-muted)', marginBottom: 6 }}>
              {algorithm.targetLabel || 'Target / Parameter'}
            </label>
            <input
              className="aq-input"
              value={targetInput}
              onChange={(e) => {
                setTargetInput(e.target.value);
                setStepIdx(0);
                setIsPlaying(false);
              }}
            />
          </div>
        )}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            className="aq-btn-secondary"
            onClick={handleInitialize}
            disabled={!arrayValidation.valid}
          >
            <Sparkles size={15} /> Initialize
          </button>
          <button className="aq-btn-secondary" onClick={handleRandomize}>
            <Shuffle size={15} /> Randomize
          </button>
          <button
            className="aq-btn-secondary"
            onClick={handleOpenAskAi}
            style={{ borderColor: 'rgba(108, 92, 231, 0.5)', color: 'var(--aq-purple-light)' }}
          >
            <Bot size={15} /> Ask AI Ally
          </button>
        </div>
      </div>

      {/* Main 2-Column Layout: Visualization Left, Explanation Right */}
      <div className="aq-grid-2" style={{ alignItems: 'start' }}>
        {/* Left: Visualization + Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <span className="aq-badge aq-badge-purple">
                {currentStep ? currentStep.action : (!arrayValidation.valid ? 'Invalid Input' : 'Not Initialized')}
              </span>
              <span style={{ fontFamily: 'var(--aq-font-mono)', fontSize: '0.85rem', color: 'var(--aq-cyan)' }}>
                Step {hasSteps ? safeStepIdx + 1 : 0} of {steps.length}
              </span>
            </div>

            <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
              {steps.length === 0 ? (
                <div style={{ padding: '28px 16px', textAlign: 'center', color: !arrayValidation.valid ? '#ff5c8a' : 'var(--aq-text-muted)', fontSize: '0.9rem' }}>
                  {!arrayValidation.valid
                    ? `Invalid Array Input: ${arrayValidation.error}`
                    : 'Click Initialize to generate a fresh visualization.'}
                </div>
              ) : (
                <VisualizerStage algorithm={algorithm} step={currentStep} />
              )}
            </div>

            {/* Playback & Speed Controls */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
              <button className="aq-btn-secondary" disabled={steps.length === 0 || stepIdx === 0} onClick={() => { setIsPlaying(false); setStepIdx((i) => Math.max(0, i - 1)); }}>
                <ChevronLeft size={16} /> Prev
              </button>
              <button className="aq-btn-primary" disabled={steps.length === 0} onClick={() => setIsPlaying((p) => !p)}>
                {isPlaying ? <><Pause size={16} /> Pause</> : <><Play size={16} /> Play</>}
              </button>
              <button className="aq-btn-secondary" disabled={steps.length === 0 || stepIdx >= steps.length - 1} onClick={() => { setIsPlaying(false); setStepIdx((i) => Math.min(steps.length - 1, i + 1)); }}>
                Next <ChevronRight size={16} />
              </button>
              <button className="aq-btn-secondary" disabled={steps.length === 0} onClick={() => { setIsPlaying(false); setStepIdx(0); }}>
                <RotateCcw size={16} /> Reset
              </button>
              <button
                className="aq-btn-secondary"
                onClick={() => setSpeedIdx((s) => (s + 1) % SPEEDS.length)}
                style={{ fontFamily: 'var(--aq-font-mono)', color: 'var(--aq-cyan)' }}
              >
                {SPEEDS[speedIdx].label}
              </button>
            </div>
          </div>

          {/* Final Algorithm Summary */}
          {isFinalStep && (
            <div className="aq-card" style={{ borderColor: 'rgba(16, 185, 129, 0.45)', background: 'rgba(16, 185, 129, 0.08)' }}>
              <div style={{ fontWeight: 700, color: 'var(--aq-green)', marginBottom: 6 }}>Execution Summary</div>
              <p style={{ fontSize: '0.9rem', color: 'var(--aq-text-secondary)', lineHeight: 1.5 }}>
                {currentStep ? currentStep.what : (!arrayValidation.valid ? arrayValidation.error : 'Click Initialize to generate visualization steps.')}
              </p>
              <div style={{ fontSize: '0.84rem', color: 'var(--aq-text-muted)', marginTop: 6 }}>
                Time: {algorithm.timeComplexity} • Space: {algorithm.spaceComplexity} • Total Steps: {steps.length}
              </div>
            </div>
          )}
        </div>

        {/* Right: Collapsible Explanation & Collapsible Code */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div
              onClick={() => setShowExplanation((s) => !s)}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
            >
              <h2 style={{ fontSize: '1.08rem', color: 'var(--aq-cyan)' }}>Step-by-Step Explanation</h2>
              {showExplanation ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </div>

            {showExplanation && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {currentStep ? (
                  <>
                    <div>
                      <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--aq-text-muted)', textTransform: 'uppercase' }}>What is happening?</div>
                      <p style={{ marginTop: 3, fontSize: '0.92rem', lineHeight: 1.5 }}>{currentStep.what}</p>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--aq-text-muted)', textTransform: 'uppercase' }}>Why is it happening?</div>
                      <p style={{ marginTop: 3, fontSize: '0.92rem', lineHeight: 1.5, color: 'var(--aq-text-secondary)' }}>{currentStep.why}</p>
                    </div>
                    {currentStep.variables && Object.keys(currentStep.variables).length > 0 && (
                      <div>
                        <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--aq-text-muted)', textTransform: 'uppercase', marginBottom: 6 }}>Current Values</div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                          {Object.entries(currentStep.variables).map(([k, v]) => (
                            <span key={k} className="aq-badge aq-badge-gold" style={{ textTransform: 'none', fontFamily: 'var(--aq-font-mono)' }}>
                              {k} = {String(v)}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {currentStep.stateChange && (
                      <div>
                        <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--aq-text-muted)', textTransform: 'uppercase' }}>State Change</div>
                        <p style={{ marginTop: 3, fontSize: '0.88rem', color: 'var(--aq-green)' }}>{currentStep.stateChange}</p>
                      </div>
                    )}
                    {currentStep.next && (
                      <div>
                        <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--aq-text-muted)', textTransform: 'uppercase' }}>What happens next?</div>
                        <p style={{ marginTop: 3, fontSize: '0.88rem', color: 'var(--aq-text-secondary)' }}>{currentStep.next}</p>
                      </div>
                    )}
                    <div>
                      <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--aq-gold)', textTransform: 'uppercase' }}>Key takeaway</div>
                      <p style={{ marginTop: 3, fontSize: '0.88rem', color: 'var(--aq-text-muted)' }}>{currentStep.takeaway}</p>
                    </div>
                  </>
                ) : (
                  <p style={{ fontSize: '0.9rem', color: !arrayValidation.valid ? '#ff5c8a' : 'var(--aq-text-muted)', lineHeight: 1.5 }}>
                    {!arrayValidation.valid
                      ? `Invalid Array Input: ${arrayValidation.error}`
                      : 'Click Initialize to generate step-by-step explanations.'}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="aq-grid-2">
            <div className="aq-card">
              <div style={{ fontSize: '0.8rem', color: 'var(--aq-text-muted)' }}>Time Complexity</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--aq-cyan)', marginTop: 4 }}>{algorithm.timeComplexity}</div>
            </div>
            <div className="aq-card">
              <div style={{ fontSize: '0.8rem', color: 'var(--aq-text-muted)' }}>Space Complexity</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--aq-purple-light)', marginTop: 4 }}>{algorithm.spaceComplexity}</div>
            </div>
          </div>

          {/* Collapsible Code Editor & Trace Panel */}
          <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div
              onClick={() => setShowCode((s) => !s)}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
            >
              <span style={{ fontSize: '0.95rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Code2 size={16} color="var(--aq-cyan)" /> Interactive Code Editor & Trace
              </span>
              {showCode ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </div>
            {showCode && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {['Kotlin', 'Python', 'Java'].map((lang) => (
                      <button
                        key={lang}
                        className={language === lang ? 'aq-btn-primary' : 'aq-btn-secondary'}
                        style={{ padding: '5px 10px', fontSize: '0.78rem' }}
                        onClick={() => handleLanguageChange(lang)}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      className="aq-btn-secondary"
                      style={{ padding: '5px 10px', fontSize: '0.78rem' }}
                      onClick={() => {
                        setEditableCode(templateObj.code);
                        setEditMode(false);
                      }}
                    >
                      Template
                    </button>
                    <button
                      className="aq-btn-secondary"
                      style={{ padding: '5px 10px', fontSize: '0.78rem' }}
                      onClick={() => setEditMode((m) => !m)}
                    >
                      {editMode ? 'View Highlighted' : 'Edit Code Directly'}
                    </button>
                    <button
                      className="aq-btn-primary"
                      style={{ padding: '5px 12px', fontSize: '0.78rem' }}
                      onClick={() => {
                        setTraceActive(true);
                        setStepIdx(0);
                        setIsPlaying(false);
                      }}
                    >
                      Run & Trace
                    </button>
                  </div>
                </div>

                {activeCodeExplanation && (
                  <div style={{ fontSize: '0.84rem', color: 'var(--aq-cyan)', background: 'rgba(0,210,255,0.08)', padding: '8px 10px', borderRadius: 8 }}>
                    Line {activeCodeLabel}: {activeCodeExplanation}
                  </div>
                )}

                {editMode ? (
                  <textarea
                    className="aq-input"
                    rows={10}
                    value={editableCode}
                    onChange={(e) => setEditableCode(e.target.value)}
                    style={{ fontFamily: 'var(--aq-font-mono)', fontSize: '0.8rem', lineHeight: 1.5 }}
                  />
                ) : (
                  <pre style={{
                    background: 'var(--aq-code-bg)', color: 'var(--aq-code-text)',
                    border: '1px solid var(--aq-border)',
                    padding: 12, borderRadius: 10,
                    overflowX: 'auto', fontFamily: 'var(--aq-font-mono)', fontSize: '0.8rem', lineHeight: 1.55
                  }}>
                    {codeLines.map((line, idx) => {
                      const lineNum = idx + 1;
                      const active = activeCodeLines.includes(lineNum);
                      return (
                        <div
                          key={lineNum}
                          style={{
                            background: active ? 'var(--aq-code-line-active)' : 'transparent',
                            borderLeft: active ? '3px solid var(--aq-cyan)' : '3px solid transparent',
                            paddingLeft: 8
                          }}
                        >
                          <span style={{ color: 'var(--aq-code-line-num)', marginRight: 10, userSelect: 'none' }}>{lineNum}</span>
                          <span>{line}</span>
                        </div>
                      );
                    })}
                  </pre>
                )}

                {traceActive && (
                  <div style={{
                    background: 'var(--aq-bg-elevated)', border: '1px solid var(--aq-cyan)',
                    borderRadius: 10, padding: 12, display: 'flex', flexDirection: 'column', gap: 8
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--aq-cyan)', fontWeight: 700 }}>
                      <span>Trace Results</span>
                      <span>Step {stepIdx + 1} of {steps.length} | Line {activeCodeLabel}</span>
                    </div>
                    <div style={{ fontSize: '0.86rem', color: 'var(--aq-text-secondary)' }}>
                      {currentStep ? currentStep.what : (!arrayValidation.valid ? arrayValidation.error : 'Click Initialize to generate steps.')}
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="aq-btn-secondary" style={{ flex: 1, padding: '6px 10px', fontSize: '0.78rem' }} disabled={stepIdx === 0} onClick={() => setStepIdx((i) => Math.max(0, i - 1))}>
                        Prev Step
                      </button>
                      <button className="aq-btn-secondary" style={{ flex: 1, padding: '6px 10px', fontSize: '0.78rem' }} disabled={stepIdx >= steps.length - 1} onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}>
                        Next Step
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .aq-viz-shell { flex-direction: column; }
          .aq-viz-panel { width: 100% !important; position: static !important; max-height: 340px !important; }
        }
      `}</style>

      {/* Inline Ask AI Slide-Over Drawer */}
      {aiPanelOpen && (
        <div
          onClick={() => setAiPanelOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(5, 8, 16, 0.72)',
            backdropFilter: 'blur(4px)',
            zIndex: 60,
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(540px, 100vw)',
              height: '100%',
              background: 'var(--aq-surface)',
              borderLeft: '1px solid var(--aq-border-glow)',
              display: 'flex',
              flexDirection: 'column',
              padding: 20,
              gap: 14,
              boxShadow: 'var(--aq-shadow-lg)',
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: '1.05rem', color: 'var(--aq-text-primary)' }}>
                  <Sparkles size={17} color="var(--aq-purple-light)" />
                  Quest AI Ally • Code & Step Analysis
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--aq-cyan)', marginTop: 4 }}>
                  {algorithm.name} • Step {hasSteps ? safeStepIdx + 1 : 0} of {steps.length} ({currentStep?.action ?? 'IDLE'}) • {language}
                </div>
              </div>
              <button
                type="button"
                className="aq-btn-secondary"
                aria-label="Close Ask AI panel"
                onClick={() => setAiPanelOpen(false)}
                style={{ padding: '6px 10px' }}
              >
                <X size={16} />
              </button>
            </div>

            {/* 5 Quick-Action Buttons */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))', gap: 8 }}>
              {QUICK_AI_ACTIONS.map(({ key, label, icon: Icon }) => {
                const isSelected = selectedAiAction === key;
                return (
                  <button
                    key={key}
                    type="button"
                    disabled={aiSending}
                    onClick={() => handleQuickAction(key)}
                    className={isSelected ? 'aq-btn-primary' : 'aq-btn-secondary'}
                    style={{
                      padding: '8px 10px',
                      fontSize: '0.78rem',
                      justifyContent: 'center',
                      opacity: aiSending ? 0.7 : 1,
                    }}
                  >
                    <Icon size={14} /> {label}
                  </button>
                );
              })}
            </div>

            {/* Error Banner */}
            {aiError && (
              <div
                style={{
                  background: 'rgba(239, 68, 68, 0.14)',
                  border: '1px solid rgba(239, 68, 68, 0.4)',
                  color: '#fca5a5',
                  borderRadius: 10,
                  padding: '10px 12px',
                  fontSize: '0.84rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span>{aiError}</span>
                {lastFailedAiReq && (
                  <button
                    type="button"
                    className="aq-btn-secondary"
                    style={{ padding: '4px 10px', fontSize: '0.76rem' }}
                    onClick={() => sendVisualizerAiRequest({ ...lastFailedAiReq, isRetry: true })}
                  >
                    <RefreshCw size={13} /> Retry
                  </button>
                )}
              </div>
            )}

            {/* Messages Area */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                background: 'var(--aq-bg)',
                border: '1px solid var(--aq-border)',
                borderRadius: 'var(--aq-radius-md)',
                padding: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {aiMessages.length === 0 ? (
                <div style={{ margin: 'auto', textAlign: 'center', color: 'var(--aq-text-muted)', fontSize: '0.88rem', padding: 16 }}>
                  <Bot size={28} color="var(--aq-cyan)" style={{ marginBottom: 8 }} />
                  <p>Pick one of the 5 quick actions above or ask a question about the current step.</p>
                </div>
              ) : (
                aiMessages.map((msg) => {
                  const isUser = msg.role === 'user';
                  return (
                    <div
                      key={msg.id}
                      style={{
                        alignSelf: isUser ? 'flex-end' : 'flex-start',
                        maxWidth: '92%',
                        background: isUser ? 'linear-gradient(135deg, var(--aq-purple), #6042E5)' : 'var(--aq-bg-elevated)',
                        color: isUser ? '#fff' : 'var(--aq-text-primary)',
                        border: isUser ? 'none' : '1px solid var(--aq-border)',
                        borderRadius: 'var(--aq-radius-md)',
                        padding: '10px 12px',
                        display: 'flex',
                        gap: 8,
                        alignItems: 'flex-start',
                      }}
                    >
                      {isUser ? (
                        <User size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                      ) : (
                        <Bot size={15} color="var(--aq-cyan)" style={{ marginTop: 2, flexShrink: 0 }} />
                      )}
                      {msg.content ? (
                        <MarkdownMessage content={msg.content} />
                      ) : (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--aq-text-secondary)', fontSize: '0.86rem' }}>
                          <Loader2 size={14} className="aq-spin" /> Quest AI is analyzing your code and execution state...
                        </span>
                      )}
                    </div>
                  );
                })
              )}
              <div ref={aiBottomRef} />
            </div>

            {/* Follow-up Input */}
            <form onSubmit={handleFollowUpSubmit} style={{ display: 'flex', gap: 8 }}>
              <input
                className="aq-input"
                placeholder="Ask a follow-up about this step or code..."
                value={aiFollowUpInput}
                onChange={(e) => setAiFollowUpInput(e.target.value)}
              />
              <button
                type="submit"
                className="aq-btn-primary"
                disabled={aiSending || !aiFollowUpInput.trim()}
              >
                {aiSending ? <Loader2 size={15} /> : <Send size={15} />} Send
              </button>
            </form>

            {/* Footer: Continue in AI Ally */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, borderTop: '1px solid var(--aq-border)', paddingTop: 10 }}>
              <span style={{ fontSize: '0.76rem', color: 'var(--aq-text-muted)' }}>
                Context stays synced with Step {stepIdx + 1}
              </span>
              <button
                type="button"
                className="aq-btn-secondary"
                style={{ fontSize: '0.8rem', padding: '6px 12px', borderColor: 'rgba(0, 210, 255, 0.4)', color: 'var(--aq-cyan)' }}
                onClick={() =>
                  navigate('/ai-ally', {
                    state: {
                      visualizerContext: buildVisualizerContext(selectedAiAction),
                    },
                  })
                }
              >
                Continue in AI Ally <ArrowRight size={14} />
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
