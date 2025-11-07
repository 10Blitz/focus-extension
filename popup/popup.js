// popup/popup.js - F.O.C.U.S. Popup Interface
// CRITICAL: This file uses ES6 modules - popup.html must have <script type="module">

import { getTasks, addTask, completeTask, deleteTask } from '../utils/storage.js';

console.log('[F.O.C.U.S.] Popup script loading...');

// DOM Elements
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const tasksList = document.getElementById('tasks-list');
const chatInput = document.getElementById('chat-input');
const sendChatBtn = document.getElementById('send-chat-btn');
const chatMessages = document.getElementById('chat-messages');
const settingsBtn = document.getElementById('settings-btn');
const refreshBtn = document.getElementById('refresh-btn');

// Stats elements
const tasksStat = document.getElementById('tasks-stat');
const strikesStat = document.getElementById('strikes-stat');
const productiveStat = document.getElementById('productive-stat');

// Track if tasks were empty before
let wasEmpty = false;

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
  console.log('[F.O.C.U.S.] Popup DOM loaded');
  await init();
});

async function init() {
  await loadTasks();
  await updateStats();
  setupEventListeners();

  // Auto-refresh every 30 seconds
  setInterval(async () => {
    await updateStats();
  }, 30000);
}

function setupEventListeners() {
  addTaskBtn.addEventListener('click', handleAddTask);
  taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleAddTask();
  });

  sendChatBtn.addEventListener('click', handleSendChat);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSendChat();
  });

  settingsBtn.addEventListener('click', () => {
    chrome.runtime.openOptionsPage();
  });

  refreshBtn.addEventListener('click', async () => {
    await loadTasks();
    await updateStats();
    addChatMessage('Stats refreshed', 'system');
  });
}

async function loadTasks() {
  const tasks = await getTasks();
  tasksList.innerHTML = '';

  wasEmpty = tasks.filter(t => !t.completed).length === 0;

  if (tasks.length === 0) {
    tasksList.innerHTML = '<div class="empty-state">No objectives logged. F.O.C.U.S. is in observer mode.</div>';
    return;
  }

  // Sort: incomplete first, then completed
  const sortedTasks = [
    ...tasks.filter(t => !t.completed),
    ...tasks.filter(t => t.completed)
  ];

  sortedTasks.forEach(task => {
    const taskEl = createTaskElement(task);
    tasksList.appendChild(taskEl);
  });
}

function createTaskElement(task) {
  const div = document.createElement('div');
  div.className = 'task-item' + (task.completed ? ' completed' : '');
  div.dataset.taskId = task.id;

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'task-checkbox';
  checkbox.checked = task.completed;
  checkbox.addEventListener('change', () => handleToggleTask(task.id, task.text));

  const text = document.createElement('span');
  text.className = 'task-text';
  text.textContent = task.text;

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'task-delete';
  deleteBtn.textContent = '×';
  deleteBtn.addEventListener('click', () => handleDeleteTask(task.id));

  div.appendChild(checkbox);
  div.appendChild(text);
  div.appendChild(deleteBtn);

  return div;
}

async function handleAddTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const result = await addTask(text);
  taskInput.value = '';

  await loadTasks();
  await updateStats();

  // If this was the first task, notify background
  if (result.wasEmpty) {
    chrome.runtime.sendMessage({ action: 'firstTaskAdded' });
    addChatMessage('F.O.C.U.S. protocols engaged. Monitoring initiated.', 'system');
  }
}

async function handleToggleTask(taskId, taskText) {
  const result = await completeTask(taskId);

  if (result) {
    await loadTasks();
    await updateStats();

    // Notify background of task completion
    chrome.runtime.sendMessage({
      action: 'taskCompleted',
      taskText
    });

    addChatMessage(`Task completed! Strikes reset, sites unblocked.`, 'system');
  }
}

async function handleDeleteTask(taskId) {
  await deleteTask(taskId);
  await loadTasks();
  await updateStats();
}

async function updateStats() {
  try {
    const response = await chrome.runtime.sendMessage({ action: 'getStatus' });

    if (response && response.success) {
      tasksStat.textContent = `${response.tasksCompleted}/${response.tasksTotal}`;

      strikesStat.textContent = response.strikes;
      strikesStat.style.color = response.strikes >= 2 ? '#ff0055' :
                                 response.strikes === 1 ? '#ff6b00' : '#00ff88';

      productiveStat.textContent = `${response.productiveMinutes}m`;
    }
  } catch (error) {
    console.error('[F.O.C.U.S.] Error updating stats:', error);
  }
}

async function handleSendChat() {
  const message = chatInput.value.trim();
  if (!message) return;

  chatInput.value = '';
  addChatMessage(message, 'user');

  try {
    const response = await chrome.runtime.sendMessage({
      action: 'chatMessage',
      message
    });

    if (response && response.success && response.response) {
      addChatMessage(response.response, 'focus');
    }
  } catch (error) {
    console.error('[F.O.C.U.S.] Chat error:', error);
    addChatMessage('Error communicating with F.O.C.U.S. system.', 'system');
  }
}

function addChatMessage(text, sender) {
  const messageEl = document.createElement('div');
  messageEl.className = `chat-message ${sender}`;

  const textEl = document.createElement('span');
  textEl.className = 'chat-text';
  textEl.textContent = text;

  messageEl.appendChild(textEl);
  chatMessages.appendChild(messageEl);

  // Scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // Limit to last 20 messages
  while (chatMessages.children.length > 20) {
    chatMessages.removeChild(chatMessages.firstChild);
  }
}

console.log('[F.O.C.U.S.] Popup script loaded successfully');
