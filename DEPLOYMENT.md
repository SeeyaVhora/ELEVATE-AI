# 🚀 Deployment Guide - JobMarket AI

## Quick Deployment Steps

### **Option 1: Vercel + Railway (Recommended)**

#### **1. Deploy Backend to Railway**

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Updated JobMarket AI with multi-field support"
   git push origin main
   ```

2. **Deploy on Railway:**
   - Go to [railway.app](https://railway.app)
   - Click "Deploy from GitHub repo"
   - Select your repository
   - Choose the `backend` folder as root
   - Add environment variables:
     ```
     MONGO_URI=your_mongodb_connection_string
     GOOGLE_CLIENT_ID=your_google_client_id
     JWT_SECRET=your_jwt_secret_key
     SMTP_EMAIL=your_smtp_email
     SMTP_PASSWORD=your_smtp_password
     PORT=5000
     ```

3. **Get Backend URL:**
   - After deployment, copy the Railway app URL (e.g., `https://your-app.railway.app`)

#### **2. Deploy Frontend to Vercel**

1. **Update API Base URL:**
   - Update `JobMarket-AI/frontend/frontend/src/services/api.js`
   - Change `baseURL: 'http://127.0.0.1:5000'` to your Railway backend URL

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import from GitHub
   - Select your repository
   - Set root directory to `frontend/frontend`
   - Add environment variables:
     ```
     VITE_GOOGLE_CLIENT_ID=your_google_client_id
     ```
   - Deploy!

---

### **Option 2: Heroku (Alternative)**

#### **Backend (Heroku):**
```bash
# Install Heroku CLI first
cd JobMarket-AI/backend
heroku create your-app-name-backend
heroku config:set MONGO_URI=your_mongodb_uri
heroku config:set GOOGLE_CLIENT_ID=your_google_client_id
heroku config:set JWT_SECRET=your_jwt_secret
git subtree push --prefix=backend heroku main
```

#### **Frontend (Netlify/Vercel):**
- Build: `npm run build`
- Deploy the `dist` folder

---

### **Option 3: Docker (Self-hosted)**

#### **Backend Dockerfile:**
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
RUN python -m spacy download en_core_web_sm
COPY . .
EXPOSE 5000
CMD ["gunicorn", "app:app", "--bind", "0.0.0.0:5000"]
```

#### **Frontend Dockerfile:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
FROM nginx:alpine
COPY --from=0 /app/dist /usr/share/nginx/html
EXPOSE 80
```

---

## 🔧 **Environment Variables Needed**

### **Backend:**
- `MONGO_URI` - MongoDB connection string
- `GOOGLE_CLIENT_ID` - Google OAuth client ID
- `JWT_SECRET` - Secret key for JWT tokens
- `SMTP_EMAIL` - Email for sending OTPs
- `SMTP_PASSWORD` - Email password/app password
- `PORT` - Port number (default: 5000)

### **Frontend:**
- `VITE_GOOGLE_CLIENT_ID` - Google OAuth client ID

---

## 📋 **Pre-deployment Checklist**

- [ ] MongoDB database set up
- [ ] Google OAuth credentials configured
- [ ] SMTP email credentials ready
- [ ] Frontend API base URL updated
- [ ] Environment variables configured
- [ ] Build successful (`npm run build`)
- [ ] All dependencies installed

---

## 🌐 **Post-deployment Steps**

1. **Seed the database:**
   ```bash
   curl -X GET https://your-backend-url.com/seed-jobs
   ```

2. **Test the application:**
   - Visit your frontend URL
   - Try demo login
   - Upload a resume
   - Generate recommendations

3. **Monitor logs:**
   - Check Railway/Heroku logs for any errors
   - Monitor database connections

---

## 🔄 **Updating Deployment**

### **Backend Updates:**
```bash
git add .
git commit -m "Backend updates"
git push origin main
# Railway auto-deploys from GitHub
```

### **Frontend Updates:**
```bash
git add .
git commit -m "Frontend updates"
git push origin main
# Vercel auto-deploys from GitHub
```

---

## 🆘 **Troubleshooting**

### **Common Issues:**

1. **CORS Errors:**
   - Ensure backend CORS is configured for your frontend domain

2. **MongoDB Connection:**
   - Check MONGO_URI format: `mongodb+srv://user:pass@cluster.mongodb.net/dbname`

3. **Google OAuth:**
   - Add your deployed domain to Google Console authorized origins

4. **Build Failures:**
   - Check Node.js version compatibility
   - Ensure all dependencies are in package.json

---

## 📱 **Mobile Responsiveness**

The app is fully responsive and works on:
- ✅ Desktop (1920x1080+)
- ✅ Tablet (768px+)
- ✅ Mobile (375px+)

---

## 🎯 **Features Deployed**

- ✅ Multi-field career recommendations (80+ job roles)
- ✅ Smart category detection (9 major fields)
- ✅ Professional profile management
- ✅ Resume parsing with NLP
- ✅ Learning roadmaps
- ✅ Market intelligence
- ✅ Demo login functionality
- ✅ Google OAuth + Email OTP authentication

**Your JobMarket AI is ready for production! 🚀**