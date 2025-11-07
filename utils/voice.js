// utils/voice.js - OpenAI TTS integration with proper API usage

import { getSettings } from './storage.js';

// Queue to prevent overlapping voice messages
let isPlaying = false;
const voiceQueue = [];

export async function speak(text) {
  if (!text || typeof text !== 'string') {
    console.warn('[F.O.C.U.S. Voice] Invalid text:', text);
    return;
  }

  voiceQueue.push(text);
  processQueue();
}

async function processQueue() {
  if (isPlaying || voiceQueue.length === 0) {
    return;
  }

  isPlaying = true;
  const text = voiceQueue.shift();

  try {
    const settings = await getSettings();

    if (!settings.voiceEnabled) {
      console.log('[F.O.C.U.S. Voice] Disabled:', text);
      isPlaying = false;
      processQueue();
      return;
    }

    if (!settings.openaiApiKey || settings.openaiApiKey.trim() === '') {
      console.warn('[F.O.C.U.S. Voice] No API key configured');
      isPlaying = false;
      processQueue();
      return;
    }

    console.log('[F.O.C.U.S. Voice] Speaking:', text);

    // CRITICAL: Correct OpenAI TTS API implementation
    const response = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${settings.openaiApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'tts-1',
        voice: 'onyx',
        input: text,
        speed: settings.voiceSpeed || 1.0
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = errorText;
      try {
        const errorJson = JSON.parse(errorText);
        errorMessage = errorJson.error?.message || errorText;
      } catch {}
      console.error('[F.O.C.U.S. Voice] API Error:', errorMessage);
      isPlaying = false;
      processQueue();
      return;
    }

    // Get audio blob from response
    const audioBlob = await response.blob();
    const audioUrl = URL.createObjectURL(audioBlob);

    // Create and play audio
    const audio = new Audio(audioUrl);
    audio.volume = 0.8;

    await new Promise((resolve) => {
      audio.onended = () => {
        URL.revokeObjectURL(audioUrl);
        console.log('[F.O.C.U.S. Voice] Finished:', text.substring(0, 50) + '...');
        resolve();
      };

      audio.onerror = (err) => {
        console.error('[F.O.C.U.S. Voice] Playback error:', err);
        URL.revokeObjectURL(audioUrl);
        resolve();
      };

      audio.play().catch(err => {
        console.error('[F.O.C.U.S. Voice] Play error:', err);
        URL.revokeObjectURL(audioUrl);
        resolve();
      });
    });

  } catch (error) {
    console.error('[F.O.C.U.S. Voice] Error:', error);
  } finally {
    isPlaying = false;
    processQueue();
  }
}

// Import professional voice message system
import { getVoiceMessage } from './voiceMessages.js';

// Voice message generators using new professional system
export async function getStrikeOneMessage(domain) {
  const settings = await getSettings();
  return getVoiceMessage('firstStrike', settings, { domain });
}

export async function getStrikeTwoMessage(domain, minutes) {
  const settings = await getSettings();
  return getVoiceMessage('secondStrike', settings, { domain, minutes });
}

export async function getTaskCompleteMessage(taskText) {
  const settings = await getSettings();
  return getVoiceMessage('taskComplete', settings, { taskText });
}

export async function getFirstTaskMessage() {
  const settings = await getSettings();
  return getVoiceMessage('firstTask', settings, {});
}

export async function getHourlyUpdateMessage(completed, total) {
  const settings = await getSettings();
  const remaining = total - completed;
  return getVoiceMessage('hourlyUpdate', settings, { completed, total, remaining });
}

export async function getNoTasksMessage() {
  const settings = await getSettings();
  return getVoiceMessage('noTasks', settings, {});
}

export async function getStatusMessage(status) {
  const settings = await getSettings();
  const completion = status.tasksTotal > 0 ? Math.round((status.tasksCompleted / status.tasksTotal) * 100) : 0;
  const remaining = status.tasksTotal - status.tasksCompleted;
  return getVoiceMessage('status', settings, {
    completed: status.tasksCompleted,
    total: status.tasksTotal,
    remaining,
    completionRatio: completion / 100,
    productiveMinutes: status.productiveMinutes
  });
}

export async function getNextTaskMessage(taskText) {
  const settings = await getSettings();
  if (!taskText) {
    return getVoiceMessage('noTasksRemaining', settings, {});
  }
  return getVoiceMessage('nextTask', settings, { taskText });
}

export async function getBreakEvaluationMessage(completionRatio) {
  const settings = await getSettings();
  const event = completionRatio >= 0.5 ? 'breakApproved' : 'breakDenied';
  return getVoiceMessage(event, settings, { completionRatio });
}

// Test voice function
export async function testVoice() {
  const settings = await getSettings();
  const message = getVoiceMessage('test', settings, {});
  await speak(message);
}
