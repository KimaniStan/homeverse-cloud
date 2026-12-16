import { Link } from "wouter";
import { SEOHead } from "@/components/seo-head";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  CheckCircle, 
  Home, 
  TrendingUp, 
  Users,
  Phone,
  Camera,
  FileText,
  DollarSign,
  Star,
  Target,
  Megaphone
} from "lucide-react";

export default function SellPage() {
  const sellingSteps = [
    { step: "1", title: "Free Valuation", description: "We assess your property and provide a competitive market valuation" },
    { step: "2", title: "Marketing Strategy", description: "Professional photography and targeted marketing campaigns" },
    { step: "3", title: "Viewings", description: "We handle all property viewings and buyer inquiries" },
    { step: "4", title: "Negotiation", description: "Expert negotiation to get you the best possible price" },
    { step: "5", title: "Completion", description: "We guide you through the legal process to closing" }
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: "Best Market Price",
      description: "Strategic pricing based on current market trends and property valuation"
    },
    {
      icon: Megaphone,
      title: "Wide Exposure",
      description: "Your property reaches thousands of potential buyers through our network"
    },
    {
      icon: Users,
      title: "Expert Agents",
      description: "Experienced agents who know how to showcase and sell properties"
    },
    {
      icon: Target,
      title: "Qualified Buyers",
      description: "We screen buyers to ensure serious, qualified prospects only"
    }
  ];

  const services = [
    {
      icon: Camera,
      title: "Professional Marketing",
      description: "Make your property stand out with our comprehensive marketing package.",
      features: ["Professional Photography", "Virtual Tours", "Online Listings", "Social Media Promotion"]
    },
    {
      icon: FileText,
      title: "Full Service Support",
      description: "End-to-end support from listing to closing.",
      features: ["Property Valuation", "Legal Documentation", "Buyer Negotiations", "Transaction Management"]
    }
  ];

  const testimonials = [
    {
      content: "Home Verse Estates sold our property in just 3 weeks! Their marketing strategy and professional approach exceeded our expectations.",
      name: "James Mwangi",
      title: "Property Seller - Kilimani",
      rating: 5
    },
    {
      content: "The team was incredibly helpful throughout the selling process. They got us a great price and handled everything professionally.",
      name: "Grace Akinyi",
      title: "Property Seller - Lavington",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOHead title="Sell Your Property in Kenya" description="Sell your property with Home Verse Estates. Get expert valuation, professional marketing, and the best price for your property in Nairobi and Kenya. Contact info@homeverse.co.ke." path="/sell" />
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Sell Your Property
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-emerald-100 max-w-3xl mx-auto">
              Get the best price for your property with expert guidance from Home Verse Estates
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-white text-primary hover:bg-gray-50 px-8 py-3">
                  <DollarSign className="mr-2" size={16} />
                  Get Free Valuation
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
              Why Sell With Us?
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

      {/* Services Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Our Selling Services
            </h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Comprehensive support to sell your property quickly and at the best price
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

      {/* Selling Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Our Selling Process
            </h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Simple steps to selling your property
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {sellingSteps.map((item, index) => (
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

      {/* What We Need Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Ready to Sell?
            </h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Here's what you need to get started
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <span className="font-medium text-neutral-900">Property Details</span>
                      <p className="text-sm text-neutral-500">Basic information about your property including size, location, and features</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <span className="font-medium text-neutral-900">Ownership Documents</span>
                      <p className="text-sm text-neutral-500">Title deed and any relevant property documentation</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <span className="font-medium text-neutral-900">Your Timeline</span>
                      <p className="text-sm text-neutral-500">Let us know your preferred selling timeline</p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-neutral-500">
              Hear from property owners who sold with us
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
            Ready to Sell Your Property?
          </h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Contact us today for a free property valuation and let us help you get the best price.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-white text-primary hover:bg-gray-50 px-8 py-3">
                Get Free Valuation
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
