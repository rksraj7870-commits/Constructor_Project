import Navigation from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Building2, Home, Factory, Wrench, CheckCircle, ArrowRight } from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      icon: Building2,
      title: "Commercial Construction",
      description: "Complete commercial building solutions from concept to completion.",
      features: [
        "Office buildings and complexes",
        "Retail and shopping centers",
        "Healthcare facilities",
        "Educational institutions",
        "Mixed-use developments",
      ],
      image: "/modern-commercial-construction.png",
    },
    {
      icon: Home,
      title: "Residential Construction",
      description: "Custom homes and residential developments built to your exact specifications.",
      features: [
        "Custom luxury homes",
        "Multi-family housing",
        "Townhouse developments",
        "Renovation and additions",
        "Sustainable building practices",
      ],
      image: "/luxury-home-construction.png",
    },
    {
      icon: Factory,
      title: "Industrial Construction",
      description: "Specialized industrial facilities designed for efficiency and functionality.",
      features: [
        "Manufacturing facilities",
        "Warehouses and distribution centers",
        "Processing plants",
        "Storage facilities",
        "Logistics hubs",
      ],
      image: "/industrial-warehouse-construction.png",
    },
    {
      icon: Wrench,
      title: "Project Management",
      description: "Comprehensive project oversight ensuring quality, timeline, and budget adherence.",
      features: [
        "Pre-construction planning",
        "Timeline and budget management",
        "Quality control and assurance",
        "Vendor and subcontractor coordination",
        "Regular progress reporting",
      ],
      image: "/construction-meeting.png",
    },
  ]

  const process = [
    {
      step: "01",
      title: "Consultation & Planning",
      description: "We begin with a thorough consultation to understand your vision, requirements, and budget.",
    },
    {
      step: "02",
      title: "Design & Engineering",
      description: "Our team works with architects and engineers to create detailed plans and specifications.",
    },
    {
      step: "03",
      title: "Permits & Approvals",
      description: "We handle all necessary permits and regulatory approvals to ensure compliance.",
    },
    {
      step: "04",
      title: "Construction & Management",
      description: "Expert project management ensures quality construction delivered on time and budget.",
    },
    {
      step: "05",
      title: "Final Inspection & Handover",
      description: "Thorough quality checks and final walkthrough before project completion.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-heading font-bold text-4xl md:text-5xl mb-6">
              Comprehensive <span className="text-accent">Construction Services</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              From initial concept to final completion, we provide end-to-end construction solutions tailored to your
              specific needs and requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mr-4">
                      <service.icon className="h-6 w-6 text-accent" />
                    </div>
                    <h2 className="font-heading font-bold text-3xl text-primary">{service.title}</h2>
                  </div>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-accent mr-3 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="bg-accent hover:bg-accent/90">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
                <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="rounded-lg shadow-lg w-full h-80 object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">Our Process</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A proven methodology that ensures successful project delivery from start to finish.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {process.map((step, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-heading font-bold text-xl">{step.step}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and detailed project proposal.
          </p>
          <Button size="lg" className="bg-accent hover:bg-accent/90">
            Get Free Quote
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
                  <span className="text-white font-heading font-bold text-lg">BC</span>
                </div>
                <span className="font-heading font-bold text-xl">BuildCraft</span>
              </div>
              <p className="text-gray-400">Building excellence with precision and commitment since 1998.</p>
            </div>
            <div>
              <h4 className="font-heading font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Commercial Construction</li>
                <li>Residential Building</li>
                <li>Project Management</li>
                <li>Quality Assurance</li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>About Us</li>
                <li>Our Projects</li>
                <li>Careers</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-400">
                <p>(555) 123-4567</p>
                <p>info@buildcraft.com</p>
                <p>
                  123 Construction Ave
                  <br />
                  Building City, BC 12345
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 BuildCraft Construction. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
