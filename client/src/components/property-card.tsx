import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Bed, Bath, Square } from "lucide-react";
import { type Property } from "@/data/properties";
import { formatPrice, formatBedrooms, formatBathrooms, getListingTypeLabel } from "@/lib/utils";
import { useState } from "react";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorited(!isFavorited);
  };

  const badgeVariant = property.listingType === "sale" ? "default" : "secondary";
  const badgeClass = property.listingType === "sale" 
    ? "bg-green-500 text-white hover:bg-green-600" 
    : "bg-emerald-500 text-white hover:bg-emerald-600";

  return (
    <Card className="property-card bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="relative">
        <img 
          src={property.images[0] || "/placeholder-property.jpg"} 
          alt={property.title}
          className="w-full h-64 object-cover"
        />
        <div className="absolute top-4 left-4">
          <Badge className={badgeClass}>
            {getListingTypeLabel(property.listingType)}
          </Badge>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 bg-white/80 hover:bg-white text-neutral-900"
          onClick={toggleFavorite}
        >
          <Heart 
            className={`h-4 w-4 ${isFavorited ? 'fill-red-500 text-red-500' : ''}`} 
          />
        </Button>
      </div>
      
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h3 className="text-2xl font-bold text-neutral-900">
              {formatPrice(property.price, property.listingType)}
            </h3>
            {property.features?.includes("Price Negotiable") && (
              <span className="text-xs text-neutral-500 italic">Negotiable</span>
            )}
          </div>
          <div className="flex items-center text-sm text-neutral-500 space-x-3">
            {property.propertyType !== "land" && (
              <>
                <div className="flex items-center">
                  <Bed className="mr-1" size={16} />
                  <span>{formatBedrooms(property.bedrooms)}</span>
                </div>
                <div className="flex items-center">
                  <Bath className="mr-1" size={16} />
                  <span>{formatBathrooms(property.bathrooms)}</span>
                </div>
              </>
            )}
            {property.sqft && (
              <div className="flex items-center">
                <Square className="mr-1" size={16} />
                <span>{property.propertyType === "land" ? `${(property.sqft / 43560).toFixed(2)} acres` : `${property.sqft.toLocaleString()} sqft`}</span>
              </div>
            )}
          </div>
        </div>
        
        <p className="text-neutral-500 mb-4">
          {property.address}, {property.city}, {property.state}
        </p>
        
        <p className="text-neutral-600 mb-4 line-clamp-2">
          {property.description}
        </p>
        
        <div className="flex items-center justify-end">
          <Link href={`/properties/${property.id}`}>
            <Button variant="ghost" className="text-primary font-semibold hover:text-emerald-700">
              View Details
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
