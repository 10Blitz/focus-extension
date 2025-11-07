// options/options.js

// Get all elements
const apiKeyInput = document.getElementById('apiKey');
const userNameInput = document.getElementById('userName');
const communicationStyleSelect = document.getElementById('communicationStyle');
const strictnessLevelSlider = document.getElementById('strictnessLevel');
const strictnessLevelValue = document.getElementById('strictnessLevelValue');
const voiceEnabledToggle = document.getElementById('voiceEnabled');
const voiceSpeedSlider = document.getElementById('voiceSpeed');
const voiceSpeedValue = document.getElementById('voiceSpeedValue');
const strikeResetInput = document.getElementById('strikeReset');
const blockDurationInput = document.getElementById('blockDuration');
const checkInIntervalInput = document.getElementById('checkInInterval');
const distractingSitesTextarea = document.getElementById('distractingSites');
const productiveSitesTextarea = document.getElementById('productiveSites');
const testVoiceBtn = document.getElementById('testVoiceBtn');
const saveBtn = document.getElementById('saveBtn');
const clearDataBtn = document.getElementById('clearDataBtn');
const saveStatus = document.getElementById('saveStatus');

// Load settings on page load
document.addEventListener('DOMContentLoaded', loadSettings);

// Slider value updates
strictnessLevelSlider.addEventListener('input', () => {
  strictnessLevelValue.textContent = strictnessLevelSlider.value;
});

voiceSpeedSlider.addEventListener('input', () => {
  voiceSpeedValue.textContent = `${voiceSpeedSlider.value}x`;
});

strikeResetInput.addEventListener('input', () => {
  document.getElementById('strikeResetValue').textContent = `${strikeResetInput.value} min`;
});

blockDurationInput.addEventListener('input', () => {
  document.getElementById('blockDurationValue').textContent = `${blockDurationInput.value} min`;
});

checkInIntervalInput.addEventListener('input', () => {
  document.getElementById('checkInIntervalValue').textContent = `${checkInIntervalInput.value} min`;
});

// Button listeners
testVoiceBtn.addEventListener('click', testVoice);
saveBtn.addEventListener('click', saveSettings);
clearDataBtn.addEventListener('click', clearAllData);

// Load settings from storage
async function loadSettings() {
  try {
    const result = await chrome.storage.local.get('settings');
    const settings = result.settings || {};

    // API Key
    apiKeyInput.value = settings.openaiApiKey || '';

    // Personalization
    userNameInput.value = settings.userName || '';
    communicationStyleSelect.value = settings.communicationStyle || 'professional';
    strictnessLevelSlider.value = settings.strictnessLevel || 3;
    strictnessLevelValue.textContent = strictnessLevelSlider.value;

    // Voice settings
    voiceEnabledToggle.checked = settings.voiceEnabled !== false;
    voiceSpeedSlider.value = settings.voiceSpeed || 1.0;
    voiceSpeedValue.textContent = `${voiceSpeedSlider.value}x`;

    // Timing
    strikeResetInput.value = settings.strikeResetMinutes || 60;
    document.getElementById('strikeResetValue').textContent = `${strikeResetInput.value} min`;
    blockDurationInput.value = settings.blockDurationMinutes || 30;
    document.getElementById('blockDurationValue').textContent = `${blockDurationInput.value} min`;
    checkInIntervalInput.value = settings.checkInIntervalMinutes || 45;
    document.getElementById('checkInIntervalValue').textContent = `${checkInIntervalInput.value} min`;

    // Site lists
    const defaultDistracting = [
      'discord.com', 'reddit.com', 'youtube.com', 'twitter.com',
      'x.com', 'instagram.com', 'facebook.com', 'tiktok.com', 'twitch.tv'
    ];
    const defaultProductive = [
      'github.com', 'stackoverflow.com', 'notion.so', 'docs.google.com', 'claude.ai'
    ];

    distractingSitesTextarea.value = (settings.distractingSites || defaultDistracting).join('\n');
    productiveSitesTextarea.value = (settings.productiveSites || defaultProductive).join('\n');

    console.log('[F.O.C.U.S.] Settings loaded');
  } catch (error) {
    console.error('[F.O.C.U.S.] Error loading settings:', error);
  }
}

