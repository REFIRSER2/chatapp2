# ChatApp Development Guide

This guide provides detailed instructions for developing and contributing to the ChatApp project.

## Table of Contents
1. [Project Architecture](#project-architecture)
2. [Development Environment Setup](#development-environment-setup)
3. [Backend Development](#backend-development)
4. [Mobile Development](#mobile-development)
5. [Shared Types](#shared-types)
6. [Best Practices](#best-practices)
7. [Common Tasks](#common-tasks)
8. [Troubleshooting](#troubleshooting)

## Project Architecture

### Monorepo Structure
```
chatapp2/
├── backend/          # NestJS Backend API
│   ├── src/
│   │   ├── auth/           # Authentication module
│   │   ├── users/          # User management
│   │   ├── profiles/       # Profile management
│   │   ├── chat/           # Chat rooms
│   │   ├── messages/       # Message handling
│   │   ├── emoticons/      # Emoticon system
│   │   ├── reports/        # Report system
│   │   ├── admin/          # Admin tools
│   │   ├── gateways/       # Socket.io gateways
│   │   ├── config/         # Configuration
│   │   └── decorators/     # Custom decorators
│   └── docker-compose.yml  # Database services
│
├── mobile/           # React Native App
│   ├── src/
│   │   ├── screens/        # Screen components
│   │   ├── components/     # Reusable components
│   │   ├── navigation/     # Navigation setup
│   │   ├── store/          # Redux store & slices
│   │   ├── services/       # API & Socket services
│   │   ├── theme/          # Theme configuration
│   │   ├── types/          # TypeScript types
│   │   └── utils/          # Utility functions
│   └── App.tsx
│
└── shared/           # Shared TypeScript types
    └── src/types/
        ├── user.types.ts
        ├── chat.types.ts
        ├── emoticon.types.ts
        ├── report.types.ts
        ├── admin.types.ts
        └── common.types.ts
```

### Technology Stack

**Backend:**
- NestJS 10.x (TypeScript framework)
- PostgreSQL 15 (Relational data)
- MongoDB 7.0 (Chat messages)
- Redis 7.2 (Caching/Sessions)
- Socket.io 4.x (Real-time communication)
- TypeORM (PostgreSQL ORM)
- Mongoose (MongoDB ODM)
- JWT (Authentication)
- Swagger/OpenAPI (API documentation)

**Mobile:**
- React Native 0.73.x
- TypeScript 5.x
- Redux Toolkit (State management)
- React Navigation 6.x
- Socket.io-client 4.x
- Axios (HTTP client)
- React Native Fast Image (Image optimization)
- AsyncStorage (Local storage)

## Development Environment Setup

### Prerequisites
- Node.js 18+ and npm/yarn
- Docker & Docker Compose
- Git
- **For iOS development:**
  - macOS
  - Xcode 15+
  - CocoaPods
- **For Android development:**
  - Android Studio
  - Android SDK
  - JDK 17

### Initial Setup

1. **Clone the repository:**
```bash
git clone <repository-url>
cd chatapp2
```

2. **Set up Shared Types:**
```bash
cd shared
npm install
npm run build
cd ..
```

3. **Set up Backend:**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration

# Start database services
docker-compose up -d

# Run migrations
npm run migration:run

# Start dev server
npm run start:dev
```

4. **Set up Mobile:**
```bash
cd mobile
npm install
cp .env.example .env
# Edit .env with backend URL

# For iOS
cd ios && pod install && cd ..

# For Android, open Android Studio and sync gradle
```

## Backend Development

### Module Structure

Each module follows this structure:
```
module-name/
├── module-name.module.ts      # Module definition
├── module-name.controller.ts  # HTTP endpoints
├── module-name.service.ts     # Business logic
├── dto/                       # Data Transfer Objects
│   ├── create-module.dto.ts
│   └── update-module.dto.ts
└── entities/                  # Database entities
    └── module.entity.ts
```

### Creating a New Module

```bash
# Using NestJS CLI
nest generate module feature-name
nest generate controller feature-name
nest generate service feature-name
```

### Database Migrations

```bash
# Generate migration
npm run migration:generate -- -n MigrationName

# Run migrations
npm run migration:run

# Revert migration
npm run migration:revert
```

### API Documentation

- Swagger UI: http://localhost:3000/api/docs
- Add `@ApiTags()`, `@ApiOperation()`, `@ApiResponse()` decorators
- Use DTOs for automatic schema generation

### Testing Backend

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov

# Test specific file
npm run test -- users.service.spec.ts
```

### Socket.io Events

**Client → Server:**
- `joinRoom` - Join a chat room
- `leaveRoom` - Leave a chat room
- `sendMessage` - Send a message
- `typing` - User is typing
- `messageRead` - Mark message as read

**Server → Client:**
- `message` - New message received
- `typing` - User typing indicator
- `messageRead` - Message read receipt
- `userStatusChanged` - User status update

## Mobile Development

### Screen Development

1. Create screen component in `src/screens/`
2. Add navigation types in `src/navigation/types.ts`
3. Add route to navigator in `src/navigation/`
4. Create Redux slice if needed in `src/store/slices/`

### State Management (Redux)

**Creating a slice:**
```typescript
// src/store/slices/featureSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '@/services/api';

export const fetchItems = createAsyncThunk(
  'feature/fetchItems',
  async () => {
    return await api.get('/items');
  }
);

const featureSlice = createSlice({
  name: 'feature',
  initialState: {
    items: [],
    isLoading: false,
    error: null,
  },
  reducers: {
    clearItems: (state) => {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchItems.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchItems.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchItems.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearItems } = featureSlice.actions;
export default featureSlice.reducer;
```

### API Integration

```typescript
// Using the API service
import { api } from '@/services/api';

// GET request
const users = await api.get('/users');

// POST request
const newUser = await api.post('/users', { name: 'John' });

// File upload
const formData = new FormData();
formData.append('file', file);
const result = await api.uploadFile('/upload', formData);
```

### Socket Integration

```typescript
// Using the Socket service
import { socketService } from '@/services/socket';

// Connect
await socketService.connect();

// Listen to events
socketService.on('message', (data) => {
  console.log('New message:', data);
});

// Emit events
socketService.emit('sendMessage', {
  chatId: '123',
  content: 'Hello!',
});

// Disconnect
socketService.disconnect();
```

### Testing Mobile

```bash
# Unit tests
npm run test

# Watch mode
npm run test:watch

# Test specific file
npm run test -- Button.test.tsx
```

### Building for Production

**iOS:**
```bash
npm run ios --configuration=Release
```

**Android:**
```bash
npm run android --variant=release
```

## Shared Types

### Using Shared Types

**In Backend:**
```typescript
import { User, Chat, Message } from '@chatapp/shared';

@Get(':id')
async getUser(@Param('id') id: string): Promise<User> {
  return await this.usersService.findOne(id);
}
```

**In Mobile:**
```typescript
import { User, Chat, Message } from '@chatapp/shared';

const [user, setUser] = useState<User | null>(null);
const [messages, setMessages] = useState<Message[]>([]);
```

### Adding New Types

1. Edit appropriate file in `shared/src/types/`
2. Export from `shared/src/index.ts`
3. Rebuild: `cd shared && npm run build`
4. Types automatically available in backend and mobile

## Best Practices

### Code Style

**Backend:**
- Use dependency injection
- Keep controllers thin, services fat
- Use DTOs for validation
- Use guards for authentication/authorization
- Write unit tests for services
- Document APIs with Swagger decorators

**Mobile:**
- Use functional components with hooks
- Keep components small and focused
- Use Redux for global state
- Use local state for component-specific state
- Extract reusable logic into custom hooks
- Use TypeScript strictly

### Git Workflow

```bash
# Create feature branch
git checkout -b feature/feature-name

# Make changes and commit
git add .
git commit -m "feat: add feature description"

# Push branch
git push -u origin feature/feature-name

# Create pull request
```

### Commit Message Convention

Follow conventional commits:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting)
- `refactor:` - Code refactoring
- `test:` - Adding tests
- `chore:` - Build process or auxiliary tool changes

## Common Tasks

### Adding a New API Endpoint

1. **Create DTO:**
```typescript
// dto/create-item.dto.ts
export class CreateItemDto {
  @IsString()
  name: string;

  @IsNumber()
  price: number;
}
```

2. **Add Controller Method:**
```typescript
@Post()
async create(@Body() dto: CreateItemDto) {
  return await this.service.create(dto);
}
```

3. **Implement Service Method:**
```typescript
async create(dto: CreateItemDto): Promise<Item> {
  const item = this.repository.create(dto);
  return await this.repository.save(item);
}
```

### Adding a New Screen

1. **Create Screen Component:**
```typescript
// screens/feature/NewScreen.tsx
export const NewScreen = () => {
  return (
    <SafeArea>
      <Text>New Screen</Text>
    </SafeArea>
  );
};
```

2. **Add Navigation:**
```typescript
// navigation/types.ts
export type FeatureStackParamList = {
  NewScreen: undefined;
};

// navigation/FeatureNavigator.tsx
<Stack.Screen name="NewScreen" component={NewScreen} />
```

### Adding Real-time Feature

1. **Backend Gateway:**
```typescript
@WebSocketGateway()
export class FeatureGateway {
  @SubscribeMessage('event')
  handleEvent(@MessageBody() data: any) {
    this.server.emit('event', data);
  }
}
```

2. **Mobile Integration:**
```typescript
socketService.on('event', (data) => {
  dispatch(handleEvent(data));
});
```

## Troubleshooting

### Backend Issues

**Port already in use:**
```bash
lsof -ti:3000 | xargs kill -9
```

**Database connection error:**
- Check if Docker containers are running: `docker-compose ps`
- Restart containers: `docker-compose restart`

**Module import errors:**
- Clean build: `npm run build -- --clean`
- Delete node_modules and reinstall

### Mobile Issues

**Metro bundler issues:**
```bash
npm start -- --reset-cache
```

**iOS build errors:**
```bash
cd ios
pod deintegrate
pod install
cd ..
```

**Android build errors:**
```bash
cd android
./gradlew clean
cd ..
```

**Missing dependencies:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Common Errors

**JWT token expired:**
- Implement token refresh logic
- Check token expiration times in .env

**Socket connection failed:**
- Verify backend URL in mobile .env
- Check CORS configuration in backend

**File upload errors:**
- Check multer configuration
- Verify S3/storage permissions
- Check file size limits

## Additional Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [React Native Documentation](https://reactnative.dev)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Socket.io Documentation](https://socket.io/docs)

## Getting Help

- Check existing GitHub issues
- Create new issue with detailed description
- Join development Discord/Slack channel
- Review API documentation at http://localhost:3000/api/docs

## License

MIT License - see LICENSE file for details
