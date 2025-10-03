# SkinCeuticals E-commerce Website

A modern e-commerce website for SkinCeuticals products built with Next.js, Express.js, and MongoDB Atlas.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas account (already configured)

### Installation & Setup

1. **Install Dependencies**
   \`\`\`bash
   npm install
   \`\`\`

2. **Set Up Database**
   \`\`\`bash
   npm run full-setup
   \`\`\`
   This will create admin user and seed products automatically.

3. **Start the Application**
   
   **Option A: Run both servers with one command**
   \`\`\`bash
   npm run dev & npm run server
   \`\`\`
   
   **Option B: Run in separate terminals**
   \`\`\`bash
   # Terminal 1 - Backend API Server
   npm run server
   
   # Terminal 2 - Frontend Next.js App
   npm run dev
   \`\`\`

4. **Access Your Website**
   - **Frontend**: http://localhost:3000
   - **Admin Panel**: http://localhost:3000/admin
   - **API**: http://localhost:3001/api

### Admin Access
- **Email**: admin@skinceuticals.com
- **Password**: admin123

## 🛠️ Available Scripts

- `npm run dev` - Start Next.js development server
- `npm run server` - Start Express.js backend server
- `npm run full-setup` - Complete database setup (admin + products)
- `npm run check-connection` - Test MongoDB connection
- `npm run reset-db` - Reset database (use with caution)

## 📁 Project Structure

\`\`\`
├── app/                    # Next.js app directory
├── components/            # React components
├── lib/                   # Utility functions and API client
├── hooks/                 # Custom React hooks
├── models/               # MongoDB models
├── routes/               # Express.js API routes
├── scripts/              # Database setup scripts
├── server.js             # Express.js server
└── .env.local           # Environment variables
\`\`\`

## 🔧 Configuration

All environment variables are pre-configured in `.env.local`:
- MongoDB Atlas connection
- JWT secrets
- API URLs
- Server ports

## 🎯 Features

- **Product Catalog**: Browse SkinCeuticals products
- **Shopping Cart**: Add/remove products
- **User Authentication**: Register and login
- **Admin Panel**: Manage products and orders
- **Responsive Design**: Mobile-friendly interface
- **Search & Filter**: Find products easily

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Environment Variables for Production
\`\`\`
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secure_jwt_secret
NEXT_PUBLIC_API_URL=https://your-api-domain.com/api
\`\`\`

## 📞 Support

If you encounter any issues:
1. Check MongoDB Atlas connection
2. Verify environment variables
3. Run `npm run check-connection` to test database
4. Check console logs for errors

## 🔒 Security Features

- JWT authentication
- Password hashing with bcrypt
- Rate limiting
- Input sanitization
- CORS protection
- Helmet security headers
