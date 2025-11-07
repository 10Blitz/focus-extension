// utils/storage.js - Chrome storage helpers with ES6 exports

export async function getSettings() {
  const result = await chrome.storage.local.get('settings');
  return result.settings || {};
}

export async function updateSettings(updates) {
  const current = await getSettings();
  const newSettings = { ...current, ...updates };
  await chrome.storage.local.set({ settings: newSettings });
  return newSettings;
}

export async function getTasks() {
  const result = await chrome.storage.local.get('tasks');
  return result.tasks || [];
}

export async function addTask(taskText) {
  const tasks = await getTasks();
  const wasEmpty = tasks.length === 0;

  const newTask = {
    id: Date.now().toString(),
    text: taskText,
    completed: false,
    createdAt: Date.now(),
    completedAt: null
  };

  tasks.push(newTask);
  await chrome.storage.local.set({ tasks });

  return { task: newTask, wasEmpty };
}

export async function completeTask(taskId) {
  const tasks = await getTasks();
  const task = tasks.find(t => t.id === taskId);

  if (task && !task.completed) {
    task.completed = true;
    task.completedAt = Date.now();
    await chrome.storage.local.set({ tasks });
    return task;
  }

  return null;
}

export async function deleteTask(taskId) {
  const tasks = await getTasks();
  const filtered = tasks.filter(t => t.id !== taskId);
  await chrome.storage.local.set({ tasks: filtered });
  return filtered;
}

export async function getStrikes() {
  const result = await chrome.storage.local.get('strikes');
  return result.strikes || { count: 0, lastStrike: null, lastReset: Date.now() };
}

export async function setStrikes(strikes) {
  await chrome.storage.local.set({ strikes });
  return strikes;
}

export async function resetStrikes() {
  const strikes = { count: 0, lastStrike: null, lastReset: Date.now() };
  await chrome.storage.local.set({ strikes });
  return strikes;
}

export async function getBlockedSites() {
  const result = await chrome.storage.local.get('blockedSites');
  return result.blockedSites || [];
}

export async function addBlockedSite(domain, durationMinutes) {
  const blockedSites = await getBlockedSites();
  const blockedUntil = Date.now() + (durationMinutes * 60 * 1000);

  // Remove existing block for this domain
  const filtered = blockedSites.filter(site => site.url !== domain);

  filtered.push({
    url: domain,
    blockedUntil
  });

  await chrome.storage.local.set({ blockedSites: filtered });
  return { url: domain, blockedUntil };
}

export async function clearBlockedSites() {
  await chrome.storage.local.set({ blockedSites: [] });
}

export async function isBlocked(domain) {
  const blockedSites = await getBlockedSites();
  const now = Date.now();

  // Clean expired blocks
  const active = blockedSites.filter(site => site.blockedUntil > now);

  if (active.length !== blockedSites.length) {
    await chrome.storage.local.set({ blockedSites: active });
  }

  return active.find(site => domain.includes(site.url) || site.url.includes(domain));
}

export async function getAnalytics() {
  const result = await chrome.storage.local.get('analytics');
  const today = new Date().toISOString().split('T')[0];

  if (!result.analytics || result.analytics.todayStats?.date !== today) {
    // Initialize fresh stats for today
    const analytics = {
      todayStats: {
        date: today,
        productiveMinutes: 0,
        distractingMinutes: 0,
        neutralMinutes: 0,
        tasksCompleted: 0,
        sitesVisited: {},
        lastUpdate: Date.now()
      }
    };
    await chrome.storage.local.set({ analytics });
    return analytics;
  }

  return result.analytics;
}

export async function updateAnalytics(updates) {
  const analytics = await getAnalytics();
  analytics.todayStats = { ...analytics.todayStats, ...updates };
  await chrome.storage.local.set({ analytics });
  return analytics;
}

export async function incrementTasksCompleted() {
  const analytics = await getAnalytics();
  analytics.todayStats.tasksCompleted = (analytics.todayStats.tasksCompleted || 0) + 1;
  await chrome.storage.local.set({ analytics });
  return analytics;
}
