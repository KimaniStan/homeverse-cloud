import { Link } from "wouter";
import { SEOHead } from "@/components/seo-head";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  CheckCircle, 
  FileText, 
  Users, 
  Building,
  Phone,
  Clock,
  Shield,
  Target,
  Award,
  Star,
  Key
} from "lucide-react";

export default function LeasingPage() {
  const services = [
    {
      icon: Building,
      title: "Commercial Leasing",
      description: "Professional leasing services for office spaces, retail locations, and industrial properties.",
      features: ["Office spaces", "Retail locations", "Industrial properties", "Flexible lease terms"]
    },
    {
      icon: Key,
      title: "Residential Leasing",
      description: "Comprehensive leasing solutions for apartments, houses, and multi-family properties.",
      features: ["Apartments & flats", "Houses & villas", "Multi-family units", "Short & long-term leases"]
    },
    {
      icon: Users,
      title: "Tenant Representation",
      description: "Expert representation to help tenants find and secure the ideal property.",
      features: ["Property search", "Lease negotiation", "Market analysis", "Move-in coordination"]
    },
    {
      icon: FileText,
      title: "Lease Administration",
      description: "Complete lease documentation and administration services for property owners.",
      features: ["Lease drafting", "Contract review", "Renewal management", "Compliance tracking"]
    }
  ];

  const benefits = [
    {
      icon: Clock,
      title: "Quick Turnaround",
      description: "Fast property matching and lease processing to minimize vacancy periods."
    },
    {
      icon: Shield,
      title: "Legal Protection",
      description: "Properly drafted leases that protect both landlords and tenants."
    },
    {
      icon: Target,
      title: "Market Expertise",
      description: "Deep knowledge of the Kenyan property market for optimal lease terms."
    },
    {
      icon: Award,
      title: "Professional Service",
      description: "Dedicated team with years of experience in property leasing."
    }
  ];

  const leasingProcess = [
    { step: "1", title: "Consultation", description: "We discuss your leasing needs and requirements" },
    { step: "2", title: "Property Matching", description: "We identify suitable properties or tenants" },
    { step: "3", title: "Negotiation", description: "We negotiate favorable lease terms on your behalf" },
    { step: "4", title: "Documentation", description: "We prepare and finalize all lease agreements" }
  ];

  const testimonials = [
    {
      content: "Home Verse Estates helped us find the perfect office space in Nairobi CBD. Their leasing team was professional and efficient throughout the process.",
      name: "James Mwangi",
      title: "Business Owner",
      rating: 5
    },
    {
      content: "As a landlord, their leasing services have been invaluable. They find quality tenants quickly and handle all the paperwork professionally.",
      name: "Grace Wanjiku",
      title: "Property Owner",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOHead title="Property Leasing Services in Kenya" description="Professional commercial and residential property leasing services by Home Verse Estates in Nairobi and Kenya. Contact info@homeverse.co.ke or +254 745 018 144." path="/leasing" />
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Professional Leasing Services
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-emerald-100 max-w-3xl mx-auto">
              Expert leasing solutions for commercial and residential properties across Kenya
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-white text-primary hover:bg-gray-50 px-8 py-3">
                  Get Leasing Quote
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

      {/* Services Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Our Leasing Services
            </h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Comprehensive leasing solutions for all your property needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Why Choose Our Leasing Services?
            </h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Experience the benefits of professional property leasing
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

      {/* Process Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Our Leasing Process
            </h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Simple steps to secure your ideal property lease
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {leasingProcess.map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">{item.title}</h3>
                <p className="text-neutral-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-neutral-500">
              Hear from satisfied clients who trust our leasing services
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
            Ready to Lease Your Property?
          </h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Let our experienced team help you find the perfect lease arrangement for your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-white text-primary hover:bg-gray-50 px-8 py-3">
                Get Free Leasing Quote
              </Button>
            </Link>
            <a href="tel:+254745018144">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary px-8 py-3 bg-transparent">
                <Phone className="mr-2" size={16} />
                Schedule Consultation
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
