import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Plus, 
  Plane, 
  Search, 
  ShoppingBag, 
  Globe, 
  Users, 
  Shield,
  ArrowRight,
  Star,
  MapPin,
  Clock
} from 'lucide-react';

const HomePage = () => {
  const features = [
    {
      icon: Globe,
      title: 'Local & International',
      description: 'Get items from your neighborhood or from around the world'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Connect with trusted community members who can help'
    },
    {
      icon: Shield,
      title: 'Safe & Secure',
      description: 'Verified users and secure transactions for peace of mind'
    }
  ];

  const recentRequests = [
    {
      id: 1,
      title: 'iPhone 15 Pro from Japan',
      location: 'Tokyo, Japan',
      deadline: '2024-01-15',
      budget: '₱80,000',
      status: 'open'
    },
    {
      id: 2,
      title: 'Groceries from SM Mall',
      location: 'Makati, Philippines',
      deadline: '2024-01-10',
      budget: '₱2,500',
      status: 'matched'
    },
    {
      id: 3,
      title: 'Korean Skincare Products',
      location: 'Seoul, South Korea',
      deadline: '2024-01-20',
      budget: '₱5,000',
      status: 'open'
    }
  ];

  const upcomingTrips = [
    {
      id: 1,
      destination: 'Singapore',
      dates: 'Jan 12-15, 2024',
      traveler: 'Maria Santos',
      rating: 4.9,
      space: '5kg available'
    },
    {
      id: 2,
      destination: 'Hong Kong',
      dates: 'Jan 18-22, 2024',
      traveler: 'John Cruz',
      rating: 4.8,
      space: '3kg available'
    }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-orange-600 bg-clip-text text-transparent">
            Anything. Anywhere. By Anyone.
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Connect with people who can get what you need, whether it's from the store next door or a country across the world.
          </p>
        </div>

        {/* Primary Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
          <Button asChild size="lg" className="w-full sm:w-auto group">
            <Link to="/post-request" className="flex items-center space-x-2">
              <Plus size={20} />
              <span>Post Request</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto group">
            <Link to="/post-trip" className="flex items-center space-x-2">
              <Plane size={20} />
              <span>Post Trip</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold">Why Choose PasaBuy PH?</h2>
          <p className="text-muted-foreground">
            The most trusted peer-to-peer marketplace in the Philippines
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="text-center group hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-orange-500 rounded-lg flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Browse Actions */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold">Explore Opportunities</h2>
          <p className="text-muted-foreground">
            Find requests to fulfill or trips that can help you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="group hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                  <Search className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <CardTitle>Browse Requests</CardTitle>
                  <CardDescription>Find items people need and earn money</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {recentRequests.slice(0, 2).map((request) => (
                  <div key={request.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="space-y-1">
                      <p className="text-sm font-medium">{request.title}</p>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <MapPin size={12} />
                        <span>{request.location}</span>
                        <Clock size={12} />
                        <span>{request.deadline}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-green-600">{request.budget}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        request.status === 'open' 
                          ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                          : 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300'
                      }`}>
                        {request.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <Button asChild variant="outline" className="w-full group">
                <Link to="/browse-requests" className="flex items-center justify-center space-x-2">
                  <span>View All Requests</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <CardTitle>Browse Trips</CardTitle>
                  <CardDescription>Find travelers who can bring your items</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {upcomingTrips.map((trip) => (
                  <div key={trip.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="space-y-1">
                      <p className="text-sm font-medium">{trip.destination}</p>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <Clock size={12} />
                        <span>{trip.dates}</span>
                        <Star size={12} className="text-yellow-500" />
                        <span>{trip.rating}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{trip.traveler}</p>
                      <p className="text-xs text-muted-foreground">{trip.space}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button asChild variant="outline" className="w-full group">
                <Link to="/browse-trips" className="flex items-center justify-center space-x-2">
                  <span>View All Trips</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-blue-50 to-orange-50 dark:from-blue-950 dark:to-orange-950 rounded-2xl p-8">
        <div className="text-center space-y-6">
          <h2 className="text-3xl font-bold">Join Our Growing Community</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <p className="text-3xl font-bold text-blue-600">1,000+</p>
              <p className="text-sm text-muted-foreground">Active Users</p>
            </div>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-orange-600">500+</p>
              <p className="text-sm text-muted-foreground">Completed Requests</p>
            </div>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-green-600">50+</p>
              <p className="text-sm text-muted-foreground">Countries Covered</p>
            </div>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-purple-600">4.9</p>
              <p className="text-sm text-muted-foreground">Average Rating</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
