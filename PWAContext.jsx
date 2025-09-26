import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  initializePWA, 
  isInstallPromptAvailable, 
  showInstallPrompt, 
  isAppInstalled,
  isOnline,
  requestNotificationPermission,
  showNotification
} from '../lib/pwa-utils';

const PWAContext = createContext();

export const usePWA = () => {
  const context = useContext(PWAContext);
  if (!context) {
    throw new Error('usePWA must be used within a PWAProvider');
  }
  return context;
};

export const PWAProvider = ({ children }) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [canInstall, setCanInstall] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isOnlineStatus, setIsOnlineStatus] = useState(true);
  const [hasNotificationPermission, setHasNotificationPermission] = useState(false);
  const [updateAvailable, setUpdateAvailable] = useState(false);

  useEffect(() => {
    const initPWA = async () => {
      try {
        console.log('[PWA Context] Initializing PWA...');
        await initializePWA();
        
        setIsInitialized(true);
        setCanInstall(isInstallPromptAvailable());
        setIsInstalled(isAppInstalled());
        setIsOnlineStatus(isOnline());
        setHasNotificationPermission(Notification.permission === 'granted');

        console.log('[PWA Context] PWA initialized successfully');
      } catch (error) {
        console.error('[PWA Context] Failed to initialize PWA:', error);
      }
    };

    initPWA();

    // Listen for PWA events
    const handleInstallAvailable = () => {
      console.log('[PWA Context] Install prompt available');
      setCanInstall(true);
    };

    const handleInstalled = () => {
      console.log('[PWA Context] App installed');
      setIsInstalled(true);
      setCanInstall(false);
    };

    const handleNetworkChange = (event) => {
      console.log('[PWA Context] Network status changed:', event.detail.isOnline);
      setIsOnlineStatus(event.detail.isOnline);
    };

    const handleUpdateAvailable = () => {
      console.log('[PWA Context] Service worker update available');
      setUpdateAvailable(true);
    };

    // Add event listeners
    window.addEventListener('pwa-install-available', handleInstallAvailable);
    window.addEventListener('pwa-installed', handleInstalled);
    window.addEventListener('network-status-change', handleNetworkChange);
    window.addEventListener('sw-update-available', handleUpdateAvailable);

    // Cleanup
    return () => {
      window.removeEventListener('pwa-install-available', handleInstallAvailable);
      window.removeEventListener('pwa-installed', handleInstalled);
      window.removeEventListener('network-status-change', handleNetworkChange);
      window.removeEventListener('sw-update-available', handleUpdateAvailable);
    };
  }, []);

  const handleInstall = async () => {
    try {
      console.log('[PWA Context] Attempting to install app...');
      const installed = await showInstallPrompt();
      
      if (installed) {
        setIsInstalled(true);
        setCanInstall(false);
        console.log('[PWA Context] App installed successfully');
      }
      
      return installed;
    } catch (error) {
      console.error('[PWA Context] Failed to install app:', error);
      return false;
    }
  };

  const handleRequestNotifications = async () => {
    try {
      console.log('[PWA Context] Requesting notification permission...');
      const granted = await requestNotificationPermission();
      setHasNotificationPermission(granted);
      return granted;
    } catch (error) {
      console.error('[PWA Context] Failed to request notification permission:', error);
      return false;
    }
  };

  const handleShowNotification = (title, options = {}) => {
    try {
      console.log('[PWA Context] Showing notification:', title);
      return showNotification(title, options);
    } catch (error) {
      console.error('[PWA Context] Failed to show notification:', error);
      return null;
    }
  };

  const handleReload = () => {
    console.log('[PWA Context] Reloading app for update...');
    window.location.reload();
  };

  const value = {
    // State
    isInitialized,
    canInstall,
    isInstalled,
    isOnline: isOnlineStatus,
    hasNotificationPermission,
    updateAvailable,
    
    // Actions
    install: handleInstall,
    requestNotifications: handleRequestNotifications,
    showNotification: handleShowNotification,
    reload: handleReload
  };

  return (
    <PWAContext.Provider value={value}>
      {children}
    </PWAContext.Provider>
  );
};
