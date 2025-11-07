// background.js - F.O.C.U.S. Service Worker (Manifest V3)
// CRITICAL: This is a service worker - it sleeps after 30 seconds
// ALL state must be stored in chrome.storage, NEVER in variables

import {
  getSettings,
  getTasks,
  getStrikes,
  setStrikes,
  resetStrikes,
  addBlockedSite,
  clearBlockedSites,
  isBlocked,
  incrementTasksCompleted
} from './utils/storage.js';

import {
  speak,
  getStrikeOneMessage,
  getStrikeTwoMessage,
  getTaskCompleteMessage,
  getFirstTaskMessage,
  getHourlyUpdateMessage,
  getNoTasksMessage,
  getStatusMessage,
  getNextTaskMessage,
  getBreakEvaluationMessage
} from './utils/voice.js';

import {
  isDistractingSite,
  extractDomain
} from './utils/siteClassifier.js';

console.log('[F.O.C.U.S.] Service worker loading...');

// Initialize storage on install
chrome.runtime.onInstalled.addListener(async (details) => {
  console.log('[F.O.C.U.S.] Extension installed/updated:', details.reason);

  // Initialize default settings if they don't exist
  const result = await chrome.storage.local.get('settings');

  if (!result.settings) {
    await chrome.storage.local.set({
      settings: {
        openaiApiKey: '',
        distractingSites: [
          'discord.com',
          'reddit.com',
          'youtube.com',
          'twitter.com',
          'x.com',
          'facebook.com',
          'instagram.com',
          'tiktok.com',
          'twitch.tv',
          'netflix.com'
        ],
        productiveSites: [
          'github.com',
          'stackoverflow.com',
          'developer.mozilla.org',
          'docs.python.org',
          'nodejs.org'
        ],
        strikeResetMinutes: 60,
        blockDurationMinutes: 30,
        voiceEnabled: true,
        voiceSpeed: 1.0,
        rickModeFrequency: 30
      },
      tasks: [],
      strikes: { count: 0, lastStrike: null, lastReset: Date.now() },
      blockedSites: [],
      analytics: {
        todayStats: {
          date: new Date().toISOString().split('T')[0],
          productiveMinutes: 0,
          distractingMinutes: 0,
          neutralMinutes: 0,
          tasksCompleted: 0
        }
      }
    });
    console.log('[F.O.C.U.S.] Default settings initialized');
  }

  // Setup alarms
  await setupAlarms();
});

// Setup alarms (service worker safe)
async function setupAlarms() {
  await chrome.alarms.clearAll();

  // Hourly check-in
  chrome.alarms.create('hourlyCheckIn', {
    periodInMinutes: 60
  });

  // Strike reset check every 5 minutes
  chrome.alarms.create('strikeResetCheck', {
    periodInMinutes: 5
  });

  // No-task check-in every 45 minutes
  chrome.alarms.create('noTaskCheckIn', {
    periodInMinutes: 45
  });

  console.log('[F.O.C.U.S.] Alarms configured');
}

// Handle alarm events
chrome.alarms.onAlarm.addListener(async (alarm) => {
  console.log('[F.O.C.U.S.] Alarm triggered:', alarm.name);

  if (alarm.name === 'hourlyCheckIn') {
    await handleHourlyCheckIn();
  } else if (alarm.name === 'strikeResetCheck') {
    await checkStrikeReset();
  } else if (alarm.name === 'noTaskCheckIn') {
    await handleNoTaskCheckIn();
  }
});

// Hourly progress update
async function handleHourlyCheckIn() {
  const tasks = await getTasks();
  const incomplete = tasks.filter(t => !t.completed);

  if (incomplete.length > 0) {
    const completed = tasks.filter(t => t.completed).length;
    const total = tasks.length;
    const message = getHourlyUpdateMessage(completed, total);
    await speak(message);
  }
}

// Check if strikes should reset
async function checkStrikeReset() {
  const strikes = await getStrikes();
  const settings = await getSettings();

  if (strikes.count > 0 && strikes.lastStrike) {
    const minutesSince = (Date.now() - strikes.lastStrike) / 60000;
    const resetTime = settings.strikeResetMinutes || 60;

    if (minutesSince >= resetTime) {
      console.log('[F.O.C.U.S.] Strikes reset after good behavior');
      await resetStrikes();
      await speak('Strikes reset. Good behavior noted, Yahya.');
    }
  }
}

// No-task check-in
async function handleNoTaskCheckIn() {
  const tasks = await getTasks();
  const incomplete = tasks.filter(t => !t.completed);

  if (incomplete.length === 0) {
    const message = getNoTasksMessage();
    await speak(message);
  }
}

