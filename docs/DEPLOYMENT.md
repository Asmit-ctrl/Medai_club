# Deployment Guide

Complete guide for deploying the Med AI Club website to production.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Environment Setup](#environment-setup)
- [Database Setup](#database-setup)
- [Deployment Options](#deployment-options)
  - [Option 1: Heroku](#option-1-heroku)
  - [Option 2: AWS](#option-2-aws)
  - [Option 3: DigitalOcean](#option-3-digitalocean)
  - [Option 4: Docker](#option-4-docker)
- [Production Checklist](#production-checklist)
- [Post-Deployment](#post-deployment)
- [Monitoring & Maintenance](#monitoring--maintenance)
- [Troubleshooting](#troubleshooting)

## Prerequisites

Before deployment, ensure you have:

- Node.js v18+ installed
- MongoDB Atlas account (or self-hosted MongoDB)
- Git repository
- Domain name (optional but recommended)
- SSL certificate (Let's Encrypt or cloud provider)

## Environment Setup

### Production Environment Variables

Create production `.env` files:

#### Server `.env`

```env
NODE_ENV=production
PORT=5000

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/medai_club?retryWrites=true&w=majority

# JWT
JWT_SECRET=your_very_long_and_secure_random_string_at_least_32_characters
JWT_EXPIRE=7d

# Email (if configured)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Admin (for initial setup)
ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD=SecurePassword123!

# CORS
CLIENT_URL=https://yourdomain.com

# Optional: File Upload
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

#### Client `.env.production`

```env
VITE_API_URL=https://api.yourdomain.com/api
```

## Database Setup

### MongoDB Atlas (Recommended)

1. **Create Atlas Account:**
   - Visit [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for free tier

2. **Create Cluster:**
   ```
   - Choose free tier (M0)
   - Select region closest to your users
   - Name your cluster
   ```

3. **Configure Access:**
   ```
   - Database Access → Add User
   - Network Access → Add IP (0.0.0.0/0 for all, or specific IPs)
   ```

4. **Get Connection String:**
   ```
   - Connect → Connect your application
   - Copy connection string
   - Replace <password> and database name
   ```

5. **Seed Database:**
   ```bash
   cd server
   MONGODB_URI="your_connection_string" npm run seed
   ```

### Self-Hosted MongoDB

If hosting your own MongoDB:

```bash
# Install MongoDB
# Ubuntu
sudo apt-get install mongodb

# Start MongoDB
sudo systemctl start mongodb
sudo systemctl enable mongodb

# Secure MongoDB
mongo
> use admin
> db.createUser({
    user: "admin",
    pwd: "securepassword",
    roles: ["root"]
  })
```

## Deployment Options

## Option 1: Heroku

### Prerequisites
- Heroku account
- Heroku CLI installed

### Backend Deployment

1. **Login to Heroku:**
   ```bash
   heroku login
   ```

2. **Create Heroku App:**
   ```bash
   cd server
   heroku create medai-club-api
   ```

3. **Set Environment Variables:**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGODB_URI="your_mongodb_uri"
   heroku config:set JWT_SECRET="your_jwt_secret"
   heroku config:set CLIENT_URL="https://medai-club.netlify.app"
   ```

4. **Create Procfile:**
   ```bash
   echo "web: node src/app.js" > Procfile
   ```

5. **Deploy:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

6. **Seed Database:**
   ```bash
   heroku run npm run seed
   ```

### Frontend Deployment (Netlify)

1. **Build Frontend:**
   ```bash
   cd client
   npm run build
   ```

2. **Deploy to Netlify:**
   ```bash
   # Install Netlify CLI
   npm install -g netlify-cli
   
   # Login
   netlify login
   
   # Deploy
   netlify deploy --prod --dir=dist
   ```

3. **Configure Redirects:**
   
   Create `client/public/_redirects`:
   ```
   /*    /index.html   200
   ```

4. **Environment Variables:**
   - Go to Netlify dashboard
   - Site settings → Environment variables
   - Add: `VITE_API_URL=https://medai-club-api.herokuapp.com/api`

---

## Option 2: AWS

### Architecture

```
Route 53 (DNS)
    ↓
CloudFront (CDN)
    ↓
S3 (Frontend) + EC2 (Backend)
    ↓
MongoDB Atlas
```

### Backend Deployment (EC2)

1. **Launch EC2 Instance:**
   ```
   - AMI: Ubuntu Server 22.04 LTS
   - Instance type: t2.micro (free tier) or t2.small
   - Security group: Allow SSH (22), HTTP (80), HTTPS (443)
   - Generate key pair for SSH access
   ```

2. **Connect to EC2:**
   ```bash
   ssh -i your-key.pem ubuntu@your-ec2-ip
   ```

3. **Install Dependencies:**
   ```bash
   # Update system
   sudo apt update && sudo apt upgrade -y
   
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   
   # Install PM2
   sudo npm install -g pm2
   
   # Install Nginx
   sudo apt install nginx -y
   ```

4. **Clone Repository:**
   ```bash
   cd /home/ubuntu
   git clone https://github.com/your-org/mediai-website.git
   cd mediai-website/server
   npm install --production
   ```

5. **Configure Environment:**
   ```bash
   nano .env
   # Add production environment variables
   ```

6. **Start with PM2:**
   ```bash
   pm2 start src/app.js --name medai-api
   pm2 startup
   pm2 save
   ```

7. **Configure Nginx:**
   ```bash
   sudo nano /etc/nginx/sites-available/medai-api
   ```
   
   Add configuration:
   ```nginx
   server {
       listen 80;
       server_name api.yourdomain.com;
       
       location / {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```
   
   Enable site:
   ```bash
   sudo ln -s /etc/nginx/sites-available/medai-api /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

8. **Setup SSL (Let's Encrypt):**
   ```bash
   sudo apt install certbot python3-certbot-nginx -y
   sudo certbot --nginx -d api.yourdomain.com
   ```

### Frontend Deployment (S3 + CloudFront)

1. **Build Frontend:**
   ```bash
   cd client
   npm run build
   ```

2. **Create S3 Bucket:**
   ```bash
   aws s3 mb s3://medai-club-website
   ```

3. **Configure Bucket for Static Hosting:**
   ```bash
   aws s3 website s3://medai-club-website \
     --index-document index.html \
     --error-document index.html
   ```

4. **Upload Build:**
   ```bash
   aws s3 sync dist/ s3://medai-club-website --delete
   ```

5. **Create CloudFront Distribution:**
   - Origin: S3 bucket
   - Viewer Protocol: Redirect HTTP to HTTPS
   - Custom domain (optional)
   - SSL certificate (optional)

6. **Update DNS:**
   - Point domain to CloudFront distribution
   - Or S3 bucket endpoint

---

## Option 3: DigitalOcean

### Using DigitalOcean App Platform

1. **Create App:**
   - Go to DigitalOcean dashboard
   - Create → Apps
   - Connect GitHub repository

2. **Configure Backend:**
   ```yaml
   name: medai-api
   services:
     - name: api
       source_dir: /server
       build_command: npm install
       run_command: node src/app.js
       envs:
         - key: NODE_ENV
           value: production
         - key: MONGODB_URI
           value: ${DATABASE_URL}
         - key: JWT_SECRET
           value: ${JWT_SECRET}
   ```

3. **Configure Frontend:**
   ```yaml
   name: medai-website
   static_sites:
     - name: web
       source_dir: /client
       build_command: npm run build
       output_dir: dist
       envs:
         - key: VITE_API_URL
           value: https://medai-api.ondigitalocean.app/api
   ```

4. **Deploy:**
   - Review settings
   - Click "Create Resources"
   - Wait for deployment

### Using Droplet (VPS)

Similar to AWS EC2 setup:

1. Create Droplet (Ubuntu 22.04)
2. Install dependencies
3. Clone repository
4. Configure PM2 and Nginx
5. Setup SSL

---

## Option 4: Docker

### Docker Setup

1. **Create Dockerfile for Backend:**
   
   `server/Dockerfile`:
   ```dockerfile
   FROM node:18-alpine
   
   WORKDIR /app
   
   COPY package*.json ./
   RUN npm ci --only=production
   
   COPY . .
   
   EXPOSE 5000
   
   CMD ["node", "src/app.js"]
   ```

2. **Create Dockerfile for Frontend:**
   
   `client/Dockerfile`:
   ```dockerfile
   FROM node:18-alpine as build
   
   WORKDIR /app
   
   COPY package*.json ./
   RUN npm ci
   
   COPY . .
   RUN npm run build
   
   FROM nginx:alpine
   COPY --from=build /app/dist /usr/share/nginx/html
   COPY nginx.conf /etc/nginx/conf.d/default.conf
   
   EXPOSE 80
   
   CMD ["nginx", "-g", "daemon off;"]
   ```
   
   `client/nginx.conf`:
   ```nginx
   server {
       listen 80;
       server_name localhost;
       
       location / {
           root /usr/share/nginx/html;
           index index.html;
           try_files $uri $uri/ /index.html;
       }
   }
   ```

3. **Create docker-compose.yml:**
   
   ```yaml
   version: '3.8'
   
   services:
     api:
       build: ./server
       ports:
         - "5000:5000"
       environment:
         - NODE_ENV=production
         - MONGODB_URI=${MONGODB_URI}
         - JWT_SECRET=${JWT_SECRET}
       depends_on:
         - mongo
       restart: unless-stopped
     
     web:
       build: ./client
       ports:
         - "80:80"
       environment:
         - VITE_API_URL=http://localhost:5000/api
       depends_on:
         - api
       restart: unless-stopped
     
     mongo:
       image: mongo:6
       ports:
         - "27017:27017"
       volumes:
         - mongo-data:/data/db
       environment:
         - MONGO_INITDB_ROOT_USERNAME=admin
         - MONGO_INITDB_ROOT_PASSWORD=password
       restart: unless-stopped
   
   volumes:
     mongo-data:
   ```

4. **Deploy:**
   ```bash
   docker-compose up -d
   ```

---

## Production Checklist

### Security

- [ ] Change all default passwords
- [ ] Use strong JWT secret (32+ characters)
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS properly
- [ ] Add rate limiting
- [ ] Implement Helmet.js for security headers
- [ ] Sanitize all user inputs
- [ ] Enable MongoDB authentication
- [ ] Restrict database access by IP
- [ ] Set up firewall rules
- [ ] Disable directory listing
- [ ] Remove console.log statements

### Performance

- [ ] Enable Gzip compression
- [ ] Configure caching headers
- [ ] Optimize images
- [ ] Minify JavaScript/CSS
- [ ] Enable CDN
- [ ] Database indexing
- [ ] Connection pooling
- [ ] Load balancing (if needed)

### Monitoring

- [ ] Set up error logging (e.g., Sentry)
- [ ] Configure uptime monitoring
- [ ] Set up performance monitoring
- [ ] Enable database backup
- [ ] Configure alerts
- [ ] Log rotation

### Code Quality

- [ ] Run linter (ESLint)
- [ ] Run tests
- [ ] Code review
- [ ] Update dependencies
- [ ] Remove unused packages
- [ ] Check for security vulnerabilities (npm audit)

### Documentation

- [ ] Update README
- [ ] API documentation
- [ ] Environment variables documented
- [ ] Deployment instructions
- [ ] Admin guide

---

## Post-Deployment

### 1. Seed Database

```bash
# If not done during deployment
npm run seed
```

### 2. Test All Features

- [ ] User registration
- [ ] User login
- [ ] Admin login
- [ ] Create/edit/delete operations
- [ ] File uploads
- [ ] Email sending
- [ ] Search functionality
- [ ] Pagination

### 3. Setup Monitoring

**Sentry (Error Tracking):**
```bash
npm install @sentry/node @sentry/react
```

**Configure in backend:**
```javascript
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV
});
```

**Configure in frontend:**
```javascript
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: process.env.VITE_SENTRY_DSN,
  environment: import.meta.env.MODE
});
```

### 4. Setup Backups

**Automated MongoDB Backup:**
```bash
# Create backup script
nano /home/ubuntu/backup-db.sh
```

```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/home/ubuntu/backups"
mkdir -p $BACKUP_DIR

mongodump --uri="$MONGODB_URI" --out="$BACKUP_DIR/backup_$DATE"

# Keep only last 7 days
find $BACKUP_DIR -type d -mtime +7 -exec rm -rf {} \;
```

```bash
# Make executable
chmod +x /home/ubuntu/backup-db.sh

# Add to crontab (daily at 2 AM)
crontab -e
# Add line:
0 2 * * * /home/ubuntu/backup-db.sh
```

### 5. Setup CI/CD (Optional)

**GitHub Actions:**

`.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to server
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.HOST }}
          username: ${{ secrets.USERNAME }}
          key: ${{ secrets.SSH_KEY }}
          script: |
            cd /home/ubuntu/mediai-website
            git pull origin main
            cd server && npm install --production
            cd ../client && npm install && npm run build
            pm2 restart medai-api
```

---

## Monitoring & Maintenance

### Daily Checks

- Server uptime
- Error logs
- Database size
- API response times

### Weekly Tasks

- Review error logs
- Check disk space
- Update content
- Review user feedback

### Monthly Tasks

- Security updates
- Dependency updates
- Database optimization
- Performance review
- Backup verification

### Monitoring Tools

**Free Options:**
- Uptime Robot (uptime monitoring)
- Google Analytics (website analytics)
- MongoDB Atlas (database monitoring)
- PM2 monitoring (process monitoring)

**Paid Options:**
- New Relic
- Datadog
- Sentry
- LogRocket

---

## Troubleshooting

### Common Issues

**1. Server Not Starting**
```bash
# Check logs
pm2 logs medai-api

# Check port
sudo lsof -i :5000

# Restart
pm2 restart medai-api
```

**2. Database Connection Failed**
```bash
# Test MongoDB connection
mongo "your_connection_string"

# Check environment variables
pm2 env medai-api
```

**3. Frontend Not Loading**
```bash
# Check build
cd client && npm run build

# Check Nginx
sudo nginx -t
sudo systemctl status nginx

# Check logs
sudo tail -f /var/log/nginx/error.log
```

**4. CORS Errors**
```javascript
// Verify CORS configuration in server
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));
```

**5. SSL Certificate Issues**
```bash
# Renew certificate
sudo certbot renew

# Test renewal
sudo certbot renew --dry-run
```

### Emergency Procedures

**1. Rollback Deployment**
```bash
git checkout previous-commit
pm2 restart medai-api
```

**2. Restore Database**
```bash
mongorestore --uri="$MONGODB_URI" --dir=/path/to/backup
```

**3. Emergency Maintenance Mode**
```nginx
# In Nginx config
location / {
    return 503;
}
```

---

## Performance Optimization

### Backend Optimization

```javascript
// Enable compression
import compression from 'compression';
app.use(compression());

// Add response caching
import apicache from 'apicache';
let cache = apicache.middleware;
app.use(cache('5 minutes'));

// Database connection pooling
mongoose.connect(uri, {
  maxPoolSize: 10,
  minPoolSize: 2
});
```

### Frontend Optimization

```javascript
// Code splitting
const AdminDashboard = lazy(() => import('./components/admin/AdminDashboard'));

// Image lazy loading
<img loading="lazy" src="..." />

// Memoization
const MemoizedComponent = memo(Component);
```

---

**Last Updated:** January 25, 2026

For support: admin@yourdomain.com