// Save settings to storage
async function saveSettings() {
  try {
    saveBtn.textContent = 'SAVING...';
    saveBtn.disabled = true;

    // Parse site lists (handle both newline and comma separated)
    const distractingSites = distractingSitesTextarea.value
      .split(/[\n,]/)
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const productiveSites = productiveSitesTextarea.value
      .split(/[\n,]/)
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const settings = {
      openaiApiKey: apiKeyInput.value.trim(),
      userName: userNameInput.value.trim(),
      communicationStyle: communicationStyleSelect.value,
      strictnessLevel: parseInt(strictnessLevelSlider.value),
      voiceEnabled: voiceEnabledToggle.checked,
      voiceSpeed: parseFloat(voiceSpeedSlider.value),
      strikeResetMinutes: parseInt(strikeResetInput.value),
      blockDurationMinutes: parseInt(blockDurationInput.value),
      checkInIntervalMinutes: parseInt(checkInIntervalInput.value),
      distractingSites,
      productiveSites
    };

    await chrome.storage.local.set({ settings });

    // Show success message
    saveStatus.classList.add('show');
    setTimeout(() => {
      saveStatus.classList.remove('show');
    }, 3000);

    saveBtn.textContent = '💾 SAVE SETTINGS';
    saveBtn.disabled = false;

    console.log('[F.O.C.U.S.] Settings saved');
  } catch (error) {
    console.error('[F.O.C.U.S.] Error saving settings:', error);
    alert('Error saving settings: ' + error.message);
    saveBtn.textContent = '💾 SAVE SETTINGS';
    saveBtn.disabled = false;
  }
}

// Test voice with OpenAI API
async function testVoice() {
  try {
    const apiKey = apiKeyInput.value.trim();

    if (!apiKey) {
      alert('Please enter your OpenAI API key first!');
      return;
    }

    if (!apiKey.startsWith('sk-')) {
      alert('Invalid API key format. OpenAI keys start with "sk-"');
      return;
    }

    testVoiceBtn.textContent = 'TESTING...';
    testVoiceBtn.disabled = true;

    console.log('[F.O.C.U.S.] Testing voice...');

    // Call OpenAI TTS API
    const response = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'tts-1',
        voice: 'onyx',
        input: 'F.O.C.U.S. voice test successful. Forced Operational Cognitive Utility System online.',
        speed: parseFloat(voiceSpeedSlider.value)
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'API request failed');
    }

    // Play audio
    const audioBlob = await response.blob();
    const audioUrl = URL.createObjectURL(audioBlob);
    const audio = new Audio(audioUrl);

    audio.onended = () => {
      URL.revokeObjectURL(audioUrl);
      testVoiceBtn.textContent = 'TEST VOICE';
      testVoiceBtn.disabled = false;
    };

    audio.onerror = () => {
      throw new Error('Audio playback failed');
    };

    await audio.play();

    console.log('[F.O.C.U.S.] Voice test successful');

  } catch (error) {
    console.error('[F.O.C.U.S.] Voice test failed:', error);
    alert('Voice test failed: ' + error.message);
    testVoiceBtn.textContent = 'TEST VOICE';
    testVoiceBtn.disabled = false;
  }
}

// Clear all data
async function clearAllData() {
  const confirmed = confirm(
    '⚠️ WARNING ⚠️\n\n' +
    'This will delete:\n' +
    '- All tasks\n' +
    '- All analytics data\n' +
    '- Strike history\n' +
    '- Blocked sites\n\n' +
    'Settings will be preserved.\n\n' +
    'Are you sure?'
  );

  if (!confirmed) return;

  try {
    const result = await chrome.storage.local.get('settings');
    const settings = result.settings;

    await chrome.storage.local.clear();
    await chrome.storage.local.set({
      settings,
      tasks: [],
      strikes: { count: 0, lastStrike: null, lastReset: Date.now() },
      blockedSites: [],
      analytics: {
        todayStats: {
          date: new Date().toISOString().split('T')[0],
          productiveMinutes: 0,
          distractingMinutes: 0,
          tasksCompleted: 0,
          sitesVisited: []
        }
      }
    });

    alert('✅ All data cleared! Settings preserved.');
    console.log('[F.O.C.U.S.] Data cleared');
  } catch (error) {
    console.error('[F.O.C.U.S.] Error clearing data:', error);
    alert('Error clearing data: ' + error.message);
  }
}
