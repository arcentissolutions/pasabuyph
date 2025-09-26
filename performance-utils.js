// Performance Optimization Utilities for PasaBuy PH PWA
// Handles lazy loading, image optimization, and performance monitoring

// Lazy loading for images
export function setupLazyLoading() {
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove('lazy');
          imageObserver.unobserve(img);
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  } else {
    // Fallback for browsers without IntersectionObserver
    document.querySelectorAll('img[data-src]').forEach(img => {
      img.src = img.dataset.src;
    });
  }
}

// Preload critical resources
export function preloadCriticalResources() {
  const criticalResources = [
    '/icons/icon-192x192.png',
    '/icons/icon-512x512.png'
  ];

  criticalResources.forEach(resource => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = resource;
    link.as = 'image';
    document.head.appendChild(link);
  });
}

// Optimize images for different screen densities
export function getOptimizedImageSrc(baseSrc, width, density = 1) {
  const actualWidth = width * density;
  
  // For demo purposes, return the original src
  // In production, this would integrate with an image optimization service
  return baseSrc;
}

// Debounce function for search and input optimization
export function debounce(func, wait, immediate) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      timeout = null;
      if (!immediate) func(...args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func(...args);
  };
}

// Throttle function for scroll and resize events
export function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Performance monitoring
export class PerformanceMonitor {
  constructor() {
    this.metrics = {
      pageLoadTime: 0,
      firstContentfulPaint: 0,
      largestContentfulPaint: 0,
      cumulativeLayoutShift: 0,
      firstInputDelay: 0
    };
    
    this.init();
  }

  init() {
    // Measure page load time
    window.addEventListener('load', () => {
      const navigation = performance.getEntriesByType('navigation')[0];
      this.metrics.pageLoadTime = navigation.loadEventEnd - navigation.loadEventStart;
      console.log('[Performance] Page Load Time:', this.metrics.pageLoadTime, 'ms');
    });

    // Measure Core Web Vitals
    this.measureCoreWebVitals();
  }

  measureCoreWebVitals() {
    // First Contentful Paint (FCP)
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.name === 'first-contentful-paint') {
          this.metrics.firstContentfulPaint = entry.startTime;
          console.log('[Performance] First Contentful Paint:', entry.startTime, 'ms');
        }
      }
    }).observe({ entryTypes: ['paint'] });

    // Largest Contentful Paint (LCP)
    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      this.metrics.largestContentfulPaint = lastEntry.startTime;
      console.log('[Performance] Largest Contentful Paint:', lastEntry.startTime, 'ms');
    }).observe({ entryTypes: ['largest-contentful-paint'] });

    // Cumulative Layout Shift (CLS)
    let clsValue = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) {
          clsValue += entry.value;
        }
      }
      this.metrics.cumulativeLayoutShift = clsValue;
      console.log('[Performance] Cumulative Layout Shift:', clsValue);
    }).observe({ entryTypes: ['layout-shift'] });

    // First Input Delay (FID)
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        this.metrics.firstInputDelay = entry.processingStart - entry.startTime;
        console.log('[Performance] First Input Delay:', this.metrics.firstInputDelay, 'ms');
      }
    }).observe({ entryTypes: ['first-input'] });
  }

  getMetrics() {
    return { ...this.metrics };
  }

  reportMetrics() {
    // In production, this would send metrics to an analytics service
    console.log('[Performance] Current Metrics:', this.getMetrics());
    return this.getMetrics();
  }
}

// Resource hints for better loading performance
export function addResourceHints() {
  // DNS prefetch for external domains
  const dnsPrefetchDomains = [
    '//fonts.googleapis.com',
    '//fonts.gstatic.com'
  ];

  dnsPrefetchDomains.forEach(domain => {
    const link = document.createElement('link');
    link.rel = 'dns-prefetch';
    link.href = domain;
    document.head.appendChild(link);
  });

  // Preconnect to critical third-party origins
  const preconnectOrigins = [
    'https://fonts.googleapis.com',
    'https://fonts.gstatic.com'
  ];

  preconnectOrigins.forEach(origin => {
    const link = document.createElement('link');
    link.rel = 'preconnect';
    link.href = origin;
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
  });
}

// Bundle size analysis (development only)
export function analyzeBundleSize() {
  if (process.env.NODE_ENV === 'development') {
    console.log('[Performance] Bundle analysis available in production build');
    
    // Log component sizes for optimization insights
    const componentSizes = {
      'React': 'Base framework',
      'React Router': 'Client-side routing',
      'Tailwind CSS': 'Utility-first CSS',
      'Lucide Icons': 'Icon library',
      'shadcn/ui': 'UI components'
    };
    
    console.table(componentSizes);
  }
}

// Memory usage monitoring
export function monitorMemoryUsage() {
  if ('memory' in performance) {
    const memoryInfo = performance.memory;
    console.log('[Performance] Memory Usage:', {
      used: Math.round(memoryInfo.usedJSHeapSize / 1048576) + ' MB',
      total: Math.round(memoryInfo.totalJSHeapSize / 1048576) + ' MB',
      limit: Math.round(memoryInfo.jsHeapSizeLimit / 1048576) + ' MB'
    });
  }
}

// Initialize all performance optimizations
export function initializePerformanceOptimizations() {
  console.log('[Performance] Initializing performance optimizations...');
  
  // Setup lazy loading
  setupLazyLoading();
  
  // Preload critical resources
  preloadCriticalResources();
  
  // Add resource hints
  addResourceHints();
  
  // Initialize performance monitoring
  const monitor = new PerformanceMonitor();
  
  // Monitor memory usage periodically (development only)
  if (process.env.NODE_ENV === 'development') {
    setInterval(monitorMemoryUsage, 30000); // Every 30 seconds
  }
  
  console.log('[Performance] Performance optimizations initialized');
  return monitor;
}

// Utility for measuring function performance
export function measurePerformance(name, fn) {
  return function(...args) {
    const start = performance.now();
    const result = fn.apply(this, args);
    const end = performance.now();
    console.log(`[Performance] ${name} took ${end - start} milliseconds`);
    return result;
  };
}

// Critical resource loading strategy
export function loadCriticalResources() {
  return new Promise((resolve) => {
    const criticalResources = [
      '/manifest.json',
      '/sw.js'
    ];
    
    Promise.all(
      criticalResources.map(resource => 
        fetch(resource).catch(() => console.warn(`Failed to load ${resource}`))
      )
    ).then(() => {
      console.log('[Performance] Critical resources loaded');
      resolve();
    });
  });
}
