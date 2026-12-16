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
  TrendingUp, 
  Users,
  Phone,
  Search,
  FileText,
  Key,
  Star
} from "lucide-react";

export default function BuyPage() {
  const properties = getProperties({ listingType: "sale" });

  const buyingSteps = [
    { step: "1", title: "Consultation", description: "Meet with our agents to discuss your needs and budget" },
    { step: "2", title: "Property Search", description: "We find properties matching your requirements" },
    { step: "3", title: "Viewings", description: "Tour properties with our expert guidance" },
    { step: "4", title: "Negotiation", description: "We negotiate the best price on your behalf" },
    { step: "5", title: "Closing", description: "Complete the purchase with full legal support" }
  ];

  const benefits = [
    {
      icon: Search,
      title: "Extensive Listings",
      description: "Access to hundreds of properties across Nairobi and Kenya"
    },
    {
      icon: Users,
      title: "Expert Agents",
      description: "Experienced agents who understand the Kenyan property market"
    },
    {
      icon: Shield,
      title: "Secure Transactions",
      description: "Full legal support and secure payment processing"
    },
    {
      icon: TrendingUp,
      title: "Market Insights",
      description: "Up-to-date market analysis for informed decisions"
    }
  ];

  const services = [
    {
      icon: Home,
      title: "Residential Properties",
      description: "Find your dream home from our selection of houses, apartments, and villas.",
      features: ["Houses & Villas", "Apartments & Flats", "Townhouses", "Gated Communities"]
    },
    {
      icon: FileText,
      title: "Commercial Properties",
      description: "Investment and commercial properties for business owners and investors.",
      features: ["Office Spaces", "Retail Locations", "Industrial Properties", "Mixed-Use Buildings"]
    }
  ];

  const testimonials = [
    {
      content: "Home Verse Estates made buying our first home a seamless experience. Their knowledge of the Nairobi market was invaluable.",
      name: "Peter Kamau",
      title: "First-Time Homebuyer",
      rating: 5
    },
    {
      content: "Professional service from start to finish. They helped us find the perfect investment property within our budget.",
      name: "Susan Njeri",
      title: "Property Investor",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOHead title="Buy Property in Kenya" description="Browse properties for sale across Nairobi and Kenya with Home Verse Estates. Find land, apartments, houses, and commercial properties. Contact info@homeverse.co.ke or +254 745 018 144." path="/buy" />
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Buy Your Dream Property
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-emerald-100 max-w-3xl mx-auto">
              Find the perfect home or investment property with expert guidance from Home Verse Estates
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/properties?listingType=sale">
                <Button className="bg-white text-primary hover:bg-gray-50 px-8 py-3">
                  <Search className="mr-2" size={16} />
                  Browse Properties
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
              Why Buy With Us?
            </h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Experience the advantages of working with Kenya's trusted real estate partner
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">{benefit.title}</h3>
                <p className="text-neutral-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Property Types */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Properties for Sale
            </h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Explore our diverse range of properties available for purchase
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                      <service.icon className="text-white" size={24} />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-neutral-600 mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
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

      {/* Buying Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Our Buying Process
            </h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Simple steps to owning your dream property
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {buyingSteps.map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">{item.title}</h3>
                <p className="text-neutral-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Featured Properties for Sale
            </h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Explore our handpicked selection of properties
            </p>
          </div>

          {properties.length === 0 ? (
            <div className="text-center py-12">
              <Home className="mx-auto mb-4 text-gray-400" size={48} />
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">No properties available</h3>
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
            <Link href="/properties?listingType=sale">
              <Button className="bg-primary text-white px-8 py-3 hover:bg-emerald-700">
                View All Properties for Sale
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
              What Our Buyers Say
            </h2>
            <p className="text-xl text-neutral-500">
              Success stories from satisfied homeowners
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
            Ready to Find Your Dream Home?
          </h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and let us help you find the perfect property.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-white text-primary hover:bg-gray-50 px-8 py-3">
                Get Free Consultation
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
