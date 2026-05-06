#!/bin/bash

echo "🚀 JobMarket AI Deployment Script"
echo "=================================="

# Build frontend
echo "📦 Building frontend..."
cd frontend/frontend
npm run build
cd ../..

# Check if git repo exists
if [ ! -d ".git" ]; then
    echo "🔧 Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit - JobMarket AI with multi-field support"
fi

echo "✅ Build complete!"
echo ""
echo "🌐 Next Steps:"
echo "1. Push to GitHub: git push origin main"
echo "2. Deploy backend to Railway: https://railway.app"
echo "3. Deploy frontend to Vercel: https://vercel.com"
echo ""
echo "📋 Environment Variables Needed:"
echo "Backend: MONGO_URI, GOOGLE_CLIENT_ID, JWT_SECRET, SMTP_EMAIL, SMTP_PASSWORD"
echo "Frontend: VITE_GOOGLE_CLIENT_ID, VITE_API_BASE_URL"
echo ""
echo "📖 See DEPLOYMENT.md for detailed instructions"