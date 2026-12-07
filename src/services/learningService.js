import { apiRequest } from './api';

export const learningService = {
  async getTopics() {
    const res = await apiRequest('topics', { method: 'GET' });
    return res.data;
  },

  async getTopicDetail(topicId) {
    const res = await apiRequest(`topics/${topicId}`, { method: 'GET' });
    return res.data;
  },

  async completeLesson(lessonId) {
    const res = await apiRequest(`lessons/${lessonId}/complete`, { method: 'POST' });
    return res.data;
  },

  async getAlgorithms() {
    const res = await apiRequest('algorithms', { method: 'GET' });
    return res.data;
  },

  async getCatalogueProgress() {
    const res = await apiRequest('catalogue/progress', { method: 'GET' });
    return res.data;
  },

  async completeCatalogueLesson(lessonId, subtopicId, xpReward = 50) {
    const res = await apiRequest('catalogue/lessons/complete', {
      method: 'POST',
      body: { lesson_id: lessonId, subtopic_id: subtopicId, xp_reward: xpReward },
    });
    return res.data;
  },

  async getLearningResourceTopics() {
    const res = await apiRequest('learning-resources/topics', { method: 'GET' });
    return res.data;
  },

  async getLearningResources(topic, refresh = false) {
    const queryParams = {};
    if (topic) queryParams.topic = topic;
    if (refresh) queryParams.refresh = '1';
    const res = await apiRequest('learning-resources', {
      method: 'GET',
      queryParams: Object.keys(queryParams).length > 0 ? queryParams : undefined,
    });
    return res.data;
  },
};

