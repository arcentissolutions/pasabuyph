import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User, 
  Star, 
  Package, 
  Plane, 
  MapPin, 
  Calendar, 
  Edit,
  Shield,
  Award,
  TrendingUp,
  MessageCircle
} from 'lucide-react';

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'Maria Santos',
    email: 'maria.santos@email.com',
    phone: '+63 917 123 4567',
    location: 'Makati, Metro Manila',
    bio: 'Experienced Shop-er who loves helping the community. Regular traveler to Japan and South Korea.',
    joinDate: '2023-06-15',
    verified: true
  });

  const stats = {
    rating: 4.9,
    totalReviews: 47,
    completedRequests: 23,
    completedTrips: 15,
    totalEarnings: '₱45,230'
  };

  const recentActivity = [
    {
      id: 1,
      type: 'request',
      title: 'iPhone 15 Pro from Japan',
      status: 'completed',
      date: '2024-01-08',
      earnings: '₱5,000'
    },
    {
      id: 2,
      type: 'trip',
      title: 'Seoul, South Korea',
      status: 'active',
      date: '2024-01-18',
      requests: 3
    },
    {
      id: 3,
      type: 'request',
      title: 'Korean Skincare Products',
      status: 'in-progress',
      date: '2024-01-06',
      earnings: '₱800'
    }
  ];

  const reviews = [
    {
      id: 1,
      reviewer: 'John Doe',
      rating: 5,
      comment: 'Excellent service! Got exactly what I needed from Tokyo. Highly recommended!',
      date: '2024-01-08',
      item: 'iPhone 15 Pro'
    },
    {
      id: 2,
      reviewer: 'Anna Lee',
      rating: 5,
      comment: 'Very reliable and communicative. Will definitely use her services again.',
      date: '2024-01-05',
      item: 'Korean Skincare Set'
    },
    {
      id: 3,
      reviewer: 'Carlos Rodriguez',
      rating: 4,
      comment: 'Good service, item arrived as described. Minor delay but worth the wait.',
      date: '2024-01-02',
      item: 'Nintendo Switch Games'
    }
  ];

  const handleSave = () => {
    setIsEditing(false);
    // Save profile data logic here
    console.log('Profile saved:', profileData);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Profile</h1>
        <p className="text-muted-foreground">
          Manage your account and view your activity
        </p>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Profile Header */}
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-orange-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {profileData.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <CardTitle className="text-2xl">{profileData.name}</CardTitle>
                    <div className="flex items-center space-x-2 mt-1">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{profileData.location}</span>
                      {profileData.verified && (
                        <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                          <Shield className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                <Button variant="outline" onClick={() => setIsEditing(true)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{profileData.bio}</p>
              <div className="flex items-center space-x-4 mt-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>Joined {new Date(profileData.joinDate).toLocaleDateString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="flex items-center justify-center space-x-1 mb-2">
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <span className="text-2xl font-bold">{stats.rating}</span>
                </div>
                <p className="text-sm text-muted-foreground">{stats.totalReviews} reviews</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="flex items-center justify-center mb-2">
                  <Package className="w-5 h-5 text-blue-500 mr-1" />
                  <span className="text-2xl font-bold">{stats.completedRequests}</span>
                </div>
                <p className="text-sm text-muted-foreground">Requests</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="flex items-center justify-center mb-2">
                  <Plane className="w-5 h-5 text-orange-500 mr-1" />
                  <span className="text-2xl font-bold">{stats.completedTrips}</span>
                </div>
                <p className="text-sm text-muted-foreground">Trips</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="flex items-center justify-center mb-2">
                  <TrendingUp className="w-5 h-5 text-green-500 mr-1" />
                  <span className="text-2xl font-bold">{stats.totalEarnings}</span>
                </div>
                <p className="text-sm text-muted-foreground">Earned</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="flex items-center justify-center mb-2">
                  <Award className="w-5 h-5 text-purple-500 mr-1" />
                  <span className="text-2xl font-bold">Expert</span>
                </div>
                <p className="text-sm text-muted-foreground">Level</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest requests and trips</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        activity.type === 'request' 
                          ? 'bg-blue-100 dark:bg-blue-900' 
                          : 'bg-orange-100 dark:bg-orange-900'
                      }`}>
                        {activity.type === 'request' ? (
                          <Package className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        ) : (
                          <Plane className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{activity.title}</p>
                        <p className="text-sm text-muted-foreground">{activity.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={
                        activity.status === 'completed' 
                          ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                          : activity.status === 'active'
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                          : 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300'
                      }>
                        {activity.status}
                      </Badge>
                      {activity.earnings && (
                        <p className="text-sm font-medium text-green-600 mt-1">{activity.earnings}</p>
                      )}
                      {activity.requests && (
                        <p className="text-sm text-muted-foreground mt-1">{activity.requests} requests</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Reviews & Feedback</CardTitle>
              <CardDescription>What others say about your service</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="border-b pb-4 last:border-b-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-orange-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                          {review.reviewer.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-medium">{review.reviewer}</p>
                          <p className="text-sm text-muted-foreground">{review.item}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-4 h-4 ${
                                i < review.rating 
                                  ? 'text-yellow-500 fill-current' 
                                  : 'text-gray-300'
                              }`} 
                            />
                          ))}
                        </div>
                        <p className="text-sm text-muted-foreground">{review.date}</p>
                      </div>
                    </div>
                    <p className="text-sm">{review.comment}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile Settings</CardTitle>
              <CardDescription>Update your personal information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {isEditing ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={profileData.name}
                        onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={profileData.location}
                        onChange={(e) => setProfileData(prev => ({ ...prev, location: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      value={profileData.bio}
                      onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                      rows={3}
                    />
                  </div>
                  <div className="flex space-x-2">
                    <Button onClick={handleSave}>Save Changes</Button>
                    <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Full Name</Label>
                      <p className="text-sm mt-1">{profileData.name}</p>
                    </div>
                    <div>
                      <Label>Email</Label>
                      <p className="text-sm mt-1">{profileData.email}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Phone</Label>
                      <p className="text-sm mt-1">{profileData.phone}</p>
                    </div>
                    <div>
                      <Label>Location</Label>
                      <p className="text-sm mt-1">{profileData.location}</p>
                    </div>
                  </div>
                  <div>
                    <Label>Bio</Label>
                    <p className="text-sm mt-1">{profileData.bio}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProfilePage;
