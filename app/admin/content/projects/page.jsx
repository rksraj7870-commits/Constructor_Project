"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import AdminLayout from "@/components/admin-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Save, Plus, Trash2 } from "lucide-react"

export default function ProjectsContentPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Modern Office Complex",
      category: "Commercial",
      location: "Downtown District",
      year: "2023",
      description: "A state-of-the-art 15-story office building featuring sustainable design and modern amenities.",
      image: "/modern-office-exterior.png",
      featured: true,
    },
    {
      id: 2,
      title: "Luxury Residential Tower",
      category: "Residential",
      location: "Waterfront Area",
      year: "2023",
      description: "Premium 25-story residential tower with panoramic city and water views.",
      image: "/luxury-apartment-building.png",
      featured: true,
    },
    {
      id: 3,
      title: "Industrial Warehouse",
      category: "Industrial",
      location: "Industrial Park",
      year: "2022",
      description: "Large-scale warehouse facility with advanced logistics and distribution capabilities.",
      image: "/modern-warehouse.png",
      featured: false,
    },
  ])

  const categories = ["Commercial", "Residential", "Industrial", "Infrastructure"]

  useEffect(() => {
    const auth = localStorage.getItem("adminAuthenticated")
    if (auth === "true") {
      setIsAuthenticated(true)
      const saved = localStorage.getItem("projectsContent")
      if (saved) {
        setProjects(JSON.parse(saved))
      }
    } else {
      router.push("/admin")
    }
  }, [router])

  const handleSave = () => {
    localStorage.setItem("projectsContent", JSON.stringify(projects))
    alert("Projects content saved successfully!")
  }

  const handleProjectChange = (id, field, value) => {
    setProjects(projects.map((project) => (project.id === id ? { ...project, [field]: value } : project)))
  }

  const addProject = () => {
    const newProject = {
      id: Date.now(),
      title: "New Project",
      category: "Commercial",
      location: "Location",
      year: new Date().getFullYear().toString(),
      description: "Project description",
      image: "/construction-site-overview.png",
      featured: false,
    }
    setProjects([...projects, newProject])
  }

  const removeProject = (id) => {
    setProjects(projects.filter((project) => project.id !== id))
  }

  if (!isAuthenticated) {
    return <div>Loading...</div>
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-heading font-bold text-primary">Projects</h1>
            <p className="text-muted-foreground">Manage your project portfolio</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={addProject}>
              <Plus className="h-4 w-4 mr-2" />
              Add Project
            </Button>
            <Button onClick={handleSave} className="bg-accent hover:bg-accent/90">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Card key={project.id}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg">Project {project.id}</CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeProject(project.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Project Title</Label>
                    <Input
                      value={project.title}
                      onChange={(e) => handleProjectChange(project.id, "title", e.target.value)}
                      placeholder="Project title"
                    />
                  </div>
                  <div>
                    <Label>Category</Label>
                    <select
                      value={project.category}
                      onChange={(e) => handleProjectChange(project.id, "category", e.target.value)}
                      className="w-full mt-1 px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Location</Label>
                    <Input
                      value={project.location}
                      onChange={(e) => handleProjectChange(project.id, "location", e.target.value)}
                      placeholder="Project location"
                    />
                  </div>
                  <div>
                    <Label>Year</Label>
                    <Input
                      value={project.year}
                      onChange={(e) => handleProjectChange(project.id, "year", e.target.value)}
                      placeholder="Completion year"
                    />
                  </div>
                </div>

                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={project.description}
                    onChange={(e) => handleProjectChange(project.id, "description", e.target.value)}
                    placeholder="Project description"
                    rows={3}
                  />
                </div>

                <div>
                  <Label>Image URL</Label>
                  <Input
                    value={project.image}
                    onChange={(e) => handleProjectChange(project.id, "image", e.target.value)}
                    placeholder="Image path or URL"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id={`featured-${project.id}`}
                    checked={project.featured}
                    onChange={(e) => handleProjectChange(project.id, "featured", e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <Label htmlFor={`featured-${project.id}`}>Featured Project</Label>
                </div>

                {/* Preview */}
                <div className="border rounded-lg p-4 bg-gray-50">
                  <div className="aspect-video bg-gray-200 rounded mb-3 flex items-center justify-center text-sm text-gray-500">
                    Project Image Preview
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <h3 className="font-heading font-semibold">{project.title}</h3>
                      {project.featured && (
                        <span className="bg-accent text-white text-xs px-2 py-1 rounded">Featured</span>
                      )}
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{project.category}</span>
                      <span>{project.year}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{project.location}</p>
                    <p className="text-sm">{project.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  )
}
