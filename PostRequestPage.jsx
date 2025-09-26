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
  Upload, 
  MapPin, 
  Calendar, 
  DollarSign, 
  Package, 
  AlertCircle,
  CheckCircle,
  Globe,
  Store
} from 'lucide-react';

const PostRequestPage = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    requestType: 'local', // 'local' or 'international'
    location: '',
    country: '',
    store: '',
    estimatedPrice: '',
    quantity: '1',
    deadline: '',
    deliveryMethod: 'meetup', // 'meetup', 'courier', 'flexible'
    budget: '',
    specialInstructions: '',
    urgent: false,
    photo: null
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const categories = [
    'Electronics',
    'Fashion & Clothing',
    'Beauty & Skincare',
    'Food & Beverages',
    'Books & Media',
    'Toys & Games',
    'Health & Medicine',
    'Home & Garden',
    'Sports & Outdoors',
    'Other'
  ];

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
    'Other'
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePhotoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        photo: file
      }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log('Request submitted:', formData);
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
            <CardTitle className="text-2xl">Request Posted Successfully!</CardTitle>
            <CardDescription>
              Your request has been posted and is now visible to Shop-ers in our community.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-muted p-4 rounded-lg text-left">
              <h3 className="font-semibold mb-2">What happens next?</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Shop-ers will see your request and can submit offers</li>
                <li>• You'll receive notifications when offers are made</li>
                <li>• Review offers and chat with Shop-ers to clarify details</li>
                <li>• Accept the best offer and coordinate delivery</li>
              </ul>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button 
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    title: '',
                    description: '',
                    category: '',
                    requestType: 'local',
                    location: '',
                    country: '',
                    store: '',
                    estimatedPrice: '',
                    quantity: '1',
                    deadline: '',
                    deliveryMethod: 'meetup',
                    budget: '',
                    specialInstructions: '',
                    urgent: false,
                    photo: null
                  });
                }}
                variant="outline"
                className="flex-1"
              >
                Post Another Request
              </Button>
              <Button asChild className="flex-1">
                <a href="/browse-requests">View All Requests</a>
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
        <h1 className="text-3xl font-bold">Post a Request</h1>
        <p className="text-muted-foreground">
          Tell our community what you need, and let Shop-ers help you get it
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Request Type */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Package className="w-5 h-5" />
              <span>Request Type</span>
            </CardTitle>
            <CardDescription>
              Choose whether you need something locally or from another country
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={formData.requestType}
              onValueChange={(value) => handleInputChange('requestType', value)}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div className="flex items-center space-x-2 p-4 border rounded-lg">
                <RadioGroupItem value="local" id="local" />
                <Label htmlFor="local" className="flex items-center space-x-2 cursor-pointer">
                  <Store className="w-4 h-4" />
                  <div>
                    <p className="font-medium">Local Request</p>
                    <p className="text-sm text-muted-foreground">From nearby stores or markets</p>
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-4 border rounded-lg">
                <RadioGroupItem value="international" id="international" />
                <Label htmlFor="international" className="flex items-center space-x-2 cursor-pointer">
                  <Globe className="w-4 h-4" />
                  <div>
                    <p className="font-medium">International Request</p>
                    <p className="text-sm text-muted-foreground">From another country</p>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>
              Provide details about what you're looking for
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Item Title *</Label>
              <Input
                id="title"
                placeholder="e.g., iPhone 15 Pro Max 256GB"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                placeholder="Provide detailed description including brand, model, color, size, etc."
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={4}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  min="1"
                  value={formData.quantity}
                  onChange={(e) => handleInputChange('quantity', e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="photo">Photo (Optional)</Label>
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                <input
                  id="photo"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <Label htmlFor="photo" className="cursor-pointer">
                  <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    {formData.photo ? formData.photo.name : 'Click to upload a photo'}
                  </p>
                </Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Location & Timing */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="w-5 h-5" />
              <span>Location & Timing</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {formData.requestType === 'local' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">City/Area *</Label>
                  <Input
                    id="location"
                    placeholder="e.g., Makati, Metro Manila"
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="store">Preferred Store (Optional)</Label>
                  <Input
                    id="store"
                    placeholder="e.g., SM Mall of Asia, Robinsons Galleria"
                    value={formData.store}
                    onChange={(e) => handleInputChange('store', e.target.value)}
                  />
                </div>
              </div>
            ) : (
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
            )}

            <div className="space-y-2">
              <Label htmlFor="deadline">Deadline *</Label>
              <Input
                id="deadline"
                type="date"
                value={formData.deadline}
                onChange={(e) => handleInputChange('deadline', e.target.value)}
                required
              />
            </div>
          </CardContent>
        </Card>

        {/* Pricing & Delivery */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5" />
              <span>Pricing & Delivery</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="estimatedPrice">Estimated Item Price</Label>
                <Input
                  id="estimatedPrice"
                  placeholder="₱0.00"
                  value={formData.estimatedPrice}
                  onChange={(e) => handleInputChange('estimatedPrice', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="budget">Service Fee Budget</Label>
                <Input
                  id="budget"
                  placeholder="₱0.00"
                  value={formData.budget}
                  onChange={(e) => handleInputChange('budget', e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Delivery Method</Label>
              <RadioGroup
                value={formData.deliveryMethod}
                onValueChange={(value) => handleInputChange('deliveryMethod', value)}
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="meetup" id="meetup" />
                  <Label htmlFor="meetup" className="cursor-pointer">
                    <p className="font-medium">Meet-up</p>
                    <p className="text-xs text-muted-foreground">Personal handoff</p>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="courier" id="courier" />
                  <Label htmlFor="courier" className="cursor-pointer">
                    <p className="font-medium">Courier</p>
                    <p className="text-xs text-muted-foreground">Door-to-door delivery</p>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value="flexible" id="flexible" />
                  <Label htmlFor="flexible" className="cursor-pointer">
                    <p className="font-medium">Flexible</p>
                    <p className="text-xs text-muted-foreground">Open to discuss</p>
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </CardContent>
        </Card>

        {/* Additional Details */}
        <Card>
          <CardHeader>
            <CardTitle>Additional Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="specialInstructions">Special Instructions</Label>
              <Textarea
                id="specialInstructions"
                placeholder="Any specific requirements, preferences, or additional information..."
                value={formData.specialInstructions}
                onChange={(e) => handleInputChange('specialInstructions', e.target.value)}
                rows={3}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="urgent"
                checked={formData.urgent}
                onCheckedChange={(checked) => handleInputChange('urgent', checked)}
              />
              <Label htmlFor="urgent" className="flex items-center space-x-2 cursor-pointer">
                <AlertCircle className="w-4 h-4 text-orange-500" />
                <span>This is urgent</span>
              </Label>
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex justify-center">
          <Button 
            type="submit" 
            size="lg" 
            disabled={isSubmitting || !formData.title || !formData.description}
            className="w-full md:w-auto px-8"
          >
            {isSubmitting ? 'Posting Request...' : 'Post Request'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PostRequestPage;
