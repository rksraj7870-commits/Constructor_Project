"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import AdminLayout from "@/components/admin-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Save, RotateCcw, MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ContactContentPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [contactContent, setContactContent] = useState({
    title: "Get In Touch",
    subtitle: "Ready to Start Your Project?",
    description:
      "Contact us today for a free consultation and quote. Our team is ready to bring your construction vision to life.",
    office: {
      name: "BuildCraft Construction Headquarters",
      address: "123 Construction Ave, Builder City, BC 12345",
      phone: "(555) 123-4567",
      email: "info@buildcraft.com",
      hours: "Monday - Friday: 8:00 AM - 6:00 PM",
    },
    formFields: {
      nameLabel: "Full Name",
      emailLabel: "Email Address",
      phoneLabel: "Phone Number",
      projectTypeLabel: "Project Type",
      messageLabel: "Project Details",
      submitButtonText: "Send Message",
    },
    projectTypes: [
      "Commercial Construction",
      "Residential Building",
      "Renovation & Remodeling",
      "Industrial Projects",
      "Other",
    ],
    socialMedia: {
      facebook: "https://facebook.com/buildcraft",
      linkedin: "https://linkedin.com/company/buildcraft",
      instagram: "https://instagram.com/buildcraft",
    },
  })
  const [originalContent, setOriginalContent] = useState({})

  useEffect(() => {
    const auth = localStorage.getItem("adminAuthenticated")
    if (auth === "true") {
      setIsAuthenticated(true)
      const saved = localStorage.getItem("contactContent")
      if (saved) {
        const parsedContent = JSON.parse(saved)
        setContactContent(parsedContent)
        setOriginalContent(parsedContent)
      } else {
        setOriginalContent(contactContent)
      }
    } else {
      router.push("/admin")
    }
  }, [router])

  const handleSave = () => {
    localStorage.setItem("contactContent", JSON.stringify(contactContent))
    setOriginalContent(contactContent)
    alert("Contact page content saved successfully!")
  }

  const handleReset = () => {
    setContactContent(originalContent)
  }

  const handleChange = (field, value) => {
    setContactContent({
      ...contactContent,
      [field]: value,
    })
  }

  const handleNestedChange = (section, field, value) => {
    setContactContent({
      ...contactContent,
      [section]: {
        ...contactContent[section],
        [field]: value,
      },
    })
  }

  const handleProjectTypeChange = (index, value) => {
    const newTypes = [...contactContent.projectTypes]
    newTypes[index] = value
    setContactContent({
      ...contactContent,
      projectTypes: newTypes,
    })
  }

  if (!isAuthenticated) {
    return <div>Loading...</div>
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-heading font-bold text-primary">Contact Page</h1>
            <p className="text-muted-foreground">Edit your contact information and form settings</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={handleReset}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </Button>
            <Button onClick={handleSave} className="bg-accent hover:bg-accent/90">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Edit Form */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Page Content</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="title">Page Title</Label>
                  <Input
                    id="title"
                    value={contactContent.title}
                    onChange={(e) => handleChange("title", e.target.value)}
                    placeholder="Contact page title"
                  />
                </div>

                <div>
                  <Label htmlFor="subtitle">Subtitle</Label>
                  <Input
                    id="subtitle"
                    value={contactContent.subtitle}
                    onChange={(e) => handleChange("subtitle", e.target.value)}
                    placeholder="Contact page subtitle"
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={contactContent.description}
                    onChange={(e) => handleChange("description", e.target.value)}
                    placeholder="Contact page description"
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Office Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Office Name</Label>
                  <Input
                    value={contactContent.office.name}
                    onChange={(e) => handleNestedChange("office", "name", e.target.value)}
                    placeholder="Office name"
                  />
                </div>

                <div>
                  <Label>Address</Label>
                  <Textarea
                    value={contactContent.office.address}
                    onChange={(e) => handleNestedChange("office", "address", e.target.value)}
                    placeholder="Office address"
                    rows={2}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Phone</Label>
                    <Input
                      value={contactContent.office.phone}
                      onChange={(e) => handleNestedChange("office", "phone", e.target.value)}
                      placeholder="Phone number"
                    />
                  </div>
                  <div>
                    <Label>Email</Label>
                    <Input
                      value={contactContent.office.email}
                      onChange={(e) => handleNestedChange("office", "email", e.target.value)}
                      placeholder="Email address"
                    />
                  </div>
                </div>

                <div>
                  <Label>Business Hours</Label>
                  <Input
                    value={contactContent.office.hours}
                    onChange={(e) => handleNestedChange("office", "hours", e.target.value)}
                    placeholder="Business hours"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Form Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Name Field Label</Label>
                    <Input
                      value={contactContent.formFields.nameLabel}
                      onChange={(e) => handleNestedChange("formFields", "nameLabel", e.target.value)}
                      placeholder="Name field label"
                    />
                  </div>
                  <div>
                    <Label>Email Field Label</Label>
                    <Input
                      value={contactContent.formFields.emailLabel}
                      onChange={(e) => handleNestedChange("formFields", "emailLabel", e.target.value)}
                      placeholder="Email field label"
                    />
                  </div>
                </div>

                <div>
                  <Label>Submit Button Text</Label>
                  <Input
                    value={contactContent.formFields.submitButtonText}
                    onChange={(e) => handleNestedChange("formFields", "submitButtonText", e.target.value)}
                    placeholder="Submit button text"
                  />
                </div>

                <div>
                  <Label>Project Types</Label>
                  <div className="space-y-2 mt-2">
                    {contactContent.projectTypes.map((type, index) => (
                      <Input
                        key={index}
                        value={type}
                        onChange={(e) => handleProjectTypeChange(index, e.target.value)}
                        placeholder={`Project type ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Preview */}
          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="text-center">
                  <h1 className="font-heading font-bold text-2xl text-primary mb-2">{contactContent.title}</h1>
                  <p className="text-accent font-medium mb-4">{contactContent.subtitle}</p>
                  <p className="text-muted-foreground">{contactContent.description}</p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-3">Office Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <MapPin className="h-4 w-4 text-accent mt-1" />
                      <div>
                        <p className="font-medium text-sm">{contactContent.office.name}</p>
                        <p className="text-sm text-muted-foreground">{contactContent.office.address}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="h-4 w-4 text-accent" />
                      <p className="text-sm">{contactContent.office.phone}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="h-4 w-4 text-accent" />
                      <p className="text-sm">{contactContent.office.email}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="h-4 w-4 text-accent" />
                      <p className="text-sm">{contactContent.office.hours}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-3">Contact Form Preview</h3>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-white p-2 rounded text-xs">{contactContent.formFields.nameLabel}</div>
                      <div className="bg-white p-2 rounded text-xs">{contactContent.formFields.emailLabel}</div>
                    </div>
                    <div className="bg-white p-2 rounded text-xs">Project Type Dropdown</div>
                    <div className="bg-white p-3 rounded text-xs">{contactContent.formFields.messageLabel}</div>
                    <button className="bg-accent text-white px-4 py-2 rounded text-xs w-full">
                      {contactContent.formFields.submitButtonText}
                    </button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
