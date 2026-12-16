import { useState, useEffect } from "react";
import { SEOHead } from "@/components/seo-head";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { PropertyCard } from "@/components/property-card";
import { getProperties } from "@/data/properties";
import { Search, Filter } from "lucide-react";

export default function PropertiesPage() {
  const [location] = useLocation();
  const [filters, setFilters] = useState({
    listingType: "",
    propertyType: "",
    minPrice: "",
    maxPrice: "",
    city: "",
  });

  // Parse URL parameters on mount
  useEffect(() => {
    const params = new URLSearchParams(location.split("?")[1] || "");
    setFilters({
      listingType: params.get("listingType") || "",
      propertyType: params.get("propertyType") || "",
      minPrice: params.get("minPrice") || "",
      maxPrice: params.get("maxPrice") || "",
      city: params.get("city") || "",
    });
  }, [location]);

  const properties = getProperties({
    listingType: filters.listingType || undefined,
    propertyType: filters.propertyType || undefined,
    minPrice: filters.minPrice ? Number(filters.minPrice) : undefined,
    maxPrice: filters.maxPrice ? Number(filters.maxPrice) : undefined,
    city: filters.city || undefined,
  });

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      listingType: "",
      propertyType: "",
      minPrice: "",
      maxPrice: "",
      city: "",
    });
  };

  const getActiveFilterCount = () => {
    return Object.values(filters).filter(value => value !== "").length;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOHead title="Browse All Properties in Kenya" description="Browse all available properties for sale and rent across Nairobi and Kenya with Home Verse Estates. Land, apartments, houses, and commercial properties. Contact info@homeverse.co.ke." path="/properties" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
            Property Listings
          </h1>
          <p className="text-lg text-neutral-600">
            Find your perfect property from our extensive collection
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <Filter className="mr-2" size={20} />
                <h3 className="text-lg font-semibold">Filters</h3>
                {getActiveFilterCount() > 0 && (
                  <span className="ml-2 bg-primary text-white text-xs px-2 py-1 rounded-full">
                    {getActiveFilterCount()}
                  </span>
                )}
              </div>
              {getActiveFilterCount() > 0 && (
                <Button variant="outline" onClick={clearFilters} size="sm">
                  Clear All
                </Button>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div>
                <Label className="text-sm font-medium mb-2 block">Listing Type</Label>
                <Select value={filters.listingType} onValueChange={(value) => handleFilterChange("listingType", value)}>
                  <SelectTrigger className="text-black">
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="sale">For Sale</SelectItem>
                    <SelectItem value="rent">For Rent</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm font-medium mb-2 block">Property Type</Label>
                <Select value={filters.propertyType} onValueChange={(value) => handleFilterChange("propertyType", value)}>
                  <SelectTrigger className="text-black">
                    <SelectValue placeholder="All Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="apartment">Apartment</SelectItem>
                    <SelectItem value="house">House</SelectItem>
                    <SelectItem value="land">Land</SelectItem>
                    <SelectItem value="condo">Condo</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm font-medium mb-2 block">Min Price</Label>
                <Input
                  type="number"
                  placeholder="No minimum"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange("minPrice", e.target.value)}
                />
              </div>

              <div>
                <Label className="text-sm font-medium mb-2 block">Max Price</Label>
                <Input
                  type="number"
                  placeholder="No maximum"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
                />
              </div>

              <div>
                <Label className="text-sm font-medium mb-2 block">Location</Label>
                <Input
                  type="text"
                  placeholder="City or ZIP"
                  value={filters.city}
                  onChange={(e) => handleFilterChange("city", e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="mb-6">
          <p className="text-neutral-600">
            {`${properties.length} properties found`}
          </p>
        </div>

        {/* Property Grid */}
        {properties.length === 0 ? (
          <Card className="p-12 text-center">
            <CardContent>
              <Search className="mx-auto mb-4 text-gray-400" size={48} />
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                No properties found
              </h3>
              <p className="text-neutral-600 mb-4">
                Try adjusting your search criteria or clear filters to see more results.
              </p>
              <Button onClick={clearFilters} variant="outline">
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
