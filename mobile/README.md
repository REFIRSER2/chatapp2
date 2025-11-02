# ChatApp Mobile

A comprehensive React Native mobile chat application inspired by KakaoTalk, Discord, and Steam.

## Features

### Authentication
- Email/Phone login and registration
- Email/Phone verification
- Password validation

### Chat
- 1:1 Direct messaging
- Group chats
- Public chat rooms
- Real-time messaging with Socket.io
- Typing indicators
- Read receipts
- Message status tracking

### Profile
- View and edit profile
- Avatar management
- Status updates (Online, Away, Busy, Offline)
- Bio and status messages

### Emoticons
- Emoticon cloud marketplace
- Upload custom emoticons
- Download emoticon packs
- Favorite emoticons
- Recent emoticons tracking

### Settings
- Account management
- Privacy controls
- Notification preferences
- Appearance customization
- Language settings

### Reporting
- Report users, messages, and chats
- Multiple report reasons
- Additional context input

## Tech Stack

- **React Native 0.73.2**: Cross-platform mobile development
- **TypeScript**: Type-safe development
- **Redux Toolkit**: State management
- **React Navigation**: Navigation and routing
- **Socket.io-client**: Real-time communication
- **Axios**: HTTP requests
- **React Native Fast Image**: Optimized image loading
- **AsyncStorage**: Local data persistence

## Project Structure

```
mobile/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── common/       # Common components (Button, Input, Avatar, etc.)
│   │   ├── chat/         # Chat-specific components
│   │   └── emoticon/     # Emoticon components
│   ├── navigation/       # Navigation configuration
│   ├── screens/          # Screen components
│   │   ├── auth/         # Authentication screens
│   │   ├── chat/         # Chat screens
│   │   ├── profile/      # Profile screens
│   │   ├── emoticon/     # Emoticon screens
│   │   ├── settings/     # Settings screens
│   │   └── report/       # Report screen
│   ├── store/            # Redux store and slices
│   │   └── slices/       # Redux slices
│   ├── services/         # API, Socket, and Storage services
│   ├── theme/            # Theme configuration
│   ├── types/            # TypeScript type definitions
│   ├── utils/            # Utility functions
│   └── App.tsx           # Root component
├── package.json
├── tsconfig.json
├── babel.config.js
├── metro.config.js
└── .env.example
```

## Setup Instructions

### Prerequisites
- Node.js >= 18
- React Native development environment set up
- iOS: Xcode and CocoaPods
- Android: Android Studio and SDK

### Installation

1. Clone the repository
2. Navigate to the mobile directory:
   ```bash
   cd mobile
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create .env file:
   ```bash
   cp .env.example .env
   ```

5. Update .env with your API endpoints:
   ```
   API_BASE_URL=http://your-api-url/api
   SOCKET_URL=http://your-socket-url
   ```

### iOS Setup

1. Install iOS dependencies:
   ```bash
   cd ios && pod install && cd ..
   ```

2. Run the app:
   ```bash
   npm run ios
   ```

### Android Setup

1. Run the app:
   ```bash
   npm run android
   ```

## Theme

The app uses a custom theme inspired by:
- **KakaoTalk**: Yellow accent (#FEE500), clean and friendly UI
- **Discord**: Dark theme support, modern chat interface
- **Steam**: Blue/grey tones (#1B2838, #66C0F4)

### Color Palette

**Light Theme:**
- Primary: #FEE500 (KakaoTalk Yellow)
- Secondary: #5865F2 (Discord Blurple)
- Accent: #1B2838 (Steam Dark Blue)

**Dark Theme:**
- Background: #36393F (Discord Dark)
- Primary: #FEE500 (KakaoTalk Yellow)
- Accent: #66C0F4 (Steam Blue)

## State Management

Redux Toolkit is used for state management with the following slices:

- **authSlice**: Authentication state (login, register, tokens)
- **chatSlice**: Chat and message management
- **userSlice**: User profiles and status
- **emoticonSlice**: Emoticon packs and user library

## API Integration

The app communicates with a backend API using Axios with:
- Automatic token refresh
- Request/response interceptors
- Error handling
- File upload support

## Real-time Features

Socket.io is used for:
- Real-time message delivery
- Typing indicators
- Read receipts
- User status updates

## Next Steps

1. **Run npm install** to install all dependencies
2. **Set up backend API** and update .env file
3. **Configure push notifications** (Firebase Cloud Messaging)
4. **Add image picker** implementation
5. **Implement file attachments** in chat
6. **Add video/audio call support** (WebRTC)
7. **Implement end-to-end encryption**
8. **Add analytics and crash reporting**
9. **Implement deep linking**
10. **Add app localization**

## Development

```bash
# Start Metro bundler
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run tests
npm test

# Lint code
npm run lint
```

## License

Private project - All rights reserved
