# ChatApp - Mobile Chat Application

A comprehensive mobile chat application similar to KakaoTalk, featuring 1:1 chat, group chat, public chat rooms, emoticon sharing, and more.

## 🏗️ Project Structure

```
chatapp2/
├── backend/          # NestJS Backend API
├── mobile/           # React Native Mobile App
├── shared/           # Shared TypeScript Types
└── docs/            # Documentation
```

## 🎯 Features

### Core Features
- **Authentication System**
  - Email/Phone verification
  - JWT-based authentication
  - Password reset functionality

- **Profile System**
  - Customizable nicknames
  - Avatar uploads
  - Status messages (Online, Away, Busy, Offline)
  - Bio and personal information

- **Chat System**
  - 1:1 Direct messaging
  - Group chats (1:n)
  - Public chat rooms (open to all users)
  - Real-time messaging with Socket.io
  - Typing indicators
  - Read receipts
  - Message reactions

- **Media Support**
  - Text messages
  - Emoticons
  - Images
  - Videos

- **Emoticon Share Cloud**
  - User-uploaded emoticons
  - Public emoticon packs
  - Browse and download emoticons
  - Rating system

- **Report System**
  - Report users
  - Report messages
  - Report emoticons
  - Admin review system

- **Admin Management**
  - User management (ban/suspend accounts)
  - Public chat room moderation
  - Emoticon moderation
  - Report review and action
  - System statistics

## 🛠️ Technology Stack

### Backend
- **Framework**: NestJS (TypeScript)
- **Databases**:
  - PostgreSQL (relational data)
  - MongoDB (chat messages)
  - Redis (caching/sessions)
- **Real-time**: Socket.io
- **Authentication**: JWT
- **File Storage**: AWS S3 / MinIO
- **Documentation**: Swagger/OpenAPI

### Mobile
- **Framework**: React Native (TypeScript)
- **State Management**: Redux Toolkit
- **Navigation**: React Navigation
- **Real-time**: Socket.io-client
- **HTTP Client**: Axios
- **Storage**: AsyncStorage

### Shared
- **TypeScript** type definitions shared between backend and mobile

## 🎨 UI Design

The UI design is a blend of:
- **KakaoTalk**: Clean, friendly interface with yellow accents
- **Discord**: Modern chat experience with dark theme support
- **Steam**: Gaming aesthetic with blue/grey tones

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- React Native development environment
  - Xcode (for iOS)
  - Android Studio (for Android)

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start database services (PostgreSQL, MongoDB, Redis)
docker-compose up -d

# Copy environment variables
cp .env.example .env
# Edit .env with your configuration

# Run migrations
npm run migration:run

# Start development server
npm run start:dev
```

The backend API will be available at:
- API: http://localhost:3000
- API Docs: http://localhost:3000/api/docs
- pgAdmin: http://localhost:8080
- Mongo Express: http://localhost:8082
- Redis Commander: http://localhost:8081

### Mobile Setup

```bash
# Navigate to mobile directory
cd mobile

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
# Edit .env with backend API URL

# For iOS
cd ios && pod install && cd ..
npm run ios

# For Android
npm run android
```

### Shared Types Setup

```bash
# Navigate to shared directory
cd shared

# Install dependencies
npm install

# Build types
npm run build
```

## 📁 Project Details

### Backend Modules
- **Auth Module**: Authentication and authorization
- **Users Module**: User management
- **Profiles Module**: User profile management
- **Chat Module**: Chat room management
- **Messages Module**: Message handling
- **Emoticons Module**: Emoticon marketplace
- **Reports Module**: Reporting system
- **Admin Module**: Admin dashboard and tools

### Mobile Screens
- **Authentication**: Login, Register, Verification
- **Chat**: Chat List, Direct Chat, Group Chat, Public Rooms
- **Profile**: View Profile, Edit Profile, Status
- **Emoticon**: Emoticon Cloud, Upload Emoticon
- **Settings**: App settings and preferences
- **Report**: Report form

## 🔐 Environment Variables

### Backend (.env)
```
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=chatapp
DATABASE_PASSWORD=chatapp123
DATABASE_NAME=chatapp

MONGO_URI=mongodb://localhost:27017/chatapp

REDIS_HOST=localhost
REDIS_PORT=6379

JWT_SECRET=your-jwt-secret
JWT_EXPIRES_IN=1h
REFRESH_TOKEN_SECRET=your-refresh-token-secret
REFRESH_TOKEN_EXPIRES_IN=7d

AWS_S3_BUCKET=your-bucket
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_REGION=us-east-1

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-password
```

### Mobile (.env)
```
API_BASE_URL=http://localhost:3000
SOCKET_URL=http://localhost:3000
```

## 📚 API Documentation

Once the backend is running, visit http://localhost:3000/api/docs for interactive API documentation powered by Swagger.

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm run test          # Unit tests
npm run test:e2e      # End-to-end tests
npm run test:cov      # Coverage report
```

### Mobile Tests
```bash
cd mobile
npm run test          # Unit tests
npm run test:watch    # Watch mode
```

## 📦 Deployment

### Backend Deployment
- Docker image creation
- Environment configuration
- Database migrations
- SSL/TLS setup

### Mobile Deployment
- iOS App Store submission
- Google Play Store submission
- CodePush for OTA updates

## 🤝 Development Workflow

1. **Feature Development**
   - Create feature branch
   - Implement backend API first
   - Implement mobile UI/UX
   - Test integration
   - Submit PR

2. **Code Review**
   - Backend code review
   - Mobile code review
   - Integration testing
   - Merge to main

3. **Release**
   - Backend deployment
   - Mobile app release

## 📝 License

This project is licensed under the MIT License.

## 👥 Contributors

Lead Developer: 10-year Senior Programmer (Claude)

## 🐛 Known Issues

See the GitHub Issues page for known issues and feature requests.

## 🔮 Roadmap

### Phase 1 (Current)
- ✅ Project structure setup
- ✅ Authentication system
- ✅ Profile management
- ✅ Basic chat functionality

### Phase 2
- [ ] Media file handling (images, videos)
- [ ] Emoticon system implementation
- [ ] Push notifications
- [ ] Advanced chat features (reactions, replies)

### Phase 3
- [ ] Voice/Video calls (WebRTC)
- [ ] End-to-end encryption
- [ ] Admin dashboard UI
- [ ] Analytics and monitoring

### Phase 4
- [ ] AI-powered features
- [ ] Chatbot integration
- [ ] Advanced moderation tools
- [ ] Multi-language support

## 📞 Support

For support and questions, please open an issue on GitHub.