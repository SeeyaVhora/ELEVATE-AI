# 🚀 Elevate Job Market AI - Deployment Guide

This guide covers multiple deployment options for the Elevate Job Market AI application.

## 📋 Prerequisites

1. **MongoDB Database** (Choose one):
   - MongoDB Atlas (Recommended for production)
   - Local MongoDB instance
   - Docker MongoDB container

2. **API Keys** (Required):
   - Google OAuth Client ID
   - Google Gemini API Key
   - SMTP credentials for email

## 🌐 Production Deployment Options

### Option 1: Vercel (Frontend) + Railway (Backend) ⭐ Recommended

#### Frontend Deployment (Vercel)
```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Deploy frontend
cd frontend/frontend
npm install
npm run build
vercel --prod
```

#### Backend Deployment (Railway)
```bash
# 1. Install Railway CLI
npm install -g @railway/cli

# 2. Login and deploy
railway login
cd backend
railway up
```

### Option 2: Netlify (Frontend) + Render (Backend)

#### Frontend Deployment (Netlify)
1. Connect your GitHub repository to Netlify
2. Set build command: `cd frontend/frontend && npm run build`
3. Set publish directory: `frontend/frontend/dist`
4. Add environment variables in Netlify dashboard

#### Backend Deployment (Render)
1. Connect your GitHub repository to Render
2. Create a new Web Service
3. Set build command: `pip install -r requirements.txt`
4. Set start command: `python app.py`
5. Add environment variables in Render dashboard

### Option 3: Docker Deployment

#### Local Development with Docker
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

#### Production Docker Deployment
```bash
# Build images
docker build -t jobmarket-backend ./backend
docker build -t jobmarket-frontend ./frontend/frontend

# Run with production environment
docker run -d -p 5000:5000 --env-file backend/.env.production jobmarket-backend
docker run -d -p 3000:80 jobmarket-frontend
```

## 🔧 Environment Variables Setup

### Backend Environment Variables
Create `.env.production` in the `backend/` directory:

```env
# Database
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/jobmarket_ai

# Authentication
GOOGLE_CLIENT_ID=your-google-client-id
JWT_SECRET=your-super-secure-jwt-secret

# AI Integration
GOOGLE_API_KEY=your-google-gemini-api-key

# Email Service
SMTP_EMAIL=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587

# Server Configuration
FLASK_ENV=production
PORT=10000
```

### Frontend Environment Variables
Create `.env.production` in the `frontend/frontend/` directory:

```env
VITE_API_BASE_URL=https://your-backend-domain.com
VITE_GOOGLE_CLIENT_ID=your-google-client-id
VITE_APP_NAME=Elevate Job Market AI
```

## 🗄️ Database Setup

### MongoDB Atlas (Recommended)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Create database user
4. Whitelist IP addresses (0.0.0.0/0 for development)
5. Get connection string and update `MONGO_URI`

### Local MongoDB
```bash
# Install MongoDB
# macOS
brew install mongodb-community

# Ubuntu
sudo apt-get install mongodb

# Start MongoDB
mongod --dbpath /path/to/data/directory
```

## 🔑 API Keys Setup

### Google OAuth Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized domains
6. Copy Client ID

### Google Gemini API Setup
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create new API key
3. Copy the key for `GOOGLE_API_KEY`

### SMTP Setup (Gmail)
1. Enable 2-factor authentication on Gmail
2. Generate App Password
3. Use App Password for `SMTP_PASSWORD`

## 🚀 Deployment Steps

### Quick Deploy Script
```bash
# Make script executable (Linux/Mac)
chmod +x deploy.sh

# Run deployment
./deploy.sh
```

### Manual Deployment

#### 1. Prepare Backend
```bash
cd backend
pip install -r requirements.txt
python -m spacy download en_core_web_sm
```

#### 2. Prepare Frontend
```bash
cd frontend/frontend
npm install
npm run build
```

#### 3. Deploy to Platform
Follow platform-specific instructions above.

## 🔍 Verification

### Health Checks
- Backend: `https://your-backend-domain.com/` should return "Job Market AI backend running 🚀"
- Frontend: `https://your-frontend-domain.com/` should load the application
- Database: `https://your-backend-domain.com/test-db` should return "MongoDB Connected Successfully 🚀"

### Test Features
1. **Authentication**: Test Google OAuth and email OTP
2. **Resume Upload**: Upload a PDF resume
3. **Job Recommendations**: Get job recommendations
4. **Career Pathways**: Generate career roadmap
5. **Market Trends**: View job market analytics

## 🐛 Troubleshooting

### Common Issues

#### CORS Errors
- Update `CORS_ORIGINS` in backend environment variables
- Include your frontend domain

#### Database Connection
- Check MongoDB URI format
- Verify network access in MongoDB Atlas
- Ensure database user has proper permissions

#### API Keys Not Working
- Verify API keys are correctly set
- Check API quotas and limits
- Ensure services are enabled in Google Cloud Console

#### Build Failures
- Check Node.js version (requires 18+)
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and reinstall

### Logs and Debugging
```bash
# View backend logs (Railway)
railway logs

# View frontend logs (Vercel)
vercel logs

# Docker logs
docker-compose logs backend
docker-compose logs frontend
```

## 📊 Monitoring and Maintenance

### Performance Monitoring
- Set up uptime monitoring (UptimeRobot, Pingdom)
- Monitor API response times
- Track database performance

### Regular Maintenance
- Update dependencies monthly
- Monitor API usage and quotas
- Backup database regularly
- Review and rotate secrets

## 🔒 Security Considerations

### Production Security
- Use strong JWT secrets
- Enable HTTPS only
- Set proper CORS origins
- Regularly update dependencies
- Monitor for security vulnerabilities

### Environment Variables
- Never commit `.env` files
- Use platform-specific secret management
- Rotate secrets regularly
- Use different keys for development/production

## 📈 Scaling Considerations

### Backend Scaling
- Use load balancers for multiple instances
- Implement Redis for session storage
- Consider database read replicas
- Monitor memory and CPU usage

### Frontend Scaling
- Use CDN for static assets
- Implement service workers for caching
- Optimize bundle sizes
- Use lazy loading for components

---

## 🎉 Success!

Your Elevate Job Market AI application is now deployed and ready to help users advance their careers!

**Live URLs:**
- Frontend: `https://your-frontend-domain.com`
- Backend API: `https://your-backend-domain.com`

For support or questions, refer to the main README.md file.