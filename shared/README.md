# @chatapp/shared

Shared TypeScript type definitions for the Chat Application, used by both backend (NestJS) and mobile (React Native) applications.

## Overview

This package provides comprehensive type definitions for all entities and APIs in the chat application, ensuring type safety and consistency across the entire stack.

## Installation

### For Backend (NestJS)

```bash
cd backend
npm install ../shared
```

Or add to `package.json`:

```json
{
  "dependencies": {
    "@chatapp/shared": "file:../shared"
  }
}
```

### For Mobile (React Native)

```bash
cd mobile
npm install ../shared
```

Or add to `package.json`:

```json
{
  "dependencies": {
    "@chatapp/shared": "file:../shared"
  }
}
```

## Usage

### Importing Types

```typescript
// Import specific types
import { User, Chat, Message } from '@chatapp/shared';

// Import enums
import { UserStatus, MessageType, ChatType } from '@chatapp/shared';

// Import API response types
import { ApiResponse, PaginatedResponse } from '@chatapp/shared';
```

### Example Usage in Backend

```typescript
import { User, CreateUserDto, ApiResponse } from '@chatapp/shared';

@Controller('users')
export class UsersController {
  @Get(':id')
  async getUser(@Param('id') id: string): Promise<ApiResponse<User>> {
    const user = await this.usersService.findOne(id);
    return {
      success: true,
      data: user,
      timestamp: new Date(),
    };
  }
}
```

### Example Usage in Mobile

```typescript
import { User, Message, ChatType } from '@chatapp/shared';
import { useState } from 'react';

const ChatScreen = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Component logic...
};
```

## Type Categories

### User Types (`user.types.ts`)
- `User` - Main user entity
- `Profile` - User profile information
- `AuthTokens` - Authentication tokens
- `UserStatus` - Online/offline status enum
- `UserRole` - User role enum
- `PublicUser` - Safe user information for public display

### Chat Types (`chat.types.ts`)
- `Chat` - Chat entity (direct or group)
- `Message` - Message entity
- `ChatType` - Chat type enum (direct/group)
- `MessageType` - Message type enum (text/image/video/etc.)
- `MessageStatus` - Message delivery status
- `ChatParticipant` - Chat participant information

### Emoticon Types (`emoticon.types.ts`)
- `Emoticon` - Emoticon entity
- `EmoticonPack` - Emoticon pack entity
- `EmoticonCategory` - Category enum
- `EmoticonPackType` - Pack type enum (free/premium/custom)
- `UserEmoticonPack` - User's emoticon packs

### Report Types (`report.types.ts`)
- `Report` - Report entity
- `ReportReason` - Report reason enum
- `ReportStatus` - Report status enum
- `ModerationAction` - Moderation action log
- `UserWarning` - User warning entity
- `UserSuspension` - User suspension entity

### Admin Types (`admin.types.ts`)
- `AdminUser` - Admin user entity
- `SystemStats` - System statistics
- `AdminPermission` - Permission enum
- `AuditLog` - Audit log entry
- `SystemSettings` - System configuration

### Common Types (`common.types.ts`)
- `ApiResponse<T>` - Standard API response wrapper
- `PaginatedResponse<T>` - Paginated response wrapper
- `ErrorResponse` - Error response structure
- `PaginationParams` - Pagination parameters
- `FileUpload` - File upload information
- `WebSocketEvent<T>` - WebSocket event structure

## Building

To build the shared types:

```bash
cd shared
npm install
npm run build
```

This will compile TypeScript files to JavaScript and generate `.d.ts` declaration files in the `dist` directory.

## Development

For development with watch mode:

```bash
npm run watch
```

This will automatically rebuild when you make changes to the type definitions.

## Best Practices

1. **Always use shared types** instead of defining types separately in backend and mobile
2. **Keep types synchronized** - any changes to entities should be reflected in shared types
3. **Use JSDoc comments** to document types, especially complex ones
4. **Export new types** from `index.ts` to make them available
5. **Rebuild after changes** - run `npm run build` in the shared directory after making changes

## Type Safety Benefits

- **Consistent data structures** across backend and mobile
- **Compile-time error checking** prevents runtime errors
- **IntelliSense support** in IDEs for better developer experience
- **Easier refactoring** - changes propagate automatically
- **API contract enforcement** - backend and mobile stay in sync

## License

MIT
