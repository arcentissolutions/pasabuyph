import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Plane, 
  MapPin, 
  Calendar, 
  Package, 
  Users,
  CheckCircle,
  Globe,
  Luggage
} from 'lucide-react';

const PostTripPage = () => {
  const [formData, setFormData] = useState({
    destination: '',
    country: '',
    departureDate: '',
    returnDate: '',
    availableSpace: '',
    spaceUnit: 'kg', // 'kg' or 'items'
    tripType: 'leisure', // 'leisure', 'business', 'other'
    visibility: 'public', // 'public' or 'friends'
    acceptingRequests: true,
    categories: [],
    notes: '',
    contactPreference: 'app', // 'app', 'whatsapp', 'telegram'
    experienceLevel: 'beginner' // 'beginner', 'experienced', 'expert'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const countries = [
    'Japan',
    'South Korea',
    'Singapore',
    'Hong Kong',
    'Thailand',
    'Malaysia',
    'United States',
    'United Kingdom',
    'Australia',
    'Canada',
    'China',
    'Taiwan',
    'Vietnam',
    'Indonesia',
    'India',
    'Other'
  ];

  const categories = [
    'Electronics',
    'Fashion & Clothing',
    'Beauty & Skincare',
    'Food & Beverages',
    'Books & Media',
    'Toys & Games',
    'Health & Medicine',
    'Souvenirs & Gifts',
    'Sports & Outdoors',
    'Luxury Items'
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCategoryToggle = (category) => {
    setFormData(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log('Trip posted:', formData);
    setSubmitted(true);
    setIsSubmitting(false);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="text-center">
          <CardHeader>
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <CardTitle className="text-2xl">Trip Posted Successfully!</CardTitle>
            <CardDescription>
              Your trip is now visible to Pasabuy-ers who need items from {formData.destination}.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-muted p-4 rounded-lg text-left">
              <h3 className="font-semibold mb-2">What happens next?</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Pasabuy-ers will see your trip and can send requests</li>
                <li>• You'll receive notifications when requests are made</li>
                <li>• Review requests and negotiate terms with Pasabuy-ers</li>
                <li>• Accept requests that fit your luggage space and preferences</li>
                <li>• Purchase items during your trip and deliver upon return</li>
              </ul>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button 
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    destination: '',
                    country: '',
                    departureDate: '',
                    returnDate: '',
                    availableSpace: '',
                    spaceUnit: 'kg',
                    tripType: 'leisure',
                    visibility: 'public',
                    acceptingRequests: true,
                    categories: [],
                    notes: '',
                    contactPreference: 'app',
                    experienceLevel: 'beginner'
                  });
                }}
                variant="outline"
                className="flex-1"
              >
                Post Another Trip
              </Button>
              <Button asChild className="flex-1">
                <a href="/browse-trips">View All Trips</a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Post Your Trip</h1>
        <p className="text-muted-foreground">
          Share your travel plans and help others get items from your destination
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Destination & Dates */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Plane className="w-5 h-5" />
              <span>Trip Details</span>
            </CardTitle>
            <CardDescription>
              Tell us where you're going and when
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="destination">Destination City *</Label>
                <Input
                  id="destination"
                  placeholder="e.g., Tokyo, Seoul, Singapore"
                  value={formData.destination}
                  onChange={(e) => handleInputChange('destination', e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="country">Country *</Label>
                <Select value={formData.country} onValueChange={(value) => handleInputChange('country', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="departureDate">Departure Date *</Label>
                <Input
                  id="departureDate"
                  type="date"
                  value={formData.departureDate}
                  onChange={(e) => handleInputChange('departureDate', e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="returnDate">Return Date *</Label>
                <Input
                  id="returnDate"
                  type="date"
                  value={formData.returnDate}
                  onChange={(e) => handleInputChange('returnDate', e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Trip Type</Label>
              <RadioGroup
                value={formData.tripType}
                onValueChange={(value) => handleInputChange('tripType', value)}
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="leisure" id="leisure" />
                  <Label htmlFor="leisure" className="cursor-pointer">
                    <p className="font-medium">Leisure</p>
                    <p className="text-xs text-muted-foreground">Vacation/Tourism</p>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="business" id="business" />
                  <Label htmlFor="business" className="cursor-pointer">
                    <p className="font-medium">Business</p>
                    <p className="text-xs text-muted-foreground">Work/Conference</p>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="other" id="other" />
                  <Label htmlFor="other" className="cursor-pointer">
                    <p className="font-medium">Other</p>
                    <p className="text-xs text-muted-foreground">Family/Personal</p>
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </CardContent>
        </Card>

        {/* Luggage Space */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Luggage className="w-5 h-5" />
              <span>Available Space</span>
            </CardTitle>
            <CardDescription>
              How much space can you allocate for Pasabuy items?
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="availableSpace">Available Space *</Label>
                <Input
                  id="availableSpace"
                  type="number"
                  min="1"
                  placeholder="5"
                  value={formData.availableSpace}
                  onChange={(e) => handleInputChange('availableSpace', e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="spaceUnit">Unit</Label>
                <Select value={formData.spaceUnit} onValueChange={(value) => handleInputChange('spaceUnit', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kg">Kilograms (kg)</SelectItem>
                    <SelectItem value="items">Number of Items</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">💡 Space Guidelines</h4>
              <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                <li>• Consider airline baggage limits and personal items</li>
                <li>• Leave buffer space for your own purchases</li>
                <li>• Small electronics: ~0.5-1kg each</li>
                <li>• Clothing items: ~0.2-0.5kg each</li>
                <li>• Beauty products: ~0.1-0.3kg each</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Categories & Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Package className="w-5 h-5" />
              <span>Item Categories</span>
            </CardTitle>
            <CardDescription>
              What types of items are you willing to bring? (Select all that apply)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {categories.map((category) => (
                <div key={category} className="flex items-center space-x-2">
                  <Checkbox
                    id={category}
                    checked={formData.categories.includes(category)}
                    onCheckedChange={() => handleCategoryToggle(category)}
                  />
                  <Label htmlFor={category} className="text-sm cursor-pointer">
                    {category}
                  </Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Experience & Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span>Experience & Settings</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Experience Level</Label>
              <RadioGroup
                value={formData.experienceLevel}
                onValueChange={(value) => handleInputChange('experienceLevel', value)}
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="beginner" id="beginner" />
                  <Label htmlFor="beginner" className="cursor-pointer">
                    <p className="font-medium">Beginner</p>
                    <p className="text-xs text-muted-foreground">First time Shop-er</p>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="experienced" id="experienced" />
                  <Label htmlFor="experienced" className="cursor-pointer">
                    <p className="font-medium">Experienced</p>
                    <p className="text-xs text-muted-foreground">Done this before</p>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="expert" id="expert" />
                  <Label htmlFor="expert" className="cursor-pointer">
                    <p className="font-medium">Expert</p>
                    <p className="text-xs text-muted-foreground">Regular Shop-er</p>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label>Trip Visibility</Label>
              <RadioGroup
                value={formData.visibility}
                onValueChange={(value) => handleInputChange('visibility', value)}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="public" id="public" />
                  <Label htmlFor="public" className="cursor-pointer">
                    <p className="font-medium">Public</p>
                    <p className="text-xs text-muted-foreground">Visible to all users</p>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="friends" id="friends" />
                  <Label htmlFor="friends" className="cursor-pointer">
                    <p className="font-medium">Friends Only</p>
                    <p className="text-xs text-muted-foreground">Visible to connections</p>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="acceptingRequests"
                checked={formData.acceptingRequests}
                onCheckedChange={(checked) => handleInputChange('acceptingRequests', checked)}
              />
              <Label htmlFor="acceptingRequests" className="cursor-pointer">
                Currently accepting requests
              </Label>
            </div>
          </CardContent>
        </Card>

        {/* Additional Notes */}
        <Card>
          <CardHeader>
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="notes">Notes & Special Instructions</Label>
              <Textarea
                id="notes"
                placeholder="Share any additional information about your trip, preferences, or restrictions..."
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label>Preferred Contact Method</Label>
              <RadioGroup
                value={formData.contactPreference}
                onValueChange={(value) => handleInputChange('contactPreference', value)}
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="app" id="app" />
                  <Label htmlFor="app" className="cursor-pointer">
                    <p className="font-medium">In-App Chat</p>
                    <p className="text-xs text-muted-foreground">Recommended</p>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="whatsapp" id="whatsapp" />
                  <Label htmlFor="whatsapp" className="cursor-pointer">
                    <p className="font-medium">WhatsApp</p>
                    <p className="text-xs text-muted-foreground">External app</p>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="telegram" id="telegram" />
                  <Label htmlFor="telegram" className="cursor-pointer">
                    <p className="font-medium">Telegram</p>
                    <p className="text-xs text-muted-foreground">External app</p>
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex justify-center">
          <Button 
            type="submit" 
            size="lg" 
            disabled={isSubmitting || !formData.destination || !formData.country || !formData.departureDate || !formData.returnDate || !formData.availableSpace}
            className="w-full md:w-auto px-8"
          >
            {isSubmitting ? 'Posting Trip...' : 'Post Trip'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PostTripPage;
