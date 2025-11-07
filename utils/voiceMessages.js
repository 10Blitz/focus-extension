/**
 * Professional Voice Message System for F.O.C.U.S.
 * Generates dynamic, customizable messages based on user preferences
 */

/**
 * Get appropriate voice message based on event type and user settings
 * @param {string} event - Event type (firstStrike, secondStrike, taskComplete, etc.)
 * @param {object} settings - User settings (userName, communicationStyle, etc.)
 * @param {object} data - Additional data (domain, taskText, minutes, etc.)
 * @returns {string} - Generated voice message
 */
export function getVoiceMessage(event, settings, data = {}) {
  const style = settings.communicationStyle || 'professional';
  const userName = settings.userName || '';
  const namePrefix = userName ? `${userName}, ` : '';
  const nameSuffix = userName ? `, ${userName}` : '';

  const messages = MESSAGE_LIBRARY[event];
  if (!messages || !messages[style]) {
    return 'F.O.C.U.S. notification.';
  }

  const styleMessages = messages[style];
  const template = styleMessages[Math.floor(Math.random() * styleMessages.length)];

  // Replace placeholders
  return template
    .replace(/{namePrefix}/g, namePrefix)
    .replace(/{nameSuffix}/g, nameSuffix)
    .replace(/{domain}/g, data.domain || 'site')
    .replace(/{taskText}/g, data.taskText || 'task')
    .replace(/{minutes}/g, data.minutes || '30')
    .replace(/{completed}/g, data.completed || '0')
    .replace(/{total}/g, data.total || '0')
    .replace(/{remaining}/g, data.remaining || '0')
    .replace(/{completionRatio}/g, Math.round((data.completionRatio || 0) * 100));
}

/**
 * Message library organized by event type and communication style
 */
