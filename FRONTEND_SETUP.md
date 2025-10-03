# Frontend Setup Guide

## Overview
The SkinCeuticals frontend is built with Next.js 15, React 19, and Tailwind CSS, providing a modern e-commerce experience.

## 🚀 Quick Setup

### 1. Environment Configuration
Create `.env.local` in the root directory:

\`\`\`env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# For production deployment
# NEXT_PUBLIC_API_URL=https://your-backend-domain.com/api
\`\`\`

### 2. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Start Development Server
\`\`\`bash
npm run dev
\`\`\`

The frontend will be available at `http://localhost:3000`

## 🏗 Architecture

### App Router Structure
\`\`\`
app/
├── layout.tsx          # Root layout with AuthProvider
├── page.tsx           # Homepage
├── products/          # Product catalog
│   ├── page.tsx      # Products listing
│   └── [id]/page.tsx # Product detail
├── admin/            # Admin dashboard
│   └── page.tsx     # Admin panel
├── cart/            # Shopping cart
├── checkout/        # Checkout process
└── globals.css      # Global styles
\`\`\`

### Key Components
\`\`\`
components/
├── header.tsx         # Main navigation
├── footer.tsx         # Site footer
├── product-card.tsx   # Product display
└── ui/               # shadcn/ui components
\`\`\`

### State Management
\`\`\`
contexts/
├── auth-context.tsx   # User authentication
└── cart-context.tsx   # Shopping cart (via hooks)

hooks/
├── use-auth.ts       # Authentication hook
├── use-cart.ts       # Cart management
└── use-products.ts   # Product data fetching
\`\`\`

## 🎨 Styling

### Tailwind CSS v4
- Modern utility-first CSS framework
- Custom design tokens in `globals.css`
- Responsive design with mobile-first approach

### Design System
- **Colors**: Primary blue (#4a90b8), accent teal (#64c4e2)
- **Typography**: Geist Sans for headings, system fonts for body
- **Components**: shadcn/ui for consistent UI elements

## 🔐 Authentication

### Auth Flow
1. User clicks Login/Register in header
2. Modal opens with form
3. API call to backend for authentication
4. JWT token stored in context and localStorage
5. User state updated across app

### Protected Routes
- Admin pages check for admin role
- Checkout requires authentication
- Order history requires login

## 🛒 E-commerce Features

### Shopping Cart
- **Persistent**: Survives page refreshes
- **Real-time**: Updates immediately
- **Accessible**: Cart icon shows item count
- **Management**: Add, remove, update quantities

### Product Catalog
- **Filtering**: By category, price range
- **Search**: Real-time product search
- **Sorting**: Price, popularity
- **Responsive**: Grid layout adapts to screen size

### Admin Dashboard
- **Product Management**: CRUD operations
- **Order Management**: Status updates
- **Analytics**: Sales metrics and stats
- **Responsive**: Works on all devices

## 🔌 API Integration

### API Client (`lib/api.ts`)
\`\`\`typescript
// Example usage
const products = await api.getProducts({ category: 'serums' })
const user = await api.login(email, password)
\`\`\`

### Error Handling
- Network errors show user-friendly messages
- Loading states for better UX
- Fallback data when API is unavailable

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Mobile Features
- Touch-friendly navigation
- Optimized product grid
- Mobile-first cart experience

## 🚀 Performance

### Optimizations
- **Next.js Image**: Automatic image optimization
- **Code Splitting**: Automatic route-based splitting
- **SSR**: Server-side rendering for SEO
- **Caching**: API response caching with SWR

### Bundle Size
- Tree-shaking eliminates unused code
- Dynamic imports for heavy components
- Optimized dependencies

## 🧪 Development

### Adding New Pages
1. Create file in `app/` directory
2. Export default React component
3. Add navigation links if needed

### Adding New Components
1. Create in `components/` directory
2. Use TypeScript for props
3. Follow existing patterns

### API Integration
1. Add endpoint to `lib/api.ts`
2. Create custom hook if needed
3. Handle loading and error states

## 🔧 Configuration

### Next.js Config (`next.config.mjs`)
\`\`\`javascript
const nextConfig = {
  images: {
    domains: ['your-image-domain.com'],
  },
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
}
\`\`\`

### TypeScript Config
- Strict mode enabled
- Path aliases configured
- Next.js types included

## 📦 Deployment

### Vercel (Recommended)
\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod

# Set environment variables in dashboard
\`\`\`

### Build Process
\`\`\`bash
# Production build
npm run build

# Start production server
npm start
\`\`\`

## 🐛 Troubleshooting

### Common Issues

**API Connection Failed**
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Ensure backend is running
- Check CORS configuration

**Authentication Not Working**
- Clear localStorage and cookies
- Check JWT token expiration
- Verify API endpoints

**Styling Issues**
- Clear Next.js cache: `rm -rf .next`
- Check Tailwind CSS compilation
- Verify component imports

### Debug Mode
\`\`\`bash
# Enable debug logging
DEBUG=* npm run dev
\`\`\`

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)
- [React Documentation](https://react.dev/)

---

**Happy coding! 🎉**
