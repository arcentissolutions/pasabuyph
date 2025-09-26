import React from 'react';
import { usePWA } from '../contexts/PWAContext';
import { Button } from '@/components/ui/button';
import { Download, Wifi, WifiOff, RefreshCw, Bell } from 'lucide-react';

const PWAStatus = () => {
  const { 
    canInstall, 
    isInstalled, 
    isOnline, 
    hasNotificationPermission,
    updateAvailable,
    install, 
    requestNotifications,
    reload 
  } = usePWA();

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {/* Offline Status */}
      {!isOnline && (
        <div className="bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 animate-pulse">
          <WifiOff size={16} />
          <span className="text-sm font-medium">You're offline</span>
        </div>
      )}

      {/* Online Status (brief display) */}
      {isOnline && (
        <div className="bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 opacity-0 animate-fade-in-out">
          <Wifi size={16} />
          <span className="text-sm font-medium">Back online</span>
        </div>
      )}

      {/* Update Available */}
      {updateAvailable && (
        <div className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <RefreshCw size={16} />
            <span className="text-sm font-medium">Update available</span>
          </div>
          <Button 
            size="sm" 
            variant="secondary"
            onClick={reload}
            className="w-full"
          >
            Reload App
          </Button>
        </div>
      )}

      {/* Install Prompt */}
      {canInstall && !isInstalled && (
        <div className="bg-primary text-primary-foreground px-4 py-2 rounded-lg shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <Download size={16} />
            <span className="text-sm font-medium">Install PasaBuy PH</span>
          </div>
          <p className="text-xs mb-3 opacity-90">
            Install the app for a better experience
          </p>
          <Button 
            size="sm" 
            variant="secondary"
            onClick={install}
            className="w-full"
          >
            Install App
          </Button>
        </div>
      )}

      {/* Notification Permission */}
      {isInstalled && !hasNotificationPermission && (
        <div className="bg-orange-500 text-white px-4 py-2 rounded-lg shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <Bell size={16} />
            <span className="text-sm font-medium">Enable Notifications</span>
          </div>
          <p className="text-xs mb-3 opacity-90">
            Get notified about new offers and updates
          </p>
          <Button 
            size="sm" 
            variant="secondary"
            onClick={requestNotifications}
            className="w-full"
          >
            Enable
          </Button>
        </div>
      )}
    </div>
  );
};

export default PWAStatus;
