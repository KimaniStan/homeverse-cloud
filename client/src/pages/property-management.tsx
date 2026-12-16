import { Link } from "wouter";
import { SEOHead } from "@/components/seo-head";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle, 
  Users, 
  DollarSign, 
  Wrench, 
  FileText, 
  Shield, 
  Clock,
  Phone,
  Mail,
  Home,
  Target,
  Award,
  Star
} from "lucide-react";

export default function PropertyManagementPage() {
  const services = [
    {
      icon: Users,
      title: "Tenant Screening & Placement",
      description: "Comprehensive background checks, credit verification, and employment verification to find qualified tenants.",
      features: ["Credit & background checks", "Employment verification", "Reference validation", "Lease agreement preparation"]
    },
    {
      icon: DollarSign,
      title: "Rent Collection & Financial Management",
      description: "Automated rent collection, financial reporting, and transparent accounting for your investment.",
      features: ["Online rent collection", "Monthly financial reports", "Expense tracking", "Tax documentation"]
    },
    {
      icon: Wrench,
      title: "Maintenance & Repairs",
      description: "24/7 maintenance coordination with our network of licensed contractors and vendors.",
      features: ["Emergency maintenance", "Routine inspections", "Vendor coordination", "Quality assurance"]
    },
    {
      icon: FileText,
      title: "Legal Compliance",
      description: "Stay compliant with local, state, and federal regulations with our expert guidance.",
      features: ["Lease compliance", "Eviction procedures", "Fair housing compliance", "Regular updates on regulations"]
    }
  ];

  const benefits = [
    {
      icon: Clock,
      title: "Save Time",
      description: "Focus on your life while we handle the day-to-day management tasks."
    },
    {
      icon: Shield,
      title: "Risk Management",
      description: "Minimize legal risks with proper screening and compliance procedures."
    },
    {
      icon: Target,
      title: "Maximize Returns",
      description: "Strategic pricing and efficient operations to optimize your investment returns."
    },
    {
      icon: Award,
      title: "Professional Service",
      description: "3+ years of experience managing properties across various markets."
    }
  ];

  const managementServices = [
    {
      name: "Tenant screening & placement",
      detail: "Thorough background checks, credit verification, and reference confirmation to find reliable tenants"
    },
    {
      name: "Rent collection",
      detail: "Timely monthly rent collection with automatic reminders and follow-up on late payments"
    },
    {
      name: "Property inspections",
      detail: "Regular scheduled inspections to ensure property is well-maintained and identify issues early"
    },
    {
      name: "Marketing & advertising",
      detail: "Professional photography, online listings, and targeted marketing to minimize vacancy periods"
    },
    {
      name: "Legal and Tax compliance assistance",
      detail: "Guidance on tenancy laws, lease agreements, and tax documentation for property owners"
    }
  ];

  const testimonials = [
    {
      content: "Premier Properties has managed our rental portfolio for 3 years. Their attention to detail and proactive approach has made property management stress-free.",
      name: "David Thompson",
      title: "Multi-Property Owner",
      rating: 5
    },
    {
      content: "The team handles everything professionally. Rent collection is automatic, maintenance issues are resolved quickly, and the financial reporting is excellent.",
      name: "Sarah Miller",
      title: "Investment Property Owner",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOHead title="Property Management Services in Kenya" description="Professional property management services by Home Verse Estates. Tenant screening, rent collection, maintenance coordination across Nairobi and Kenya. Contact info@homeverse.co.ke." path="/property-management" />
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Professional Property Management
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-emerald-100 max-w-3xl mx-auto">
              Maximize your investment returns while we handle the day-to-day management of your properties
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-white text-primary hover:bg-gray-50 px-8 py-3">
                  Get Free Quote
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
              Our Management Services
            </h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Comprehensive property management solutions tailored to your needs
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
              Why Choose Our Management Services?
            </h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Experience the benefits of professional property management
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

      {/* Management Plan Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Our Management Plan
            </h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Comprehensive property management at 10% of monthly rent
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card className="ring-2 ring-primary">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl mb-2">Full Management</CardTitle>
                <div className="text-3xl font-bold text-primary">
                  10%
                  <span className="text-lg text-neutral-600 font-normal"> of monthly rent</span>
                </div>
                <p className="text-neutral-600">Everything you need to maximize your property investment</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4 mb-6">
                  {managementServices.map((service, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle className="text-green-500 mr-3 flex-shrink-0 mt-1" size={18} />
                      <div>
                        <span className="font-medium text-neutral-900">{service.name}</span>
                        <p className="text-sm text-neutral-500 mt-1">{service.detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <Button className="w-full bg-primary text-white hover:bg-emerald-700">
                    Get Started
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Our Management Process
            </h2>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Simple steps to get your property professionally managed
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Property Assessment", description: "We evaluate your property and create a management plan" },
              { step: "2", title: "Marketing & Leasing", description: "Professional marketing to find qualified tenants quickly" },
              { step: "3", title: "Tenant Management", description: "Handle all tenant communications and maintenance requests" },
              { step: "4", title: "Ongoing Support", description: "Regular reports and strategic guidance for your investment" }
            ].map((item, index) => (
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
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              What Property Owners Say
            </h2>
            <p className="text-xl text-neutral-500">
              Hear from satisfied property owners who trust us with their investments
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white shadow-lg">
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
            Ready to Maximize Your Property Investment?
          </h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Let our experienced team handle your property management while you enjoy hassle-free returns.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-white text-primary hover:bg-gray-50 px-8 py-3">
                Get Free Management Quote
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
