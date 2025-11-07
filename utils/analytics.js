// Analytics utilities for tracking time spent on sites

import { getSettings, getAnalytics, updateAnalytics } from './storage.js';

// Extract domain from URL
export function extractDomain(url) {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.replace('www.', '');
  } catch {
    return null;
  }
}

// Classify site as productive, distracting, or neutral
export async function classifySite(domain) {
  if (!domain) return 'neutral';

  const settings = await getSettings();
  const { productiveSites = [], distractingSites = [] } = settings;

  // Check if domain matches any productive site
  for (const site of productiveSites) {
    if (domain.includes(site) || site.includes(domain)) {
      return 'productive';
    }
  }

  // Check if domain matches any distracting site
  for (const site of distractingSites) {
    if (domain.includes(site) || site.includes(domain)) {
      return 'distracting';
    }
  }

  return 'neutral';
}

// Update time tracking for current site
export async function trackTimeOnSite(domain) {
  if (!domain) return;

  const analytics = await getAnalytics();
  if (!analytics) return;

  const { todayStats } = analytics;
  const now = Date.now();
  const lastTracked = todayStats.lastTrackedTime || now;
  const minutesElapsed = Math.floor((now - lastTracked) / 60000);

  // Only track if less than 5 minutes elapsed (prevents huge gaps from sleep/inactivity)
  if (minutesElapsed > 0 && minutesElapsed < 5) {
    const lastSite = todayStats.currentSite;

    if (lastSite) {
      // Classify the last site
      const classification = await classifySite(lastSite);

      // Update total minutes by category
      if (classification === 'productive') {
        todayStats.productiveMinutes += minutesElapsed;
      } else if (classification === 'distracting') {
        todayStats.distractingMinutes += minutesElapsed;
      } else {
        todayStats.neutralMinutes += minutesElapsed;
      }

      // Update per-site tracking
      if (!todayStats.sitesVisited[lastSite]) {
        todayStats.sitesVisited[lastSite] = {
          domain: lastSite,
          minutes: 0,
          visits: 0,
          classification
        };
      }

      todayStats.sitesVisited[lastSite].minutes += minutesElapsed;
    }
  }

  // Update current site and timestamp
  todayStats.currentSite = domain;
  todayStats.lastTrackedTime = now;

  // Increment visit count for this domain
  if (!todayStats.sitesVisited[domain]) {
    const classification = await classifySite(domain);
    todayStats.sitesVisited[domain] = {
      domain,
      minutes: 0,
      visits: 0,
      classification
    };
  }
  todayStats.sitesVisited[domain].visits += 1;

  await updateAnalytics(todayStats);
}

// Get today's statistics
export async function getTodayStats() {
  const analytics = await getAnalytics();
  if (!analytics) return null;

  const { todayStats } = analytics;

  // Convert sitesVisited object to array and sort by time
  const sitesArray = Object.values(todayStats.sitesVisited || {})
    .sort((a, b) => b.minutes - a.minutes);

  return {
    productiveMinutes: todayStats.productiveMinutes || 0,
    distractingMinutes: todayStats.distractingMinutes || 0,
    neutralMinutes: todayStats.neutralMinutes || 0,
    totalMinutes: (todayStats.productiveMinutes || 0) +
                  (todayStats.distractingMinutes || 0) +
                  (todayStats.neutralMinutes || 0),
    topSites: sitesArray.slice(0, 5),
    allSites: sitesArray
  };
}

// Get productivity percentage
export async function getProductivityPercentage() {
  const stats = await getTodayStats();
  if (!stats || stats.totalMinutes === 0) return 0;

  return Math.round((stats.productiveMinutes / stats.totalMinutes) * 100);
}

// Reset daily stats (called at midnight)
export async function resetDailyStats() {
  const today = new Date().toISOString().split('T')[0];
  await updateAnalytics({
    date: today,
    productiveMinutes: 0,
    distractingMinutes: 0,
    neutralMinutes: 0,
    sitesVisited: {},
    lastTrackedTime: Date.now(),
    currentSite: null
  });
}

// Format minutes to human-readable time
export function formatTime(minutes) {
  if (minutes < 60) {
    return `${minutes}m`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
}
