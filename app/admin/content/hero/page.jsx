"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import AdminLayout from "@/components/admin-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Save, RotateCcw } from "lucide-react"

export default function HeroContentPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [heroContent, setHeroContent] = useState({
    title: "Building Excellence.",
    subtitle: "Shaping Skylines.",
    description:
      "Precision in every detail. Commitment in every build. From groundbreaking to final finish, our work stands the test of time.",
    primaryButtonText: "Start Your Project",
    secondaryButtonText: "View Our Work",
    trustIndicators: ["Licensed & Insured", "25+ Years Experience", "500+ Projects Completed"],
  })
  const [originalContent, setOriginalContent] = useState({})

  useEffect(() => {
    const auth = localStorage.getItem("adminAuthenticated")
    if (auth === "true") {
      setIsAuthenticated(true)
      // Load saved content from localStorage
      const saved = localStorage.getItem("heroContent")
      if (saved) {
        const parsedContent = JSON.parse(saved)
        setHeroContent(parsedContent)
        setOriginalContent(parsedContent)
      } else {
        setOriginalContent(heroContent)
      }
    } else {
      router.push("/admin")
    }
  }, [router])

  const handleSave = () => {
    localStorage.setItem("heroContent", JSON.stringify(heroContent))
    setOriginalContent(heroContent)
    alert("Hero section content saved successfully!")
  }

  const handleReset = () => {
    setHeroContent(originalContent)
  }

  const handleChange = (field, value) => {
    setHeroContent({
      ...heroContent,
      [field]: value,
    })
  }

  const handleTrustIndicatorChange = (index, value) => {
    const newIndicators = [...heroContent.trustIndicators]
    newIndicators[index] = value
    setHeroContent({
      ...heroContent,
      trustIndicators: newIndicators,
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
            <h1 className="text-3xl font-heading font-bold text-primary">Hero Section</h1>
            <p className="text-muted-foreground">Edit the main banner content on your homepage</p>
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
          <Card>
            <CardHeader>
              <CardTitle>Edit Content</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="title">Main Title</Label>
                <Input
                  id="title"
                  value={heroContent.title}
                  onChange={(e) => handleChange("title", e.target.value)}
                  placeholder="Main headline"
                />
              </div>

              <div>
                <Label htmlFor="subtitle">Subtitle (Accent Text)</Label>
                <Input
                  id="subtitle"
                  value={heroContent.subtitle}
                  onChange={(e) => handleChange("subtitle", e.target.value)}
                  placeholder="Highlighted subtitle"
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={heroContent.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  placeholder="Hero section description"
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="primaryButton">Primary Button Text</Label>
                  <Input
                    id="primaryButton"
                    value={heroContent.primaryButtonText}
                    onChange={(e) => handleChange("primaryButtonText", e.target.value)}
                    placeholder="Primary CTA"
                  />
                </div>
                <div>
                  <Label htmlFor="secondaryButton">Secondary Button Text</Label>
                  <Input
                    id="secondaryButton"
                    value={heroContent.secondaryButtonText}
                    onChange={(e) => handleChange("secondaryButtonText", e.target.value)}
                    placeholder="Secondary CTA"
                  />
                </div>
              </div>

              <div>
                <Label>Trust Indicators</Label>
                <div className="space-y-2 mt-2">
                  {heroContent.trustIndicators.map((indicator, index) => (
                    <Input
                      key={index}
                      value={indicator}
                      onChange={(e) => handleTrustIndicatorChange(index, e.target.value)}
                      placeholder={`Trust indicator ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Preview */}
          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-primary text-white p-8 rounded-lg">
                <div className="text-center">
                  <h1 className="font-heading font-bold text-3xl mb-2">
                    {heroContent.title}
                    <br />
                    <span className="text-accent">{heroContent.subtitle}</span>
                  </h1>
                  <p className="text-gray-200 mb-6 text-lg">{heroContent.description}</p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
                    <button className="bg-accent text-white px-6 py-3 rounded-md font-medium">
                      {heroContent.primaryButtonText}
                    </button>
                    <button className="border border-white text-white px-6 py-3 rounded-md font-medium">
                      {heroContent.secondaryButtonText}
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    {heroContent.trustIndicators.map((indicator, index) => (
                      <div key={index} className="flex items-center justify-center space-x-2">
                        <span className="w-2 h-2 bg-accent rounded-full"></span>
                        <span>{indicator}</span>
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
