import { apiRequest } from './api';

export const quizService = {
  async getTopics() {
    const res = await apiRequest('quizzes/topics', { method: 'GET' });
    return res.data;
  },

  async getTopicQuiz(topicSlug, difficulty = 'easy') {
    const res = await apiRequest(`quizzes/topic/${topicSlug}`, {
      method: 'GET',
      queryParams: { difficulty },
    });
    return res.data;
  },

  async validateAnswer(quizId, questionId, selectedOptionId) {
    const res = await apiRequest(`quizzes/topic/${quizId}/answer`, {
      method: 'POST',
      body: { question_id: questionId, option_id: selectedOptionId },
    });
    return res.data;
  },

  async submitQuiz(quizId, answers, timeSpentSeconds = 0) {
    const res = await apiRequest(`quizzes/topic/${quizId}/submit`, {
      method: 'POST',
      body: { answers, time_spent_seconds: timeSpentSeconds },
    });
    return res.data;
  },

  async getHistory() {
    const res = await apiRequest('quizzes/history', { method: 'GET' });
    return res.data;
  },

  async getLessonQuiz(lessonId) {
    const res = await apiRequest(`quizzes/lesson/${lessonId}`, { method: 'GET' });
    return res.data;
  },

  async submitLessonQuiz(quizId, answers, timeSpentSeconds = 0) {
    const res = await apiRequest(`quizzes/${quizId}/submit`, {
      method: 'POST',
      body: { answers, time_spent_seconds: timeSpentSeconds },
    });
    return res.data;
  },
};

