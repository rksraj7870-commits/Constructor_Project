import Navigation from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Award, Clock, Shield } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: Award,
      title: "Excellence",
      description: "We maintain the highest standards in every project, ensuring superior quality and craftsmanship.",
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "Safety is our top priority, with comprehensive protocols protecting our team and clients.",
    },
    {
      icon: Clock,
      title: "Reliability",
      description: "We deliver projects on time and within budget, building lasting relationships through trust.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We work closely with clients, architects, and partners to bring visions to life.",
    },
  ]

  const team = [
    {
      name: "Michael Rodriguez",
      role: "Founder & CEO",
      image: "/construction-executive.png",
      experience: "25+ years",
    },
    {
      name: "Sarah Chen",
      role: "Project Director",
      image: "/female-construction-manager.png",
      experience: "18+ years",
    },
    {
      name: "David Thompson",
      role: "Lead Engineer",
      image: "/placeholder-mcmr6.png",
      experience: "20+ years",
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
              Building Trust Through <span className="text-accent">Excellence</span>
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              For over 25 years, BuildCraft has been at the forefront of construction innovation, delivering exceptional
              projects that stand the test of time. Our commitment to quality, safety, and client satisfaction has made
              us a trusted partner in shaping communities.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-6">Our Story</h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Founded in 1998 by Michael Rodriguez, BuildCraft began as a small residential construction company
                  with a simple mission: to build homes and structures that families and businesses could depend on for
                  generations.
                </p>
                <p>
                  Today, we've grown into a full-service construction company, but our core values remain unchanged. We
                  believe that every project, whether it's a custom home or a commercial complex, deserves the same
                  level of attention, craftsmanship, and care.
                </p>
                <p>
                  Our team of skilled professionals brings together decades of experience, cutting-edge technology, and
                  an unwavering commitment to excellence. We don't just build structures; we build relationships and
                  communities.
                </p>
              </div>
            </div>
            <div className="relative">
              <img src="/construction-team-meeting.png" alt="BuildCraft team" className="rounded-lg shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The principles that guide every decision we make and every project we undertake.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="font-heading font-semibold text-xl mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">Leadership Team</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Meet the experienced professionals leading BuildCraft's mission of excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="font-heading font-semibold text-xl mb-1">{member.name}</h3>
                  <p className="text-accent font-medium mb-2">{member.role}</p>
                  <p className="text-muted-foreground">{member.experience} experience</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-6">Ready to Work Together?</h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Experience the BuildCraft difference. Let's discuss how we can bring your vision to life.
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
