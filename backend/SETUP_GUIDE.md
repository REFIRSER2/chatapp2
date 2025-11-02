# Backend Setup Guide

## Prerequisites

- **Node.js 18+** (Required! Check with `node --version`)
- Docker and Docker Compose
- Git

## Step-by-Step Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Start Database Services

```bash
# Start PostgreSQL, MongoDB, and Redis using Docker
docker-compose up -d

# Check if containers are running
docker-compose ps
```

You should see:
- PostgreSQL on port 5432
- MongoDB on port 27017
- Redis on port 6379
- pgAdmin on port 8080 (optional web UI)
- Mongo Express on port 8082 (optional web UI)
- Redis Commander on port 8081 (optional web UI)

### 3. Configure Environment Variables

```bash
# Copy the example environment file
cp .env.example .env

# Edit .env file with your preferred settings
# For local development, the default values should work fine
```

**Important Environment Variables:**
```env
NODE_ENV=development
PORT=3000

# PostgreSQL (matches docker-compose.yml)
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=chatapp_user
POSTGRES_PASSWORD=chatapp_password_123
POSTGRES_DB=chatapp_db

# MongoDB
MONGODB_URI=mongodb://localhost:27017/chatapp_messages

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# JWT (change these in production!)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRATION=7d
```

### 4. Database Setup Options

You have two options for setting up the database schema:

#### Option A: Use Synchronize (Quick Start - Development Only)

For quick development, the app can auto-create tables on startup. This is **already enabled** in development mode in `database.config.ts`.

Just start the app:
```bash
npm run start:dev
```

The database tables will be created automatically!

#### Option B: Use Migrations (Recommended for Production)

For production or if you prefer explicit migrations:

```bash
# Generate initial migration from entities
npm run migration:generate -- -n InitialSchema

# Run migrations
npm run migration:run

# Show migration status
npm run migration:show
```

### 5. Start Development Server

```bash
npm run start:dev
```

The server will start on http://localhost:3000

### 6. Access Services

- **API**: http://localhost:3000
- **API Documentation (Swagger)**: http://localhost:3000/api/docs
- **pgAdmin (PostgreSQL UI)**: http://localhost:8080
  - Email: admin@admin.com
  - Password: admin
- **Mongo Express**: http://localhost:8082
- **Redis Commander**: http://localhost:8081

## Troubleshooting

### Issue: "Unexpected token '?' " or similar syntax errors

**Solution:** You need Node.js 18 or higher!

```bash
# Check your Node.js version
node --version

# If lower than v18, upgrade Node.js:
# - Use nvm: nvm install 18 && nvm use 18
# - Or download from: https://nodejs.org/
```

### Issue: Database connection failed

**Solution:** Make sure Docker containers are running:

```bash
# Check container status
docker-compose ps

# Restart containers if needed
docker-compose restart

# View logs
docker-compose logs -f postgres
```

### Issue: Port already in use

**Solution:** Stop the service using that port or change the port:

```bash
# Find process using port 3000
lsof -ti:3000

# Kill process
kill -9 $(lsof -ti:3000)

# Or change PORT in .env file
PORT=3001
```

### Issue: Migration not found

**Solution:** Generate the initial migration first:

```bash
npm run migration:generate -- -n InitialSchema
npm run migration:run
```

### Issue: Permission denied errors

**Solution:** You might need to adjust file permissions:

```bash
# Fix npm cache permissions (Linux/Mac)
sudo chown -R $(whoami) ~/.npm

# Or run with current user
npm install --unsafe-perm
```

## Development Commands

```bash
# Start in development mode (with hot reload)
npm run start:dev

# Start in debug mode
npm run start:debug

# Build for production
npm run build

# Start production build
npm run start:prod

# Run tests
npm run test

# Run tests with coverage
npm run test:cov

# Run e2e tests
npm run test:e2e

# Lint code
npm run lint

# Format code
npm run format
```

## Migration Commands

```bash
# Generate migration from entity changes
npm run migration:generate -- -n MigrationName

# Create empty migration
npm run migration:create -- -n MigrationName

# Run pending migrations
npm run migration:run

# Revert last migration
npm run migration:revert

# Show migration status
npm run migration:show

# Sync schema (development only, dangerous!)
npm run schema:sync

# Drop all tables (dangerous!)
npm run schema:drop
```

## Database Access

### PostgreSQL (via psql)

```bash
# Connect to PostgreSQL
docker-compose exec postgres psql -U chatapp_user -d chatapp_db

# List tables
\dt

# Describe table
\d users

# Run query
SELECT * FROM users;

# Exit
\q
```

### MongoDB (via mongosh)

```bash
# Connect to MongoDB
docker-compose exec mongo mongosh chatapp_messages

# Show collections
show collections

# Query messages
db.messages.find().limit(10)

# Exit
exit
```

### Redis (via redis-cli)

```bash
# Connect to Redis
docker-compose exec redis redis-cli

# List all keys
KEYS *

# Get value
GET key_name

# Exit
exit
```

## Next Steps

1. ✅ Backend is now running
2. 🔄 Test API endpoints at http://localhost:3000/api/docs
3. 📱 Set up the mobile app (see `/mobile/README.md`)
4. 🧪 Write tests for your features
5. 🚀 Deploy to production (see `/DEPLOYMENT.md`)

## Support

If you encounter issues:
1. Check this troubleshooting guide
2. Review logs: `docker-compose logs -f`
3. Check Docker containers: `docker-compose ps`
4. Verify environment variables in `.env`
5. Check Node.js version: `node --version` (must be 18+)

Happy coding! 🎉
