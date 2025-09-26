// PWA Utilities for PasaBuy PH
// Handles service worker registration, installation prompts, and PWA features

let deferredPrompt = null;
let isInstalled = false;

// Check if the app is running as a PWA
export function isPWA() {
  return window.matchMedia('(display-mode: standalone)').matches ||
         window.navigator.standalone === true ||
         document.referrer.includes('android-app://');
}

// Register service worker
export async function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    try {
      console.log('[PWA] Registering service worker...');
      const registration = await navigator.serviceWorker.register('/sw.js', {
        scope: '/'
      });

      console.log('[PWA] Service worker registered successfully:', registration.scope);

      // Handle service worker updates
      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        console.log('[PWA] New service worker found, installing...');

        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            console.log('[PWA] New service worker installed, update available');
            // Notify user about update
            dispatchEvent(new CustomEvent('sw-update-available'));
          }
        });
      });

      return registration;
    } catch (error) {
      console.error('[PWA] Service worker registration failed:', error);
      throw error;
    }
  } else {
    console.warn('[PWA] Service workers are not supported in this browser');
    return null;
  }
}

// Handle install prompt
export function setupInstallPrompt() {
  // Listen for the beforeinstallprompt event
  window.addEventListener('beforeinstallprompt', (event) => {
    console.log('[PWA] Install prompt available');
    event.preventDefault();
    deferredPrompt = event;
    
    // Dispatch custom event to notify components
    dispatchEvent(new CustomEvent('pwa-install-available'));
  });

  // Listen for app installed event
  window.addEventListener('appinstalled', () => {
    console.log('[PWA] App installed successfully');
    isInstalled = true;
    deferredPrompt = null;
    
    // Dispatch custom event to notify components
    dispatchEvent(new CustomEvent('pwa-installed'));
  });
}

// Show install prompt
export async function showInstallPrompt() {
  if (!deferredPrompt) {
    console.warn('[PWA] Install prompt not available');
    return false;
  }

  try {
    console.log('[PWA] Showing install prompt');
    deferredPrompt.prompt();
    
    const { outcome } = await deferredPrompt.userChoice;
    console.log('[PWA] Install prompt outcome:', outcome);
    
    deferredPrompt = null;
    return outcome === 'accepted';
  } catch (error) {
    console.error('[PWA] Error showing install prompt:', error);
    return false;
  }
}

// Check if install prompt is available
export function isInstallPromptAvailable() {
  return deferredPrompt !== null;
}

// Check if app is installed
export function isAppInstalled() {
  return isInstalled || isPWA();
}

// Request notification permission
export async function requestNotificationPermission() {
  if (!('Notification' in window)) {
    console.warn('[PWA] Notifications not supported');
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission === 'denied') {
    console.warn('[PWA] Notification permission denied');
    return false;
  }

  try {
    const permission = await Notification.requestPermission();
    console.log('[PWA] Notification permission:', permission);
    return permission === 'granted';
  } catch (error) {
    console.error('[PWA] Error requesting notification permission:', error);
    return false;
  }
}

// Show local notification
export function showNotification(title, options = {}) {
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    console.warn('[PWA] Cannot show notification - permission not granted');
    return null;
  }

  const defaultOptions = {
    icon: '/icons/icon-192x192.png',
    badge: '/icons/icon-72x72.png',
    vibrate: [200, 100, 200],
    ...options
  };

  try {
    return new Notification(title, defaultOptions);
  } catch (error) {
    console.error('[PWA] Error showing notification:', error);
    return null;
  }
}

// Subscribe to push notifications (future enhancement)
export async function subscribeToPushNotifications() {
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
    console.warn('[PWA] Push notifications not supported');
    return null;
  }

  try {
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: null // Will be set when backend is implemented
    });

    console.log('[PWA] Push notification subscription:', subscription);
    return subscription;
  } catch (error) {
    console.error('[PWA] Error subscribing to push notifications:', error);
    return null;
  }
}

// Handle offline/online status
export function setupNetworkStatusHandling() {
  const updateOnlineStatus = () => {
    const isOnline = navigator.onLine;
    console.log('[PWA] Network status:', isOnline ? 'online' : 'offline');
    
    dispatchEvent(new CustomEvent('network-status-change', {
      detail: { isOnline }
    }));
  };

  window.addEventListener('online', updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);

  // Initial status
  updateOnlineStatus();
}

// Get network status
export function isOnline() {
  return navigator.onLine;
}

// Initialize PWA features
export async function initializePWA() {
  console.log('[PWA] Initializing PWA features...');
  
  try {
    // Register service worker
    await registerServiceWorker();
    
    // Setup install prompt handling
    setupInstallPrompt();
    
    // Setup network status handling
    setupNetworkStatusHandling();
    
    console.log('[PWA] PWA features initialized successfully');
    return true;
  } catch (error) {
    console.error('[PWA] Failed to initialize PWA features:', error);
    return false;
  }
}

// Utility to dispatch events on window
function dispatchEvent(event) {
  window.dispatchEvent(event);
}
