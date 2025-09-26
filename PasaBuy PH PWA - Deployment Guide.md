# PasaBuy PH PWA - Deployment Guide

This guide provides comprehensive instructions for deploying the PasaBuy PH Progressive Web Application to various hosting platforms.

## 📋 Pre-Deployment Checklist

### ✅ Build Requirements
- [ ] Node.js 18+ installed
- [ ] All dependencies installed (`npm install` or `pnpm install`)
- [ ] Production build successful (`npm run build`)
- [ ] PWA features tested (service worker, manifest, offline capability)
- [ ] All icons generated and properly sized
- [ ] HTTPS certificate available for production domain

### ✅ PWA Requirements
- [ ] Service worker registered and functional
- [ ] Web app manifest valid and accessible
- [ ] Icons available in multiple sizes (72x72 to 512x512)
- [ ] Start URL configured correctly
- [ ] Display mode set to "standalone"
- [ ] Theme colors defined

### ✅ Performance Checklist
- [ ] Bundle size optimized
- [ ] Images compressed and optimized
- [ ] Critical resources identified and preloaded
- [ ] Caching strategies implemented
- [ ] Core Web Vitals targets met

## 🏗 Build Process

### 1. Production Build
```bash
# Install dependencies
npm install

# Create production build
npm run build

# Preview build locally (optional)
npm run preview
```

### 2. Build Output
The build process creates a `dist/` directory with:
```
dist/
├── index.html              # Main HTML file
├── manifest.json           # PWA manifest
├── sw.js                   # Service worker
├── assets/                 # Bundled CSS/JS files
│   ├── index-[hash].js
│   └── index-[hash].css
├── icons/                  # PWA icons
│   ├── icon-72x72.png
│   ├── icon-96x96.png
│   ├── icon-128x128.png
│   ├── icon-144x144.png
│   ├── icon-152x152.png
│   ├── icon-192x192.png
│   ├── icon-384x384.png
│   └── icon-512x512.png
└── favicon.ico             # Browser favicon
```

## 🌐 Deployment Options

### Option 1: Netlify (Recommended)

#### Automatic Deployment
1. **Connect Repository**
   - Go to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub/GitLab repository

2. **Build Settings**
   ```
   Build command: npm run build
   Publish directory: dist
   ```

3. **Environment Variables**
   ```
   NODE_ENV=production
   ```

4. **Deploy Settings**
   - Enable automatic deploys from main branch
   - Configure branch deploys for testing

#### Manual Deployment
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy to Netlify
netlify deploy --prod --dir=dist
```

#### Netlify Configuration (`netlify.toml`)
```toml
[build]
  publish = "dist"
  command = "npm run build"

[[headers]]
  for = "/sw.js"
  [headers.values]
    Cache-Control = "no-cache"

[[headers]]
  for = "/manifest.json"
  [headers.values]
    Content-Type = "application/manifest+json"

[[headers]]
  for = "*.js"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "*.css"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Option 2: Vercel

#### Automatic Deployment
1. **Connect Repository**
   - Go to [Vercel](https://vercel.com)
   - Import your Git repository
   - Vercel auto-detects Vite configuration

2. **Build Settings** (Auto-configured)
   ```
   Framework Preset: Vite
   Build Command: npm run build
   Output Directory: dist
   ```

#### Manual Deployment
```bash
# Install Vercel CLI
npm install -g vercel

# Build the project
npm run build

# Deploy to Vercel
vercel --prod
```

#### Vercel Configuration (`vercel.json`)
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "headers": [
    {
      "source": "/sw.js",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "no-cache"
        }
      ]
    },
    {
      "source": "/manifest.json",
      "headers": [
        {
          "key": "Content-Type",
          "value": "application/manifest+json"
        }
      ]
    }
  ],
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### Option 3: GitHub Pages

#### Setup
1. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Select "GitHub Actions" as source

2. **Create Workflow** (`.github/workflows/deploy.yml`)
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - name: Checkout
      uses: actions/checkout@v3
      
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Build
      run: npm run build
      
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      if: github.ref == 'refs/heads/main'
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

#### Base URL Configuration
Update `vite.config.js` for GitHub Pages:
```javascript
export default defineConfig({
  base: '/pasabuy-ph-pwa/', // Replace with your repository name
  plugins: [react()],
  // ... other config
})
```

