import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Bot,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  Lightbulb,
  RefreshCw,
  Search,
  Sparkles,
} from 'lucide-react';
import { EmptyState, ErrorState, LoadingState } from '../common/StateFeedback';

function renderTextOrItems(val) {
  if (!val) return null;
  if (typeof val === 'string') {
    return <p style={{ color: 'var(--aq-text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>{val}</p>;
  }
  if (Array.isArray(val)) {
    return (
      <ul style={{ paddingLeft: 18, color: 'var(--aq-text-secondary)', fontSize: '0.86rem', display: 'flex', flexDirection: 'column', gap: 5 }}>
        {val.map((item, idx) => (
          <li key={idx}>
            {typeof item === 'string'
              ? item
              : item?.question || item?.title || item?.description || JSON.stringify(item)}
          </li>
        ))}
      </ul>
    );
  }
  if (typeof val === 'object') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {Object.entries(val).map(([k, v]) => {
          if (!v || (Array.isArray(v) && v.length === 0)) return null;
          return (
            <div key={k}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--aq-cyan)', textTransform: 'capitalize', marginBottom: 3 }}>
                {k.replace(/_/g, ' ')}
              </div>
              {renderTextOrItems(v)}
            </div>
          );
        })}
      </div>
    );
  }
  return null;
}

