import { Link } from "wouter";
import { SEOHead } from "@/components/seo-head";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PropertyCard } from "@/components/property-card";
import { getProperties } from "@/data/properties";
import { 
  CheckCircle, 
  Home, 
  Shield, 
  Clock, 
  Users,
  Phone,
  Search,
  Key,
  Building,
  Star
} from "lucide-react";

export default function RentPage() {
  const properties = getProperties({ listingType: "rent" });

  const rentalSteps = [
    { step: "1", title: "Tell Us Your Needs", description: "Share your requirements, budget, and preferred locations" },
    { step: "2", title: "View Properties", description: "Tour carefully selected properties that match your criteria" },
    { step: "3", title: "Application", description: "Submit your rental application with our assistance" },
    { step: "4", title: "Move In", description: "Sign the lease and get the keys to your new home" }
  ];

  const benefits = [
    {
      icon: Search,
      title: "Wide Selection",
      description: "Hundreds of rental properties across Nairobi and beyond"
    },
    {
      icon: Clock,
      title: "Quick Process",
      description: "Fast application processing to get you moved in quickly"
    },
    {
      icon: Shield,
      title: "Verified Listings",
      description: "All properties are verified for quality and legitimacy"
    },
    {
      icon: Users,
      title: "24/7 Support",
      description: "Dedicated support throughout your rental journey"
    }
  ];

  const rentalTypes = [
    {
      icon: Home,
      title: "Residential Rentals",
      description: "Find your perfect home from our selection of apartments, houses, and more.",
      features: ["Apartments & Flats", "Houses & Villas", "Townhouses", "Furnished Units"]
    },
    {
      icon: Building,
      title: "Commercial Rentals",
      description: "Office spaces and commercial properties for your business needs.",
      features: ["Office Spaces", "Retail Locations", "Warehouses", "Co-working Spaces"]
    }
  ];

  const testimonials = [
    {
      content: "Finding a rental apartment in Nairobi was so easy with Home Verse Estates. They found us the perfect place within our budget in just a week!",
      name: "John Ochieng",
      title: "Tenant - Westlands",
      rating: 5
    },
    {
      content: "Professional and responsive team. They helped us find a family home in a great neighborhood with excellent schools nearby.",
      name: "Mary Wambui",
      title: "Tenant - Karen",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOHead title="Rent Property in Kenya" description="Find rental properties across Nairobi and Kenya with Home Verse Estates. Apartments, houses, and commercial spaces available for rent. Contact info@homeverse.co.ke or +254 745 018 144." path="/rent" />
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Find Your Perfect Rental
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-emerald-100 max-w-3xl mx-auto">
              Discover quality rental properties across Kenya with Home Verse Estates
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/properties?listingType=rent">
                <Button className="bg-white text-primary hover:bg-gray-50 px-8 py-3">
                  <Search className="mr-2" size={16} />
                  Browse Rentals
                </Button>
              </Link>
              <a href="tel:+254745018144">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary px-8 py-3 bg-transparent">
                  <Phone className="mr-2" size={16} />
                  Call +254 745 018 144
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Why Rent With Us?
            </h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Experience hassle-free renting with Kenya's trusted property partner
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">{benefit.title}</h3>
                <p className="text-neutral-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rental Types */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Rental Options
            </h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Explore our diverse range of rental properties
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {rentalTypes.map((type, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mr-4">
                      <type.icon className="text-white" size={24} />
                    </div>
                    <CardTitle className="text-xl">{type.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-neutral-600 mb-4">{type.description}</p>
                  <ul className="space-y-2">
                    {type.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <CheckCircle className="text-green-500 mr-2 flex-shrink-0" size={16} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Rental Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              How Renting Works
            </h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Simple steps to finding your ideal rental home
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {rentalSteps.map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">{item.title}</h3>
                <p className="text-neutral-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rentals */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Featured Rental Properties
            </h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Explore our selection of quality rental properties
            </p>
          </div>

          {properties.length === 0 ? (
            <div className="text-center py-12">
              <Key className="mx-auto mb-4 text-gray-400" size={48} />
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">No rental properties available</h3>
              <p className="text-neutral-600">Check back soon for new listings</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {properties.slice(0, 6).map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/properties?listingType=rent">
              <Button className="bg-accent text-white px-8 py-3 hover:bg-yellow-600">
                View All Rental Properties
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Happy Tenants
            </h2>
            <p className="text-xl text-neutral-500">
              Hear from our satisfied renters
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gray-50 shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    <div className="flex text-accent">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="fill-current" size={16} />
                      ))}
                    </div>
                  </div>
                  <p className="text-neutral-600 mb-6">"{testimonial.content}"</p>
                  <div>
                    <div className="font-semibold text-neutral-900">{testimonial.name}</div>
                    <div className="text-sm text-neutral-500">{testimonial.title}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="hero-gradient py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Find Your New Home?
          </h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Contact us today and let us help you find the perfect rental property.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-white text-primary hover:bg-gray-50 px-8 py-3">
                Contact Us Today
              </Button>
            </Link>
            <a href="tel:+254745018144">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary px-8 py-3 bg-transparent">
                <Phone className="mr-2" size={16} />
                Call +254 745 018 144
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
