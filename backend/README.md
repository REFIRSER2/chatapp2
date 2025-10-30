# ChatApp Backend

A comprehensive NestJS backend for a mobile chat application similar to KakaoTalk.

## Features

- **Authentication**: Email/Phone verification with JWT tokens
- **User Management**: User profiles with avatars, nicknames, and status
- **Real-time Chat**: 1:1, group, and public chat rooms via Socket.io
- **Messages**: Text, images, videos, and emoticons with read receipts
- **Emoticons**: Cloud-based emoticon sharing system
- **Reports**: User and content reporting system
- **Admin Panel**: Dashboard and management tools

## Tech Stack

- **Framework**: NestJS
- **Databases**:
  - PostgreSQL (users, profiles, chat rooms)
  - MongoDB (messages)
  - Redis (caching, sessions)
- **Real-time**: Socket.io
- **Authentication**: JWT, Passport
- **File Upload**: Multer
- **API Documentation**: Swagger
- **Validation**: class-validator, class-transformer

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL
- MongoDB
- Redis
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration

4. Start databases with Docker:
```bash
docker-compose up -d
```

5. Run migrations (if any):
```bash
npm run migration:run
```

## Running the Application

### Development
```bash
npm run start:dev
```

### Production
```bash
npm run build
npm run start:prod
```

## API Documentation

Once the server is running, visit:
- API Docs: `http://localhost:3000/api/docs`

## Project Structure

```
src/
├── auth/              # Authentication module
├── users/             # User management
├── profiles/          # User profiles
├── chat/              # Chat rooms
├── messages/          # Messages (MongoDB)
├── emoticons/         # Emoticon system
├── reports/           # Reporting system
├── admin/             # Admin panel
├── gateways/          # Socket.io gateways
├── guards/            # Auth guards
├── decorators/        # Custom decorators
├── filters/           # Exception filters
├── interceptors/      # Response interceptors
├── config/            # Configuration files
└── common/            # Shared utilities
```

## Modules Overview

### Auth Module
- User registration with email/phone
- Email/SMS verification
- Login with JWT tokens
- Refresh token mechanism

### Users Module
- User CRUD operations
- User search
- Profile management

### Profiles Module
- Nickname management
- Avatar upload
- Status messages
- Online/offline status

### Chat Module
- Create 1:1, group, and public rooms
- Add/remove members
- Room settings

### Messages Module
- Send/receive messages
- Message types: text, image, video, emoticon
- Read receipts
- Message reactions
- Message search

### Emoticons Module
- Upload emoticons
- Browse emoticon library
- Search emoticons
- Download/usage tracking

### Reports Module
- Report users, messages, emoticons
- Admin review system
- Report statistics

### Admin Module
- Dashboard statistics
- System health monitoring
- User activity tracking

## Socket.io Events

### Client → Server
- `joinRoom`: Join a chat room
- `leaveRoom`: Leave a chat room
- `sendMessage`: Send a message
- `typing`: Broadcast typing status
- `messageRead`: Mark message as read

### Server → Client
- `newMessage`: New message in room
- `userTyping`: User typing status
- `messageReadReceipt`: Message read confirmation
- `userStatusChanged`: User online/offline status
- `notification`: System notifications

## Database Schema

### PostgreSQL Tables
- users
- profiles
- chat_rooms
- chat_room_members (join table)
- emoticons
- reports

### MongoDB Collections
- messages

## Environment Variables

See `.env.example` for all required environment variables.

## Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Docker

Start all services:
```bash
docker-compose up -d
```

Available services:
- PostgreSQL: `localhost:5432`
- MongoDB: `localhost:27017`
- Redis: `localhost:6379`
- pgAdmin: `http://localhost:8080`
- Mongo Express: `http://localhost:8082`
- Redis Commander: `http://localhost:8081`

## API Endpoints

### Auth
- `POST /api/v1/auth/register` - Register user
- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/verify-email` - Verify email
- `POST /api/v1/auth/verify-phone` - Verify phone
- `POST /api/v1/auth/refresh` - Refresh token

### Users
- `GET /api/v1/users/me` - Get current user
- `GET /api/v1/users/:id` - Get user by ID
- `PATCH /api/v1/users/:id` - Update user

### Profiles
- `GET /api/v1/profiles/me` - Get my profile
- `PATCH /api/v1/profiles/me` - Update my profile
- `POST /api/v1/profiles/me/avatar` - Upload avatar
- `PATCH /api/v1/profiles/me/status` - Update status

### Chat
- `POST /api/v1/chat` - Create chat room
- `GET /api/v1/chat` - Get all my chat rooms
- `GET /api/v1/chat/:id` - Get chat room
- `POST /api/v1/chat/:id/members` - Add members
- `DELETE /api/v1/chat/:id/members` - Remove members

### Messages
- `POST /api/v1/messages` - Send message
- `GET /api/v1/messages/chat/:chatRoomId` - Get messages
- `PATCH /api/v1/messages/:id` - Edit message
- `DELETE /api/v1/messages/:id` - Delete message
- `POST /api/v1/messages/:id/read` - Mark as read

### Emoticons
- `GET /api/v1/emoticons` - Browse emoticons
- `GET /api/v1/emoticons/popular` - Popular emoticons
- `POST /api/v1/emoticons/upload` - Upload emoticon
- `GET /api/v1/emoticons/search?q=query` - Search emoticons

### Reports
- `POST /api/v1/reports` - Create report
- `GET /api/v1/reports/my-reports` - My reports
- `GET /api/v1/reports` - All reports (admin)
- `POST /api/v1/reports/:id/review` - Review report (admin)

### Admin
- `GET /api/v1/admin/dashboard` - Dashboard stats
- `GET /api/v1/admin/health` - System health
- `GET /api/v1/admin/user-activity` - User activity

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT
