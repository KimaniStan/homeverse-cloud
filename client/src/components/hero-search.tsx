import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";

export function HeroSearch() {
  const [, setLocation] = useLocation();
  const [searchParams, setSearchParams] = useState({
    propertyType: "",
    priceRange: "",
  });

  const handleSearch = () => {
    const params = new URLSearchParams();
    
    if (searchParams.propertyType && searchParams.propertyType !== "all") {
      params.set("propertyType", searchParams.propertyType);
    }
    
    if (searchParams.priceRange && searchParams.priceRange !== "any") {
      const priceRanges: Record<string, { min?: number; max?: number }> = {
        "0-10m": { max: 10000000 },
        "10m-50m": { min: 10000000, max: 50000000 },
        "50m-100m": { min: 50000000, max: 100000000 },
        "100m+": { min: 100000000 },
      };
      
      const range = priceRanges[searchParams.priceRange];
      if (range?.min) params.set("minPrice", range.min.toString());
      if (range?.max) params.set("maxPrice", range.max.toString());
    }
    
    setLocation(`/properties?${params.toString()}`);
  };

  const handleInputChange = (field: string, value: string) => {
    setSearchParams(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section className="hero-gradient text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Find Your Perfect Home
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-emerald-100 max-w-3xl mx-auto">
            Professional real estate services for buying, selling, renting, and property management
          </p>
          
          <div className="bg-white rounded-xl shadow-2xl p-6 max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Label className="block text-sm font-medium text-neutral-900 mb-2">
                  Property Type
                </Label>
                <Select
                  value={searchParams.propertyType}
                  onValueChange={(value) => handleInputChange("propertyType", value)}
                >
                  <SelectTrigger className="text-black">
                    <SelectValue placeholder="All Types" className="text-black" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="land">Land</SelectItem>
                    <SelectItem value="apartment">Apartments</SelectItem>
                    <SelectItem value="house">Houses</SelectItem>
                    <SelectItem value="condo">Condos</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="relative">
                <Label className="block text-sm font-medium text-neutral-900 mb-2">
                  Price Range
                </Label>
                <Select
                  value={searchParams.priceRange}
                  onValueChange={(value) => handleInputChange("priceRange", value)}
                >
                  <SelectTrigger className="text-black">
                    <SelectValue placeholder="Any Price" className="text-black" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any Price</SelectItem>
                    <SelectItem value="0-10m">KSH 0 - 10M</SelectItem>
                    <SelectItem value="10m-50m">KSH 10M - 50M</SelectItem>
                    <SelectItem value="50m-100m">KSH 50M - 100M</SelectItem>
                    <SelectItem value="100m+">KSH 100M+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-end">
                <Button
                  onClick={handleSearch}
                  className="w-full bg-accent text-white hover:bg-yellow-600 transition-colors"
                >
                  <Search className="mr-2" size={16} />
                  Search
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
