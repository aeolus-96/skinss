# 🚀 Hosting Checklist for SkinCeuticals Website

## ✅ Pre-Deployment Checklist

### 1. Environment Configuration
- [x] MongoDB Atlas connection configured
- [x] Environment variables set up (.env.local for dev, .env.production for prod)
- [x] JWT secret configured
- [x] API endpoints configured

### 2. Database Setup
- [x] MongoDB Atlas account created
- [x] Database connection string configured
- [x] Seed scripts ready (admin user + products)

### 3. Code Quality
- [x] All placeholders replaced with real content
- [x] Image fallbacks using actual SkinCeuticals images
- [x] API response structure matches frontend expectations
- [x] Error handling implemented

### 4. Security
- [x] Rate limiting configured
- [x] CORS properly set up
- [x] Input sanitization enabled
- [x] Helmet security headers

## 🔧 Deployment Steps

### For Vercel (Recommended)

1. **Push to GitHub**
   \`\`\`bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/skinceuticals-website.git
   git push -u origin main
   \`\`\`

2. **Deploy Frontend to Vercel**
   - Go to vercel.com
   - Import your GitHub repository
   - Set environment variables in Vercel dashboard:
     - `NEXT_PUBLIC_API_URL`: Your backend API URL
     - `MONGO_URI`: Your MongoDB connection string
     - `JWT_SECRET`: Your JWT secret

3. **Deploy Backend**
   - Create separate Vercel project for backend
   - Or use Railway/Render for backend hosting

### For Railway (Backend)

1. **Connect GitHub repo to Railway**
2. **Set environment variables**
3. **Deploy automatically**

## 🗄️ Database Setup Commands

Run these after deployment:

\`\`\`bash
# Create admin user
npm run create-admin

# Seed products
npm run seed

# Check database connection
npm run check-connection
\`\`\`

## 🌐 Production URLs

Update these in your production environment:

- **Frontend**: `https://your-domain.vercel.app`
- **Backend API**: `https://your-api.railway.app`
- **Admin Panel**: `https://your-domain.vercel.app/admin`

## 📋 Post-Deployment Testing

- [ ] Homepage loads correctly
- [ ] Products display with real images
- [ ] Admin login works (admin@skinceuticals.com / admin123)
- [ ] Add to cart functionality
- [ ] Database operations working
- [ ] API endpoints responding

## 🔐 Admin Access

- **Email**: admin@skinceuticals.com
- **Password**: admin123
- **URL**: /admin

## 📞 Support

If you encounter issues:
1. Check Vercel deployment logs
2. Verify environment variables
3. Test database connection
4. Check API endpoints with /api/health
