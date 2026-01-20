# 🌟 Supernova Free - English Learning for Tamil Students

> **100% Free Forever** | **Offline-First** | **Tamil Explanations** | **Open Source**

A completely free, open-source English learning Progressive Web App (PWA) designed specifically for financially disadvantaged Tamil students who want to learn English.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Platform](https://img.shields.io/badge/platform-Web%20%7C%20PWA-brightgreen)
![Language](https://img.shields.io/badge/language-Tamil%20%2B%20English-orange)

## ✨ Features

### 🎓 Structured Learning Path
- **20 Beginner Lessons** covering greetings, introductions, numbers, family, colors, grammar, and more
- Each lesson includes vocabulary, dialogues, and practice exercises
- Tamil explanations for every English concept

### 🤖 AI Tutor
- Rule-based English tutor that corrects common Tamil speaker mistakes
- Real-time grammar feedback with Tamil explanations
- Conversational practice interface

### 🎤 Speech Features
- Text-to-Speech for pronunciation practice
- Adjustable speech rate for learners
- Listen to any word or sentence

### 📊 Progress Tracking
- XP and leveling system
- Day streak tracking
- Achievement badges
- Offline progress saving

### 📱 PWA (Progressive Web App)
- Install on any device like a native app
- Works offline after initial load
- No app store needed

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/supernova-free.git
cd supernova-free

# Install dependencies
npm install

# Start development server
npm run dev
```

Open http://localhost:5173 in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 📚 Lessons Included

| # | Category | Lesson | Tamil Title |
|---|----------|--------|-------------|
| 1 | Greetings | Basic Greetings | வணக்கம் சொல்வது |
| 2 | Greetings | How Are You? | எப்படி இருக்கிறீர்கள்? |
| 3 | Greetings | Saying Goodbye | விடைபெறுதல் |
| 4 | Introduction | About Me | என்னைப் பற்றி |
| 5 | Numbers | Numbers 1-10 | எண்கள் 1-10 |
| 6 | Numbers | Numbers 11-20 | எண்கள் 11-20 |
| 7 | Daily | Daily Activities | தினசரி செயல்கள் |
| 8 | Daily | Morning Routine | காலை நடவடிக்கைகள் |
| 9 | Family | Family Members | குடும்ப உறுப்பினர்கள் |
| 10 | Family | My Family | என் குடும்பம் |
| 11 | Colors | Colors | நிறங்கள் |
| 12 | Objects | Household Items | வீட்டு பொருட்கள் |
| 13 | Objects | School Items | பள்ளி பொருட்கள் |
| 14 | Grammar | Am, Is, Are | Be Verbs |
| 15 | Grammar | Simple Sentences | எளிய வாக்கியங்கள் |
| 16 | Questions | What, Where, Who | என்ன, எங்கே, யார் |
| 17 | Questions | When, Why, How | எப்போது, ஏன், எப்படி |
| 18 | Grammar | Basic Verbs | அடிப்படை வினைச்சொற்கள் |
| 19 | Greetings | Polite Words | மரியாதையான சொற்கள் |
| 20 | Numbers | Telling Time | நேரம் சொல்வது |

## 🛠️ Technology Stack

- **React 19** - UI framework
- **Vite** - Build tool
- **Tailwind CSS v4** - Styling
- **React Router** - Navigation
- **IndexedDB (idb)** - Offline storage
- **Web Speech API** - Text-to-speech and recognition
- **Vite PWA Plugin** - Progressive Web App features

## 📁 Project Structure

```
supernova-free/
├── public/                  # Static assets
├── src/
│   ├── components/          # React components
│   │   ├── layout/          # Layout components
│   │   └── ui/              # UI components
│   ├── data/                # Lesson data (JSON)
│   │   └── lessons/         # Lesson files
│   ├── hooks/               # Custom React hooks
│   ├── pages/               # Page components
│   ├── utils/               # Utility functions
│   │   ├── aiTutor.js       # AI tutor logic
│   │   ├── progressManager.js # Progress tracking
│   │   └── speechHandler.js # Speech API wrapper
│   ├── App.jsx              # Main app
│   └── main.jsx             # Entry point
├── index.html
└── vite.config.js
```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Add more lessons** - Create new lesson JSON files
2. **Improve AI tutor** - Add more grammar rules and common mistakes
3. **Translations** - Add support for other Indian languages
4. **Bug fixes** - Report and fix issues
5. **UI improvements** - Enhance the user experience

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with ❤️ for Tamil students
- Inspired by the need for accessible English education
- Thanks to all open-source contributors

---

**Made with ❤️ for financially disadvantaged Tamil students**

*"Education is the most powerful weapon which you can use to change the world."* - Nelson Mandela
