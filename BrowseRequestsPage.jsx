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
  DollarSign, 
  Package,
  Clock,
  Star,
  MessageCircle
} from 'lucide-react';

const BrowseRequestsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Mock data for demonstration
  const requests = [
    {
      id: 1,
      title: 'iPhone 15 Pro Max 256GB Natural Titanium',
      description: 'Looking for the latest iPhone 15 Pro Max in Natural Titanium color. Must be brand new and unlocked.',
      category: 'Electronics',
      type: 'international',
      location: 'Tokyo, Japan',
      deadline: '2024-01-15',
      estimatedPrice: '₱80,000',
      budget: '₱5,000',
      requester: 'John Doe',
      rating: 4.8,
      urgent: true,
      status: 'open',
      postedDate: '2024-01-05'
    },
    {
      id: 2,
      title: 'Weekly Groceries from SM Supermarket',
      description: 'Need weekly groceries including rice, vegetables, meat, and household items. Regular customer.',
      category: 'Food & Beverages',
      type: 'local',
      location: 'Makati, Philippines',
      deadline: '2024-01-10',
      estimatedPrice: '₱2,500',
      budget: '₱300',
      requester: 'Maria Santos',
      rating: 4.9,
      urgent: false,
      status: 'open',
      postedDate: '2024-01-08'
    },
    {
      id: 3,
      title: 'Korean Skincare Set - COSRX & The Ordinary',
      description: 'Looking for specific Korean skincare products from COSRX and The Ordinary. Have detailed list.',
      category: 'Beauty & Skincare',
      type: 'international',
      location: 'Seoul, South Korea',
      deadline: '2024-01-20',
      estimatedPrice: '₱5,000',
      budget: '₱800',
      requester: 'Anna Lee',
      rating: 4.7,
      urgent: false,
      status: 'matched',
      postedDate: '2024-01-06'
    },
    {
      id: 4,
      title: 'Nintendo Switch OLED + Games',
      description: 'Need Nintendo Switch OLED console with Zelda and Mario games. Prefer bundle deals.',
      category: 'Electronics',
      type: 'international',
      location: 'Singapore',
      deadline: '2024-01-25',
      estimatedPrice: '₱25,000',
      budget: '₱2,000',
      requester: 'Carlos Rodriguez',
      rating: 4.6,
      urgent: false,
      status: 'open',
      postedDate: '2024-01-07'
    }
  ];

  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = selectedFilter === 'all' || 
                         (selectedFilter === 'local' && request.type === 'local') ||
                         (selectedFilter === 'international' && request.type === 'international') ||
                         (selectedFilter === 'urgent' && request.urgent) ||
                         (selectedFilter === 'open' && request.status === 'open');
    
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300';
      case 'matched': return 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300';
      case 'completed': return 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Browse Requests</h1>
        <p className="text-muted-foreground">
          Find requests you can fulfill and start earning
        </p>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search requests by title, description, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {[
                { key: 'all', label: 'All' },
                { key: 'local', label: 'Local' },
                { key: 'international', label: 'International' },
                { key: 'urgent', label: 'Urgent' },
                { key: 'open', label: 'Open' }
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
          Showing {filteredRequests.length} of {requests.length} requests
        </p>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>Updated 2 minutes ago</span>
        </div>
      </div>

      {/* Requests Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredRequests.map((request) => (
          <Card key={request.id} className="group hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center space-x-2">
                    <Badge variant={request.type === 'local' ? 'secondary' : 'default'}>
                      {request.type === 'local' ? 'Local' : 'International'}
                    </Badge>
                    <Badge className={getStatusColor(request.status)}>
                      {request.status}
                    </Badge>
                    {request.urgent && (
                      <Badge variant="destructive">Urgent</Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {request.title}
                  </CardTitle>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-green-600">{request.budget}</p>
                  <p className="text-xs text-muted-foreground">Service Fee</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <CardDescription className="line-clamp-2">
                {request.description}
              </CardDescription>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{request.location}</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{request.deadline}</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <DollarSign className="w-4 h-4" />
                  <span>{request.estimatedPrice}</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Package className="w-4 h-4" />
                  <span>{request.category}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-orange-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                    {request.requester.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{request.requester}</p>
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-current" />
                      <span className="text-xs text-muted-foreground">{request.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <MessageCircle className="w-4 h-4 mr-1" />
                    Chat
                  </Button>
                  <Button size="sm" disabled={request.status !== 'open'}>
                    {request.status === 'open' ? 'Make Offer' : 'Matched'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredRequests.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <CardTitle className="mb-2">No requests found</CardTitle>
            <CardDescription>
              Try adjusting your search terms or filters to find more requests.
            </CardDescription>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default BrowseRequestsPage;
