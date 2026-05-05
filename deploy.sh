#!/bin/bash

echo "🚀 Deploying Elevate Job Market AI..."

# Frontend Deployment to Vercel
echo "📦 Deploying Frontend to Vercel..."
cd frontend/frontend
npm install
npm run build
npx vercel --prod
cd ../..

# Backend Deployment Instructions
echo "🔧 Backend Deployment Options:"
echo ""
echo "Option 1 - Railway:"
echo "1. Install Railway CLI: npm install -g @railway/cli"
echo "2. Login: railway login"
echo "3. Deploy: cd backend && railway up"
echo ""
echo "Option 2 - Render:"
echo "1. Connect your GitHub repo to Render"
echo "2. Create a new Web Service"
echo "3. Set build command: pip install -r requirements.txt"
echo "4. Set start command: python app.py"
echo ""
echo "Option 3 - Heroku:"
echo "1. Install Heroku CLI"
echo "2. heroku create jobmarket-ai-backend"
echo "3. cd backend && git subtree push --prefix=backend heroku main"
echo ""
echo "✅ Frontend deployed! Backend deployment instructions provided."
echo "🔗 Don't forget to update environment variables in your deployment platform!"