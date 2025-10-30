# ChatApp Deployment Guide

This guide covers deploying the ChatApp backend and mobile applications to production environments.

## Table of Contents
1. [Backend Deployment](#backend-deployment)
2. [Mobile App Deployment](#mobile-app-deployment)
3. [Database Setup](#database-setup)
4. [Environment Configuration](#environment-configuration)
5. [CI/CD Pipeline](#cicd-pipeline)
6. [Monitoring and Logging](#monitoring-and-logging)
7. [Scaling Considerations](#scaling-considerations)

## Backend Deployment

### Prerequisites
- Docker & Docker Compose
- PostgreSQL 15+
- MongoDB 7+
- Redis 7+
- Node.js 18+
- SSL Certificate (for production)

### Deployment Options

#### Option 1: Docker Deployment (Recommended)

**1. Create Production Dockerfile:**
```dockerfile
# backend/Dockerfile
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:18-alpine AS production

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["node", "dist/main"]
```

**2. Create docker-compose.prod.yml:**
```yaml
version: '3.8'

services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_HOST=postgres
      - MONGO_URI=mongodb://mongo:27017/chatapp
      - REDIS_HOST=redis
    depends_on:
      - postgres
      - mongo
      - redis
    restart: unless-stopped

  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: chatapp
      POSTGRES_USER: chatapp
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: unless-stopped

  mongo:
    image: mongo:7
    volumes:
      - mongo_data:/data/db
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    volumes:
      - redis_data:/data
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - backend
    restart: unless-stopped

volumes:
  postgres_data:
  mongo_data:
  redis_data:
```

**3. Deploy:**
```bash
# Build and start services
docker-compose -f docker-compose.prod.yml up -d

# Check logs
docker-compose logs -f backend

# Run migrations
docker-compose exec backend npm run migration:run
```

#### Option 2: Cloud Platform Deployment

**AWS Elastic Beanstalk:**
```bash
# Install EB CLI
pip install awsebcli

# Initialize EB application
cd backend
eb init

# Create environment
eb create chatapp-prod

# Deploy
eb deploy
```

**Google Cloud Run:**
```bash
# Build container
gcloud builds submit --tag gcr.io/PROJECT_ID/chatapp-backend

# Deploy
gcloud run deploy chatapp-backend \
  --image gcr.io/PROJECT_ID/chatapp-backend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

**Heroku:**
```bash
# Login to Heroku
heroku login

# Create app
heroku create chatapp-backend

# Add buildpack
heroku buildpacks:set heroku/nodejs

# Add database addons
heroku addons:create heroku-postgresql:standard-0
heroku addons:create heroku-redis:premium-0
heroku addons:create mongolab:shared-single-small

# Deploy
git push heroku main

# Run migrations
heroku run npm run migration:run
```

### NGINX Configuration

**nginx.conf:**
```nginx
events {
    worker_connections 1024;
}

http {
    upstream backend {
        server backend:3000;
    }

    # HTTP redirect to HTTPS
    server {
        listen 80;
        server_name api.chatapp.com;
        return 301 https://$server_name$request_uri;
    }

    # HTTPS server
    server {
        listen 443 ssl http2;
        server_name api.chatapp.com;

        ssl_certificate /etc/nginx/ssl/cert.pem;
        ssl_certificate_key /etc/nginx/ssl/key.pem;

        ssl_protocols TLSv1.2 TLSv1.3;
        ssl_ciphers HIGH:!aNULL:!MD5;

        client_max_body_size 100M;

        location / {
            proxy_pass http://backend;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_cache_bypass $http_upgrade;
        }

        # WebSocket support
        location /socket.io {
            proxy_pass http://backend;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection "upgrade";
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_read_timeout 86400;
        }
    }
}
```

## Mobile App Deployment

### iOS Deployment (App Store)

**1. Prepare for Production:**
```bash
cd mobile

# Update version in package.json
# Update version and build number in ios/ChatApp/Info.plist
```

**2. Build Archive:**
```bash
# Open Xcode
open ios/ChatApp.xcworkspace

# Or build from command line
xcodebuild -workspace ios/ChatApp.xcworkspace \
  -scheme ChatApp \
  -configuration Release \
  -archivePath ios/build/ChatApp.xcarchive \
  archive
```

**3. Create IPA:**
```bash
xcodebuild -exportArchive \
  -archivePath ios/build/ChatApp.xcarchive \
  -exportPath ios/build \
  -exportOptionsPlist ios/ExportOptions.plist
```

**4. Upload to App Store Connect:**
- Use Xcode Organizer or Transporter app
- Or use fastlane:
```bash
fastlane ios release
```

### Android Deployment (Google Play)

**1. Generate Signing Key:**
```bash
cd android/app
keytool -genkeypair -v -storetype PKCS12 \
  -keystore chatapp-release-key.keystore \
  -alias chatapp-key-alias \
  -keyalg RSA -keysize 2048 -validity 10000
```

**2. Configure Signing:**
```groovy
// android/app/build.gradle
android {
    signingConfigs {
        release {
            storeFile file('chatapp-release-key.keystore')
            storePassword System.getenv("KEYSTORE_PASSWORD")
            keyAlias 'chatapp-key-alias'
            keyPassword System.getenv("KEY_PASSWORD")
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
        }
    }
}
```

**3. Build Release APK/AAB:**
```bash
cd android

# Build APK
./gradlew assembleRelease

# Build AAB (recommended for Play Store)
./gradlew bundleRelease
```

**4. Upload to Google Play Console:**
- Manually through Play Console
- Or use fastlane:
```bash
fastlane android release
```

### CodePush Setup (OTA Updates)

**1. Install CodePush:**
```bash
npm install -g appcenter-cli

# Login
appcenter login

# Create apps
appcenter apps create -d ChatApp-iOS -o iOS -p React-Native
appcenter apps create -d ChatApp-Android -o Android -p React-Native
```

**2. Release Update:**
```bash
# iOS
appcenter codepush release-react -a YourOrg/ChatApp-iOS -d Production

# Android
appcenter codepush release-react -a YourOrg/ChatApp-Android -d Production
```

## Database Setup

### PostgreSQL Production Setup

**1. Create Database:**
```sql
CREATE DATABASE chatapp;
CREATE USER chatapp WITH ENCRYPTED PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE chatapp TO chatapp;
```

**2. Run Migrations:**
```bash
cd backend
npm run migration:run
```

**3. Backup Strategy:**
```bash
# Daily backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups/postgres"

pg_dump -U chatapp -h localhost chatapp > "$BACKUP_DIR/chatapp_$DATE.sql"

# Keep only last 7 days
find $BACKUP_DIR -name "chatapp_*.sql" -mtime +7 -delete
```

### MongoDB Production Setup

**1. Create Database and User:**
```javascript
use chatapp
db.createUser({
  user: "chatapp",
  pwd: "secure_password",
  roles: [{ role: "readWrite", db: "chatapp" }]
})
```

**2. Backup Strategy:**
```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups/mongo"

mongodump --uri="mongodb://chatapp:password@localhost:27017/chatapp" \
  --out="$BACKUP_DIR/chatapp_$DATE"

# Keep only last 7 days
find $BACKUP_DIR -name "chatapp_*" -mtime +7 -exec rm -rf {} \;
```

### Redis Production Setup

**1. Configure Redis:**
```conf
# /etc/redis/redis.conf
maxmemory 2gb
maxmemory-policy allkeys-lru
save 900 1
save 300 10
save 60 10000
```

**2. Enable Authentication:**
```conf
requirepass your_secure_password
```

## Environment Configuration

### Backend Environment Variables

**Production .env:**
```env
# Application
NODE_ENV=production
PORT=3000
API_PREFIX=api/v1

# Database - PostgreSQL
DATABASE_HOST=your-postgres-host
DATABASE_PORT=5432
DATABASE_USER=chatapp
DATABASE_PASSWORD=your-secure-password
DATABASE_NAME=chatapp
DATABASE_SSL=true

# Database - MongoDB
MONGO_URI=mongodb://chatapp:password@your-mongo-host:27017/chatapp?authSource=admin

# Database - Redis
REDIS_HOST=your-redis-host
REDIS_PORT=6379
REDIS_PASSWORD=your-redis-password
REDIS_TLS=true

# JWT
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRES_IN=1h
REFRESH_TOKEN_SECRET=your-super-secret-refresh-token-key
REFRESH_TOKEN_EXPIRES_IN=7d

# AWS S3
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_REGION=us-east-1
AWS_S3_BUCKET=chatapp-uploads

# Email
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=your-sendgrid-api-key
EMAIL_FROM=noreply@chatapp.com

# SMS (Twilio)
TWILIO_ACCOUNT_SID=your-twilio-sid
TWILIO_AUTH_TOKEN=your-twilio-token
TWILIO_PHONE_NUMBER=+1234567890

# CORS
CORS_ORIGIN=https://app.chatapp.com,https://www.chatapp.com
SOCKET_IO_CORS_ORIGIN=https://app.chatapp.com

# Rate Limiting
RATE_LIMIT_TTL=60
RATE_LIMIT_MAX=100

# Logging
LOG_LEVEL=info
SENTRY_DSN=your-sentry-dsn
```

### Mobile Environment Variables

**Production .env:**
```env
API_BASE_URL=https://api.chatapp.com/api/v1
SOCKET_URL=https://api.chatapp.com
SENTRY_DSN=your-mobile-sentry-dsn
CODEPUSH_KEY_IOS=your-ios-codepush-key
CODEPUSH_KEY_ANDROID=your-android-codepush-key
```

## CI/CD Pipeline

### GitHub Actions Workflow

**.github/workflows/deploy.yml:**
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: cd backend && npm ci
      - run: cd backend && npm test

  deploy-backend:
    needs: test-backend
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to production
        run: |
          # Add deployment script here
          ssh user@server 'cd /app && git pull && docker-compose up -d --build'

  build-ios:
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: cd mobile && npm ci
      - run: cd mobile/ios && pod install
      - name: Build iOS
        run: cd mobile && npm run build:ios

  build-android:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - uses: actions/setup-java@v3
        with:
          java-version: '17'
      - run: cd mobile && npm ci
      - name: Build Android
        run: cd mobile && npm run build:android
```

## Monitoring and Logging

### Sentry Integration

**Backend:**
```typescript
// main.ts
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});
```

**Mobile:**
```typescript
// App.tsx
import * as Sentry from '@sentry/react-native';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  enableAutoSessionTracking: true,
  tracesSampleRate: 1.0,
});
```

### Logging

**Winston Logger (Backend):**
```typescript
import * as winston from 'winston';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
  ],
});
```

### Health Checks

**Backend Health Endpoint:**
```typescript
@Get('health')
async health() {
  return {
    status: 'ok',
    timestamp: new Date().toISOString(),
    database: await this.checkDatabase(),
    redis: await this.checkRedis(),
  };
}
```

## Scaling Considerations

### Horizontal Scaling

**1. Load Balancer Configuration:**
- Use AWS ELB, NGINX, or HAProxy
- Sticky sessions for Socket.io

**2. Redis for Session Storage:**
- Share sessions across instances
- Use Redis adapter for Socket.io

**3. Database Connection Pooling:**
```typescript
// TypeORM config
extra: {
  max: 20,
  min: 5,
  idle: 10000,
}
```

### Vertical Scaling

- Increase server resources (CPU, RAM)
- Optimize database queries
- Add database indexes
- Implement caching strategies

### CDN for Static Assets

- Use CloudFront, CloudFlare, or Fastly
- Cache images, emoticons, avatars
- Reduce server load

## Security Checklist

- [ ] Enable HTTPS/TLS
- [ ] Configure firewall rules
- [ ] Use environment variables for secrets
- [ ] Enable rate limiting
- [ ] Implement CORS properly
- [ ] Use helmet for security headers
- [ ] Enable database SSL connections
- [ ] Regular security updates
- [ ] Implement API key rotation
- [ ] Enable audit logging
- [ ] Use secrets management (AWS Secrets Manager, Vault)

## Performance Optimization

- [ ] Enable gzip compression
- [ ] Implement Redis caching
- [ ] Optimize database queries
- [ ] Add database indexes
- [ ] Use CDN for static files
- [ ] Implement lazy loading
- [ ] Enable HTTP/2
- [ ] Minimize bundle size
- [ ] Code splitting

## Rollback Strategy

**Backend Rollback:**
```bash
# Revert to previous Docker image
docker-compose pull backend:previous-tag
docker-compose up -d backend

# Revert database migration
npm run migration:revert
```

**Mobile Rollback:**
```bash
# CodePush rollback
appcenter codepush rollback -a YourOrg/ChatApp-iOS Production
appcenter codepush rollback -a YourOrg/ChatApp-Android Production
```

## Support

For deployment issues:
- Check logs: `docker-compose logs -f`
- Verify environment variables
- Check database connectivity
- Review NGINX/load balancer logs
- Contact DevOps team

## Additional Resources

- [NestJS Deployment](https://docs.nestjs.com/deployment)
- [React Native Deployment](https://reactnative.dev/docs/running-on-device)
- [Docker Documentation](https://docs.docker.com)
- [AWS Documentation](https://aws.amazon.com/documentation)