// Tab activated listener
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  try {
    const tab = await chrome.tabs.get(activeInfo.tabId);
    if (tab.url) {
      await handleTabChange(tab);
    }
  } catch (error) {
    console.error('[F.O.C.U.S.] Error on tab activated:', error);
  }
});

// Tab updated listener
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.active && tab.url) {
    await handleTabChange(tab);
  }
});

// Main tab change handler
async function handleTabChange(tab) {
  if (!tab.url) return;

  // Skip chrome:// pages
  if (tab.url.startsWith('chrome://') || tab.url.startsWith('chrome-extension://')) {
    return;
  }

  const domain = extractDomain(tab.url);
  if (!domain) return;

  console.log('[F.O.C.U.S.] Tab changed to:', domain);

  // Check if site is currently blocked
  const blockInfo = await isBlocked(domain);
  if (blockInfo) {
    console.log('[F.O.C.U.S.] Blocked site detected:', domain);
    const blockedUrl = chrome.runtime.getURL('blocked.html') +
                       '?site=' + encodeURIComponent(domain) +
                       '&until=' + blockInfo.blockedUntil;
    await chrome.tabs.update(tab.id, { url: blockedUrl });
    return;
  }

  // Check if we have tasks (no tasks = no blocking)
  const tasks = await getTasks();
  const hasTasks = tasks.some(t => !t.completed);

  if (!hasTasks) {
    return; // Observer mode - no blocking
  }

  // Check if site is distracting
  if (await isDistractingSite(domain)) {
    await handleDistraction(tab, domain);
  }
}

// Handle distracting site visit
async function handleDistraction(tab, domain) {
  const strikes = await getStrikes();
  const settings = await getSettings();

  // Check if strikes should reset
  if (strikes.lastStrike) {
    const minutesSince = (Date.now() - strikes.lastStrike) / 60000;
    const resetTime = settings.strikeResetMinutes || 60;

    if (minutesSince >= resetTime) {
      await resetStrikes();
      const freshStrikes = await getStrikes();
      return await handleDistraction(tab, domain);
    }
  }

  // Increment strikes
  const newCount = strikes.count + 1;
  await setStrikes({
    count: newCount,
    lastStrike: Date.now(),
    lastReset: strikes.lastReset
  });

  if (newCount === 1) {
    // FIRST STRIKE - Warning
    console.log('[F.O.C.U.S.] FIRST STRIKE:', domain);

    const message = getStrikeOneMessage(domain);
    await speak(message);

    // Show warning overlay
    try {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: showWarningOverlay,
        args: [domain]
      });
    } catch (error) {
      console.error('[F.O.C.U.S.] Could not inject warning:', error);
    }

  } else if (newCount >= 2) {
    // SECOND STRIKE - BLOCK
    console.log('[F.O.C.U.S.] SECOND STRIKE - BLOCKING:', domain);

    // Determine Rick mode
    const useRick = Math.random() * 100 < (settings.rickModeFrequency || 30);
    const blockDuration = settings.blockDurationMinutes || 30;
    const message = getStrikeTwoMessage(domain, blockDuration, useRick);

    await speak(message);

    // Close the tab
    try {
      await chrome.tabs.remove(tab.id);
    } catch (error) {
      console.error('[F.O.C.U.S.] Error closing tab:', error);
    }

    // Block the site
    await addBlockedSite(domain, blockDuration);
  }
}

// Function injected into pages (must be self-contained, NO imports)
function showWarningOverlay(domain) {
  // Remove existing warning if present
  const existing = document.getElementById('focus-warning-overlay');
  if (existing) {
    existing.remove();
  }

  const overlay = document.createElement('div');
  overlay.id = 'focus-warning-overlay';
  overlay.style.cssText = `
    position: fixed !important;
    top: 0 !important;
    left: 0 !important;
    width: 100vw !important;
    height: 100vh !important;
    z-index: 2147483647 !important;
    pointer-events: none !important;
    animation: focusFadeIn 0.5s ease-out !important;
  `;

  const border = document.createElement('div');
  border.style.cssText = `
    position: absolute !important;
    top: 0 !important;
    left: 0 !important;
    width: 100% !important;
    height: 100% !important;
    border: 20px solid #ff0055 !important;
    box-sizing: border-box !important;
    box-shadow: inset 0 0 100px rgba(255, 0, 85, 0.5) !important;
    animation: focusPulseBorder 1s ease-in-out infinite !important;
  `;

  const message = document.createElement('div');
  message.style.cssText = `
    position: absolute !important;
    top: 50px !important;
    left: 50% !important;
    transform: translateX(-50%) !important;
    background: linear-gradient(135deg, #ff0055, #ff6b00) !important;
    color: #ffffff !important;
    padding: 30px 60px !important;
    font-family: 'Courier New', monospace !important;
    font-size: 28px !important;
    font-weight: bold !important;
    border-radius: 10px !important;
    box-shadow: 0 10px 40px rgba(255, 0, 85, 0.8) !important;
    text-align: center !important;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5) !important;
    animation: focusShake 0.5s ease-in-out !important;
  `;
  message.innerHTML = `
    ⚠️ F.O.C.U.S. WARNING ⚠️<br>
    <span style="font-size: 20px; margin-top: 15px; display: block;">
      STRIKE ONE: ${domain}
    </span>
    <span style="font-size: 16px; margin-top: 10px; display: block; font-weight: normal;">
      You have tasks to complete. Get back to work, Yahya.
    </span>
  `;

  const style = document.createElement('style');
  style.textContent = `
    @keyframes focusFadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes focusPulseBorder {
      0%, 100% { border-color: #ff0055; box-shadow: inset 0 0 100px rgba(255, 0, 85, 0.5); }
      50% { border-color: #ff6b00; box-shadow: inset 0 0 150px rgba(255, 107, 0, 0.7); }
    }
    @keyframes focusShake {
      0%, 100% { transform: translateX(-50%) translateY(0); }
      25% { transform: translateX(-50%) translateY(-10px); }
      75% { transform: translateX(-50%) translateY(10px); }
    }
  `;

  overlay.appendChild(border);
  overlay.appendChild(message);
  document.head.appendChild(style);
  document.body.appendChild(overlay);

  setTimeout(() => {
    if (overlay.parentNode) overlay.remove();
    if (style.parentNode) style.remove();
  }, 5000);
}

