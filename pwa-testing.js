// PWA Testing Utilities for PasaBuy PH
// Comprehensive testing suite for PWA features and cross-device compatibility

export class PWATester {
  constructor() {
    this.testResults = {
      serviceWorker: false,
      manifest: false,
      offline: false,
      installable: false,
      responsive: false,
      performance: false,
      accessibility: false,
      security: false
    };
    
    this.deviceTests = {
      mobile: false,
      tablet: false,
      desktop: false
    };
  }

  // Test service worker functionality
  async testServiceWorker() {
    console.log('[PWA Test] Testing Service Worker...');
    
    try {
      if ('serviceWorker' in navigator) {
        const registration = await navigator.serviceWorker.getRegistration();
        
        if (registration) {
          console.log('✅ Service Worker registered');
          
          // Test if service worker is active
          if (registration.active) {
            console.log('✅ Service Worker active');
            this.testResults.serviceWorker = true;
          } else {
            console.log('❌ Service Worker not active');
          }
          
          // Test update mechanism
          registration.addEventListener('updatefound', () => {
            console.log('✅ Service Worker update mechanism working');
          });
          
        } else {
          console.log('❌ Service Worker not registered');
        }
      } else {
        console.log('❌ Service Worker not supported');
      }
    } catch (error) {
      console.error('❌ Service Worker test failed:', error);
    }
    
    return this.testResults.serviceWorker;
  }

  // Test manifest file
  async testManifest() {
    console.log('[PWA Test] Testing Web App Manifest...');
    
    try {
      const response = await fetch('/manifest.json');
      
      if (response.ok) {
        const manifest = await response.json();
        
        // Check required fields
        const requiredFields = ['name', 'short_name', 'start_url', 'display', 'icons'];
        const hasRequiredFields = requiredFields.every(field => manifest[field]);
        
        if (hasRequiredFields) {
          console.log('✅ Manifest has all required fields');
          
          // Check icons
          if (manifest.icons && manifest.icons.length > 0) {
            const hasLargeIcon = manifest.icons.some(icon => 
              icon.sizes.includes('512x512') || icon.sizes.includes('192x192')
            );
            
            if (hasLargeIcon) {
              console.log('✅ Manifest has appropriate icons');
              this.testResults.manifest = true;
            } else {
              console.log('❌ Manifest missing large icons');
            }
          } else {
            console.log('❌ Manifest missing icons');
          }
        } else {
          console.log('❌ Manifest missing required fields');
        }
      } else {
        console.log('❌ Manifest file not accessible');
      }
    } catch (error) {
      console.error('❌ Manifest test failed:', error);
    }
    
    return this.testResults.manifest;
  }

  // Test offline functionality
  async testOfflineCapability() {
    console.log('[PWA Test] Testing Offline Capability...');
    
    try {
      // Simulate offline condition
      const originalOnLine = navigator.onLine;
      
      // Test cache functionality
      if ('caches' in window) {
        const cacheNames = await caches.keys();
        
        if (cacheNames.length > 0) {
          console.log('✅ Cache storage available');
          
          // Test if main page is cached
          const cache = await caches.open(cacheNames[0]);
          const cachedResponse = await cache.match('/');
          
          if (cachedResponse) {
            console.log('✅ Main page cached for offline access');
            this.testResults.offline = true;
          } else {
            console.log('❌ Main page not cached');
          }
        } else {
          console.log('❌ No caches found');
        }
      } else {
        console.log('❌ Cache API not supported');
      }
    } catch (error) {
      console.error('❌ Offline capability test failed:', error);
    }
    
    return this.testResults.offline;
  }

  // Test installability
  async testInstallability() {
    console.log('[PWA Test] Testing App Installability...');
    
    try {
      // Check for beforeinstallprompt event
      let installPromptAvailable = false;
      
      window.addEventListener('beforeinstallprompt', (e) => {
        installPromptAvailable = true;
        console.log('✅ Install prompt available');
      });
      
      // Check if already installed
      if (window.matchMedia('(display-mode: standalone)').matches) {
        console.log('✅ App is running in standalone mode (installed)');
        this.testResults.installable = true;
      } else {
        // Wait a bit to see if install prompt becomes available
        setTimeout(() => {
          if (installPromptAvailable) {
            this.testResults.installable = true;
          } else {
            console.log('❌ Install prompt not available');
          }
        }, 2000);
      }
    } catch (error) {
      console.error('❌ Installability test failed:', error);
    }
    
    return this.testResults.installable;
  }

