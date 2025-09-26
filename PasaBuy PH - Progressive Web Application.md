# PasaBuy PH - Progressive Web Application

A peer-to-peer marketplace for local and international shopping, built as a modern Progressive Web Application (PWA).

## 🌟 Overview

**PasaBuy PH** connects people who need items (Pasabuy-ers) with those who can get them (Shop-ers), whether from local stores or international destinations. The platform enables users to post requests, share travel plans, and facilitate secure transactions within a trusted community.

**Tagline:** "Anything. Anywhere. By Anyone."

## 🚀 Key Features

### Core Functionality
- **Post Requests**: Users can request items from local stores or international destinations
- **Post Trips**: Travelers can share their plans and accept item requests
- **Browse & Search**: Discover available requests and upcoming trips
- **User Profiles**: Manage account information, ratings, and transaction history
- **Real-time Communication**: In-app messaging between users

### PWA Features
- **Offline Support**: Works without internet connection using service workers
- **Installable**: Can be installed on any device like a native app
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Push Notifications**: Real-time updates (ready for backend integration)
- **App-like Experience**: Standalone display mode and native-like interactions

### Technical Highlights
- **Technology-Agnostic**: Built with web standards for maximum compatibility
- **Modular Architecture**: Self-contained components for easy scaling
- **Performance Optimized**: Fast loading, efficient caching, minimal latency
- **Future-Ready**: Structured for easy integration of advanced features

## 🛠 Technology Stack

- **Frontend Framework**: React 18 with Vite
- **Styling**: Tailwind CSS with shadcn/ui components
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **PWA**: Custom service worker with caching strategies
- **State Management**: React Context API
- **Performance**: Custom hooks and utilities for optimization

## 📱 User Roles

### Pasabuy-er (Requester)
- Post item requests (local/international)
- Browse available trips
- Communicate with Shop-ers
- Track order status
- Rate and review Shop-ers

### Shop-er (Fulfiller)
- Browse and accept requests
- Post upcoming trips
- Manage inventory and orders
- Communicate with Pasabuy-ers
- Build reputation through ratings

## 🏗 Architecture

### Modular Structure
```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── Header.jsx      # Navigation header
│   ├── Footer.jsx      # App footer
│   └── PWAStatus.jsx   # PWA status indicators
├── pages/              # Route components
│   ├── HomePage.jsx    # Landing page
│   ├── PostRequestPage.jsx
│   ├── PostTripPage.jsx
│   ├── BrowseRequestsPage.jsx
│   ├── BrowseTripsPage.jsx
│   └── ProfilePage.jsx
├── contexts/           # React contexts
│   └── PWAContext.jsx  # PWA state management
├── hooks/              # Custom React hooks
│   └── usePerformance.js
├── lib/                # Utility libraries
│   ├── pwa-utils.js    # PWA functionality
│   ├── performance-utils.js
│   └── pwa-testing.js  # Development testing
└── assets/             # Static assets
```

### PWA Infrastructure
- **Service Worker**: Handles caching, offline support, and background sync
- **Web Manifest**: Defines app metadata and installation behavior
- **Caching Strategy**: Network-first for dynamic content, cache-first for static assets
- **Performance Monitoring**: Real-time metrics and Core Web Vitals tracking

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or pnpm
- Modern web browser

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd pasabuy-ph-pwa

# Install dependencies
npm install
# or
pnpm install

# Start development server
npm run dev
# or
pnpm dev
```

### Development
```bash
# Start with host binding for testing
npm run dev -- --host

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📱 PWA Testing

The application includes a comprehensive testing suite for PWA features:

### Development Testing Panel
- Accessible in development mode (bottom-left corner)
- Tests service worker, manifest, offline capability, installability
- Performance metrics and accessibility checks
- Device compatibility testing

### Manual Testing
1. **Service Worker**: Check browser DevTools → Application → Service Workers
2. **Manifest**: Verify in DevTools → Application → Manifest
3. **Offline**: Disable network in DevTools and test functionality
4. **Installation**: Look for install prompt in supported browsers
5. **Responsive**: Test on different screen sizes

## 🌐 Deployment

### Build Process
```bash
# Create production build
npm run build

# Files will be generated in dist/ directory
```

### Deployment Options
- **Static Hosting**: Netlify, Vercel, GitHub Pages
- **CDN**: Cloudflare, AWS CloudFront
- **Traditional Hosting**: Any web server with HTTPS support

### Requirements
- **HTTPS**: Required for PWA features and service workers
- **Proper MIME Types**: Ensure .json files served with correct content-type
- **Caching Headers**: Configure for optimal performance

## 🔧 Configuration

### Environment Variables
```env
# Development
NODE_ENV=development

# Production
NODE_ENV=production
```

### PWA Configuration
- **Manifest**: `/public/manifest.json`
- **Service Worker**: `/public/sw.js`
- **Icons**: `/public/icons/` (multiple sizes)

## 📊 Performance

### Optimization Features
- **Code Splitting**: Lazy loading of route components
- **Image Optimization**: Responsive images and lazy loading
- **Caching**: Aggressive caching of static assets
- **Bundle Analysis**: Development insights for optimization
- **Core Web Vitals**: Monitoring and optimization

### Performance Targets
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **First Input Delay**: < 100ms

## 🔒 Security

### Implemented Features
- **HTTPS Enforcement**: Required for PWA functionality
- **Content Security Policy**: Ready for implementation
- **Secure Headers**: Server-side configuration recommended
- **Input Validation**: Client-side validation with server-side backup needed

## 🚧 Future Enhancements

### Phase 2 Features
- **Backend Integration**: RESTful API or GraphQL
- **Payment System**: Escrow and secure transactions
- **Real-time Features**: WebSocket connections
- **Push Notifications**: Server-side implementation
- **Advanced Search**: Filtering and sorting
- **Group Buying**: Collaborative purchasing
- **GPS Integration**: Location-based features
- **Mobile Apps**: Native iOS and Android versions

### Technical Improvements
- **State Management**: Redux or Zustand for complex state
- **Testing**: Unit tests, integration tests, E2E tests
- **CI/CD**: Automated deployment pipeline
- **Monitoring**: Error tracking and analytics
- **Internationalization**: Multi-language support

## 📝 Development Notes

### Code Organization
- **Components**: Functional components with hooks
- **Styling**: Utility-first CSS with Tailwind
- **State**: Context API for global state, local state for components
- **Performance**: Custom hooks for optimization
- **Testing**: Development testing panel and utilities

### Best Practices
- **Accessibility**: WCAG 2.1 compliance considerations
- **SEO**: Meta tags and structured data ready
- **Performance**: Lazy loading and code splitting
- **PWA**: Offline-first approach with graceful degradation
- **Mobile-First**: Responsive design from mobile up

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Implement changes with tests
4. Run PWA testing suite
5. Submit pull request

### Code Standards
- **ESLint**: Configured for React and modern JavaScript
- **Prettier**: Code formatting
- **Conventional Commits**: Commit message format
- **Component Structure**: Consistent file organization

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For technical support or questions:
- **Documentation**: Check this README and inline comments
- **Issues**: GitHub Issues for bug reports and feature requests
- **Development**: Use the built-in testing panel for PWA diagnostics

---

**Built with ❤️ for the Filipino community**

*PasaBuy PH - Connecting people, enabling commerce, anywhere in the world.*
