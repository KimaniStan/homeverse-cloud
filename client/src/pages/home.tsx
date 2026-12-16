import { Link } from "wouter";
import { SEOHead } from "@/components/seo-head";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HeroSearch } from "@/components/hero-search";
import { PropertyCard } from "@/components/property-card";
import { getProperties, siteStats } from "@/data/properties";
import { CheckCircle, Phone, Mail, ArrowRight } from "lucide-react";
import buyIcon from "../assets/icons/buy-home-icon.png";
import sellIcon from "../assets/icons/sell-money-icon.png";
import rentalIcon from "../assets/icons/rental-key-icon.png";
import leasingIcon from "../assets/icons/leasing-contract-icon.png";
import propertyManagementIcon from "../assets/icons/property-management-icon.png";

export default function HomePage() {
  const featuredProperties = getProperties({ featured: true });
  const stats = siteStats;

  const services = [
    {
      image: buyIcon,
      title: "Buy",
      description: "Find your dream home or investment property with expert guidance and market insights.",
      link: "/buy",
    },
    {
      image: sellIcon,
      title: "Sell",
      description: "Get the best price for your property with professional marketing and negotiation expertise.",
      link: "/sell",
    },
    {
      image: rentalIcon,
      title: "Rentals",
      description: "Find your perfect rental property or list your property for rent with our comprehensive rental services.",
      link: "/rent",
    },
    {
      image: leasingIcon,
      title: "Leasing",
      description: "Professional leasing services for commercial and residential properties with expert negotiation.",
      link: "/leasing",
    },
    {
      image: propertyManagementIcon,
      title: "Property Management",
      description: "Full-service property management including tenant screening, maintenance, and financial reporting.",
      link: "/property-management",
    },
  ];

  const managementFeatures = [
    "Tenant Screening & Placement",
    "Rent Collection & Financial Reporting",
    "Maintenance & Repairs Coordination",
    "Legal Compliance & Documentation",
  ];


  return (
    <div className="min-h-screen">
      <SEOHead title="Premier Real Estate in Kenya - Buy, Sell, Rent Properties" description="Home Verse Estates is Kenya's trusted real estate partner. Buy, sell, rent, or lease properties in Nairobi and across Kenya. Professional property management services. Contact info@homeverse.co.ke or call +254 745 018 144. Visit us at Maendeleo House, 8th floor, suite 17, Monrovia Street, Nairobi, Kenya." path="/" />
      {/* Hero Section */}
      <HeroSearch />

      {/* Services Overview */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">Our Services</h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Complete real estate solutions for all your property needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="bg-white hover:shadow-xl transition-shadow text-center">
                <CardContent className="p-8">
                  <div className="w-20 h-20 mx-auto mb-6">
                    <img src={service.image} alt={service.title} className="w-full h-full object-contain service-icon" />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-4">{service.title}</h3>
                  <p className="text-neutral-500 mb-6">{service.description}</p>
                  <Link href={service.link}>
                    <Button variant="ghost" className="text-primary font-semibold hover:text-emerald-700">
                      Learn More <ArrowRight className="ml-1" size={16} />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Featured Properties
              </h2>
              <p className="text-xl text-neutral-500">
                Discover our handpicked selection of premium properties
              </p>
            </div>
            <div className="hidden md:flex space-x-4">
              <Link href="/properties?listingType=sale">
                <Button className="bg-primary text-white hover:bg-emerald-700">
                  For Sale
                </Button>
              </Link>
              <Link href="/properties?listingType=rent">
                <Button variant="outline" className="border-gray-300 text-neutral-900 hover:bg-gray-50">
                  For Rent
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.slice(0, 6).map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/properties">
              <Button className="bg-primary text-white px-8 py-3 hover:bg-emerald-700">
                View All Properties
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Property Management CTA */}
      <section className="bg-neutral-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-8 lg:p-12">
                <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">
                  Professional Property Management
                </h2>
                <p className="text-lg text-neutral-600 mb-8">
                  Let us handle the day-to-day management of your investment properties. From tenant screening to maintenance coordination, we've got you covered.
                </p>
                <ul className="space-y-4 mb-8">
                  {managementFeatures.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle className="text-green-500 mr-3" size={20} />
                      <span className="text-neutral-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/contact">
                    <Button className="bg-primary text-white hover:bg-emerald-700">
                      Get Free Quote
                    </Button>
                  </Link>
                  <Link href="/property-management">
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="Property management office"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-primary/10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats-section py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">
                {stats.propertiesSold}
              </div>
              <div className="text-emerald-100">Properties Sold</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">
                {stats.happyClients}
              </div>
              <div className="text-emerald-100">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">
                {stats.managedProperties}
              </div>
              <div className="text-emerald-100">Managed Properties</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">
                {stats.yearsExperience}
              </div>
              <div className="text-emerald-100">Years Experience</div>
            </div>
          </div>
        </div>
      </section>


      {/* Contact CTA */}
      <section className="hero-gradient py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Whether you're buying, selling, renting, or need property management services, we're here to help you achieve your real estate goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+254745018144">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary bg-transparent">
                <Phone className="mr-2" size={16} />
                Call +254 745 018 144
              </Button>
            </a>
            <Link href="/contact">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary bg-transparent">
                <Mail className="mr-2" size={16} />
                Get Free Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
