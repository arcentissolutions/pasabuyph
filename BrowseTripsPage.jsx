import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  Plane, 
  Package,
  Clock,
  Star,
  MessageCircle,
  Luggage
} from 'lucide-react';

const BrowseTripsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Mock data for demonstration
  const trips = [
    {
      id: 1,
      destination: 'Tokyo, Japan',
      traveler: 'Maria Santos',
      rating: 4.9,
      completedTrips: 15,
      departureDate: '2024-01-12',
      returnDate: '2024-01-15',
      availableSpace: '5kg',
      tripType: 'leisure',
      categories: ['Electronics', 'Fashion & Clothing', 'Beauty & Skincare'],
      notes: 'Going to Shibuya and Harajuku areas. Can visit specific stores upon request.',
      experienceLevel: 'expert',
      acceptingRequests: true,
      postedDate: '2024-01-05'
    },
    {
      id: 2,
      destination: 'Seoul, South Korea',
      traveler: 'John Cruz',
      rating: 4.8,
      completedTrips: 8,
      departureDate: '2024-01-18',
      returnDate: '2024-01-22',
      availableSpace: '3kg',
      tripType: 'business',
      categories: ['Beauty & Skincare', 'Fashion & Clothing', 'Food & Beverages'],
      notes: 'Business trip to Gangnam. Limited time but can visit Myeongdong for shopping.',
      experienceLevel: 'experienced',
      acceptingRequests: true,
      postedDate: '2024-01-07'
    },
    {
      id: 3,
      destination: 'Singapore',
      traveler: 'Anna Lee',
      rating: 4.7,
      completedTrips: 12,
      departureDate: '2024-01-20',
      returnDate: '2024-01-23',
      availableSpace: '4kg',
      tripType: 'leisure',
      categories: ['Electronics', 'Toys & Games', 'Health & Medicine'],
      notes: 'Family vacation. Will visit Orchard Road and Marina Bay area.',
      experienceLevel: 'experienced',
      acceptingRequests: true,
      postedDate: '2024-01-08'
    },
    {
      id: 4,
      destination: 'Hong Kong',
      traveler: 'Carlos Rodriguez',
      rating: 4.6,
      completedTrips: 5,
      departureDate: '2024-01-25',
      returnDate: '2024-01-28',
      availableSpace: '2kg',
      tripType: 'leisure',
      categories: ['Electronics', 'Luxury Items'],
      notes: 'Short weekend trip. Mainly staying in Central and Tsim Sha Tsui.',
      experienceLevel: 'beginner',
      acceptingRequests: false,
      postedDate: '2024-01-09'
    }
  ];

  const filteredTrips = trips.filter(trip => {
    const matchesSearch = trip.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trip.traveler.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trip.categories.some(cat => cat.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilter = selectedFilter === 'all' || 
                         (selectedFilter === 'accepting' && trip.acceptingRequests) ||
                         (selectedFilter === 'this-month' && new Date(trip.departureDate).getMonth() === new Date().getMonth()) ||
                         (selectedFilter === 'experienced' && trip.experienceLevel !== 'beginner');
    
    return matchesSearch && matchesFilter;
  });

  const getExperienceColor = (level) => {
    switch (level) {
      case 'expert': return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300';
      case 'experienced': return 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300';
      case 'beginner': return 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Browse Trips</h1>
        <p className="text-muted-foreground">
          Find travelers who can bring items from your desired destination
        </p>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search by destination, traveler, or categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {[
                { key: 'all', label: 'All' },
                { key: 'accepting', label: 'Accepting Requests' },
                { key: 'this-month', label: 'This Month' },
                { key: 'experienced', label: 'Experienced' }
              ].map((filter) => (
                <Button
                  key={filter.key}
                  variant={selectedFilter === filter.key ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedFilter(filter.key)}
                  className="flex items-center space-x-1"
                >
                  <Filter className="w-3 h-3" />
                  <span>{filter.label}</span>
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {filteredTrips.length} of {trips.length} trips
        </p>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>Updated 5 minutes ago</span>
        </div>
      </div>

      {/* Trips Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredTrips.map((trip) => (
          <Card key={trip.id} className="group hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center space-x-2">
                    <Badge variant="default">
                      <Plane className="w-3 h-3 mr-1" />
                      {trip.tripType}
                    </Badge>
                    <Badge className={getExperienceColor(trip.experienceLevel)}>
                      {trip.experienceLevel}
                    </Badge>
                    {!trip.acceptingRequests && (
                      <Badge variant="secondary">Not Accepting</Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {trip.destination}
                  </CardTitle>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-1">
                    <Luggage className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{trip.availableSpace}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Available</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{trip.departureDate}</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{trip.returnDate}</span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium">Willing to bring:</p>
                <div className="flex flex-wrap gap-1">
                  {trip.categories.map((category) => (
                    <Badge key={category} variant="outline" className="text-xs">
                      {category}
                    </Badge>
                  ))}
                </div>
              </div>

              {trip.notes && (
                <CardDescription className="line-clamp-2">
                  {trip.notes}
                </CardDescription>
              )}

              <div className="flex items-center justify-between pt-2 border-t">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-orange-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                    {trip.traveler.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{trip.traveler}</p>
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3 text-yellow-500 fill-current" />
                        <span>{trip.rating}</span>
                      </div>
                      <span>•</span>
                      <span>{trip.completedTrips} trips</span>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <MessageCircle className="w-4 h-4 mr-1" />
                    Chat
                  </Button>
                  <Button size="sm" disabled={!trip.acceptingRequests}>
                    {trip.acceptingRequests ? 'Send Request' : 'Not Available'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTrips.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <Plane className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <CardTitle className="mb-2">No trips found</CardTitle>
            <CardDescription>
              Try adjusting your search terms or filters to find more trips.
            </CardDescription>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default BrowseTripsPage;
