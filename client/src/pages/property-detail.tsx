import { useParams, Link } from "wouter";
import { SEOHead } from "@/components/seo-head";
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { getProperty } from "@/data/properties";
import { submitWeb3Form } from "@/lib/web3forms";
import { formatPrice, formatBedrooms, formatBathrooms, getListingTypeLabel } from "@/lib/utils";
import { 
  ArrowLeft, 
  Bed, 
  Bath, 
  Square, 
  Calendar, 
  MapPin, 
  Phone, 
  Mail, 
  Heart,
  Share2,
  Car,
  Wifi,
  Tv,
  Dumbbell,
  Trees,
  Shield,
  ChevronLeft,
  ChevronRight,
  LandPlot
} from "lucide-react";

export default function PropertyDetailPage() {
  const params = useParams();
  const { toast } = useToast();
  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isFavorited, setIsFavorited] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const galleryRef = useRef<HTMLDivElement>(null);

  const propertyId = parseInt(params.id || "0");

  const property = getProperty(propertyId);

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!property) return;

    setIsSubmittingInquiry(true);
    try {
      await submitWeb3Form({
        name: inquiryForm.name,
        email: inquiryForm.email,
        phone: inquiryForm.phone,
        subject: `Property inquiry: ${property.title}`,
        property_id: String(property.id),
        property_title: property.title,
        property_url: window.location.href,
        message: inquiryForm.message,
      });
      toast({
        title: "Inquiry Sent",
        description: "Your inquiry has been sent to the agent. They will contact you soon.",
      });
      setInquiryForm({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to send inquiry. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmittingInquiry(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setInquiryForm(prev => ({ ...prev, [field]: value }));
  };

  const toggleFavorite = () => {
    setIsFavorited(!isFavorited);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property?.title,
        text: property?.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link Copied",
        description: "Property link copied to clipboard",
      });
    }
  };

  const scrollGallery = (direction: 'left' | 'right') => {
    if (!galleryRef.current || !property) return;
    const container = galleryRef.current;
    const scrollAmount = container.clientWidth;
    const newIndex = direction === 'left' 
      ? Math.max(0, currentImageIndex - 1) 
      : Math.min(property.images.length - 1, currentImageIndex + 1);
    setCurrentImageIndex(newIndex);
    container.scrollTo({ left: scrollAmount * newIndex, behavior: 'smooth' });
  };

  if (!property) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="p-8 text-center">
          <CardContent>
            <h2 className="text-2xl font-bold mb-4">Property Not Found</h2>
            <p className="text-neutral-600 mb-4">
              The property you're looking for doesn't exist or has been removed.
            </p>
            <Link href="/properties">
              <Button>View All Properties</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const features = property.features || [];
  const amenityIcons: Record<string, any> = {
    "Garage": Car,
    "WiFi": Wifi,
    "Cable TV": Tv,
    "Gym": Dumbbell,
    "Garden": Trees,
    "Security": Shield,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOHead title={property ? `${property.title} - ${formatPrice(property.price, property.listingType)}` : "Property Details"} description={property ? `${property.title} in ${property.city}, Kenya. ${formatPrice(property.price, property.listingType)}. Contact Home Verse Estates at info@homeverse.co.ke or +254 745 018 144.` : "View property details on Home Verse Estates."} path={`/properties/${params.id}`} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link href="/properties">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2" size={16} />
            Back to Properties
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="relative rounded-xl overflow-hidden mb-6">
              {property.images.length > 1 ? (
                <div className="relative">
                  <div
                    ref={galleryRef}
                    className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                  >
                    {property.images.map((image, index) => (
                      <div key={index} className="flex-none w-full snap-center">
                        <img
                          src={image || "/placeholder-property.jpg"}
                          alt={`${property.title} - Photo ${index + 1}`}
                          className="w-full h-96 object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full"
                    onClick={() => scrollGallery('left')}
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full"
                    onClick={() => scrollGallery('right')}
                  >
                    <ChevronRight className="h-6 w-6" />
                  </Button>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/60 text-white text-sm px-3 py-1 rounded-full">
                    {currentImageIndex + 1} / {property.images.length}
                  </div>
                </div>
              ) : (
                <img
                  src={property.images[0] || "/placeholder-property.jpg"}
                  alt={property.title}
                  className="w-full h-96 object-cover"
                />
              )}
              <div className="absolute top-4 left-4">
                <Badge className={
                  property.listingType === "sale" 
                    ? "bg-green-500 text-white hover:bg-green-600" 
                    : "bg-emerald-500 text-white hover:bg-emerald-600"
                }>
                  {getListingTypeLabel(property.listingType)}
                </Badge>
              </div>
              <div className="absolute top-4 right-4 flex space-x-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="bg-white/80 hover:bg-white"
                  onClick={toggleFavorite}
                >
                  <Heart className={`h-4 w-4 ${isFavorited ? 'fill-red-500 text-red-500' : ''}`} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="bg-white/80 hover:bg-white"
                  onClick={handleShare}
                >
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Property Details */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-neutral-900 mb-2">
                      {property.title}
                    </h1>
                    <div className="flex items-center text-neutral-600 mb-4">
                      <MapPin className="mr-2" size={16} />
                      <span>{property.address}, {property.city}, {property.state} {property.zipCode}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-primary">
                      {formatPrice(property.price, property.listingType)}
                    </div>
                    {property.features?.includes("Price Negotiable") && (
                      <div className="text-sm text-neutral-500 italic">Negotiable</div>
                    )}
                  </div>
                </div>

                {/* Property Stats */}
                {property.propertyType === "land" ? (
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <LandPlot className="mx-auto mb-2 text-neutral-600" size={24} />
                      <div className="font-semibold">{property.sqft ? `${(property.sqft / 43560).toFixed(2)}` : "N/A"}</div>
                      <div className="text-sm text-neutral-600">Acres</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <Square className="mx-auto mb-2 text-neutral-600" size={24} />
                      <div className="font-semibold">{property.sqft?.toLocaleString()}</div>
                      <div className="text-sm text-neutral-600">Sq Ft</div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <Bed className="mx-auto mb-2 text-neutral-600" size={24} />
                      <div className="font-semibold">{formatBedrooms(property.bedrooms)}</div>
                      <div className="text-sm text-neutral-600">Bedrooms</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <Bath className="mx-auto mb-2 text-neutral-600" size={24} />
                      <div className="font-semibold">{formatBathrooms(property.bathrooms)}</div>
                      <div className="text-sm text-neutral-600">Bathrooms</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <Square className="mx-auto mb-2 text-neutral-600" size={24} />
                      <div className="font-semibold">{property.sqft?.toLocaleString()}</div>
                      <div className="text-sm text-neutral-600">Sq Ft</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <Calendar className="mx-auto mb-2 text-neutral-600" size={24} />
                      <div className="font-semibold">{property.yearBuilt}</div>
                      <div className="text-sm text-neutral-600">Year Built</div>
                    </div>
                  </div>
                )}

                <Separator className="my-6" />

                {/* Description */}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-3">Description</h3>
                  <p className="text-neutral-600 leading-relaxed">{property.description}</p>
                </div>

                {/* Features */}
                {features.length > 0 && (
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Features & Amenities</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {features.map((feature, index) => {
                        const IconComponent = amenityIcons[feature];
                        return (
                          <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                            {IconComponent && <IconComponent className="mr-2 text-neutral-600" size={16} />}
                            <span className="text-sm text-neutral-700">{feature}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Us</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Phone className="mr-3 text-neutral-600" size={16} />
                    <span className="text-sm">+254 745 018 144</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="mr-3 text-neutral-600" size={16} />
                    <span className="text-sm">info@homeverse.co.ke</span>
                  </div>
                </div>

                <div className="flex space-x-2 mt-4">
                  <a href="tel:+254745018144" className="flex-1">
                    <Button className="w-full bg-primary text-white hover:bg-emerald-700">
                      <Phone className="mr-2" size={16} />
                      Call
                    </Button>
                  </a>
                  <a href="mailto:info@homeverse.co.ke" className="flex-1">
                    <Button variant="outline" className="w-full">
                      <Mail className="mr-2" size={16} />
                      Email
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Inquiry Form */}
            <Card>
              <CardHeader>
                <CardTitle>Send an Inquiry</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      value={inquiryForm.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={inquiryForm.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={inquiryForm.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      value={inquiryForm.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      placeholder="I'm interested in this property..."
                      required
                      rows={4}
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-primary text-white hover:bg-emerald-700"
                    disabled={isSubmittingInquiry}
                  >
                    {isSubmittingInquiry ? "Sending..." : "Send Inquiry"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
