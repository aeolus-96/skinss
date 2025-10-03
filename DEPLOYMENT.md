# 🚀 SkinCeuticals Website Deployment Guide

## Quick Deploy to Vercel (Recommended)

### 1. Prepare Your Code
\`\`\`bash
# Push your code to GitHub first
git add .
git commit -m "Ready for deployment"
git push origin main
\`\`\`

### 2. Deploy Frontend (Next.js)
1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project" and import your GitHub repository
3. Vercel will auto-detect Next.js and configure build settings
4. Add these environment variables in Vercel dashboard:

\`\`\`env
NEXT_PUBLIC_API_URL=https://your-backend-url.com/api
MONGO_URI=mongodb+srv://skinzceuticalss:zain%402006@cluster0.834xb2w.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=sk-proj-2024-super-secret-jwt-key-for-skinceuticals-website-authentication-system-change-in-production
MONGO_DB_NAME=skinceuticals
NODE_ENV=production
\`\`\`

### 3. Deploy Backend (Express.js)
Since Vercel is primarily for frontend, you have options for backend:

**Option A: Railway (Recommended for Express.js)**
1. Go to [railway.app](https://railway.app)
2. Connect your GitHub repository
3. Add the same environment variables
4. Railway will automatically deploy your Express.js server

**Option B: Render**
1. Go to [render.com](https://render.com)
2. Create a new Web Service
3. Connect your GitHub repository
4. Set build command: `npm install`
5. Set start command: `npm run server`
6. Add environment variables

## Alternative: Full-Stack Deployment

### Heroku (Both Frontend & Backend)
\`\`\`bash
# Install Heroku CLI
npm install -g heroku

# Create app
heroku create your-skinceuticals-app

# Set environment variables
heroku config:set MONGO_URI="mongodb+srv://skinzceuticalss:zain%402006@cluster0.834xb2w.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
heroku config:set JWT_SECRET="your-secure-jwt-secret"
heroku config:set NODE_ENV=production
heroku config:set NEXT_PUBLIC_API_URL="https://your-skinceuticals-app.herokuapp.com/api"

# Deploy
git push heroku main

# Set up database
heroku run npm run full-setup
\`\`\`

## Local Production Testing

\`\`\`bash
# Build for production
npm run build

# Test production build locally
npm start

# Test backend
npm run server
\`\`\`

## Post-Deployment Setup

1. **Initialize Database**
   \`\`\`bash
   # If using Heroku
   heroku run npm run full-setup
   
   # If using Railway/Render, run via their console
   npm run full-setup
   \`\`\`

2. **Verify Deployment**
   - Visit your website URL
   - Check `/api/health` endpoint
   - Test admin login at `/admin`
   - Verify products are loading

3. **Admin Access**
   - Email: admin@skinceuticals.com
   - Password: admin123
   - **Important**: Change admin password after first login!

## Environment Variables for Production

\`\`\`env
# Database
MONGO_URI=mongodb+srv://skinzceuticalss:zain%402006@cluster0.834xb2w.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
MONGO_DB_NAME=skinceuticals

# Security
JWT_SECRET=your-super-secure-jwt-secret-change-this
NODE_ENV=production

# URLs (update with your actual domains)
FRONTEND_URL=https://your-domain.com
ADMIN_URL=https://your-domain.com/admin
NEXT_PUBLIC_API_URL=https://your-api-domain.com/api

# Server
PORT=3001
\`\`\`

## Security Checklist

- [ ] Change default admin password
- [ ] Update JWT_SECRET to a secure random string
- [ ] Enable HTTPS (automatic on Vercel/Heroku)
- [ ] Set up proper CORS origins
- [ ] Monitor MongoDB Atlas access logs

## Troubleshooting

**Database Connection Issues:**
- Verify MongoDB Atlas IP whitelist includes your deployment platform
- Check connection string format
- Ensure database user has proper permissions

**API Not Loading:**
- Verify NEXT_PUBLIC_API_URL is correct
- Check backend deployment logs
- Test API health endpoint directly

**Admin Panel Issues:**
- Run database setup script: `npm run full-setup`
- Verify admin user was created
- Check browser console for errors

Your SkinCeuticals website is now ready for production! 🎉
