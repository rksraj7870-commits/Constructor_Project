"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import AdminLayout from "@/components/admin-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Save, Plus, Trash2, Building2, Hammer, Users, Award } from "lucide-react"

export default function ServicesContentPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [services, setServices] = useState([
    {
      id: 1,
      icon: "Building2",
      title: "Commercial Construction",
      description: "Office buildings, retail spaces, and industrial facilities built to the highest standards.",
    },
    {
      id: 2,
      icon: "Hammer",
      title: "Residential Building",
      description: "Custom homes and residential developments crafted with attention to every detail.",
    },
    {
      id: 3,
      icon: "Users",
      title: "Project Management",
      description: "End-to-end project coordination ensuring on-time, on-budget delivery.",
    },
    {
      id: 4,
      icon: "Award",
      title: "Quality Assurance",
      description: "Rigorous quality control processes and industry-leading safety standards.",
    },
  ])

  const iconOptions = {
    Building2: Building2,
    Hammer: Hammer,
    Users: Users,
    Award: Award,
  }

  useEffect(() => {
    const auth = localStorage.getItem("adminAuthenticated")
    if (auth === "true") {
      setIsAuthenticated(true)
      const saved = localStorage.getItem("servicesContent")
      if (saved) {
        setServices(JSON.parse(saved))
      }
    } else {
      router.push("/admin")
    }
  }, [router])

  const handleSave = () => {
    localStorage.setItem("servicesContent", JSON.stringify(services))
    alert("Services content saved successfully!")
  }

  const handleServiceChange = (id, field, value) => {
    setServices(services.map((service) => (service.id === id ? { ...service, [field]: value } : service)))
  }

  const addService = () => {
    const newService = {
      id: Date.now(),
      icon: "Building2",
      title: "New Service",
      description: "Service description",
    }
    setServices([...services, newService])
  }

  const removeService = (id) => {
    setServices(services.filter((service) => service.id !== id))
  }

  if (!isAuthenticated) {
    return <div>Loading...</div>
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-heading font-bold text-primary">Services</h1>
            <p className="text-muted-foreground">Manage your service offerings</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={addService}>
              <Plus className="h-4 w-4 mr-2" />
              Add Service
            </Button>
            <Button onClick={handleSave} className="bg-accent hover:bg-accent/90">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {services.map((service) => {
            const IconComponent = iconOptions[service.icon]
            return (
              <Card key={service.id}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-lg">Service {service.id}</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeService(service.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Icon</Label>
                    <select
                      value={service.icon}
                      onChange={(e) => handleServiceChange(service.id, "icon", e.target.value)}
                      className="w-full mt-1 px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      {Object.keys(iconOptions).map((iconName) => (
                        <option key={iconName} value={iconName}>
                          {iconName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <Label>Title</Label>
                    <Input
                      value={service.title}
                      onChange={(e) => handleServiceChange(service.id, "title", e.target.value)}
                      placeholder="Service title"
                    />
                  </div>

                  <div>
                    <Label>Description</Label>
                    <Textarea
                      value={service.description}
                      onChange={(e) => handleServiceChange(service.id, "description", e.target.value)}
                      placeholder="Service description"
                      rows={3}
                    />
                  </div>

                  {/* Preview */}
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                        {IconComponent && <IconComponent className="h-6 w-6 text-accent" />}
                      </div>
                      <h3 className="font-heading font-semibold text-lg mb-2">{service.title}</h3>
                      <p className="text-muted-foreground text-sm">{service.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </AdminLayout>
  )
}
