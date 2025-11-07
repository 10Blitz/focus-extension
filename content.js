// content.js - F.O.C.U.S. Content Script
// CRITICAL: Content scripts CANNOT use ES6 imports
// This file must be completely self-contained

console.log('[F.O.C.U.S.] Content script loaded on:', window.location.hostname);

// Content scripts are primarily used for DOM manipulation
// The warning overlay is injected via chrome.scripting.executeScript from background.js
// This keeps the content script minimal

// Optional: Listen for messages from background if needed in future
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'ping') {
    sendResponse({ status: 'active' });
  }
  return true;
});
