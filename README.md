# KindeAuth - Next.js Authentication App

A modern, full-featured authentication application built with Next.js 15 and Kinde Auth, featuring a beautiful UI with Tailwind CSS and TypeScript support.

## 🚀 Project Overview

This project demonstrates a complete authentication system implementation using Kinde Auth in a Next.js application. It provides secure user authentication with a polished user interface, including user registration, login, logout, and protected routes.

## ✨ Features

- **🔐 Complete Authentication Flow**: Sign up, sign in, and sign out functionality
- **👤 User Profile Management**: Comprehensive profile page with detailed user information
- **🧭 Multi-Page Navigation**: About, Features, Dashboard, and Profile pages
- **🛡️ Protected Routes**: Middleware-based route protection for authenticated users
- **📱 Responsive Design**: Mobile-friendly interface with Tailwind CSS
- **🎨 Modern UI Components**: Beautiful gradient designs and smooth animations
- **�� Server-Side Rendering**: Optimized performance with Next.js App Router
- **🔒 Secure Session Management**: Server-side session handling with Kinde Auth
- **🎯 TypeScript Support**: Full type safety throughout the application
- **📊 Feature Showcase**: Dedicated pages highlighting platform capabilities
- **🎭 Dynamic Content**: Context-aware content based on authentication state

## 🛠️ Tech Stack

- **Framework**: Next.js 15.4.6 with App Router
- **Authentication**: Kinde Auth (@kinde-oss/kinde-auth-nextjs)
- **Styling**: Tailwind CSS 4.0
- **Language**: TypeScript 5
- **Runtime**: React 19.1.0
- **Development**: ESLint, Turbopack for fast development

## 📁 Project Structure

```
my-auth/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── auth/
│   │   │       └── [kindeAuth]/
│   │   │           └── route.ts          # Kinde Auth API handler
│   │   ├── about/
│   │   │   └── page.tsx                 # About page with platform info
│   │   ├── components/
│   │   │   └── Navbar.tsx               # Navigation with auth state & links
│   │   ├── dashboard/
│   │   │   └── page.tsx                 # Protected dashboard page
│   │   ├── features/
│   │   │   └── page.tsx                 # Features showcase page
│   │   ├── profile/
│   │   │   └── page.tsx                 # Protected user profile page
│   │   ├── debug/                       # Debug utilities
│   │   ├── globals.css                  # Global styles
│   │   ├── layout.tsx                   # Root layout component
│   │   └── page.tsx                     # Home page
│   └── middleware.ts                    # Route protection middleware
├── public/                              # Static assets
├── package.json                         # Dependencies and scripts
├── tailwind.config.js                   # Tailwind configuration
├── tsconfig.json                        # TypeScript configuration
└── next.config.ts                       # Next.js configuration
```

## 🔧 Key Components

### Authentication Handler (`route.ts`)
- Handles all Kinde Auth endpoints dynamically
- Supports login, logout, register, and callback operations
- Environment-aware logging for development

### Navigation Component (`Navbar.tsx`)
- Dynamic authentication state display
- User profile information with avatar support
- Gradient-styled authentication buttons
- Responsive design with user details

### Middleware (`middleware.ts`)
- Protects routes requiring authentication
- Configurable route matching patterns
- Seamless integration with Kinde Auth

### Dashboard (`dashboard/page.tsx`)
- Protected route example
- Authenticated user landing page
- Clean, modern design

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm, yarn, pnpm, or bun package manager
- Kinde Auth account and application setup

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-auth
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory with your Kinde Auth credentials:
   ```env
   KINDE_CLIENT_ID=your_kinde_client_id
   KINDE_CLIENT_SECRET=your_kinde_client_secret
   KINDE_ISSUER_URL=https://your_subdomain.kinde.com
   KINDE_SITE_URL=http://localhost:3000
   KINDE_POST_LOGOUT_REDIRECT_URL=http://localhost:3000
   KINDE_POST_LOGIN_REDIRECT_URL=http://localhost:3000/dashboard
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 🎯 Usage

### Page Navigation
1. **Home Page** (`/`): Welcome screen with authentication options and platform introduction
2. **About Page** (`/about`): Information about the platform and its technologies
3. **Features Page** (`/features`): Comprehensive showcase of platform capabilities
4. **Dashboard** (`/dashboard`): Protected area for authenticated users
5. **Profile** (`/profile`): Detailed user profile management (protected route)

### Authentication Flow
1. **Sign Up**: Create a new account with Kinde Auth
2. **Sign In**: Login with existing credentials  
3. **Sign Out**: Secure logout functionality
4. **Profile Management**: View and manage user information

### User Interface Features
- **Profile Display**: Shows user avatar, name, and email
- **Responsive Navigation**: Adapts to authentication state
- **Modern Design**: Gradient backgrounds and smooth transitions
- **User Feedback**: Visual indicators for authentication status

## 📚 API Routes

- `GET /api/auth/[kindeAuth]` - Handles all Kinde Auth operations
  - `/api/auth/login` - Initiate login flow
  - `/api/auth/register` - Initiate registration flow
  - `/api/auth/logout` - Handle logout
  - `/api/auth/callback` - Handle auth callbacks

## 🔒 Security Features

- **Server-Side Sessions**: Secure session management
- **Route Protection**: Middleware-based access control
- **CSRF Protection**: Built-in security measures
- **Secure Redirects**: Validated redirect URLs
- **Environment Variables**: Sensitive data protection

## 🎨 Styling

The application uses Tailwind CSS for styling with:
- **Gradient Backgrounds**: Modern visual appeal
- **Responsive Design**: Mobile-first approach
- **Component Styling**: Modular CSS classes
- **Animation Effects**: Smooth transitions and hover effects

## 📱 Responsive Design

- **Mobile-First**: Optimized for mobile devices
- **Tablet Support**: Responsive breakpoints
- **Desktop Experience**: Full-featured desktop interface
- **Cross-Browser**: Compatible with modern browsers

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
- **Netlify**: Configure build settings and environment variables
- **Railway**: Deploy with automatic builds
- **Docker**: Use the included Dockerfile for containerization

## 🔧 Development Scripts

```bash
npm run dev      # Start development server with Turbopack
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint checks
```

## 📖 Learn More

### Next.js Resources
- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features and API
- [Learn Next.js](https://nextjs.org/learn) - Interactive Next.js tutorial
- [Next.js GitHub](https://github.com/vercel/next.js) - Source code and contributions

### Kinde Auth Resources
- [Kinde Documentation](https://kinde.com/docs) - Complete authentication guide
- [Next.js SDK Guide](https://kinde.com/docs/sdks/nextjs-sdk) - Specific Next.js integration
- [Kinde Dashboard](https://app.kinde.com) - Manage your authentication settings
