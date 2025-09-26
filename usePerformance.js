import { useEffect, useState, useCallback } from 'react';
import { 
  PerformanceMonitor, 
  debounce, 
  throttle,
  initializePerformanceOptimizations 
} from '../lib/performance-utils';

// Custom hook for performance monitoring and optimization
export const usePerformance = () => {
  const [performanceMetrics, setPerformanceMetrics] = useState({
    pageLoadTime: 0,
    firstContentfulPaint: 0,
    largestContentfulPaint: 0,
    cumulativeLayoutShift: 0,
    firstInputDelay: 0,
    isLoading: true
  });

  const [monitor, setMonitor] = useState(null);

  useEffect(() => {
    // Initialize performance optimizations and monitoring
    const performanceMonitor = initializePerformanceOptimizations();
    setMonitor(performanceMonitor);

    // Update metrics periodically
    const updateMetrics = () => {
      const metrics = performanceMonitor.getMetrics();
      setPerformanceMetrics(prev => ({
        ...prev,
        ...metrics,
        isLoading: false
      }));
    };

    // Initial metrics update
    setTimeout(updateMetrics, 1000);

    // Periodic updates
    const interval = setInterval(updateMetrics, 5000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const reportMetrics = useCallback(() => {
    if (monitor) {
      return monitor.reportMetrics();
    }
    return performanceMetrics;
  }, [monitor, performanceMetrics]);

  return {
    metrics: performanceMetrics,
    reportMetrics,
    isLoading: performanceMetrics.isLoading
  };
};

// Hook for debounced values (useful for search inputs)
export const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

// Hook for throttled callbacks (useful for scroll events)
export const useThrottle = (callback, delay) => {
  const throttledCallback = useCallback(
    throttle(callback, delay),
    [callback, delay]
  );

  return throttledCallback;
};

// Hook for lazy loading images
export const useLazyImage = (src, options = {}) => {
  const [imageSrc, setImageSrc] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    let observer;
    
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              setImageSrc(src);
              observer.unobserve(entry.target);
            }
          });
        },
        {
          rootMargin: '50px',
          ...options
        }
      );
    } else {
      // Fallback for browsers without IntersectionObserver
      setImageSrc(src);
    }

    return () => {
      if (observer) {
        observer.disconnect();
      }
    };
  }, [src, options]);

  const handleLoad = useCallback(() => {
    setIsLoaded(true);
    setIsError(false);
  }, []);

  const handleError = useCallback(() => {
    setIsError(true);
    setIsLoaded(false);
  }, []);

  return {
    src: imageSrc,
    isLoaded,
    isError,
    onLoad: handleLoad,
    onError: handleError
  };
};

// Hook for monitoring network status
export const useNetworkStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [connectionType, setConnectionType] = useState('unknown');
  const [effectiveType, setEffectiveType] = useState('unknown');

  useEffect(() => {
    const updateOnlineStatus = () => {
      setIsOnline(navigator.onLine);
    };

    const updateConnectionInfo = () => {
      if ('connection' in navigator) {
        const connection = navigator.connection;
        setConnectionType(connection.type || 'unknown');
        setEffectiveType(connection.effectiveType || 'unknown');
      }
    };

    // Initial update
    updateConnectionInfo();

    // Event listeners
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);

    if ('connection' in navigator) {
      navigator.connection.addEventListener('change', updateConnectionInfo);
    }

    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
      
      if ('connection' in navigator) {
        navigator.connection.removeEventListener('change', updateConnectionInfo);
      }
    };
  }, []);

  return {
    isOnline,
    connectionType,
    effectiveType,
    isSlowConnection: effectiveType === 'slow-2g' || effectiveType === '2g'
  };
};

// Hook for measuring component render performance
export const useRenderPerformance = (componentName) => {
  const [renderTime, setRenderTime] = useState(0);
  const [renderCount, setRenderCount] = useState(0);

  useEffect(() => {
    const startTime = performance.now();
    
    return () => {
      const endTime = performance.now();
      const duration = endTime - startTime;
      
      setRenderTime(duration);
      setRenderCount(prev => prev + 1);
      
      if (process.env.NODE_ENV === 'development') {
        console.log(`[Performance] ${componentName} render #${renderCount + 1}: ${duration.toFixed(2)}ms`);
      }
    };
  });

  return {
    renderTime,
    renderCount
  };
};

// Hook for prefetching resources
export const usePrefetch = (resources = []) => {
  const [prefetchedResources, setPrefetchedResources] = useState(new Set());

  const prefetchResource = useCallback((resource) => {
    if (prefetchedResources.has(resource)) {
      return Promise.resolve();
    }

    return fetch(resource, { 
      method: 'GET',
      mode: 'no-cors' 
    })
      .then(() => {
        setPrefetchedResources(prev => new Set([...prev, resource]));
        console.log(`[Performance] Prefetched: ${resource}`);
      })
      .catch((error) => {
        console.warn(`[Performance] Failed to prefetch ${resource}:`, error);
      });
  }, [prefetchedResources]);

  useEffect(() => {
    // Prefetch resources when component mounts
    resources.forEach(resource => {
      prefetchResource(resource);
    });
  }, [resources, prefetchResource]);

  return {
    prefetchResource,
    prefetchedResources: Array.from(prefetchedResources)
  };
};

// Hook for memory usage monitoring
export const useMemoryMonitor = () => {
  const [memoryUsage, setMemoryUsage] = useState({
    used: 0,
    total: 0,
    limit: 0
  });

  useEffect(() => {
    const updateMemoryUsage = () => {
      if ('memory' in performance) {
        const memory = performance.memory;
        setMemoryUsage({
          used: Math.round(memory.usedJSHeapSize / 1048576), // MB
          total: Math.round(memory.totalJSHeapSize / 1048576), // MB
          limit: Math.round(memory.jsHeapSizeLimit / 1048576) // MB
        });
      }
    };

    // Initial update
    updateMemoryUsage();

    // Update every 10 seconds in development
    let interval;
    if (process.env.NODE_ENV === 'development') {
      interval = setInterval(updateMemoryUsage, 10000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, []);

  return memoryUsage;
};
