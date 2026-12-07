import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, CheckCircle2, ChevronRight, Clock, Cpu, ExternalLink, Globe, HelpCircle, Lock, Sparkles } from 'lucide-react';
import { learningService } from '../services/learningService';
import { useAuth } from '../context/AuthContext';
import { EmptyState, ErrorState, LoadingState } from '../components/common/StateFeedback';
import { DSA_CATALOGUE_CATEGORIES, DSA_CATALOGUE_SUBTOPICS, getCatalogueLessonTarget } from '../data/dsaCatalogue';
import WebResourcesPanel from '../components/resources/WebResourcesPanel';

export default function QuestMap() {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const [activeTab, setActiveTab] = useState('roadmap'); // 'roadmap' | 'catalogue' | 'resources'
  const [topics, setTopics] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [topicDetail, setTopicDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState('');
  const [error, setError] = useState('');

  // Catalogue state
  const [catDifficulty, setCatDifficulty] = useState('ALL');
  const [catCategory, setCatCategory] = useState('ALL');
  const [completedCatalogueIds, setCompletedCatalogueIds] = useState([]);
  const [completingCatId, setCompletingCatId] = useState(null);

  // Learning Resources state
  const [resourceTopics, setResourceTopics] = useState([]);
  const [selectedResTopic, setSelectedResTopic] = useState('');
  const [resourcesData, setResourcesData] = useState(null);
  const [resourcesLoading, setResourcesLoading] = useState(false);
  const [resourcesError, setResourcesError] = useState('');
  const [expandedResource, setExpandedResource] = useState(false);

  const loadTopics = async () => {
    setLoading(true);
    setError('');
    try {
      const [topicsData, catProg] = await Promise.all([
        learningService.getTopics(),
        learningService.getCatalogueProgress().catch(() => null),
      ]);
      const list = Array.isArray(topicsData) ? topicsData : topicsData?.topics || [];
      setTopics(list);
      const completed = catProg?.completed_lesson_ids || catProg?.completedLessonIds || [];
      if (Array.isArray(completed)) setCompletedCatalogueIds(completed);
    } catch (err) {
      setError(err.message || 'Failed to load Quest Map.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTopics();
  }, []);

  const handleSelectTopic = async (topic) => {
    if (topic.is_locked) return;
    setSelectedTopic(topic);
    setDetailLoading(true);
    setDetailError('');
    try {
      const detail = await learningService.getTopicDetail(topic.id);
      setTopicDetail(detail);
    } catch (err) {
      setDetailError(err.message || 'Failed to load chapter lessons.');
    } finally {
      setDetailLoading(false);
    }
  };

  const handleCompleteCatalogue = async (sub) => {
    const lessonId = `${sub.subtopicId}_l1`;
    if (completedCatalogueIds.includes(lessonId)) return;
    setCompletingCatId(sub.subtopicId);
    try {
      await learningService.completeCatalogueLesson(lessonId, sub.subtopicId, sub.xpReward);
      setCompletedCatalogueIds((prev) => [...prev, lessonId]);
      await refreshUser();
    } catch {
      // Keep UI responsive if offline
    } finally {
      setCompletingCatId(null);
    }
  };

  const loadResourceTopics = async () => {
    if (resourceTopics.length > 0) return;
    setResourcesLoading(true);
    setResourcesError('');
    try {
      const data = await learningService.getLearningResourceTopics();
      const list = Array.isArray(data) ? data : data?.topics || [];
      setResourceTopics(list);
      if (list.length > 0) {
        const firstSlug = typeof list[0] === 'string' ? list[0] : list[0].slug || list[0].topic;
        setSelectedResTopic(firstSlug);
        const res = await learningService.getLearningResources(firstSlug);
        setResourcesData(res);
      }
    } catch (err) {
      setResourcesError(err.message || 'Failed to load learning resource topics.');
    } finally {
      setResourcesLoading(false);
    }
  };

  const handleSelectResourceTopic = async (slug, refresh = false) => {
    setSelectedResTopic(slug);
    setResourcesLoading(true);
    setResourcesError('');
    setExpandedResource(false);
    try {
      const res = await learningService.getLearningResources(slug, refresh);
      setResourcesData(res);
    } catch (err) {
      setResourcesData(null);
      setResourcesError(err.message || 'Failed to load learning resources for this topic.');
    } finally {
      setResourcesLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="aq-page">
        <LoadingState message="Loading DSA Quest Map..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="aq-page">
        <ErrorState message={error} onRetry={loadTopics} />
      </div>
    );
  }

  const lessons = topicDetail?.lessons || topicDetail?.topic?.lessons || [];

  const filteredCatalogue = DSA_CATALOGUE_SUBTOPICS.filter((s) => {
    const diffOk = catDifficulty === 'ALL' || s.difficulty === catDifficulty;
    const catOk = catCategory === 'ALL' || s.categoryId === catCategory;
    return diffOk && catOk;
  });

  return (
    <div className="aq-page" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <span className="aq-badge aq-badge-purple" style={{ marginBottom: 8 }}>Learning Roadmap</span>
          <h1 className="aq-title">Quest Map & DSA Catalogue</h1>
          <p className="aq-subtitle" style={{ marginTop: 4 }}>
            Progress through connected chapters, explore all 65 DSA topics, or browse curated web resources.
          </p>
        </div>

        <div style={{
          display: 'inline-flex', gap: 6, flexWrap: 'wrap',
          background: 'var(--aq-surface)', border: '1px solid var(--aq-border)',
          borderRadius: 'var(--aq-radius-md)', padding: 5
        }}>
          <button
            className={activeTab === 'roadmap' ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-ghost aq-btn-sm'}
            onClick={() => setActiveTab('roadmap')}
          >
            <Sparkles size={14} /> Adventure Roadmap
          </button>
          <button
            className={activeTab === 'catalogue' ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-ghost aq-btn-sm'}
            onClick={() => setActiveTab('catalogue')}
          >
            <BookOpen size={14} /> DSA Catalogue (65)
          </button>
          <button
            className={activeTab === 'resources' ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-ghost aq-btn-sm'}
            onClick={() => {
              setActiveTab('resources');
              loadResourceTopics();
            }}
          >
            <Globe size={14} /> Web Resources
          </button>
        </div>
      </div>

      {activeTab === 'roadmap' && (topics.length === 0 ? (
        <EmptyState title="No chapters available" description="Check back once the backend seed data is loaded." />
      ) : (
        <div className="aq-grid-2" style={{ alignItems: 'start' }}>
          {/* Connected Roadmap Nodes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {topics.map((topic, index) => {
              const isSelected = selectedTopic?.id === topic.id;
              const isLocked = Boolean(topic.is_locked);
              const isCompleted = Boolean(topic.is_completed) || (topic.progress_percent ?? 0) >= 100;
              const progress = topic.progress_percent ?? 0;

              return (
                <div
                  key={topic.id}
                  className={`aq-card ${!isLocked ? 'aq-card-interactive' : ''}`}
                  onClick={() => handleSelectTopic(topic)}
                  style={{
                    cursor: isLocked ? 'not-allowed' : 'pointer',
                    opacity: isLocked ? 0.56 : 1,
                    borderColor: isSelected ? 'var(--aq-cyan)' : isCompleted ? 'rgba(50, 201, 151, 0.35)' : undefined,
                    background: isSelected ? 'linear-gradient(135deg, rgba(40, 199, 217, 0.08), var(--aq-surface))' : undefined,
                    display: 'flex', gap: 14, alignItems: 'center'
                  }}
                >
                  <div style={{
                    width: 42, height: 42, borderRadius: '50%', flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: isCompleted
                      ? 'rgba(50, 201, 151, 0.16)'
                      : isLocked
                        ? 'var(--aq-bg-elevated)'
                        : 'rgba(118, 87, 246, 0.18)',
                    border: `1px solid ${isCompleted ? 'rgba(50, 201, 151, 0.35)' : isLocked ? 'var(--aq-border)' : 'rgba(118, 87, 246, 0.35)'}`,
                    color: isCompleted ? 'var(--aq-green)' : isLocked ? 'var(--aq-text-muted)' : 'var(--aq-cyan)',
                    fontWeight: 800, fontSize: '0.92rem'
                  }}>
                    {isCompleted ? <CheckCircle2 size={20} /> : isLocked ? <Lock size={17} /> : index + 1}
                  </div>

                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{topic.title || topic.name}</h3>
                      <span className="aq-badge aq-badge-gold">+{topic.xp_reward ?? 50} XP</span>
                    </div>
                    <p style={{ color: 'var(--aq-text-secondary)', fontSize: '0.84rem', marginTop: 4 }}>
                      {topic.description || 'Master core concepts and problem patterns.'}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10 }}>
                      <div className="aq-progress-track" style={{ flex: 1, height: 6 }}>
                        <div className="aq-progress-fill" style={{
                          width: `${Math.min(100, Math.max(0, progress))}%`,
                          background: isCompleted ? 'linear-gradient(90deg, var(--aq-green), var(--aq-cyan))' : undefined
                        }} />
                      </div>
                      <span style={{ fontSize: '0.78rem', color: 'var(--aq-text-secondary)', fontWeight: 600 }}>{progress}%</span>
                    </div>
                  </div>

                  {!isLocked && <ChevronRight size={18} color="var(--aq-text-muted)" />}
                </div>
              );
            })}
          </div>

          {/* Selected Chapter Lessons */}
          <div className="aq-card" style={{ position: 'sticky', top: 82 }}>
            {!selectedTopic ? (
              <div style={{ textAlign: 'center', padding: 36, color: 'var(--aq-text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 14, background: 'var(--aq-bg-elevated)',
                  border: '1px solid var(--aq-border)', display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Sparkles size={22} color="var(--aq-cyan)" />
                </div>
                <p style={{ fontSize: '0.92rem' }}>Select a chapter on the left to view its lessons and earn XP.</p>
              </div>
            ) : detailLoading ? (
              <LoadingState message="Loading chapter lessons..." />
            ) : detailError ? (
              <ErrorState message={detailError} onRetry={() => handleSelectTopic(selectedTopic)} />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <span className="aq-badge aq-badge-cyan">Chapter Lessons</span>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginTop: 8 }}>{selectedTopic.title || selectedTopic.name}</h2>
                </div>

                {lessons.length === 0 ? (
                  <p style={{ color: 'var(--aq-text-muted)', fontSize: '0.9rem' }}>No lessons found for this chapter.</p>
                ) : (
                  lessons.map((lesson) => {
                    const done = Boolean(lesson.is_completed);
                    const type = (lesson.lesson_type || 'READING').toUpperCase();
                    const actionLabel = done
                      ? 'REVIEW LESSON'
                      : type === 'VISUALIZER'
                        ? 'START VISUALIZER'
                        : type === 'QUIZ'
                          ? 'START QUIZ'
                          : 'START LESSON';
                    return (
                      <div
                        key={lesson.id}
                        onClick={() => navigate(`/lesson/${selectedTopic.id}/${lesson.id}`)}
                        style={{
                          padding: 14, borderRadius: 'var(--aq-radius-md)',
                          background: 'var(--aq-bg-elevated)',
                          border: `1px solid ${done ? 'rgba(50, 201, 151, 0.3)' : 'var(--aq-border)'}`,
                          display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12,
                          cursor: 'pointer', transition: 'border-color 0.2s ease'
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{lesson.title}</div>
                          <div style={{ color: 'var(--aq-text-muted)', fontSize: '0.8rem', marginTop: 3 }}>
                            {lesson.summary || lesson.content?.slice(0, 80) || 'Interactive DSA lesson'}
                          </div>
                        </div>
                        <span className={done ? 'aq-badge aq-badge-green' : 'aq-badge aq-badge-purple'}>
                          {actionLabel}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </div>
      ))}

      {activeTab === 'catalogue' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="aq-card" style={{ padding: 14, display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['ALL', 'EASY', 'MEDIUM', 'HARD'].map((diff) => (
                <button
                  key={diff}
                  className={catDifficulty === diff ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-secondary aq-btn-sm'}
                  onClick={() => setCatDifficulty(diff)}
                >
                  {diff === 'ALL' ? `All (${DSA_CATALOGUE_SUBTOPICS.length})` : diff}
                </button>
              ))}
            </div>
            <select
              className="aq-input"
              style={{ width: 'auto', minWidth: 220, padding: '7px 12px', fontSize: '0.84rem' }}
              value={catCategory}
              onChange={(e) => setCatCategory(e.target.value)}
            >
              <option value="ALL">All 12 Categories</option>
              {DSA_CATALOGUE_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="aq-grid-2">
            {filteredCatalogue.map((sub) => {
              const done = completedCatalogueIds.includes(`${sub.subtopicId}_l1`);
              return (
                <div key={sub.subtopicId} className="aq-card aq-card-interactive" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span className="aq-badge aq-badge-cyan">{sub.category}</span>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <span className="aq-badge aq-badge-gold">+{sub.xpReward} XP</span>
                      <span className="aq-badge aq-badge-purple">{sub.difficulty}</span>
                    </div>
                  </div>
                  <h3 style={{ fontSize: '1.04rem', fontWeight: 700 }}>{sub.title}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: 'var(--aq-text-muted)' }}>
                    <Clock size={13} /> Estimated time: {sub.estimatedMinutes} min
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
                    <button
                      className="aq-btn-primary aq-btn-sm"
                      onClick={() => navigate(getCatalogueLessonTarget(sub).route)}
                    >
                      <BookOpen size={14} /> Open Lesson
                    </button>
                    <button
                      className="aq-btn-secondary aq-btn-sm"
                      onClick={() => navigate(`/visualizer?alg=${sub.visualizerSlug}`)}
                    >
                      <Cpu size={14} /> Visualize
                    </button>
                    {sub.quizSlug && (
                      <button
                        className="aq-btn-secondary aq-btn-sm"
                        onClick={() => navigate(`/quiz/${sub.quizSlug}/easy`)}
                      >
                        <HelpCircle size={14} /> Topic Quiz
                      </button>
                    )}
                    <button
                      className="aq-btn-secondary aq-btn-sm"
                      disabled={done || completingCatId === sub.subtopicId}
                      style={{
                        borderColor: done ? 'var(--aq-green)' : undefined,
                        color: done ? 'var(--aq-green)' : undefined,
                      }}
                      onClick={() => handleCompleteCatalogue(sub)}
                    >
                      <CheckCircle2 size={14} /> {done ? 'Completed' : completingCatId === sub.subtopicId ? 'Saving...' : 'Mark Complete'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'resources' && (
        <WebResourcesPanel
          resourceTopics={resourceTopics}
          selectedResTopic={selectedResTopic}
          resourcesData={resourcesData}
          resourcesLoading={resourcesLoading}
          resourcesError={resourcesError}
          onSelectTopic={(slug) => handleSelectResourceTopic(slug, false)}
          onRefreshTopic={(slug) => handleSelectResourceTopic(slug, true)}
        />
      )}
    </div>
  );
}
