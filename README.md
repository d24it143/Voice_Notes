# VoiceNotes - Voice-Driven Task Management App

A React Native mobile application that uses voice input and AI to automatically break down tasks into actionable subtasks.

## Features

- 🎤 **Voice Recording**: Record your main task using voice input
- 🤖 **AI-Powered Subtasks**: Automatically generate 3-5 subtasks using AI (OpenAI/Gemini)
- ✅ **Task Management**: Create, edit, delete, and track tasks with progress indicators
- 🎨 **Premium Dark UI**: Glassmorphism design with smooth animations
- 💾 **Offline Support**: All data persisted locally with AsyncStorage
- 🔐 **Authentication**: Login and registration with form validation

## Screens

1. **Splash Screen** - Animated logo with auth check
2. **Login Screen** - Email/password authentication
3. **Registration Screen** - New user signup
4. **Home Dashboard** - Task list with statistics and voice button
5. **Add Task Screen** - Voice recording with AI subtask generation
6. **Edit Task Screen** - Modify tasks and manage subtasks
7. **Profile Screen** - User info and task statistics
8. **Settings Screen** - Theme, voice, and AI preferences

## Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: React Navigation 6
- **State Management**: Redux Toolkit
- **Voice**: Expo AV & Expo Speech
- **AI**: OpenAI GPT / Google Gemini API
- **Storage**: AsyncStorage
- **UI**: Custom components with glassmorphism effects

## Installation

1. Install dependencies:
```bash
npm install --legacy-peer-deps
```

2. Create `.env` file (optional for AI features):
```
EXPO_PUBLIC_AI_API_KEY=your_api_key_here
EXPO_PUBLIC_AI_SERVICE=openai
```

3. Start the development server:
```bash
npm start
```

4. Run on your device:
- **iOS**: Press `i` or scan QR code with Camera app
- **Android**: Press `a` or scan QR code with Expo Go app
- **Web**: Press `w`

## Demo Credentials

- **Email**: demo@voicenotes.com
- **Password**: demo123

## How It Works

### Voice-to-Subtask Flow

1. **Record**: Tap the microphone button to record your main task
2. **Transcribe**: Voice is converted to text automatically
3. **Generate**: AI analyzes the task and creates 3-5 subtasks
4. **Edit**: Review and modify subtasks before saving
5. **Track**: Monitor progress as you complete subtasks

### AI Integration

The app uses intelligent mock responses by default. To enable real AI:

1. Get an API key from [OpenAI](https://platform.openai.com/) or [Google AI](https://ai.google.dev/)
2. Add the key to `.env` file
3. Uncomment the API calls in `src/services/aiService.ts`

## Project Structure

```
App/
├── src/
│   ├── components/      # Reusable UI components
│   ├── navigation/      # Navigation setup
│   ├── screens/         # All 8 app screens
│   ├── services/        # API and service layer
│   ├── store/           # Redux store and slices
│   ├── theme/           # Design system
│   └── types/           # TypeScript types
├── App.tsx              # Main app entry
├── app.json             # Expo configuration
└── package.json         # Dependencies
```

## Key Features Explained

### State Management (Redux)
- **Auth Slice**: User authentication and session
- **Tasks Slice**: Task CRUD operations and subtask management
- **Settings Slice**: App preferences and configuration

### Services Layer
- **authService**: Mock authentication (ready for backend)
- **voiceService**: Audio recording and transcription
- **aiService**: AI-powered subtask generation
- **storageService**: AsyncStorage wrapper for persistence

### Navigation Flow
```
Splash → Login/Register → Main App
                            ├── Home (with EditTask)
                            ├── Add Task
                            ├── Profile
                            └── Settings
```

## Customization

### Change Theme Colors
Edit `src/theme/index.ts`:
```typescript
export const colors = {
  background: '#0A2F2F',    // Dark teal
  primary: '#00FFD1',        // Bright cyan
  // ... more colors
};
```

### Change AI Model
Go to Settings → AI Settings → Select OpenAI or Gemini

### Adjust Voice Speed
Go to Settings → Voice Settings → Choose 0.5x, 1.0x, or 1.5x

## Known Limitations

- Voice transcription uses mock data (integrate real STT service for production)
- Authentication is mock-based (integrate with Firebase/Supabase for production)
- AI subtask generation uses intelligent mocks unless API key is provided

## Future Enhancements

- [ ] Real-time voice transcription with Google Cloud Speech-to-Text
- [ ] Backend integration with Firebase or Supabase
- [ ] Task sharing and collaboration
- [ ] Calendar integration
- [ ] Push notifications for task reminders
- [ ] Light mode theme
- [ ] Multiple language support

## License

MIT License - feel free to use this project for learning or production!

## Support

For issues or questions, please create an issue in the repository.

---

Made with ❤️ for productivity
