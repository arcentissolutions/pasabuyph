import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PWAProvider } from './contexts/PWAContext';
import PWAStatus from './components/PWAStatus';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PostRequestPage from './pages/PostRequestPage';
import PostTripPage from './pages/PostTripPage';
import BrowseRequestsPage from './pages/BrowseRequestsPage';
import BrowseTripsPage from './pages/BrowseTripsPage';
import ProfilePage from './pages/ProfilePage';
import NotFoundPage from './pages/NotFoundPage';
import { usePerformance } from './hooks/usePerformance';
import PWATestPanel from './components/PWATestPanel';
import './App.css';

function App() {
  // Initialize performance monitoring
  const { metrics, isLoading } = usePerformance();

  // Log performance metrics in development
  React.useEffect(() => {
    if (process.env.NODE_ENV === 'development' && !isLoading) {
      console.log('[App] Performance Metrics:', metrics);
    }
  }, [metrics, isLoading]);

  return (
    <PWAProvider>
      <Router>
        <div className="min-h-screen bg-background text-foreground flex flex-col">
          {/* PWA Status Indicators */}
          <PWAStatus />
          
          {/* Header Navigation */}
          <Header />
          
          {/* Main Content */}
          <main className="flex-1 container mx-auto px-4 py-6">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/post-request" element={<PostRequestPage />} />
              <Route path="/post-trip" element={<PostTripPage />} />
              <Route path="/browse-requests" element={<BrowseRequestsPage />} />
              <Route path="/browse-trips" element={<BrowseTripsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          
          {/* Footer */}
          <Footer />
          
          {/* Development Testing Panel */}
          <PWATestPanel />
        </div>
      </Router>
    </PWAProvider>
  );
}

export default App;
