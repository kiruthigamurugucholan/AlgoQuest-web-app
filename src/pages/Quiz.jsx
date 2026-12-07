import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ChevronLeft, ChevronRight, Clock, Trophy, XCircle } from 'lucide-react';
import { quizService } from '../services/quizService';
import { useAuth } from '../context/AuthContext';
import { ErrorState, LoadingState } from '../components/common/StateFeedback';

export default function Quiz() {
  const { topicSlug, difficulty } = useParams();
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const startTimeRef = useRef(Date.now());
  const [elapsedSec, setElapsedSec] = useState(0);

  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [feedbackMap, setFeedbackMap] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const loadQuiz = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await quizService.getTopicQuiz(topicSlug, difficulty);
      const qObj = data?.quiz || data;
      const qList = data?.questions || qObj?.questions || [];
      setQuiz(qObj);
      setQuestions(qList);
    } catch (err) {
      setError(err.message || 'Failed to load quiz.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    startTimeRef.current = Date.now();
    setElapsedSec(0);
    loadQuiz();
  }, [topicSlug, difficulty]);

  useEffect(() => {
    if (loading || result) return;
    const timer = setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startTimeRef.current) / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, [loading, result]);

  const handleSelectOption = async (question, optionId) => {
    if (result || feedbackMap[question.id]) return;
    setAnswers((prev) => ({ ...prev, [question.id]: optionId }));
    if (quiz?.id) {
      try {
        const res = await quizService.validateAnswer(quiz.id, question.id, optionId);
        setFeedbackMap((prev) => ({ ...prev, [question.id]: res }));
      } catch {
        // Validation feedback is optional if endpoint returns error
      }
    }
  };

  const handleSubmit = async () => {
    if (!quiz?.id) return;
    setSubmitting(true);
    setError('');
    try {
      const formatted = Object.entries(answers).map(([qId, selectedId]) => ({
        question_id: Number(qId),
        option_id: Number(selectedId),
      }));
      const finalSec = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
      const res = await quizService.submitQuiz(quiz.id, formatted, finalSec);
      setResult(res);
      refreshUser();
    } catch (err) {
      setError(err.message || 'Failed to submit quiz.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="aq-page"><LoadingState message="Loading quiz questions..." /></div>;
  if (error && questions.length === 0) return <div className="aq-page"><ErrorState message={error} onRetry={loadQuiz} /></div>;

  if (result) {
    const totalQ = result.total_questions ?? questions.length;
    const correctQ = result.correct_count ?? result.correct_answers ?? result.score ?? 0;
    const incorrectQ = Math.max(0, totalQ - correctQ);
    const scorePct = result.percentage ?? result.score_percent ?? (totalQ > 0 ? Math.round((correctQ / totalQ) * 100) : 0);
    const passed = result.passed ?? scorePct >= 60;
    return (
      <div className="aq-page" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="aq-card" style={{ textAlign: 'center', padding: 32, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <Trophy size={42} color={passed ? 'var(--aq-green)' : 'var(--aq-gold)'} />
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700 }}>{passed ? 'Quiz Passed!' : 'Quiz Completed'}</h1>
          <div style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--aq-cyan)' }}>{scorePct}%</div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', fontSize: '0.88rem', color: 'var(--aq-text-secondary)' }}>
            <span>Total: {totalQ}</span>
            <span style={{ color: 'var(--aq-green)' }}>Correct: {correctQ}</span>
            <span style={{ color: 'var(--aq-red)' }}>Incorrect: {incorrectQ}</span>
          </div>
          <p style={{ color: 'var(--aq-text-secondary)', fontSize: '0.92rem' }}>
            XP Awarded: +{result.xp_awarded ?? 0} XP
          </p>
          <div style={{ display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              className="aq-btn-secondary"
              onClick={() => {
                setResult(null);
                setAnswers({});
                setFeedbackMap({});
                setCurrentIdx(0);
                startTimeRef.current = Date.now();
                setElapsedSec(0);
              }}
            >
              Retry Quiz
            </button>
            <button className="aq-btn-primary" onClick={() => navigate('/quiz-hub')}>Back to Quiz Hub</button>
            <button className="aq-btn-secondary" onClick={() => navigate('/')}>Go to Home</button>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[currentIdx];
  if (!question) {
    return (
      <div className="aq-page">
        <ErrorState message="No questions found for this topic and difficulty." onRetry={() => navigate('/quiz-hub')} />
      </div>
    );
  }

  const rawOptions = Array.isArray(question.options) ? question.options : [];
  const options = [...rawOptions].sort((a, b) => (a.order_index ?? 0) - (b.order_index ?? 0));

  const selected = answers[question.id];
  const fb = feedbackMap[question.id];

  return (
    <div className="aq-page" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <button className="aq-btn-secondary" onClick={() => navigate('/quiz-hub')}>
          <ArrowLeft size={16} /> Quiz Hub
        </button>
        <span className="aq-badge aq-badge-cyan" style={{ textTransform: 'capitalize' }}>
          {quiz?.title || topicSlug} • {difficulty}
        </span>
      </div>

      <div className="aq-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, fontSize: '0.85rem', color: 'var(--aq-text-muted)' }}>
          <span>Question {currentIdx + 1} of {questions.length}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <span><Clock size={13} style={{ verticalAlign: 'middle' }} /> {Math.floor(elapsedSec / 60)}:{String(elapsedSec % 60).padStart(2, '0')}</span>
            <span>{Object.keys(answers).length} answered</span>
          </span>
        </div>

        {/* Question Navigator */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {questions.map((q, idx) => {
            const qFb = feedbackMap[q.id];
            const isCurr = idx === currentIdx;
            const isAns = answers[q.id] !== undefined;
            return (
              <button
                key={q.id ?? idx}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                style={{
                  minWidth: 32,
                  height: 30,
                  borderRadius: 8,
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: isCurr ? '2px solid var(--aq-cyan)' : '1px solid var(--aq-border)',
                  background: qFb
                    ? qFb.is_correct
                      ? 'rgba(16,185,129,0.22)'
                      : 'rgba(239,68,68,0.22)'
                    : isAns
                    ? 'rgba(108,92,231,0.25)'
                    : 'rgba(11,15,25,0.7)',
                  color: '#fff',
                }}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        <h2 style={{ fontSize: '1.15rem', lineHeight: 1.5 }}>{question.question_text || question.question}</h2>

        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.14)', border: '1px solid rgba(239, 68, 68, 0.4)',
            color: '#fca5a5', borderRadius: 10, padding: '10px 14px', fontSize: '0.88rem'
          }}>
            {error}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {options.map((opt, idx) => {
            const optionId = opt.id ?? idx;
            const label = String.fromCharCode(65 + idx);
            const text = opt.option_text ?? opt.text ?? '';
            const isSelected = selected === optionId;
            return (
              <button
                key={optionId}
                className={isSelected ? 'aq-btn-primary' : 'aq-btn-secondary'}
                style={{ justifyContent: 'flex-start', textAlign: 'left', padding: '12px 16px' }}
                onClick={() => handleSelectOption(question, optionId)}
              >
                <strong style={{ marginRight: 8 }}>{label}.</strong> {text}
              </button>
            );
          })}
        </div>

        {fb && (
          <div style={{
            padding: 12, borderRadius: 10,
            background: fb.is_correct ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)',
            border: `1px solid ${fb.is_correct ? 'rgba(16,185,129,0.4)' : 'rgba(239,68,68,0.4)'}`,
            fontSize: '0.88rem', display: 'flex', gap: 8, alignItems: 'flex-start'
          }}>
            {fb.is_correct ? <CheckCircle2 size={18} color="var(--aq-green)" /> : <XCircle size={18} color="var(--aq-red)" />}
            <div>
              <strong>{fb.is_correct ? 'Correct!' : 'Incorrect'}</strong>
              {fb.explanation && <p style={{ marginTop: 4, color: 'var(--aq-text-secondary)' }}>{fb.explanation}</p>}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, marginTop: 8 }}>
          <button className="aq-btn-secondary" disabled={currentIdx === 0} onClick={() => setCurrentIdx((i) => i - 1)}>
            <ChevronLeft size={16} /> Previous
          </button>
          {currentIdx < questions.length - 1 ? (
            <button className="aq-btn-primary" onClick={() => setCurrentIdx((i) => i + 1)}>
              Next <ChevronRight size={16} />
            </button>
          ) : (
            <button
              className="aq-btn-primary"
              disabled={submitting || Object.keys(answers).length < questions.length}
              onClick={handleSubmit}
            >
              {submitting ? 'Submitting...' : 'Submit Quiz'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

