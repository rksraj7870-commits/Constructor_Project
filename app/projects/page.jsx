import Navigation from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, MapPin, DollarSign, Users, ArrowRight } from "lucide-react"

export default function ProjectsPage() {
  const projects = [
    {
      title: "Downtown Office Complex",
      category: "Commercial",
      location: "Downtown Business District",
      value: "$12.5M",
      duration: "18 months",
      team: "45 professionals",
      image: "/modern-glass-office.png",
      description:
        "A state-of-the-art 50,000 sq ft office complex featuring sustainable design elements, advanced HVAC systems, and premium finishes. Completed 2 months ahead of schedule with LEED Gold certification.",
      features: ["LEED Gold Certified", "Smart Building Technology", "Underground Parking", "Rooftop Garden"],
    },
    {
      title: "Luxury Residential Tower",
      category: "Residential",
      location: "Waterfront District",
      value: "$28M",
      duration: "24 months",
      team: "60 professionals",
      image: "/luxury-high-rise.png",
      description:
        "A 32-story residential tower with 180 luxury units, featuring panoramic city views, premium amenities, and cutting-edge security systems. Each unit designed with high-end finishes and smart home technology.",
      features: ["180 Luxury Units", "Concierge Services", "Fitness Center", "Sky Lounge"],
    },
    {
      title: "Industrial Distribution Center",
      category: "Industrial",
      location: "Industrial Park East",
      value: "$8.2M",
      duration: "12 months",
      team: "35 professionals",
      image: "/industrial-warehouse.png",
      description:
        "A 200,000 sq ft distribution center with advanced logistics systems, automated storage solutions, and energy-efficient design. Built to accommodate high-volume operations with 24/7 accessibility.",
      features: ["Automated Systems", "24/7 Operations", "Energy Efficient", "Advanced Security"],
    },
    {
      title: "Medical Center Expansion",
      category: "Healthcare",
      location: "Medical District",
      value: "$15.8M",
      duration: "20 months",
      team: "55 professionals",
      image: "/modern-hospital.png",
      description:
        "A comprehensive expansion of the regional medical center, adding 75,000 sq ft of specialized treatment areas, surgical suites, and patient rooms. Designed to meet strict healthcare regulations and standards.",
      features: [
        "Specialized Treatment Areas",
        "Advanced Surgical Suites",
        "Patient-Centered Design",
        "Regulatory Compliance",
      ],
    },
    {
      title: "Educational Campus",
      category: "Educational",
      location: "University District",
      value: "$22M",
      duration: "30 months",
      team: "70 professionals",
      image: "/modern-university-campus.png",
      description:
        "A multi-building educational campus featuring modern classrooms, laboratories, library facilities, and student commons. Designed to foster collaboration and learning with sustainable building practices.",
      features: ["Modern Laboratories", "Collaborative Spaces", "Sustainable Design", "Technology Integration"],
    },
    {
      title: "Retail Shopping Center",
      category: "Retail",
      location: "Suburban Plaza",
      value: "$9.5M",
      duration: "14 months",
      team: "40 professionals",
      image: "/placeholder-lcjhd.png",
      description:
        "A 120,000 sq ft retail shopping center with anchor stores, specialty shops, and dining options. Features modern architecture, ample parking, and pedestrian-friendly design elements.",
      features: ["Anchor Stores", "Dining Options", "Ample Parking", "Pedestrian-Friendly"],
    },
  ]

  const categories = ["All", "Commercial", "Residential", "Industrial", "Healthcare", "Educational", "Retail"]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-heading font-bold text-4xl md:text-5xl mb-6">
              Our <span className="text-accent">Project Portfolio</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Explore our diverse portfolio of successful construction projects, showcasing our expertise across
              commercial, residential, and industrial sectors.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                className={category === "All" ? "bg-accent hover:bg-accent/90" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {projects.map((project, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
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
                  <h3 className="font-heading font-bold text-2xl mb-3">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

                  {/* Project Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-2 text-accent" />
                      {project.location}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <DollarSign className="h-4 w-4 mr-2 text-accent" />
                      {project.value}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-2 text-accent" />
                      {project.duration}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="h-4 w-4 mr-2 text-accent" />
                      {project.team}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-2">Key Features:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.features.map((feature, featureIndex) => (
                        <span
                          key={featureIndex}
                          className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Button variant="outline" className="group bg-transparent">
                    View Details
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-heading font-bold text-accent mb-2">500+</div>
              <div className="text-muted-foreground">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-heading font-bold text-accent mb-2">$2.5B</div>
              <div className="text-muted-foreground">Total Project Value</div>
            </div>
            <div>
              <div className="text-4xl font-heading font-bold text-accent mb-2">25+</div>
              <div className="text-muted-foreground">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-heading font-bold text-accent mb-2">98%</div>
              <div className="text-muted-foreground">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6">Ready to Start Your Next Project?</h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Join our portfolio of successful projects. Let's discuss how we can bring your vision to life.
          </p>
          <Button size="lg" className="bg-accent hover:bg-accent/90">
            Start Your Project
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
