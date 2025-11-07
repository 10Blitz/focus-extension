# F.O.C.U.S. Installation Guide

Quick start guide to get your productivity enforcer up and running.

## Step 1: Generate Icons (Required)

The extension needs three icon files to load. Choose one method:

### Method A: Use the Icon Generator (Easiest)

1. Open `assets/generate-icons.html` in your browser
2. Click "Download All Icons" button
3. Save the three PNG files to the `assets/` folder:
   - `icon16.png`
   - `icon48.png`
   - `icon128.png`

### Method B: Quick Placeholder Icons

Run these commands in the `assets/` folder (requires ImageMagick):

```bash
magick -size 16x16 xc:#00ff88 icon16.png
magick -size 48x48 xc:#00ff88 icon48.png
magick -size 128x128 xc:#00ff88 icon128.png
```

Or see `assets/ICONS_README.md` for more options.

## Step 2: Load Extension in Chrome

1. Open Chrome
2. Navigate to `chrome://extensions/`
3. **Enable "Developer mode"** (toggle in top-right corner)
4. Click **"Load unpacked"** button
5. Select the `focus-extension` folder
6. The F.O.C.U.S. extension should appear! ✓

## Step 3: Get OpenAI API Key

1. Go to [platform.openai.com](https://platform.openai.com/api-keys)
2. Sign in or create an account
3. Click "Create new secret key"
4. Copy the key (starts with `sk-...`)
5. **Important**: You'll need this for voice functionality

## Step 4: Configure F.O.C.U.S.

1. Click the F.O.C.U.S. extension icon in Chrome toolbar
2. Click **"⚙️ Settings"** button in popup
3. Paste your OpenAI API key in the "OpenAI API Key" field
4. Click **"Test Voice"** to verify it works
   - You should hear: "F.O.C.U.S. voice system test successful..."
5. (Optional) Customize settings:
   - Adjust Rick mode frequency
   - Modify distracting sites list
   - Change strike reset time
6. Click **"💾 Save Settings"**

## Step 5: Add Your First Task

1. Click the F.O.C.U.S. extension icon
2. Type a task (e.g., "Complete project documentation")
3. Press Enter or click "+"
4. 🎙️ F.O.C.U.S. will speak: "F.O.C.U.S. protocols engaged. I'm now monitoring your activity, Yahya."

## Step 6: Test the System

### Test Strike Warning

1. With tasks on your list, visit a distracting site (e.g., reddit.com)
2. ⚠️ You should see a red warning overlay
3. 🎙️ You should hear: "Yahya. Reddit detected. First warning. Get back to work."

### Test Blocking (Optional)

1. Visit another distracting site within 60 minutes
2. 🚫 The tab should close immediately
3. 🔒 Site should be blocked for 30 minutes
4. You'll see the blocked page with countdown

### Test Task Completion

1. Go back to the extension popup
2. Check off your task
3. ✨ Strikes reset, sites unblocked
4. 🎙️ Celebration voice plays

## Verification Checklist

✅ Extension loaded without errors in `chrome://extensions/`
✅ Icons appear in toolbar and extension list
✅ Settings page opens and saves correctly
✅ Test voice button works and plays audio
✅ Can add/complete/delete tasks
✅ First task triggers "protocols engaged" voice
✅ Visiting distracting site shows warning overlay
✅ Task completion resets strikes
✅ Chat interface responds to commands

## Troubleshooting

### Extension won't load
- Make sure icon files exist in `assets/` folder
- Check console in `chrome://extensions/` for errors
- Verify all files are present (see README.md for file structure)

### No voice / voice not working
- Verify OpenAI API key is correct (starts with `sk-`)
- Check that "Enable Voice" is toggled ON in settings
- Test API key with "Test Voice" button
- Check browser console for API errors
- Verify your OpenAI account has credits

### Strike system not working
- Make sure you have tasks on your list (no tasks = no blocking)
- Check that sites are in "Distracting Sites" list in settings
- Verify strikes appear in popup stats after visiting distracting site

### Blocked page not showing
- Check that site is actually blocked (see popup stats)
- Try refreshing the tab
- Check browser console for errors

### Service worker errors
- Service workers sleep after 30 seconds (this is normal)
- Click extension icon to wake it up
- All state is saved in storage, so no data is lost

## Getting Help

**Read the full documentation**: See `README.md`

**Check file structure**: Make sure you have:
```
focus-extension/
├── manifest.json
├── background.js
├── content.js
├── blocked.html
├── popup/
│   ├── popup.html
│   ├── popup.js
│   └── popup.css
├── options/
│   ├── options.html
│   ├── options.js
│   └── options.css
├── utils/
│   ├── storage.js
│   ├── voice.js
│   └── analytics.js
└── assets/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

**Debug mode**: Open extension popup → Right-click → "Inspect" → Check Console tab

**Background worker**: Go to `chrome://extensions/` → F.O.C.U.S. → "Inspect views: service worker" → Check Console

## Next Steps

Once installed:
1. Add your daily tasks
2. Start working
3. F.O.C.U.S. monitors your browsing
4. Get warned when distracted
5. Sites get blocked after 2 strikes
6. Complete tasks to unlock everything
7. Stay productive! 🔥

---

**Welcome to F.O.C.U.S. - Your productivity enforcer is now active.**