### Option 4: Traditional Web Server

#### Server Requirements
- **Web Server**: Apache, Nginx, or similar
- **HTTPS**: SSL certificate required for PWA features
- **Node.js**: Not required for production (static files only)

#### Apache Configuration (`.htaccess`)
```apache
# Enable HTTPS redirect
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# SPA routing
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]

# Cache static assets
<filesMatch "\.(css|js|png|jpg|jpeg|gif|ico|svg)$">
  ExpiresActive On
  ExpiresDefault "access plus 1 year"
</filesMatch>

# Don't cache service worker
<files "sw.js">
  ExpiresActive Off
  Header unset ETag
  Header set Cache-Control "max-age=0, no-cache, no-store, must-revalidate"
  Header set Pragma "no-cache"
  Header set Expires "Wed, 11 Jan 1984 05:00:00 GMT"
</files>

# Correct MIME type for manifest
<files "manifest.json">
  Header set Content-Type "application/manifest+json"
</files>
```

#### Nginx Configuration
```nginx
server {
    listen 443 ssl http2;
    server_name yourdomain.com;
    
    # SSL configuration
    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;
    
    root /path/to/dist;
    index index.html;
    
    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Don't cache service worker
    location = /sw.js {
        expires off;
        add_header Cache-Control "no-cache, no-store, must-revalidate";
    }
    
    # Correct MIME type for manifest
    location = /manifest.json {
        add_header Content-Type "application/manifest+json";
    }
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
}

# HTTP to HTTPS redirect
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$server_name$request_uri;
}
```

## 🔧 Post-Deployment Configuration

### 1. Domain Setup
- Configure custom domain (if applicable)
- Ensure HTTPS is enabled
- Test SSL certificate validity

### 2. DNS Configuration
```
Type    Name    Value
A       @       [Your server IP]
CNAME   www     yourdomain.com
```

### 3. PWA Verification
Test the following after deployment:
- [ ] Service worker registers successfully
- [ ] Manifest file is accessible and valid
- [ ] Install prompt appears (on supported browsers)
- [ ] App works offline
- [ ] Icons display correctly
- [ ] App can be installed and launched

### 4. Performance Testing
- [ ] Lighthouse audit score > 90
- [ ] Core Web Vitals within targets
- [ ] Page load time < 3 seconds
- [ ] Time to Interactive < 5 seconds

## 🚨 Troubleshooting

### Common Issues

#### Service Worker Not Registering
- **Cause**: HTTP instead of HTTPS, incorrect path
- **Solution**: Ensure HTTPS, check service worker path

#### Install Prompt Not Showing
- **Cause**: Missing manifest, invalid manifest, already installed
- **Solution**: Validate manifest, check browser support

#### Offline Mode Not Working
- **Cause**: Service worker not caching resources
- **Solution**: Check cache strategy, verify network requests

#### Icons Not Displaying
- **Cause**: Incorrect paths, missing sizes, wrong format
- **Solution**: Verify icon paths in manifest, ensure all sizes present

### Debug Commands
```bash
# Test build locally
npm run preview

# Check bundle size
npm run build -- --analyze

# Validate manifest
npx web-app-manifest-cli validate dist/manifest.json

# Test PWA features
# Use browser DevTools → Lighthouse → PWA audit
```

## 📊 Monitoring

### Analytics Setup
- Google Analytics 4
- Web Vitals monitoring
- Error tracking (Sentry, Bugsnag)
- User behavior analytics

### Performance Monitoring
- Core Web Vitals
- Bundle size tracking
- Load time monitoring
- Service worker performance

## 🔄 Updates and Maintenance

### Deployment Pipeline
1. **Development** → Feature branches
2. **Staging** → Merge to develop branch
3. **Production** → Merge to main branch
4. **Automatic deployment** → CI/CD triggers

### Update Strategy
- Service worker updates automatically
- Cache versioning for new releases
- Graceful fallbacks for older versions
- User notification for major updates

---

## 📞 Support

For deployment issues:
- Check browser console for errors
- Validate PWA requirements with Lighthouse
- Test on multiple devices and browsers
- Review server logs for configuration issues

**Happy Deploying! 🚀**
