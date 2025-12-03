# Treize Horizons - Premium Event Hire Platform

A comprehensive full-stack event hire website built with modern technologies, featuring AI-powered customer support, intelligent product recommendations, and a complete admin dashboard for business management.

![Treize Horizons](client/public/logo.png)

## 🌟 Features

### Public Website
- **Product Catalog** - Browse bubble tents and event equipment with advanced filtering and search
- **Interactive Booking Flow** - Multi-step booking process with real-time availability checking
- **AI Chatbot** - 24/7 customer support powered by AI
- **Smart Recommendations** - AI-driven product suggestions based on event type and requirements
- **Gallery** - Showcase of past events and product installations
- **Testimonials** - Customer reviews and feedback
- **Contact System** - Enquiry form with automated responses

### Admin Dashboard
- **Dashboard Overview** - Real-time metrics, charts, and business insights
- **Bookings Management** - View, filter, and manage all bookings with status tracking
- **Products Management** - Complete CRUD operations for products with image upload
- **Categories Management** - Organize products into categories
- **Customers Database** - Track customer information and booking history
- **Enquiries Management** - Handle customer questions with AI-assisted responses
- **Add-ons Management** - Configure additional services and pricing
- **Delivery Zones** - Manage delivery areas and associated fees
- **Testimonials Approval** - Review and publish customer testimonials
- **Gallery Management** - Upload and organize event photos
- **Settings Panel** - Configure site information and business details

### AI Features
- **Conversational Chatbot** - Natural language customer support
- **Product Recommendations** - Context-aware suggestions
- **Smart Pricing** - AI-powered pricing optimization
- **Email Assistant** - Draft professional responses to enquiries

### Technical Features
- **Role-Based Access Control** - Secure admin and user permissions
- **Real-Time Availability** - Prevent double bookings with calendar integration
- **Responsive Design** - Mobile-first approach with beautiful UI
- **SEO Optimized** - Meta tags, structured data, and semantic HTML
- **Performance Optimized** - Lazy loading, code splitting, and caching
- **Type-Safe** - Full TypeScript coverage
- **Tested** - Comprehensive test suite with 40+ passing tests

## 🛠️ Technology Stack

### Frontend
- **React 19** - Modern UI library with hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first styling with custom theme
- **shadcn/ui** - Beautiful, accessible component library
- **Wouter** - Lightweight routing
- **TanStack Query** - Data fetching and caching
- **React Hook Form** - Form management with validation
- **Zod** - Schema validation

### Backend
- **Node.js** - JavaScript runtime
- **Express 4** - Web application framework
- **tRPC 11** - End-to-end typesafe APIs
- **Drizzle ORM** - TypeScript ORM for MySQL
- **MySQL** - Relational database
- **SuperJSON** - Automatic serialization (Date, Map, Set, etc.)

### Infrastructure
- **Manus Platform** - Hosting, database, and file storage
- **S3** - File storage for images and documents
- **JWT** - Secure authentication tokens
- **OAuth** - User authentication

### AI & Services
- **OpenAI API** - Chatbot and recommendations
- **Built-in LLM** - Manus AI services

## 📋 Prerequisites

- **Node.js** 22.x or higher
- **pnpm** 10.x or higher
- **MySQL** database
- **Manus account** (for deployment) or compatible hosting

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/Marckoub/treize-horizons.git
cd treize-horizons
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Environment Setup

The project uses Manus platform environment variables that are automatically injected. For local development or external hosting, create a `.env` file:

```env
# Database
DATABASE_URL=mysql://user:password@localhost:3306/treize_horizons

# Authentication
JWT_SECRET=your-secret-key-here
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://login.manus.im

# Owner (auto-promoted to admin)
OWNER_OPEN_ID=your-openid
OWNER_NAME=Your Name

# AI Services (optional - uses Manus built-in if not provided)
BUILT_IN_FORGE_API_URL=https://forge.manus.im
BUILT_IN_FORGE_API_KEY=your-api-key

# App Configuration
VITE_APP_ID=treize-horizons
VITE_APP_TITLE=Treize Horizons
VITE_APP_LOGO=/logo.png
```

### 4. Database Setup

```bash
# Generate and run migrations
pnpm db:push

# Seed initial data (Bubble Tents category and products)
node scripts/seed.mjs
```

### 5. Start Development Server

```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

### 6. Run Tests

```bash
pnpm test
```

## 📦 Build for Production

```bash
# Build both client and server
pnpm build

# Start production server
pnpm start
```

## 🗂️ Project Structure

```
treize-horizons/
├── client/                 # Frontend application
│   ├── public/            # Static assets (logo, favicon, images)
│   └── src/
│       ├── components/    # Reusable UI components
│       ├── pages/         # Page components
│       ├── contexts/      # React contexts
│       ├── hooks/         # Custom hooks
│       ├── lib/           # Utilities and tRPC client
│       ├── App.tsx        # Routes and layout
│       ├── main.tsx       # Application entry point
│       └── index.css      # Global styles and theme
├── server/                # Backend application
│   ├── _core/            # Framework core (OAuth, context, etc.)
│   ├── db.ts             # Database query helpers
│   ├── routers.ts        # tRPC API routes
│   └── *.test.ts         # Test files
├── drizzle/              # Database schema and migrations
│   └── schema.ts         # Database tables
├── shared/               # Shared types and constants
├── scripts/              # Utility scripts (seed data, etc.)
├── storage/              # S3 storage helpers
└── package.json          # Dependencies and scripts
```

## 🔐 Security

### Authentication
- Manus OAuth for user authentication
- JWT tokens for session management
- Secure httpOnly cookies
- Role-based access control (admin/user)

### Data Protection
- Input validation with Zod schemas
- SQL injection prevention (Drizzle ORM)
- XSS protection (React auto-escaping)
- CSRF protection
- HTTPS enforced in production

### Admin Access
- Owner is automatically promoted to admin role
- Admin routes protected with middleware
- Database operations require authentication
- Sensitive operations logged

## 📚 Documentation

- [Deployment Guide](DEPLOYMENT.md) - Detailed deployment instructions
- [Admin Guide](ADMIN_GUIDE.md) - How to manage your website
- [API Documentation](server/routers.ts) - tRPC API reference

## 🧪 Testing

The project includes comprehensive tests covering:
- Authentication flows
- Booking system
- Admin operations
- AI features
- Database queries

Run tests with:
```bash
pnpm test
```

## 🎨 Customization

### Branding
- Logo: Replace `client/public/logo.png`
- Favicon: Replace `client/public/favicon.png`
- Colors: Edit `client/src/index.css` (teal theme variables)
- App title: Update `VITE_APP_TITLE` in environment variables

### Content
- Seed data: Modify `scripts/seed.mjs`
- FAQ: Edit `client/src/pages/FAQ.tsx`
- About: Edit `client/src/pages/About.tsx`
- Terms: Edit `client/src/pages/Terms.tsx`

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Support

For issues, questions, or contributions:
- Create an issue on GitHub
- Contact: [Your contact information]

## 🙏 Acknowledgments

Built with:
- [Manus Platform](https://manus.im) - Hosting and infrastructure
- [shadcn/ui](https://ui.shadcn.com) - UI components
- [tRPC](https://trpc.io) - Type-safe APIs
- [Drizzle ORM](https://orm.drizzle.team) - Database toolkit

---

**Treize Horizons LLP** - Innovating Tomorrow, Together
