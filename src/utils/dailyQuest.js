// Mirrors Android DailyQuestConfig.kt + DailyQuestProgressManager.kt

export const DAILY_QUEST_CATALOG = {
  quest_binary_search: {
    questId: 'quest_binary_search',
    title: 'Find it. Faster.',
    description:
      "Master how Binary Search halves the search space on every comparison to locate targets in O(log n) time. Complete the lesson and step through the interactive visualization to finish today's quest.",
    algorithmName: 'Binary Search',
    topicId: 'binary_search',
    lessonTopicId: 3,
    lessonId: 2,
    visualizerId: 'binary-search',
    catalogueSubtopicId: 'search_binary',
  },
  quest_bubble_sort: {
    questId: 'quest_bubble_sort',
    title: 'Bubble to the Top.',
    description:
      "Understand how Bubble Sort repeatedly compares and swaps adjacent elements until the array is sorted. Complete the lesson and step through the interactive visualization to finish today's quest.",
    algorithmName: 'Bubble Sort',
    topicId: 'bubble_sort',
    lessonTopicId: 4,
    lessonId: 401,
    visualizerId: 'bubble-sort',
    catalogueSubtopicId: 'sort_bubble',
  },
};

const ALL_QUESTS = [
  DAILY_QUEST_CATALOG.quest_binary_search,
  DAILY_QUEST_CATALOG.quest_bubble_sort,
];

const STORAGE_KEY = 'algoquest_daily_quest_state_v1';

export function currentLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getQuestForDate(dateKey = currentLocalDateKey()) {
  const parts = dateKey.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    return DAILY_QUEST_CATALOG.quest_binary_search;
  }
  const utcDay = Math.floor(Date.UTC(parts[0], parts[1] - 1, parts[2]) / 86400000);
  const idx = ((utcDay % ALL_QUESTS.length) + ALL_QUESTS.length) % ALL_QUESTS.length;
  return ALL_QUESTS[idx];
}

export function getQuestById(questId) {
  return ALL_QUESTS.find((q) => q.questId === questId) || getQuestForDate();
}

function readStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { progress: {}, history: {} };
  } catch {
    return { progress: {}, history: {} };
  }
}

function writeStore(store) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore quota errors
  }
}

function userKey(userId) {
  return String(userId || 'guest');
}

function normalizeProgress(raw) {
  const introViewed = Boolean(raw?.introViewed);
  const learnCompleted = Boolean(raw?.learnCompleted);
  const visualizeCompleted = Boolean(raw?.visualizeCompleted);
  const questCompleted = Boolean(raw?.questCompleted);
  const completedCount = [introViewed, learnCompleted, visualizeCompleted, questCompleted].filter(Boolean).length;
  return {
    introViewed,
    learnCompleted,
    visualizeCompleted,
    questCompleted,
    completedCount,
    totalSteps: 4,
    progressPercent: Math.round((completedCount / 4) * 100),
  };
}

export function getQuestProgress(userId, questId = getQuestForDate().questId, dateKey = currentLocalDateKey()) {
  const store = readStore();
  const u = userKey(userId);
  const entry = store.progress?.[u]?.[`${dateKey}|${questId}`];
  return normalizeProgress(entry);
}

function updateProgress(userId, questId, dateKey, updater) {
  const store = readStore();
  const u = userKey(userId);
  const key = `${dateKey}|${questId}`;
  if (!store.progress[u]) store.progress[u] = {};
  const prev = normalizeProgress(store.progress[u][key]);
  const next = normalizeProgress(updater(prev));
  store.progress[u][key] = {
    introViewed: next.introViewed,
    learnCompleted: next.learnCompleted,
    visualizeCompleted: next.visualizeCompleted,
    questCompleted: next.questCompleted,
  };
  if (next.questCompleted) {
    if (!store.history[u]) store.history[u] = [];
    const exists = store.history[u].some((h) => h.dateKey === dateKey && h.questId === questId);
    if (!exists) {
      store.history[u].unshift({
        dateKey,
        questId,
        completedAt: new Date().toISOString(),
      });
    }
  }
  writeStore(store);
  return next;
}

export function markQuestIntroViewed(userId, questId = getQuestForDate().questId, dateKey = currentLocalDateKey()) {
  return updateProgress(userId, questId, dateKey, (p) => ({
    ...p,
    introViewed: true,
  }));
}

export function markQuestLearnCompleted(userId, questId = getQuestForDate().questId, dateKey = currentLocalDateKey()) {
  return updateProgress(userId, questId, dateKey, (p) => ({
    ...p,
    introViewed: true,
    learnCompleted: true,
  }));
}

export function markQuestVisualizeCompleted(userId, questId = getQuestForDate().questId, dateKey = currentLocalDateKey()) {
  return updateProgress(userId, questId, dateKey, (p) => {
    const allDone = p.learnCompleted;
    return {
      ...p,
      introViewed: true,
      visualizeCompleted: true,
      questCompleted: allDone || p.questCompleted,
    };
  });
}

export function markQuestCompleted(userId, questId = getQuestForDate().questId, dateKey = currentLocalDateKey()) {
  return updateProgress(userId, questId, dateKey, (p) => ({
    ...p,
    introViewed: true,
    questCompleted: p.learnCompleted && p.visualizeCompleted ? true : p.questCompleted,
  }));
}

export function getQuestHistory(userId) {
  const store = readStore();
  const u = userKey(userId);
  const list = Array.isArray(store.history?.[u]) ? store.history[u] : [];
  return list.filter((item) => getQuestForDate(item.dateKey).questId === item.questId);
}

export function getActiveQuestStep(progress) {
  if (!progress.introViewed) return 1;
  if (!progress.learnCompleted) return 2;
  if (!progress.visualizeCompleted) return 3;
  return 4;
}