export default function WebResourcesPanel({
  resourceTopics,
  selectedResTopic,
  resourcesData,
  resourcesLoading,
  resourcesError,
  onSelectTopic,
  onRefreshTopic,
}) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isDetailView, setIsDetailView] = useState(false);
  const [showAllParagraphs, setShowAllParagraphs] = useState(false);

  const normalizedTopics = useMemo(() => {
    return (resourceTopics || []).map((item) => {
      if (typeof item === 'string') {
        return { slug: item, name: item.replace(/_/g, ' '), category: 'General' };
      }
      const slug = item.slug || item.topic || '';
      return {
        slug,
        name: item.name || item.title || slug.replace(/_/g, ' '),
        category: item.category || 'General',
      };
    });
  }, [resourceTopics]);

  const categories = useMemo(() => {
    const set = new Set(normalizedTopics.map((t) => t.category).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [normalizedTopics]);

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return normalizedTopics.filter((t) => {
      const catOk = selectedCategory === 'All' || t.category === selectedCategory;
      const searchOk = !q || t.name.toLowerCase().includes(q) || t.slug.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [normalizedTopics, selectedCategory, searchQuery]);

  const handleTopicClick = (slug) => {
    setIsDetailView(false);
    setShowAllParagraphs(false);
    onSelectTopic(slug);
  };

  if (resourcesLoading && normalizedTopics.length === 0) {
    return <LoadingState message="Loading curated DSA learning resources..." />;
  }

  const list = Array.isArray(resourcesData)
    ? resourcesData
    : resourcesData?.resource
      ? [resourcesData.resource]
      : resourcesData?.resources || resourcesData?.articles || [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Search & Category Filter Bar */}
      <div className="aq-card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: 380 }}>
            <input
              className="aq-input"
              placeholder="Search DSA resources (e.g. Binary Search, Queue)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ paddingLeft: 34, paddingTop: 8, paddingBottom: 8, fontSize: '0.86rem' }}
            />
            <Search size={15} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--aq-text-muted)' }} />
          </div>

          <button
            type="button"
            className="aq-btn-secondary aq-btn-sm"
            disabled={resourcesLoading || !selectedResTopic}
            onClick={() => onRefreshTopic(selectedResTopic)}
          >
            <RefreshCw size={14} className={resourcesLoading ? 'aq-spin' : ''} /> Refresh Resources
          </button>
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={selectedCategory === cat ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-secondary aq-btn-sm'}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {filteredTopics.length === 0 ? (
            <span style={{ fontSize: '0.84rem', color: 'var(--aq-text-muted)' }}>No matching topics found.</span>
          ) : (
            filteredTopics.map((t) => (
              <button
                key={t.slug}
                type="button"
                className={selectedResTopic === t.slug ? 'aq-btn-primary aq-btn-sm' : 'aq-btn-ghost aq-btn-sm'}
                style={{
                  border: selectedResTopic === t.slug ? undefined : '1px solid var(--aq-border)',
                  textTransform: 'capitalize',
                }}
                onClick={() => handleTopicClick(t.slug)}
              >
                {t.name}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Resource Content */}
      {resourcesLoading ? (
        <LoadingState message="Loading resources for topic..." />
      ) : resourcesError ? (
        <ErrorState message={resourcesError} onRetry={() => onSelectTopic(selectedResTopic)} />
      ) : list.length === 0 ? (
        <EmptyState
          title="No resources found"
          description="Select a topic above or try refreshing to load curated DSA study resources."
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {list.map((res, idx) => {
            const rawUrl = res.source_url || res.url || res.link || '';
            const isExternalHttp = /^https?:\/\//i.test(rawUrl);
            const headings = Array.isArray(res.headings) ? res.headings : [];
            const importantPoints = Array.isArray(res.important_points) ? res.important_points : [];
            const contentParagraphs = Array.isArray(res.content)
              ? res.content
              : typeof res.content === 'string' && res.content.trim()
                ? [res.content]
                : [];
            const visibleParagraphs = showAllParagraphs ? contentParagraphs : contentParagraphs.slice(0, 3);
            const s = res.structured || res.structured_json || {};

            const analogy = s.section_2_analogy || s.analogy;
            const stepByStep = s.section_4_step_by_step || s.step_by_step || res.how_it_works;
            const pythonCode = s.section_6_python_code || s.python_code;
            const exampleOutput = s.section_7_example_output || s.example_output;
            const complexity = s.section_8_complexity || s.complexity;
            const advLim = s.section_9_advantages_and_limitations || s.advantages_and_limitations;
            const practice = s.section_11_practice_questions || s.practice_questions;

            return (
              <div key={res.id || idx} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {/* Hero Card */}
                <div className="aq-card aq-card-featured" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: 240 }}>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
                        {res.category && <span className="aq-badge aq-badge-cyan">{res.category}</span>}
                        {res.source_name && <span className="aq-badge aq-badge-purple">{res.source_name}</span>}
                        <span className="aq-badge aq-badge-green">{resourcesData?.cached ? 'SAVED' : 'LIVE'}</span>
                      </div>
                      <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: 6 }}>
                        {res.title || res.name || res.topic}
                      </h2>
                      {res.description && (
                        <p className="aq-subtitle" style={{ fontSize: '0.9rem' }}>{res.description}</p>
                      )}
                    </div>

                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {isExternalHttp ? (
                        <a
                          href={rawUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="aq-btn-primary aq-btn-sm"
                          style={{ textDecoration: 'none' }}
                        >
                          Read Resource <ExternalLink size={14} />
                        </a>
                      ) : (
                        <button
                          type="button"
                          className="aq-btn-primary aq-btn-sm"
                          onClick={() => setIsDetailView((v) => !v)}
                        >
                          <BookOpen size={14} /> {isDetailView ? 'Collapse Details' : 'Read More'}
                        </button>
                      )}
                      <button
                        type="button"
                        className="aq-btn-secondary aq-btn-sm"
                        onClick={() =>
                          navigate('/ai-ally', {
                            state: {
                              visualizerContext: {
                                algorithm: res.topic || res.title,
                                category: res.category,
                                operation: 'Study Resource',
                                what: res.description,
                                takeaway: importantPoints.slice(0, 3).join(' | '),
                              },
                            },
                          })
                        }
                      >
                        <Bot size={14} /> Ask AI Ally
                      </button>
                    </div>
                  </div>
                </div>

                {/* Article Outline */}
                {headings.length > 0 && (
                  <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--aq-cyan)' }}>Article Outline</h3>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {headings.map((h, hIdx) => (
                        <button
                          key={hIdx}
                          type="button"
                          className="aq-btn-secondary aq-btn-sm"
                          style={{ fontSize: '0.78rem' }}
                          onClick={() => setIsDetailView(true)}
                        >
                          {hIdx + 1}. {h}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Takeaways */}
                {importantPoints.length > 0 && (
                  <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--aq-green)', display: 'flex', alignItems: 'center', gap: 7 }}>
                      <Lightbulb size={16} /> Key Takeaways & Concepts
                    </h3>
                    <ol style={{ paddingLeft: 20, color: 'var(--aq-text-secondary)', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {importantPoints.map((pt, ptIdx) => (
                        <li key={ptIdx} style={{ lineHeight: 1.5 }}>{pt}</li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Educational Paragraphs */}
                {contentParagraphs.length > 0 && (
                  <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <h3 style={{ fontSize: '0.98rem', fontWeight: 700 }}>Educational Explanation</h3>
                    {visibleParagraphs.map((p, pIdx) => (
                      <p key={pIdx} style={{ color: 'var(--aq-text-secondary)', fontSize: '0.9rem', lineHeight: 1.65 }}>
                        {p}
                      </p>
                    ))}
                    {contentParagraphs.length > 3 && (
                      <button
                        type="button"
                        className="aq-btn-ghost aq-btn-sm"
                        style={{ alignSelf: 'flex-start', color: 'var(--aq-cyan)' }}
                        onClick={() => setShowAllParagraphs((s) => !s)}
                      >
                        {showAllParagraphs ? (
                          <><ChevronUp size={14} /> Show Less</>
                        ) : (
                          <><ChevronDown size={14} /> Show All {contentParagraphs.length} Paragraphs</>
                        )}
                      </button>
                    )}
                  </div>
                )}

                {/* Structured Deep-Dive Sections (when Read More is active or always accessible) */}
                {isDetailView && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {analogy && (
                      <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--aq-gold)', display: 'flex', alignItems: 'center', gap: 7 }}>
                          <Sparkles size={15} /> Real-Life Analogy
                        </h3>
                        {renderTextOrItems(analogy)}
                      </div>
                    )}

                    {stepByStep && (
                      <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--aq-cyan)' }}>Step-by-Step Iterations</h3>
                        {renderTextOrItems(stepByStep)}
                      </div>
                    )}

                    {pythonCode && (
                      <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--aq-purple-light)', display: 'flex', alignItems: 'center', gap: 7 }}>
                          <Code2 size={15} /> Python Implementation
                        </h3>
                        {typeof pythonCode === 'string' ? (
                          <pre style={{
                            background: 'var(--aq-code-bg)', padding: 14, borderRadius: 'var(--aq-radius-sm)',
                            overflowX: 'auto', fontSize: '0.82rem', color: '#e2e8f0', border: '1px solid var(--aq-border)',
                          }}>
                            <code>{pythonCode}</code>
                          </pre>
                        ) : (
                          renderTextOrItems(pythonCode)
                        )}
                      </div>
                    )}

                    {exampleOutput && (
                      <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--aq-green)' }}>Example Output</h3>
                        {renderTextOrItems(exampleOutput)}
                      </div>
                    )}

                    {complexity && (
                      <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--aq-cyan)' }}>Complexity Analysis</h3>
                        {renderTextOrItems(complexity)}
                      </div>
                    )}

                    {advLim && (
                      <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <h3 style={{ fontSize: '0.98rem', fontWeight: 700 }}>Advantages & Limitations</h3>
                        {renderTextOrItems(advLim)}
                      </div>
                    )}

                    {practice && (
                      <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--aq-gold)' }}>Practice Questions (Easy & Medium)</h3>
                        {renderTextOrItems(practice)}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