  // Test responsive design
  testResponsiveDesign() {
    console.log('[PWA Test] Testing Responsive Design...');
    
    const viewports = [
      { name: 'mobile', width: 375, height: 667 },
      { name: 'tablet', width: 768, height: 1024 },
      { name: 'desktop', width: 1920, height: 1080 }
    ];
    
    viewports.forEach(viewport => {
      // Test viewport meta tag
      const viewportMeta = document.querySelector('meta[name="viewport"]');
      
      if (viewportMeta && viewportMeta.content.includes('width=device-width')) {
        console.log('✅ Viewport meta tag configured correctly');
        
        // Test CSS media queries (simplified)
        const testElement = document.createElement('div');
        testElement.style.cssText = `
          width: 100px;
          @media (max-width: 768px) { width: 50px; }
        `;
        
        document.body.appendChild(testElement);
        const computedWidth = window.getComputedStyle(testElement).width;
        document.body.removeChild(testElement);
        
        if (window.innerWidth <= 768 && computedWidth === '50px') {
          console.log(`✅ Responsive design working for ${viewport.name}`);
          this.deviceTests[viewport.name] = true;
        }
        
        this.testResults.responsive = Object.values(this.deviceTests).some(Boolean);
      } else {
        console.log('❌ Viewport meta tag missing or incorrect');
      }
    });
    
    return this.testResults.responsive;
  }

  // Test performance metrics
  async testPerformance() {
    console.log('[PWA Test] Testing Performance...');
    
    try {
      // Test Core Web Vitals
      const navigation = performance.getEntriesByType('navigation')[0];
      
      if (navigation) {
        const loadTime = navigation.loadEventEnd - navigation.loadEventStart;
        const domContentLoaded = navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart;
        
        console.log(`Load Time: ${loadTime}ms`);
        console.log(`DOM Content Loaded: ${domContentLoaded}ms`);
        
        // Performance thresholds (can be adjusted)
        const performanceThresholds = {
          loadTime: 3000, // 3 seconds
          domContentLoaded: 1500 // 1.5 seconds
        };
        
        if (loadTime < performanceThresholds.loadTime && 
            domContentLoaded < performanceThresholds.domContentLoaded) {
          console.log('✅ Performance metrics within acceptable range');
          this.testResults.performance = true;
        } else {
          console.log('❌ Performance metrics exceed thresholds');
        }
      }
      
      // Test resource loading
      const resources = performance.getEntriesByType('resource');
      const slowResources = resources.filter(resource => resource.duration > 1000);
      
      if (slowResources.length === 0) {
        console.log('✅ All resources load efficiently');
      } else {
        console.log(`❌ ${slowResources.length} resources are loading slowly`);
        slowResources.forEach(resource => {
          console.log(`Slow resource: ${resource.name} (${resource.duration}ms)`);
        });
      }
      
    } catch (error) {
      console.error('❌ Performance test failed:', error);
    }
    
    return this.testResults.performance;
  }

