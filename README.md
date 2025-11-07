# F.O.C.U.S.
**Forced Operational Cognitive Utility System**

A professional Chrome extension that helps you maintain focus and productivity through intelligent monitoring, AI-powered feedback, and customizable enforcement.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Chrome](https://img.shields.io/badge/chrome-extension-orange)

## ✨ Features

### 🎯 **Smart Task Management**
- Track your daily objectives with an intuitive task list
- Voice celebrations when you complete tasks
- Automatic strike reset when tasks are finished
- Real-time progress tracking

### 🚫 **Intelligent Distraction Blocking**
- **Two-strike system**: First warning, then automatic site blocking
- Customizable block duration (10-120 minutes)
- Smart strike reset based on your focus behavior
- Immediate unlock by completing any task

### 🔊 **AI-Powered Voice Feedback**
- Real-time productivity coaching via OpenAI Text-to-Speech
- **4 Communication Styles**: Professional, Friendly, Direct, or Motivational
- Personalized messages with your name (optional)
- Adjustable voice speed and customizable feedback

### 📊 **Analytics Dashboard**
- Track productive vs. distracting time
- Visualize your daily progress
- Monitor top visited sites
- Task completion statistics

### ⚙️ **Highly Customizable**
- **Strictness Levels**: 1 (Lenient) to 5 (Maximum Enforcement)
- **Communication Style**: Choose how F.O.C.U.S. speaks to you
- **Custom Site Lists**: Define what's distracting vs. productive
- **Flexible Timing**: Adjust strike reset and block duration
- **Observer Mode**: Monitoring without enforcement when no tasks are active

### 💬 **Interactive Chat**
- Ask about your progress: "status", "next", "break"
- Get instant feedback on your productivity
- Voice responses for natural interaction

## 🚀 Installation

### Prerequisites
- Google Chrome (or Chromium-based browser)
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Steps

1. **Clone or Download this repository**
   ```bash
   git clone https://github.com/yourusername/focus-extension.git
   cd focus-extension
   ```

2. **Load the extension in Chrome**
   - Open Chrome and navigate to `chrome://extensions`
   - Enable **Developer mode** (toggle in top-right)
   - Click **Load unpacked**
   - Select the `focus-extension` directory

3. **Configure Your Settings**
   - Click the F.O.C.U.S. icon in your Chrome toolbar
   - Click **⚙️ Settings**
   - Enter your OpenAI API key
   - Customize your personalization settings:
     - **Your Name**: How F.O.C.U.S. addresses you (optional)
     - **Communication Style**: Professional, Friendly, Direct, or Motivational
     - **Strictness Level**: 1-5 scale
   - Adjust site lists and timing preferences
   - Click **💾 SAVE SETTINGS**

4. **Test Your Setup**
   - Click **Test Voice** to verify your API key works
   - Add your first task to activate monitoring

## 📖 How It Works

### The Two-Strike System

1. **Strike One** 🟨
   - You visit a distracting site while tasks are active
   - F.O.C.U.S. displays a warning overlay and speaks a reminder
   - You have one more chance to refocus

2. **Strike Two** 🟥
   - You visit a distracting site again (within strike reset period)
   - Tab is automatically closed
   - Site is blocked for the configured duration
   - Voice notification explains the intervention

3. **Reset Paths** 🟢
   - ✅ Complete any task → All strikes reset, all sites unblocked immediately
   - ⏱️ Stay focused for the strike reset duration (default: 60 minutes)
   - ⚙️ Manual reset via settings

### Observer Mode
When you have **no active tasks**, F.O.C.U.S. operates in **observer mode**:
- No strike system active
- No site blocking
- Analytics still track your browsing
- Voice notifications about having no tasks

## ⚙️ Configuration Options

### Personalization
| Setting | Description | Default |
|---------|-------------|---------|
| **Your Name** | Optional name for personalized messages | None |
| **Communication Style** | Professional, Friendly, Direct, Motivational | Professional |
| **Strictness Level** | Monitoring intensity (1-5) | 3 |

### Voice Settings
| Setting | Description | Default |
|---------|-------------|---------|
| **Enable Voice** | Toggle AI voice feedback | On |
| **Voice Speed** | Speech rate (0.5x - 2.0x) | 1.0x |

### Strike & Block Settings
| Setting | Description | Default |
|---------|-------------|---------|
| **Strike Reset Time** | Minutes until strikes expire | 60 |
| **Block Duration** | How long sites stay blocked | 30 |
| **Check-In Interval** | Time between progress updates | 45 |

### Site Lists
- **Distracting Sites**: Domains monitored and blocked (e.g., `youtube.com`, `reddit.com`)
- **Productive Sites**: Domains excluded from monitoring (e.g., `github.com`, `stackoverflow.com`)

## 🎨 Customization Examples

### Communication Styles

**Professional**
> "Task completed successfully. Excellent work. Productivity levels: optimal."

**Friendly**
> "Nice job! Task done! You're doing great today!"

**Direct**
> "Task complete. Next."

**Motivational**
> "OUTSTANDING work! You're crushing it! Keep this momentum going!"

## 🛠️ Tech Stack

- **Manifest V3** - Latest Chrome extension architecture
- **ES6 Modules** - Modern JavaScript with import/export
- **OpenAI TTS API** - Text-to-Speech voice synthesis
- **Chrome Storage API** - Persistent local storage
- **Vanilla JavaScript** - No external dependencies

## 📁 Project Structure

```
focus-extension/
├── manifest.json           # Extension configuration
├── background.js           # Service worker (main logic)
├── content.js              # Page content injection
├── blocked.html            # Blocked site page
│
├── popup/                  # Extension popup UI
│   ├── popup.html
│   ├── popup.js
│   └── popup.css
│
├── options/                # Settings page
│   ├── options.html
│   ├── options.js
│   └── options.css
│
├── utils/                  # Shared modules
│   ├── storage.js          # Storage helpers
│   ├── voice.js            # TTS integration
│   ├── voiceMessages.js    # Message generation
│   ├── siteClassifier.js   # Domain classification
│   └── analytics.js        # Usage tracking
│
└── assets/                 # Icons and resources
    ├── icon-16.png
    ├── icon-48.png
    └── icon-128.png
```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add amazing feature'`)
4. **Push to the branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

### Development Guidelines
- Follow ES6+ modern JavaScript practices
- Use existing code style and formatting
- Test thoroughly before submitting PR
- Update README if adding new features

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenAI for the Text-to-Speech API
- The Chrome Extensions team for excellent documentation
- All productivity enthusiasts who inspired this tool

## 📧 Support

Have questions or issues?
- 🐛 [Report a bug](https://github.com/yourusername/focus-extension/issues)
- 💡 [Request a feature](https://github.com/yourusername/focus-extension/issues)
- 📖 [Read the docs](https://github.com/yourusername/focus-extension/wiki)

## 🌟 Star This Project

If F.O.C.U.S. helps you stay productive, give it a ⭐ on GitHub!

---

**Built with focus, powered by AI, designed for productivity.**

**F.O.C.U.S.** - Your productivity enforcer. Accept no substitutes.
# F.O.C.U.S-Forced-Operational-Cognitive-Utility-System-TESTING-
