import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Home, ArrowLeft, Search, Package } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Card className="max-w-md w-full text-center">
        <CardHeader>
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-3xl font-bold">404</CardTitle>
          <CardDescription className="text-lg">
            Oops! This page seems to have gone on a trip without us.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-muted-foreground">
            The page you're looking for might have been moved, deleted, or doesn't exist. 
            Don't worry, let's get you back on track!
          </p>
          
          <div className="space-y-3">
            <Button asChild className="w-full">
              <Link to="/" className="flex items-center justify-center space-x-2">
                <Home className="w-4 h-4" />
                <span>Go Home</span>
              </Link>
            </Button>
            
            <Button asChild variant="outline" className="w-full">
              <Link to="/browse-requests" className="flex items-center justify-center space-x-2">
                <Search className="w-4 h-4" />
                <span>Browse Requests</span>
              </Link>
            </Button>
            
            <Button 
              variant="ghost" 
              onClick={() => window.history.back()}
              className="w-full flex items-center justify-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Go Back</span>
            </Button>
          </div>

          <div className="bg-muted p-4 rounded-lg text-left">
            <h4 className="font-medium mb-2">Quick Links:</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• <Link to="/post-request" className="hover:text-foreground">Post a Request</Link></li>
              <li>• <Link to="/post-trip" className="hover:text-foreground">Post a Trip</Link></li>
              <li>• <Link to="/browse-trips" className="hover:text-foreground">Browse Trips</Link></li>
              <li>• <Link to="/profile" className="hover:text-foreground">Your Profile</Link></li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NotFoundPage;