  // Test basic accessibility
  testAccessibility() {
    console.log('[PWA Test] Testing Basic Accessibility...');
    
    try {
      const issues = [];
      
      // Test for alt attributes on images
      const images = document.querySelectorAll('img');
      images.forEach((img, index) => {
        if (!img.alt) {
          issues.push(`Image ${index + 1} missing alt attribute`);
        }
      });
      
      // Test for proper heading hierarchy
      const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
      if (headings.length === 0) {
        issues.push('No headings found');
      }
      
      // Test for form labels
      const inputs = document.querySelectorAll('input, textarea, select');
      inputs.forEach((input, index) => {
        const label = document.querySelector(`label[for="${input.id}"]`);
        if (!label && !input.getAttribute('aria-label')) {
          issues.push(`Form input ${index + 1} missing label or aria-label`);
        }
      });
      
      // Test for color contrast (simplified)
      const body = document.body;
      const computedStyle = window.getComputedStyle(body);
      const backgroundColor = computedStyle.backgroundColor;
      const color = computedStyle.color;
      
      if (backgroundColor && color) {
        console.log('✅ Basic color styling detected');
      }
      
      if (issues.length === 0) {
        console.log('✅ Basic accessibility checks passed');
        this.testResults.accessibility = true;
      } else {
        console.log('❌ Accessibility issues found:');
        issues.forEach(issue => console.log(`  - ${issue}`));
      }
      
    } catch (error) {
      console.error('❌ Accessibility test failed:', error);
    }
    
    return this.testResults.accessibility;
  }

  // Test security features
  testSecurity() {
    console.log('[PWA Test] Testing Security Features...');
    
    try {
      // Test HTTPS
      if (location.protocol === 'https:' || location.hostname === 'localhost') {
        console.log('✅ Served over HTTPS (or localhost)');
        this.testResults.security = true;
      } else {
        console.log('❌ Not served over HTTPS');
      }
      
      // Test Content Security Policy
      const cspMeta = document.querySelector('meta[http-equiv="Content-Security-Policy"]');
      if (cspMeta) {
        console.log('✅ Content Security Policy detected');
      } else {
        console.log('ℹ️ No Content Security Policy meta tag found');
      }
      
      // Test for secure headers (would need server-side testing)
      console.log('ℹ️ Server security headers should be tested separately');
      
    } catch (error) {
      console.error('❌ Security test failed:', error);
    }
    
    return this.testResults.security;
  }

  // Run all tests
  async runAllTests() {
    console.log('[PWA Test] Starting comprehensive PWA testing...');
    
    const startTime = performance.now();
    
    await this.testServiceWorker();
    await this.testManifest();
    await this.testOfflineCapability();
    await this.testInstallability();
    this.testResponsiveDesign();
    await this.testPerformance();
    this.testAccessibility();
    this.testSecurity();
    
    const endTime = performance.now();
    const duration = endTime - startTime;
    
    console.log(`[PWA Test] All tests completed in ${duration.toFixed(2)}ms`);
    
    return this.generateReport();
  }

  // Generate test report
  generateReport() {
    const passedTests = Object.values(this.testResults).filter(Boolean).length;
    const totalTests = Object.keys(this.testResults).length;
    const score = Math.round((passedTests / totalTests) * 100);
    
    const report = {
      score,
      passedTests,
      totalTests,
      results: this.testResults,
      deviceTests: this.deviceTests,
      recommendations: this.generateRecommendations()
    };
    
    console.log('[PWA Test] Final Report:', report);
    
    return report;
  }

  // Generate recommendations based on test results
  generateRecommendations() {
    const recommendations = [];
    
    if (!this.testResults.serviceWorker) {
      recommendations.push('Implement and register a service worker for offline functionality');
    }
    
    if (!this.testResults.manifest) {
      recommendations.push('Create or fix the web app manifest file');
    }
    
    if (!this.testResults.offline) {
      recommendations.push('Implement caching strategy for offline access');
    }
    
    if (!this.testResults.installable) {
      recommendations.push('Ensure app meets installability criteria');
    }
    
    if (!this.testResults.responsive) {
      recommendations.push('Improve responsive design for all device sizes');
    }
    
    if (!this.testResults.performance) {
      recommendations.push('Optimize performance metrics and resource loading');
    }
    
    if (!this.testResults.accessibility) {
      recommendations.push('Address accessibility issues for better user experience');
    }
    
    if (!this.testResults.security) {
      recommendations.push('Ensure HTTPS and implement security best practices');
    }
    
    return recommendations;
  }
}

// Utility function to run PWA tests
export async function runPWATests() {
  const tester = new PWATester();
  return await tester.runAllTests();
}

// Export for use in development
if (process.env.NODE_ENV === 'development') {
  window.PWATester = PWATester;
  window.runPWATests = runPWATests;
}
