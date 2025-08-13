import Navigation from "@/components/navigation"
import HeroSection from "@/components/hero-section"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Building2, Hammer, Users, Award, ArrowRight, Phone } from "lucide-react"

export default function HomePage() {
  const services = [
    {
      icon: Building2,
      title: "Commercial Construction",
      description: "Office buildings, retail spaces, and industrial facilities built to the highest standards.",
    },
    {
      icon: Hammer,
      title: "Residential Building",
      description: "Custom homes and residential developments crafted with attention to every detail.",
    },
    {
      icon: Users,
      title: "Project Management",
      description: "End-to-end project coordination ensuring on-time, on-budget delivery.",
    },
    {
      icon: Award,
      title: "Quality Assurance",
      description: "Rigorous quality control processes and industry-leading safety standards.",
    },
  ]

  const projects = [
    {
      title: "Downtown Office Complex",
      category: "Commercial",
      image: "/modern-office-exterior.png",
      description: "50,000 sq ft office complex completed 2 months ahead of schedule",
    },
    {
      title: "Luxury Residential Tower",
      category: "Residential",
      image: "/luxury-apartment-building.png",
      description: "32-story residential tower with premium amenities and finishes",
    },
    {
      title: "Industrial Warehouse",
      category: "Industrial",
      image: "/modern-warehouse.png",
      description: "200,000 sq ft distribution center with advanced logistics systems",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />

      {/* Services Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">OUR EXPERTISE</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive construction services backed by decades of experience and unwavering commitment to
              excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                    <service.icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="font-heading font-semibold text-xl mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">FEATURED PROJECTS</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Showcasing our commitment to quality, innovation, and client satisfaction across diverse construction
              projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold text-xl mb-2">{project.title}</h3>
                  <p className="text-muted-foreground">{project.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" className="group bg-transparent">
              View All Projects
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6">Ready to Build Your Vision?</h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Let's discuss your project requirements and create something extraordinary together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-accent hover:bg-accent/90">
              <Phone className="mr-2 h-5 w-5" />
              Call (555) 123-4567
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              Request Quote
            </Button>
          </div>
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
