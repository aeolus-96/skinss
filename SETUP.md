# SkinCeuticals E-commerce Setup Guide

## Quick Start

1. **Install Dependencies**
   \`\`\`bash
   npm install
   \`\`\`

2. **Environment Setup**
   - The `.env.local` file is already configured with your MongoDB Atlas credentials
   - For production, copy `.env.example` and update with production values

3. **Database Setup**
   \`\`\`bash
   # Create admin user (email: admin@skinceuticals.com, password: admin123)
   npm run create-admin
   
   # Seed products database with SkinCeuticals products
   npm run seed
   \`\`\`

4. **Start Development**
   \`\`\`bash
   # Start the backend server (port 3001)
   npm run server
   
   # In another terminal, start the frontend (port 3000)
   npm run dev
   \`\`\`

## Available Scripts

- `npm run dev` - Start Next.js frontend development server
- `npm run server` - Start Express.js backend server
- `npm run seed` - Populate database with sample products
- `npm run create-admin` - Create admin user account
- `npm run build` - Build for production
- `npm start` - Start production server

## Admin Access

After running `npm run create-admin`:
- **Email**: admin@skinceuticals.com
- **Password**: admin123
- **URL**: http://localhost:3000/admin

## Database Collections

Your MongoDB database will have these collections:
- `products` - SkinCeuticals product catalog
- `users` - User accounts and admin accounts
- `orders` - Customer orders
- `categories` - Product categories

## Production Deployment

1. **Vercel Frontend**:
   - Push to GitHub
   - Connect to Vercel
   - Add environment variables in Vercel dashboard

2. **Backend Hosting**:
   - Deploy Express server to Railway, Render, or similar
   - Update `NEXT_PUBLIC_API_URL` to your backend URL

## Troubleshooting

- **MongoDB Connection Issues**: Check your IP whitelist in MongoDB Atlas
- **CORS Errors**: Ensure `FRONTEND_URL` matches your frontend domain
- **Missing Products**: Run `npm run seed` to populate the database
