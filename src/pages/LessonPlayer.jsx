import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, CheckCircle2, ChevronLeft, ChevronRight, Cpu, HelpCircle, Pause, Play, RotateCcw } from 'lucide-react';
import { learningService } from '../services/learningService';
import { ErrorState, LoadingState } from '../components/common/StateFeedback';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getWebSettings } from '../utils/webSettings';
import { quizService } from '../services/quizService';
import { getQuestById, getQuestForDate, markQuestLearnCompleted } from '../utils/dailyQuest';
import { getAlgorithmByIdOrSlug, parseNumberArray } from '../utils/visualizerEngine';
import { LESSON_CONTENT_BY_ID } from '../data/lessonContent';
import { DSA_CATALOGUE_SUBTOPICS, getCatalogueLessonTarget } from '../data/dsaCatalogue';
import { CATALOGUE_LESSONS_BY_SUBTOPIC } from '../data/catalogueLessons';
import VisualizerStage from '../components/visualizer/VisualizerStage';

const LESSON_QUIZ_BANK = {
  1: [
    {
      q: 'What is the time complexity of accessing an array element by index arr[i]?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
      answer: 0,
      explanation: 'Arrays store elements in contiguous memory, so the address is computed in O(1) time.',
    },
    {
      q: 'Why does inserting an element at the beginning of an array take O(n) time?',
      options: ['Memory allocation fails', 'All existing elements must shift right', 'Arrays are unsorted', 'CPU cache misses'],
      answer: 1,
      explanation: 'Every subsequent element must be shifted one position to the right.',
    },
  ],
  2: [
    {
      q: 'What prerequisite is required for the converging Two Pointers sum search?',
      options: ['Linked list structure', 'Sorted array', 'Hash map', 'Recursion'],
      answer: 1,
      explanation: 'Sorting guarantees that moving Left right increases the sum and moving Right left decreases it.',
    },
    {
      q: 'What is the time complexity of Two Pointers on a sorted array of size n?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
      answer: 2,
      explanation: 'Left and Right pointers together traverse at most n elements in a single pass.',
    },
  ],
  3: [
    {
      q: 'Why does Binary Search use mid = low + Math.floor((high - low) / 2)?',
      options: ['To sort the array', 'To prevent integer overflow', 'To skip odd indices', 'To double the range'],
      answer: 1,
      explanation: 'Computing low + (high - low) / 2 avoids overflow when low + high exceeds 32-bit integer limits.',
    },
    {
      q: 'If arr[mid] < target in Binary Search, how should the search bounds update?',
      options: ['high = mid - 1', 'low = mid + 1', 'low = 0', 'Return -1'],
      answer: 1,
      explanation: 'Since the array is sorted, all elements at or before mid are smaller than target, so we set low = mid + 1.',
    },
  ],
};