// Message listener for popup/options communication
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('[F.O.C.U.S.] Message received:', request.action);

  handleMessage(request).then(response => {
    sendResponse(response);
  }).catch(error => {
    console.error('[F.O.C.U.S.] Message handler error:', error);
    sendResponse({ success: false, error: error.message });
  });

  return true; // Keep channel open for async response
});

// Message handler
async function handleMessage(request) {
  switch (request.action) {
    case 'taskCompleted':
      return await handleTaskCompleted(request.taskText);

    case 'firstTaskAdded':
      return await handleFirstTaskAdded();

    case 'getStatus':
      return await getSystemStatus();

    case 'chatMessage':
      return await handleChatMessage(request.message);

    case 'testVoice':
      await speak(request.text || 'F.O.C.U.S. voice test successful. All systems operational, Yahya.');
      return { success: true };

    default:
      return { success: false, error: 'Unknown action' };
  }
}

// Handle task completion
async function handleTaskCompleted(taskText) {
  console.log('[F.O.C.U.S.] Task completed:', taskText);

  // Reset strikes
  await resetStrikes();

  // Unblock all sites
  await clearBlockedSites();

  // Increment analytics
  await incrementTasksCompleted();

  // Play celebration
  const settings = await getSettings();
  const useRick = Math.random() * 100 < (settings.rickModeFrequency || 30);
  const message = getTaskCompleteMessage(taskText, useRick);
  await speak(message);

  return { success: true };
}

// Handle first task added
async function handleFirstTaskAdded() {
  console.log('[F.O.C.U.S.] First task added - protocols engaged');

  const message = getFirstTaskMessage();
  await speak(message);

  return { success: true };
}

// Get system status
async function getSystemStatus() {
  const tasks = await getTasks();
  const strikes = await getStrikes();
  const analytics = await chrome.storage.local.get('analytics').then(r => r.analytics);

  const stats = analytics?.todayStats || {};

  return {
    success: true,
    tasksTotal: tasks.length,
    tasksCompleted: tasks.filter(t => t.completed).length,
    strikes: strikes.count,
    productiveMinutes: stats.productiveMinutes || 0,
    distractingMinutes: stats.distractingMinutes || 0
  };
}

// Handle chat messages
async function handleChatMessage(message) {
  const lowerMessage = message.toLowerCase().trim();

  if (lowerMessage.includes('status') || lowerMessage.includes('how am i doing')) {
    const status = await getSystemStatus();
    const response = getStatusMessage(status);
    await speak(response);
    return { success: true, response };

  } else if (lowerMessage.includes('next') || lowerMessage.includes("what's next")) {
    const tasks = await getTasks();
    const nextTask = tasks.find(t => !t.completed);
    const response = getNextTaskMessage(nextTask?.text);
    await speak(response);
    return { success: true, response };

  } else if (lowerMessage.includes('break')) {
    const tasks = await getTasks();
    const completed = tasks.filter(t => t.completed).length;
    const total = tasks.length;
    const ratio = total > 0 ? completed / total : 0;
    const response = getBreakEvaluationMessage(ratio);
    await speak(response);
    return { success: true, response };

  } else {
    const response = 'Command not recognized. Try: status, next, or break.';
    await speak(response);
    return { success: true, response };
  }
}

console.log('[F.O.C.U.S.] Service worker loaded successfully');
