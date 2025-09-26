import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, Globe, Shield, HelpCircle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-orange-500 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent">
                  PasaBuy PH
                </h3>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              A peer-to-peer marketplace connecting people who need items with those who can get them, locally or internationally.
            </p>
            <p className="text-xs text-muted-foreground italic">
              "Anything. Anywhere. By Anyone."
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Quick Actions</h4>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/post-request" 
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Post a Request
                </Link>
              </li>
              <li>
                <Link 
                  to="/post-trip" 
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Post a Trip
                </Link>
              </li>
              <li>
                <Link 
                  to="/browse-requests" 
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Browse Requests
                </Link>
              </li>
              <li>
                <Link 
                  to="/browse-trips" 
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Browse Trips
                </Link>
              </li>
            </ul>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">Features</h4>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Globe size={14} />
                <span>Local & International</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Shield size={14} />
                <span>Verified Users</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Heart size={14} />
                <span>Community Driven</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-muted-foreground">
                <HelpCircle size={14} />
                <span>24/7 Support</span>
              </li>
            </ul>
          </div>

          {/* App Info */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground">App Info</h4>
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground">
                Progressive Web App
              </p>
              <p className="text-xs text-muted-foreground">
                Works offline
              </p>
              <p className="text-xs text-muted-foreground">
                Install on any device
              </p>
              <p className="text-xs text-muted-foreground">
                Version 1.0.0 MVP
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
            <p className="text-xs text-muted-foreground">
              © {currentYear} PasaBuy PH. Built with modern web technologies.
            </p>
            <div className="flex items-center space-x-4">
              <span className="text-xs text-muted-foreground">Privacy</span>
              <span className="text-xs text-muted-foreground">Terms</span>
              <span className="text-xs text-muted-foreground">Help</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