export default function LessonPlayer() {
  const { topicId, lessonId } = useParams();
  const [searchParams] = useSearchParams();
  const questIdParam = searchParams.get('quest');
  const navigate = useNavigate();
  const { user, refreshUser } = useAuth();
  const { showToast } = useToast();

  const [topicDetail, setTopicDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [completing, setCompleting] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  // Visualizer state
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [lessonTab, setLessonTab] = useState('learn'); // 'learn' | 'visualize' | 'practice'
  const [practiceSelections, setPracticeSelections] = useState({});

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);
  const [backendQuiz, setBackendQuiz] = useState(null);

  const isCatalogueMode = topicId === 'catalogue';
  const resourceParam = searchParams.get('resource');

  const loadTopic = async () => {
    setLoading(true);
    setError('');
    try {
      if (isCatalogueMode) {
        const sub = DSA_CATALOGUE_SUBTOPICS.find((s) => s.subtopicId === lessonId);
        if (!sub) {
          throw new Error('Catalogue lesson not found.');
        }
        const authored = CATALOGUE_LESSONS_BY_SUBTOPIC[sub.subtopicId];
        const catProg = await learningService.getCatalogueProgress().catch(() => null);
        const completedIds = catProg?.completed_lesson_ids || catProg?.completedLessonIds || [];
        const catLessonId = `${sub.subtopicId}_l1`;
        const isCompleted = Array.isArray(completedIds) && completedIds.includes(catLessonId);

        if (authored) {
          const firstCode = authored.codeExamples?.[0];
          const authoredStructured = {
            subtitle: authored.subtitle || `${sub.category} • ${sub.difficulty} • ${sub.estimatedMinutes} min`,
            learningObjectives: authored.learningObjectives || [],
            theorySections: (authored.sections || []).map((sec) => ({
              heading: sec.title,
              explanation: sec.body,
              bulletPoints: sec.bulletPoints || [],
            })),
            codeExample: firstCode
              ? {
                  language: firstCode.language || 'KOTLIN',
                  code: firstCode.code || '',
                  stepByStepExplanations: (firstCode.stepByStepExplanation || []).map(
                    (st) => `${st.lineRange}: ${st.explanation}`
                  ),
                }
              : null,
            timeComplexity: authored.timeComplexity || 'See analysis',
            spaceComplexity: authored.spaceComplexity || 'See analysis',
            keyTakeaways: authored.keyTakeaways || [],
            practiceQuestions: (authored.practiceQuestions || []).map((pq) => ({
              question: pq.question,
              options: pq.options || [],
              answerIndex: pq.correctAnswerIndex ?? 0,
              explanation: pq.explanation || '',
            })),
          };

          setTopicDetail({
            lessons: [
              {
                id: catLessonId,
                subtopicId: sub.subtopicId,
                title: authored.title || sub.title,
                subtitle: authoredStructured.subtitle,
                lesson_type: 'READING',
                xp_reward: authored.xpReward ?? sub.xpReward,
                is_completed: isCompleted,
                visualizerSlug: sub.visualizerSlug,
                quizSlug: sub.quizSlug,
                authoredStructured,
              },
            ],
          });
        } else {
          const slug = resourceParam || getCatalogueLessonTarget(sub).resourceSlug;
          const resData = slug ? await learningService.getLearningResources(slug).catch(() => null) : null;
          const resource = resData?.resource || null;
          const paragraphs = Array.isArray(resource?.content)
            ? resource.content
            : typeof resource?.content === 'string' && resource.content.trim()
              ? [resource.content]
              : [];
          setTopicDetail({
            lessons: [
              {
                id: catLessonId,
                subtopicId: sub.subtopicId,
                title: resource?.title || sub.title,
                subtitle: resource?.description || `${sub.category} • ${sub.difficulty} • ${sub.estimatedMinutes} min`,
                lesson_type: 'READING',
                xp_reward: sub.xpReward,
                is_completed: isCompleted,
                visualizerSlug: sub.visualizerSlug,
                quizSlug: sub.quizSlug,
                content: paragraphs.join('\n\n'),
              },
            ],
          });
        }
      } else {
        const data = await learningService.getTopicDetail(topicId);
        setTopicDetail(data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load lesson.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTopic();
    setStepIdx(0);
    setIsPlaying(false);
    setSelectedAnswers({});
    setQuizResult(null);
    setBackendQuiz(null);
    setStatusMsg('');
  }, [topicId, lessonId]);

  const lessons = topicDetail?.lessons || topicDetail?.topic?.lessons || [];
  const currentIndex = isCatalogueMode
    ? (lessons.length > 0 ? 0 : -1)
    : lessons.findIndex((l) => String(l.id) === String(lessonId));
  const lesson = currentIndex >= 0 ? lessons[currentIndex] : null;

  useEffect(() => {
    if (!lessonId || (lesson?.lesson_type || '').toUpperCase() !== 'QUIZ') return;
    quizService.getLessonQuiz(lessonId)
      .then((data) => {
        if (data?.questions?.length > 0 || data?.quiz?.questions?.length > 0) {
          setBackendQuiz(data);
        }
      })
      .catch(() => {});
  }, [lessonId, lesson?.lesson_type]);
  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex >= 0 && currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;

  const vizAlg = useMemo(() => {
    if (lesson?.visualizerSlug) {
      return getAlgorithmByIdOrSlug(lesson.visualizerSlug);
    }
    const t = (lesson?.title || '').toLowerCase();
    const map = [
      ['bubble', 'bubble-sort'],
      ['selection', 'selection-sort'],
      ['insertion', 'insertion-sort'],
      ['merge', 'sort-merge'],
      ['quick', 'sort-quick'],
      ['heap', 'sort-heap'],
      ['counting', 'sort-counting'],
      ['linear', 'linear-search'],
      ['jump', 'search-jump'],
      ['interpolation', 'search-interpolation'],
      ['sliding', 'sliding-window'],
      ['pointer', 'two-pointers'],
      ['stack', 'stack-lifo'],
      ['queue', 'queue-fifo'],
      ['linked', 'linked-list'],
      ['bst', 'bst-search'],
      ['bfs', 'graph-bfs'],
      ['dfs', 'graph-dfs'],
      ['dijkstra', 'graph-dijkstra'],
      ['graph', 'graph-bfs'],
      ['tree', 'tree-binary'],
      ['recursion', 'recursion-factorial'],
      ['dp', 'dp-fibonacci'],
    ];
    for (const [kw, id] of map) {
      if (t.includes(kw)) return getAlgorithmByIdOrSlug(id);
    }
    return getAlgorithmByIdOrSlug('binary-search');
  }, [lesson?.title]);

  const vizSteps = useMemo(() => {
    const arr = parseNumberArray(vizAlg.defaultArray);
    return vizAlg.generateSteps(arr, Number(vizAlg.defaultTarget));
  }, [vizAlg]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIdx >= vizSteps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const t = setTimeout(() => setStepIdx((i) => Math.min(vizSteps.length - 1, i + 1)), 850);
    return () => clearTimeout(t);
  }, [isPlaying, stepIdx, vizSteps.length]);

  const markCompleted = async () => {
    if (!lesson) return;
    const userId = user?.id || user?.email || 'guest';
    const activeQuest = questIdParam ? getQuestById(questIdParam) : getQuestForDate();
    if (questIdParam || Number(topicId) === activeQuest.lessonTopicId) {
      markQuestLearnCompleted(userId, activeQuest.questId);
    }
    if (lesson.is_completed) {
      setStatusMsg('Step 2 (Learn) marked complete for your Daily Quest!');
      return;
    }
    setCompleting(true);
    setError('');
    try {
      if (isCatalogueMode) {
        await learningService.completeCatalogueLesson(lesson.id, lesson.subtopicId || lessonId, lesson.xp_reward ?? 50);
      } else {
        await learningService.completeLesson(lesson.id);
      }
      setStatusMsg(`Lesson completed! +${lesson.xp_reward ?? 100} XP awarded.`);
      if (getWebSettings().achievementToasts) {
        showToast('Lesson Completed!', `+${lesson.xp_reward ?? 100} XP awarded`, 'gold');
      }
      await Promise.all([loadTopic(), refreshUser()]);
    } catch (err) {
      setError(err.message || 'Could not complete lesson.');
    } finally {
      setCompleting(false);
    }
  };

  const handleSubmitQuiz = async (questions) => {
    let correct = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.answer) correct++;
    });
    const pct = Math.round((correct / questions.length) * 100);
    const passed = pct >= 60;
    setQuizResult({ correct, total: questions.length, pct, passed });
    if (passed && !lesson.is_completed) {
      await markCompleted();
    }
  };

  const quizQuestions = useMemo(() => {
    if (backendQuiz) {
      const qs = backendQuiz.questions || backendQuiz.quiz?.questions || [];
      if (qs.length > 0) {
        return qs.map((q) => {
          const opts = [...(q.options || [])].sort((a, b) => (a.order_index ?? 0) - (b.order_index ?? 0));
          const correctIdx = opts.findIndex((o) => Boolean(o.is_correct));
          return {
            q: q.question_text || q.question,
            options: opts.map((o) => o.option_text || o.text || ''),
            answer: correctIdx >= 0 ? correctIdx : 0,
            explanation: q.explanation || '',
          };
        });
      }
    }
    return LESSON_QUIZ_BANK[Number(topicId)] || [];
  }, [backendQuiz, topicId]);

  if (loading) return <div className="aq-page"><LoadingState message="Loading lesson..." /></div>;
  if (error && !lesson) return <div className="aq-page"><ErrorState message={error} onRetry={loadTopic} /></div>;
  if (!lesson) return <div className="aq-page"><ErrorState message="Lesson not found in this chapter." onRetry={() => navigate('/quest-map')} /></div>;

  const lessonType = (lesson.lesson_type || 'READING').toUpperCase();
  const isCompleted = Boolean(lesson.is_completed);
  const currentVizStep = vizSteps[Math.min(stepIdx, vizSteps.length - 1)];

  return (
    <div className="aq-page" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="aq-btn-secondary" onClick={() => navigate('/quest-map')}>
            <ArrowLeft size={16} /> Back to Quest Map
          </button>
          {questIdParam && (
            <button className="aq-btn-primary" onClick={() => navigate('/daily-quest')}>
              Back to Daily Quest
            </button>
          )}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="aq-btn-secondary" disabled={!prevLesson} onClick={() => navigate(`/lesson/${topicId}/${prevLesson.id}`)}>
            <ChevronLeft size={16} /> Prev
          </button>
          <button className="aq-btn-secondary" disabled={!nextLesson} onClick={() => navigate(`/lesson/${topicId}/${nextLesson.id}`)}>
            Next <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <span className="aq-badge aq-badge-purple">{lessonType}</span>
          {isCompleted ? (
            <span className="aq-badge aq-badge-green"><CheckCircle2 size={13} /> Completed</span>
          ) : (
            <span className="aq-badge aq-badge-gold">+{lesson.xp_reward ?? 100} XP</span>
          )}
        </div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{lesson.title}</h1>
        {statusMsg && <div style={{ color: 'var(--aq-green)', fontSize: '0.9rem', fontWeight: 600 }}>{statusMsg}</div>}
        {error && <div style={{ color: 'var(--aq-red)', fontSize: '0.9rem' }}>{error}</div>}
      </div>

      {/* READING */}
      {lessonType === 'READING' && (() => {
        const structured = LESSON_CONTENT_BY_ID[Number(lesson.id)] || lesson.authoredStructured || null;
        const practiceList = structured?.practiceQuestions || [];
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Learn / Visualize / Practice Tabs */}
            <div style={{
              display: 'inline-flex', gap: 6, flexWrap: 'wrap', alignSelf: 'flex-start',
              background: 'var(--aq-surface)', border: '1px solid var(--aq-border)',
              borderRadius: 'var(--aq-radius-md)', padding: 5,
            }}>
              <button
                type="button"
                className={lessonTab === 'learn' ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-ghost aq-btn-sm'}
                onClick={() => setLessonTab('learn')}
              >
                <BookOpen size={14} /> Learn
              </button>
              <button
                type="button"
                className={lessonTab === 'visualize' ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-ghost aq-btn-sm'}
                onClick={() => setLessonTab('visualize')}
              >
                <Cpu size={14} /> Visualize
              </button>
              <button
                type="button"
                className={lessonTab === 'practice' ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-ghost aq-btn-sm'}
                onClick={() => setLessonTab('practice')}
              >
                <HelpCircle size={14} /> Practice ({practiceList.length})
              </button>
            </div>

            {lessonTab === 'visualize' && (
              <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--aq-cyan)' }}>{vizAlg.name}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--aq-text-muted)' }}>
                      Step {stepIdx + 1} of {vizSteps.length} • {vizSteps[stepIdx]?.action}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="aq-btn-primary aq-btn-sm"
                    onClick={() => navigate(`/visualizer?alg=${lesson.visualizerSlug || vizAlg.id}`)}
                  >
                    Open in Visualizer Lab
                  </button>
                </div>
                <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
                  <VisualizerStage algorithm={vizAlg} step={vizSteps[stepIdx]} />
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--aq-text-secondary)' }}>
                  {vizSteps[stepIdx]?.what}
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button className="aq-btn-secondary aq-btn-sm" disabled={stepIdx === 0} onClick={() => setStepIdx((i) => Math.max(0, i - 1))}>
                    Prev
                  </button>
                  <button className="aq-btn-primary aq-btn-sm" onClick={() => setIsPlaying((p) => !p)}>
                    {isPlaying ? <><Pause size={14} /> Pause</> : <><Play size={14} /> Play</>}
                  </button>
                  <button className="aq-btn-secondary aq-btn-sm" disabled={stepIdx >= vizSteps.length - 1} onClick={() => setStepIdx((i) => Math.min(vizSteps.length - 1, i + 1))}>
                    Next
                  </button>
                  <button className="aq-btn-secondary aq-btn-sm" onClick={() => { setIsPlaying(false); setStepIdx(0); }}>
                    <RotateCcw size={14} /> Reset
                  </button>
                </div>
              </div>
            )}

            {lessonTab === 'practice' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {practiceList.length === 0 ? (
                  <div className="aq-card" style={{ color: 'var(--aq-text-muted)', fontSize: '0.9rem' }}>
                    No inline practice questions for this lesson. Use Quiz Hub to test your mastery.
                  </div>
                ) : (
                  practiceList.map((pq, pIdx) => {
                    const chosen = practiceSelections[pIdx];
                    const isAnswered = chosen !== undefined;
                    const isRight = chosen === pq.answerIndex;
                    return (
                      <div key={pIdx} className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                          {pIdx + 1}. {pq.question}
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                          {pq.options.map((opt, oIdx) => {
                            const selected = chosen === oIdx;
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                className={selected ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-secondary aq-btn-sm'}
                                style={{ justifyContent: 'flex-start', textAlign: 'left' }}
                                onClick={() => setPracticeSelections((prev) => ({ ...prev, [pIdx]: oIdx }))}
                              >
                                {String.fromCharCode(65 + oIdx)}. {opt}
                              </button>
                            );
                          })}
                        </div>
                        {isAnswered && (
                          <div style={{ fontSize: '0.84rem', color: isRight ? 'var(--aq-green)' : 'var(--aq-gold)', lineHeight: 1.5 }}>
                            {isRight ? 'Correct! ' : `Answer: ${String.fromCharCode(65 + pq.answerIndex)}. `}
                            {pq.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
                {lesson.quizSlug && (
                  <button
                    type="button"
                    className="aq-btn-primary"
                    style={{ alignSelf: 'flex-start' }}
                    onClick={() => navigate(`/quiz/${lesson.quizSlug}/easy`)}
                  >
                    <HelpCircle size={16} /> Open Topic Quiz
                  </button>
                )}
              </div>
            )}

            {lessonTab === 'learn' && (
              <>
            {structured?.subtitle && (
              <p style={{ color: 'var(--aq-text-secondary)', fontSize: '0.98rem' }}>{structured.subtitle}</p>
            )}

            {structured?.learningObjectives?.length > 0 && (
              <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ fontWeight: 700, color: 'var(--aq-cyan)', fontSize: '0.92rem' }}>Learning Objectives</div>
                <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6, color: 'var(--aq-text-secondary)', fontSize: '0.92rem' }}>
                  {structured.learningObjectives.map((obj, idx) => <li key={idx}>{obj}</li>)}
                </ul>
              </div>
            )}

            {structured?.theorySections?.length > 0 ? (
              structured.theorySections.map((sec, idx) => (
                <div key={idx} className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--aq-cyan)', fontWeight: 600 }}>
                    <BookOpen size={18} /> {sec.heading}
                  </div>
                  <p style={{ lineHeight: 1.7, color: 'var(--aq-text-secondary)' }}>{sec.explanation}</p>
                  {sec.bulletPoints?.length > 0 && (
                    <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 5, color: 'var(--aq-text-secondary)', fontSize: '0.92rem' }}>
                      {sec.bulletPoints.map((bp, bIdx) => <li key={bIdx}>{bp}</li>)}
                    </ul>
                  )}
                  {sec.highlightNote && (
                    <div style={{
                      background: 'rgba(0, 210, 255, 0.1)', border: '1px solid rgba(0, 210, 255, 0.35)',
                      borderRadius: 10, padding: '10px 14px', fontSize: '0.88rem', color: 'var(--aq-cyan)'
                    }}>
                      {sec.highlightNote}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--aq-cyan)', fontWeight: 600 }}>
                  <BookOpen size={18} /> Lesson Material
                </div>
                <p style={{ lineHeight: 1.7, color: 'var(--aq-text-secondary)', whiteSpace: 'pre-wrap' }}>
                  {lesson.content || 'Study the core concepts and algorithmic invariants for this topic.'}
                </p>
              </div>
            )}

            {structured?.codeExample && (
              <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>Code Example</span>
                  <span className="aq-badge aq-badge-purple">{structured.codeExample.language}</span>
                </div>
                <pre style={{
                  background: 'rgba(11, 15, 25, 0.85)', padding: 14, borderRadius: 10,
                  overflowX: 'auto', fontFamily: 'var(--aq-font-mono)', fontSize: '0.84rem', lineHeight: 1.55
                }}>
                  <code>{structured.codeExample.code}</code>
                </pre>
                {structured.codeExample.stepByStepExplanations?.length > 0 && (
                  <ol style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 4, color: 'var(--aq-text-secondary)', fontSize: '0.88rem' }}>
                    {structured.codeExample.stepByStepExplanations.map((step, sIdx) => <li key={sIdx}>{step}</li>)}
                  </ol>
                )}
              </div>
            )}

            {structured && (
              <div className="aq-grid-2">
                <div className="aq-card">
                  <div style={{ fontSize: '0.8rem', color: 'var(--aq-text-muted)' }}>Time Complexity</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--aq-cyan)', marginTop: 4 }}>{structured.timeComplexity}</div>
                </div>
                <div className="aq-card">
                  <div style={{ fontSize: '0.8rem', color: 'var(--aq-text-muted)' }}>Space Complexity</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--aq-purple-light)', marginTop: 4 }}>{structured.spaceComplexity}</div>
                </div>
              </div>
            )}

            {structured?.keyTakeaways?.length > 0 && (
              <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ fontWeight: 700, color: 'var(--aq-gold)', fontSize: '0.92rem' }}>Key Takeaways</div>
                <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 5, color: 'var(--aq-text-secondary)', fontSize: '0.9rem' }}>
                  {structured.keyTakeaways.map((kt, kIdx) => <li key={kIdx}>{kt}</li>)}
                </ul>
              </div>
            )}

            {structured?.practiceQuestions?.length > 0 && (
              <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ fontWeight: 700, color: 'var(--aq-cyan)', fontSize: '0.92rem' }}>Practice Questions</div>
                {structured.practiceQuestions.map((pq, qIdx) => {
                  const chosen = selectedAnswers[`reading_${qIdx}`];
                  const answered = chosen !== undefined;
                  const isRight = chosen === pq.correctOptionIndex;
                  return (
                    <div key={pq.id || qIdx} style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingBottom: 10, borderBottom: '1px solid var(--aq-border)' }}>
                      <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{qIdx + 1}. {pq.question}</div>
                      {pq.options.map((opt, oIdx) => (
                        <button
                          key={oIdx}
                          className={chosen === oIdx ? 'aq-btn-primary' : 'aq-btn-secondary'}
                          style={{ justifyContent: 'flex-start', textAlign: 'left', fontSize: '0.86rem' }}
                          onClick={() => setSelectedAnswers((prev) => ({ ...prev, [`reading_${qIdx}`]: oIdx }))}
                        >
                          {opt}
                        </button>
                      ))}
                      {answered && (
                        <div style={{ fontSize: '0.84rem', color: isRight ? 'var(--aq-green)' : 'var(--aq-gold)' }}>
                          {isRight ? 'Correct! ' : 'Not quite. '}{pq.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {!isCompleted && (
              <button className="aq-btn-primary" onClick={markCompleted} disabled={completing} style={{ alignSelf: 'flex-start' }}>
                {completing ? 'Saving...' : 'Finish Reading'}
              </button>
            )}
              </>
            )}
          </div>
        );
      })()}

      {/* VISUALIZER */}
      {lessonType === 'VISUALIZER' && (
        <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--aq-cyan)', fontWeight: 600 }}>
              <Cpu size={18} /> {vizAlg.name} Visualizer
            </span>
            <span style={{ fontFamily: 'var(--aq-font-mono)', fontSize: '0.85rem', color: 'var(--aq-text-muted)' }}>
              Step {stepIdx + 1} of {vizSteps.length}
            </span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, padding: '12px 0' }}>
            {currentVizStep.array.map((val, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{
                  width: 50, height: 50, borderRadius: 10,
                  border: `2px solid ${currentVizStep.highlighted?.includes(idx) ? 'var(--aq-cyan)' : 'var(--aq-border)'}`,
                  background: 'rgba(11, 15, 25, 0.85)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--aq-font-mono)', fontWeight: 700
                }}>
                  {val}
                </div>
                {currentVizStep.pointers?.[idx] && (
                  <span className="aq-badge aq-badge-cyan" style={{ fontSize: '0.65rem' }}>{currentVizStep.pointers[idx]}</span>
                )}
              </div>
            ))}
          </div>

          <p style={{ fontSize: '0.92rem', color: 'var(--aq-text-secondary)' }}>{currentVizStep.what}</p>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button className="aq-btn-secondary" disabled={stepIdx === 0} onClick={() => { setIsPlaying(false); setStepIdx((i) => Math.max(0, i - 1)); }}>
              <ChevronLeft size={15} /> Previous
            </button>
            <button className="aq-btn-primary" onClick={() => setIsPlaying((p) => !p)}>
              {isPlaying ? <><Pause size={15} /> Pause</> : <><Play size={15} /> Play</>}
            </button>
            <button className="aq-btn-secondary" disabled={stepIdx >= vizSteps.length - 1} onClick={() => { setIsPlaying(false); setStepIdx((i) => Math.min(vizSteps.length - 1, i + 1)); }}>
              Next <ChevronRight size={15} />
            </button>
            <button className="aq-btn-secondary" onClick={() => { setIsPlaying(false); setStepIdx(0); }}>
              <RotateCcw size={15} /> Reset
            </button>
            <button
              className="aq-btn-secondary"
              style={{ borderColor: 'rgba(0, 210, 255, 0.4)', color: 'var(--aq-cyan)' }}
              onClick={() => navigate(`/visualizer?alg=${vizAlg.id}`)}
            >
              <Cpu size={15} /> Open in Visualizer Lab
            </button>
          </div>

          {!isCompleted && (
            <button
              className="aq-btn-primary"
              disabled={stepIdx < vizSteps.length - 1 || completing}
              onClick={markCompleted}
              style={{ alignSelf: 'flex-start' }}
            >
              {stepIdx < vizSteps.length - 1
                ? `Step to the end (${stepIdx + 1}/${vizSteps.length}) to complete`
                : completing ? 'Saving...' : 'Complete Visualizer Lesson'}
            </button>
          )}
        </div>
      )}

      {/* QUIZ */}
      {lessonType === 'QUIZ' && (
        <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--aq-cyan)', fontWeight: 600 }}>
            <HelpCircle size={18} /> Mastery Check (60% required to pass)
          </div>

          {quizQuestions.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <p style={{ color: 'var(--aq-text-secondary)', fontSize: '0.92rem' }}>
                This chapter uses the Topic Quiz Hub for interactive mastery checks.
              </p>
              <button className="aq-btn-primary" style={{ alignSelf: 'flex-start' }} onClick={() => navigate('/quiz-hub')}>
                Open Quiz Hub
              </button>
            </div>
          ) : (
            <>
              {quizQuestions.map((q, qIdx) => (
                <div key={qIdx} style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingBottom: 12, borderBottom: '1px solid var(--aq-border)' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{qIdx + 1}. {q.q}</div>
                  {q.options.map((opt, oIdx) => {
                    const chosen = selectedAnswers[qIdx] === oIdx;
                    return (
                      <button
                        key={oIdx}
                        className={chosen ? 'aq-btn-primary' : 'aq-btn-secondary'}
                        style={{ justifyContent: 'flex-start', textAlign: 'left' }}
                        onClick={() => setSelectedAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                      >
                        {opt}
                      </button>
                    );
                  })}
                  {quizResult && (
                    <div style={{ fontSize: '0.84rem', color: selectedAnswers[qIdx] === q.answer ? 'var(--aq-green)' : 'var(--aq-gold)' }}>
                      {q.explanation}
                    </div>
                  )}
                </div>
              ))}

              {quizResult && (
                <div style={{ fontWeight: 600, color: quizResult.passed ? 'var(--aq-green)' : 'var(--aq-red)' }}>
                  Score: {quizResult.correct}/{quizResult.total} ({quizResult.pct}%) — {quizResult.passed ? 'Passed!' : 'Need at least 60% to pass. Try again!'}
                </div>
              )}

              <button
                className="aq-btn-primary"
                disabled={Object.keys(selectedAnswers).length < quizQuestions.length || completing}
                onClick={() => handleSubmitQuiz(quizQuestions)}
                style={{ alignSelf: 'flex-start' }}
              >
                {completing ? 'Saving...' : 'Submit Quiz'}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

