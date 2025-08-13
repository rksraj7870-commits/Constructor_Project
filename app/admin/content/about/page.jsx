"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import AdminLayout from "@/components/admin-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Save, RotateCcw, Plus, Trash2 } from 'lucide-react'

export default function AboutContentPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [aboutContent, setAboutContent] = useState({
    title: "About BuildCraft Construction",
    subtitle: "Building Excellence Since 1998",
    description: "With over 25 years of experience in the construction industry, BuildCraft Construction has established itself as a leader in delivering high-quality commercial and residential projects. Our commitment to excellence, attention to detail, and customer satisfaction has made us the preferred choice for clients across the region.",
    mission: "To deliver exceptional construction services that exceed client expectations while maintaining the highest standards of quality, safety, and professionalism.",
    vision: "To be the most trusted and respected construction company, known for our innovation, integrity, and commitment to building lasting relationships.",
    values: [
      { title: "Quality", description: "We never compromise on the quality of our work" },
      { title: "Integrity", description: "Honest and transparent in all our dealings" },
      { title: "Safety", description: "Prioritizing safety in every project we undertake" },
      { title: "Innovation", description: "Embracing new technologies and construction methods" }
    ],
    stats: [
      { number: "500+", label: "Projects Completed" },
      { number: "25+", label: "Years Experience" },
      { number: "50+", label: "Expert Team Members" },
      { number: "98%", label: "Client Satisfaction" }
    ]
  })
  const [originalContent, setOriginalContent] = useState({})

  useEffect(() => {
    const auth = localStorage.getItem("adminAuthenticated")
    if (auth === "true") {
      setIsAuthenticated(true)
      const saved = localStorage.getItem("aboutContent")
      if (saved) {
        const parsedContent = JSON.parse(saved)
        setAboutContent(parsedContent)
        setOriginalContent(parsedContent)
      } else {
        setOriginalContent(aboutContent)
      }
    } else {
      router.push("/admin")
    }
  }, [router])

  const handleSave = () => {
    localStorage.setItem("aboutContent", JSON.stringify(aboutContent))
    setOriginalContent(aboutContent)
    alert("About page content saved successfully!")
  }

  const handleReset = () => {
    setAboutContent(originalContent)
  }

  const handleChange = (field, value) => {
    setAboutContent({
      ...aboutContent,
      [field]: value,
    })
  }

  const handleValueChange = (index, field, value) => {
    const newValues = [...aboutContent.values]
    newValues[index] = { ...newValues[index], [field]: value }
    setAboutContent({
      ...aboutContent,
      values: newValues,
    })
  }

  const handleStatChange = (index, field, value) => {
    const newStats = [...aboutContent.stats]
    newStats[index] = { ...newStats[index], [field]: value }
    setAboutContent({
      ...aboutContent,
      stats: newStats,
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
            <h1 className="text-3xl font-heading font-bold text-primary">About Page</h1>
            <p className="text-muted-foreground">Edit your company's about page content</p>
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
                <CardTitle>Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="title">Page Title</Label>
                  <Input
                    id="title"
                    value={aboutContent.title}
                    onChange={(e) => handleChange("title", e.target.value)}
                    placeholder="About page title"
                  />
                </div>

                <div>
                  <Label htmlFor="subtitle">Subtitle</Label>
                  <Input
                    id="subtitle"
                    value={aboutContent.subtitle}
                    onChange={(e) => handleChange("subtitle", e.target.value)}
                    placeholder="About page subtitle"
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={aboutContent.description}
                    onChange={(e) => handleChange("description", e.target.value)}
                    placeholder="Company description"
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="mission">Mission Statement</Label>
                  <Textarea
                    id="mission"
                    value={aboutContent.mission}
                    onChange={(e) => handleChange("mission", e.target.value)}
                    placeholder="Company mission"
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="vision">Vision Statement</Label>
                  <Textarea
                    id="vision"
                    value={aboutContent.vision}
                    onChange={(e) => handleChange("vision", e.target.value)}
                    placeholder="Company vision"
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Company Values</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {aboutContent.values.map((value, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Value Title</Label>
                        <Input
                          value={value.title}
                          onChange={(e) => handleValueChange(index, "title", e.target.value)}
                          placeholder="Value title"
                        />
                      </div>
                      <div>
                        <Label>Description</Label>
                        <Input
                          value={value.description}
                          onChange={(e) => handleValueChange(index, "description", e.target.value)}
                          placeholder="Value description"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {aboutContent.stats.map((stat, index) => (
                  <div key={index} className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Number</Label>
                      <Input
                        value={stat.number}
                        onChange={(e) => handleStatChange(index, "number", e.target.value)}
                        placeholder="Statistic number"
                      />
                    </div>
                    <div>
                      <Label>Label</Label>
                      <Input
                        value={stat.label}
                        onChange={(e) => handleStatChange(index, "label", e.target.value)}
                        placeholder="Statistic label"
                      />
                    </div>
                  </div>
                ))}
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
                  <h1 className="font-heading font-bold text-2xl text-primary mb-2">
                    {aboutContent.title}
                  </h1>
                  <p className="text-accent font-medium mb-4">{aboutContent.subtitle}</p>
                  <p className="text-muted-foreground">{aboutContent.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Mission</h3>
                    <p className="text-sm text-muted-foreground">{aboutContent.mission}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Vision</h3>
                    <p className="text-sm text-muted-foreground">{aboutContent.vision}</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Our Values</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {aboutContent.values.map((value, index) => (
                      <div key={index} className="text-center p-3 bg-gray-50 rounded">
                        <h4 className="font-medium text-sm">{value.title}</h4>
                        <p className="text-xs text-muted-foreground">{value.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">By the Numbers</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {aboutContent.stats.map((stat, index) => (
                      <div key={index} className="text-center p-3 bg-accent/10 rounded">
                        <div className="font-bold text-accent">{stat.number}</div>
                        <div className="text-xs text-muted-foreground">{stat.label}</div>
                      </div>
                    ))}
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
