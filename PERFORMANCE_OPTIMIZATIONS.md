# Performance Optimizations

This document outlines the performance optimizations implemented in the Next Delight application.

## 🚀 Bundle Analyzer

### Setup
- **Package**: `@next/bundle-analyzer`
- **Configuration**: Enabled via `ANALYZE=true` environment variable
- **Usage**: Run `npm run analyze` to generate bundle analysis

### Features
- Visual bundle size analysis
- Dependency tree visualization
- Identifies large dependencies and optimization opportunities

## 🔧 Service Worker Caching

### Implementation
- **File**: `/public/sw.js`
- **Registration**: Automatic registration in `app/layout.tsx`
- **Offline Support**: Custom offline page at `/public/offline.html`

### Caching Strategies
1. **Cache First**: Static assets (JS, CSS, fonts)
2. **Network First**: API calls and dynamic content
3. **Stale While Revalidate**: Images and media files

### Cache Types
- **Static Cache**: Core application files
- **Dynamic Cache**: User-generated and API content

### Features
- Background sync for analytics
- Push notification support (ready for future use)
- Automatic cache cleanup
- Offline fallback pages

## 📦 Compression Middleware

### Implementation
- **Package**: `compression`
- **Custom Server**: `server.js` with compression middleware
- **Next.js Config**: Built-in compression enabled

### Configuration
- **Compression Level**: 6 (balanced performance/size)
- **Threshold**: 1KB minimum file size
- **Content Types**: All text-based content

### Usage
```bash
# Use custom server with compression
npm run start:custom

# Or use default Next.js server (also has compression)
npm run start
```

## 📊 Performance Monitoring

### Core Web Vitals Tracking
- **LCP** (Largest Contentful Paint)
- **FID** (First Input Delay)
- **CLS** (Cumulative Layout Shift)
- **FCP** (First Contentful Paint)

### Page Load Metrics
- DNS lookup time
- TCP connection time
- Request/response time
- DOM processing time
- Total load time

### Analytics Integration
- Google Analytics 4 events
- Custom analytics endpoint
- Real-time performance data

## 🖼️ Image Optimization

### Next.js Image Component
- **Formats**: WebP, AVIF support
- **Responsive**: Multiple device sizes
- **Caching**: 60-second minimum cache TTL
- **Lazy Loading**: Automatic lazy loading

### Device Sizes
```javascript
deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840]
imageSizes: [16, 32, 48, 64, 96, 128, 256, 384]
```

## ⚡ Webpack Optimizations

### Code Splitting
- **Vendor Chunks**: Node modules separated
- **Common Chunks**: Shared code optimization
- **Dynamic Imports**: Route-based splitting

### Package Optimizations
- **Tree Shaking**: Unused code elimination
- **Minification**: Production builds optimized
- **CSS Optimization**: Experimental CSS optimization

## 🔒 Security Headers

### Implemented Headers
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`

### Caching Headers
- Static assets: 1-year cache with immutable flag
- API responses: Appropriate cache control

## 📈 Monitoring Commands

### Bundle Analysis
```bash
npm run analyze
```

### Performance Testing
```bash
# Build and start with custom server
npm run build
npm run start:custom

# Or use default server
npm run build
npm run start
```

### Development with Turbopack
```bash
npm run dev
```

## 🎯 Performance Targets

### Core Web Vitals Goals
- **LCP**: < 2.5 seconds
- **FID**: < 100 milliseconds
- **CLS**: < 0.1

### Additional Metrics
- **FCP**: < 1.8 seconds
- **TTI**: < 3.8 seconds
- **Speed Index**: < 3.4 seconds

## 🔍 Debugging Performance

### Browser DevTools
1. Open DevTools → Performance tab
2. Record page load
3. Analyze timing metrics
4. Check Core Web Vitals

### Bundle Analysis
1. Run `npm run analyze`
2. Open generated HTML report
3. Identify large dependencies
4. Optimize imports and code splitting

### Service Worker Debugging
1. Open DevTools → Application tab
2. Check Service Workers section
3. View Cache Storage
4. Monitor network requests

## 📚 Additional Resources

- [Next.js Performance](https://nextjs.org/docs/advanced-features/measuring-performance)
- [Web Vitals](https://web.dev/vitals/)
- [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Compression Middleware](https://github.com/expressjs/compression)