const MESSAGE_LIBRARY = {
  // First strike warning messages
  firstStrike: {
    professional: [
      `{namePrefix}distraction detected at {domain}. First warning. Please refocus on your objectives.`,
      `{namePrefix}I've noticed you're off-task at {domain}. This is your first alert.`,
      `{namePrefix}diverging from your goals. Site {domain} detected. Refocus required.`,
      `Strike one logged. {domain} is not on your approved list. Please return to your tasks{nameSuffix}.`
    ],
    friendly: [
      `Hey {namePrefix}getting a bit distracted at {domain}? First heads up!`,
      `{namePrefix}I see you wandered over to {domain}. Let's get back on track!`,
      `{namePrefix}quick reminder - you have tasks waiting! {domain} can wait.`,
      `Oops, {domain} slipped in there. No worries, just refocus!`
    ],
    direct: [
      `{namePrefix}distraction. {domain}. Warning one.`,
      `{namePrefix}off-task. {domain}. Refocus.`,
      `Strike one. {domain}. Return to work.`,
      `{domain} detected. First strike{nameSuffix}.`
    ],
    motivational: [
      `{namePrefix}you've got this! But let's stay focused instead of {domain}!`,
      `{namePrefix}I believe in you! Let's crush those tasks instead of browsing {domain}!`,
      `{namePrefix}redirect that energy to your objectives! {domain} can wait!`,
      `You're capable of so much more than {domain}! Let's stay on track!`
    ]
  },

  // Second strike - site blocked
  secondStrike: {
    professional: [
      `{namePrefix}second warning threshold exceeded. Implementing focus protocol. {domain} access restricted for {minutes} minutes.`,
      `{namePrefix}productivity measures activated. {domain} has been blocked for {minutes} minutes.`,
      `F.O.C.U.S. override engaged. {domain} blocked for optimal productivity. Duration: {minutes} minutes.`,
      `Second strike confirmed{nameSuffix}. {domain} is now blocked. Tab terminated.`
    ],
    friendly: [
      `{namePrefix}okay, that's strike two. Time for a break from {domain}. You can do this!`,
      `{namePrefix}I'm stepping in to help. {domain} blocked temporarily - let's focus!`,
      `{namePrefix}taking control for your own good. {domain} is off limits for {minutes} minutes. Back to work!`,
      `Alright, intervention time! {domain} is blocked. You'll thank me later!`
    ],
    direct: [
      `Strike two. {domain} blocked. Return to tasks.`,
      `{namePrefix}access denied. {domain}. {minutes} minutes.`,
      `Override active. {domain} restricted{nameSuffix}.`,
      `{domain}. Blocked. {minutes} minutes. Focus.`
    ],
    motivational: [
      `{namePrefix}I know you can be better than this! {domain} blocked to keep you on track!`,
      `{namePrefix}let's channel that energy into crushing your goals instead! {domain} is out!`,
      `Time to be your best self! {domain} restricted - now let's achieve something!`,
      `You're stronger than the distraction! {domain} blocked. Let's dominate those tasks!`
    ]
  },

  // Task completion celebration
  taskComplete: {
    professional: [
      `Exceptional work{nameSuffix}. Task "{taskText}" completed. Performance: excellent.`,
      `Task complete. Productivity levels optimal. Well done{nameSuffix}.`,
      `Congratulations{nameSuffix}. "{taskText}" successfully completed.`,
      `Outstanding. Task "{taskText}" accomplished. All restrictions lifted{nameSuffix}.`
    ],
    friendly: [
      `Nice job{nameSuffix}! "{taskText}" is done!`,
      `Awesome! "{taskText}" checked off the list!`,
      `You did it! "{taskText}" complete! Great progress today!`,
      `Woohoo! Another one done! "{taskText}" is finished!`
    ],
    direct: [
      `Task complete. "{taskText}". Next.`,
      `Done. "{taskText}". Moving on.`,
      `"{taskText}". Objective achieved.`,
      `Complete. "{taskText}".`
    ],
    motivational: [
      `OUTSTANDING work{nameSuffix}! "{taskText}" crushed! You're unstoppable!`,
      `That's what I'm talking about! "{taskText}" done! Keep this momentum going!`,
      `Incredible! "{taskText}" complete! You're on fire today!`,
      `YES! "{taskText}" demolished! You're absolutely dominating!`
    ]
  },

  // First task added
  firstTask: {
    professional: [
      `F.O.C.U.S. monitoring initiated. Productivity tracking active{nameSuffix}.`,
      `Task detected. F.O.C.U.S. system engaged. Your objectives are now monitored.`,
      `First task logged. Monitoring protocols activated{nameSuffix}.`,
      `Productivity mode engaged. F.O.C.U.S. will help you maintain focus{nameSuffix}.`
    ],
    friendly: [
      `F.O.C.U.S. is here to help! Let's make today productive{nameSuffix}!`,
      `Ready to keep you on track! You've got this{nameSuffix}!`,
      `Your productivity partner is active. Let's do this{nameSuffix}!`,
      `Task spotted! I'm here to help you stay focused today!`
    ],
    direct: [
      `F.O.C.U.S. active. Monitoring engaged{nameSuffix}.`,
      `System online. Tracking initiated.`,
      `Monitoring started{nameSuffix}.`,
      `F.O.C.U.S. engaged. Tracking.`
    ],
    motivational: [
      `F.O.C.U.S. is ready! Let's achieve greatness today{nameSuffix}!`,
      `Time to dominate your goals! System engaged{nameSuffix}!`,
      `Let's make today incredible! Monitoring active{nameSuffix}!`,
      `Your success journey starts now! F.O.C.U.S. is with you!`
    ]
  },

  // Hourly progress check
  hourlyUpdate: {
    professional: [
      `Progress report{nameSuffix}: {completed} of {total} tasks complete. {remaining} remaining.`,
      `Hourly update: {completed} completed, {remaining} pending. Maintain focus{nameSuffix}.`,
      `Status check: {completed} objectives achieved, {remaining} in progress.`,
      `One hour elapsed. {completed} done, {remaining} to go{nameSuffix}.`
    ],
    friendly: [
      `Quick check-in! You've done {completed} out of {total} tasks. {remaining} left to go!`,
      `Hey! Progress update: {completed} down, {remaining} remaining. You're doing great{nameSuffix}!`,
      `Hour's up! {completed} tasks complete. Keep it up{nameSuffix}!`,
      `Time flies! {completed} finished, {remaining} more to tackle{nameSuffix}!`
    ],
    direct: [
      `{completed} of {total}. {remaining} left.`,
      `Progress: {completed} done. {remaining} remaining.`,
      `{completed} complete. {remaining} pending.`,
      `Tasks: {completed}/{total}.`
    ],
    motivational: [
      `You've conquered {completed} tasks! {remaining} more and you'll dominate the day!`,
      `{completed} objectives crushed! Keep that energy going for {remaining} more!`,
      `Amazing progress! {completed} done! You're unstoppable{nameSuffix}!`,
      `{completed} victories so far! Let's finish strong with {remaining} more!`
    ]
  },

  // No tasks mode
  noTasks: {
    professional: [
      `No tasks detected. F.O.C.U.S. operating in observer mode{nameSuffix}.`,
      `Task list empty. Monitoring active but not enforcing restrictions.`,
      `Zero productivity goals logged. System in passive observation mode.`,
      `No objectives detected{nameSuffix}. I'm monitoring but not intervening.`
    ],
    friendly: [
      `No tasks today? Enjoy your free browsing! I'm just watching{nameSuffix}.`,
      `Looks like you're taking a break from tasks. That's cool! I'm here if you need me.`,
      `Task-free zone! I'm still around but won't bother you{nameSuffix}.`,
      `No tasks spotted. Relaxing mode activated{nameSuffix}!`
    ],
    direct: [
      `No tasks. Observer mode.`,
      `Zero tasks. Monitoring only.`,
      `Empty list. Passive mode.`,
      `No objectives. Observing.`
    ],
    motivational: [
      `No tasks yet? Time to set some goals and crush them{nameSuffix}!`,
      `Ready to add some tasks and dominate the day{nameSuffix}?`,
      `Your productivity potential is waiting! Add a task and let's go!`,
      `Task list empty - opportunity to fill it with victories{nameSuffix}!`
    ]
  },

  // Status query response
  status: {
    professional: [
      `Current status{nameSuffix}: {completed} of {total} tasks complete. {completionRatio} percent progress. Productive time: {productiveMinutes} minutes.`,
      `Status report: Task completion rate {completionRatio} percent. {completed} accomplished, {remaining} pending.`,
      `Progress summary: {completed}/{total} objectives met. {completionRatio} percent completion achieved.`
    ],
    friendly: [
      `You've done {completed} out of {total} tasks! That's {completionRatio} percent! Nice work{nameSuffix}!`,
      `Status check: {completionRatio} percent complete! You've got {remaining} left{nameSuffix}.`,
      `Looking good! {completed} tasks done, {completionRatio} percent of the way there!`
    ],
    direct: [
      `{completed}/{total}. {completionRatio} percent.`,
      `Status: {completionRatio} percent complete.`,
      `Progress: {completed} of {total}.`
    ],
    motivational: [
      `You've crushed {completed} tasks! That's {completionRatio} percent! Keep dominating{nameSuffix}!`,
      `{completionRatio} percent complete! You're unstoppable{nameSuffix}!`,
      `{completed} victories! {completionRatio} percent of your goals achieved! Incredible!`
    ]
  },

  // Next task query
  nextTask: {
    professional: [
      `Your next objective: {taskText}`,
      `Proceeding to next task: {taskText}`,
      `Next on your agenda: {taskText}`,
      `Focus required for: {taskText}`
    ],
    friendly: [
      `Up next: {taskText}! You got this{nameSuffix}!`,
      `Next task is: {taskText}. Let's tackle it!`,
      `Ready for the next one? {taskText}!`,
      `Time for: {taskText}! Let's go{nameSuffix}!`
    ],
    direct: [
      `Next: {taskText}`,
      `Task: {taskText}`,
      `Objective: {taskText}`,
      `{taskText}`
    ],
    motivational: [
      `Next challenge: {taskText}! You're going to crush this{nameSuffix}!`,
      `Time to dominate {taskText}! You've got this!`,
      `Let's conquer {taskText} together{nameSuffix}!`,
      `Next victory awaits: {taskText}! Show it who's boss!`
    ]
  },

  // No tasks remaining
  noTasksRemaining: {
    professional: [
      `No incomplete tasks remaining. Well done{nameSuffix}. You may proceed with discretionary activities.`,
      `All objectives completed{nameSuffix}. Excellent performance. You've earned free time.`,
      `Task list clear. Outstanding work{nameSuffix}. System standing down.`
    ],
    friendly: [
      `All done! No more tasks{nameSuffix}! Time to celebrate!`,
      `You finished everything! Great job{nameSuffix}! Enjoy your free time!`,
      `Wow, all tasks complete! You're amazing{nameSuffix}!`
    ],
    direct: [
      `All tasks complete{nameSuffix}.`,
      `No tasks remaining.`,
      `Done. List clear.`
    ],
    motivational: [
      `INCREDIBLE! All tasks DEMOLISHED{nameSuffix}! You're a productivity champion!`,
      `EVERY. SINGLE. TASK. DONE! You're absolutely phenomenal{nameSuffix}!`,
      `Task list CONQUERED! You're unstoppable{nameSuffix}!`
    ]
  },

  // Break evaluation
  breakApproved: {
    professional: [
      `Task completion rate: {completionRatio} percent. Break approved{nameSuffix}. Brief respite authorized.`,
      `{completionRatio} percent progress achieved. Rest period permitted{nameSuffix}.`,
      `Performance satisfactory at {completionRatio} percent. Break granted{nameSuffix}.`
    ],
    friendly: [
      `You've done {completionRatio} percent! Take a break{nameSuffix}! You earned it!`,
      `{completionRatio} percent complete! Break approved! Go relax for a bit!`,
      `Nice work so far! {completionRatio} percent done. Enjoy your break{nameSuffix}!`
    ],
    direct: [
      `{completionRatio} percent. Break approved.`,
      `Break permitted. {completionRatio} percent complete.`,
      `Approved. {completionRatio} percent.`
    ],
    motivational: [
      `{completionRatio} percent CRUSHED! You've earned this break{nameSuffix}! Recharge and come back stronger!`,
      `Outstanding progress! {completionRatio} percent done! Take that well-deserved break!`,
      `You're dominating! {completionRatio} percent complete! Rest up champion!`
    ]
  },

  breakDenied: {
    professional: [
      `Task completion rate: {completionRatio} percent. Break denied{nameSuffix}. More progress required.`,
      `{completionRatio} percent completion insufficient. Please continue working{nameSuffix}.`,
      `Current progress: {completionRatio} percent. Additional focus required before break approval.`
    ],
    friendly: [
      `You're at {completionRatio} percent. Let's push a bit more before break time{nameSuffix}!`,
      `Almost there! {completionRatio} percent done. A bit more work, then break time!`,
      `{completionRatio} percent so far. Let's finish one more task first{nameSuffix}!`
    ],
    direct: [
      `{completionRatio} percent. Break denied.`,
      `Insufficient progress. Continue working.`,
      `{completionRatio} percent. More required.`
    ],
    motivational: [
      `You're at {completionRatio} percent! You can push further{nameSuffix}! One more task!`,
      `{completionRatio} percent down! Don't stop now{nameSuffix}! You're building momentum!`,
      `Keep that fire burning! {completionRatio} percent conquered! More victories await!`
    ]
  },

  // System test
  test: {
    professional: [
      `F.O.C.U.S. voice system test successful. All systems operational{nameSuffix}.`,
      `Voice synthesis functioning correctly{nameSuffix}. System ready.`,
      `Test complete{nameSuffix}. F.O.C.U.S. voice system online.`
    ],
    friendly: [
      `Voice test working! Sounds good{nameSuffix}!`,
      `Testing, testing! All good{nameSuffix}!`,
      `Voice check successful{nameSuffix}! Ready to go!`
    ],
    direct: [
      `Test successful{nameSuffix}.`,
      `Voice operational.`,
      `System ready.`
    ],
    motivational: [
      `Voice system READY! Let's achieve greatness together{nameSuffix}!`,
      `Test successful! Time to dominate{nameSuffix}!`,
      `All systems GO! Let's crush those goals{nameSuffix}!`
    ]
  }
};

export default { getVoiceMessage };
