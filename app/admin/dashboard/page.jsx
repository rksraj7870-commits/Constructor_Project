"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import AdminLayout from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Users, Building, FileText, TrendingUp, Eye } from "lucide-react"

export default function AdminDashboard() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const auth = localStorage.getItem("adminAuthenticated")
    if (auth === "true") {
      setIsAuthenticated(true)
    } else {
      router.push("/admin")
    }
  }, [router])

  if (!isAuthenticated) {
    return <div>Loading...</div>
  }

  const stats = [
    {
      title: "Total Projects",
      value: "127",
      change: "+12%",
      icon: Building,
      color: "text-blue-600",
    },
    {
      title: "Active Clients",
      value: "45",
      change: "+8%",
      icon: Users,
      color: "text-green-600",
    },
    {
      title: "Website Views",
      value: "8,432",
      change: "+23%",
      icon: Eye,
      color: "text-purple-600",
    },
    {
      title: "Content Updates",
      value: "18",
      change: "+5%",
      icon: FileText,
      color: "text-orange-600",
    },
  ]

  const recentActivity = [
    { action: "Updated hero section content", time: "2 hours ago" },
    { action: "Added new project to portfolio", time: "1 day ago" },
    { action: "Modified services description", time: "2 days ago" },
    { action: "Updated contact information", time: "3 days ago" },
    { action: "Changed about us content", time: "1 week ago" },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading font-bold text-primary">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening with your website.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-green-600 flex items-center mt-1">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {stat.change} from last month
                    </p>
                  </div>
                  <div className={`p-3 rounded-full bg-gray-100 ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart className="h-5 w-5 mr-2" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b last:border-b-0">
                    <p className="text-sm">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => router.push("/admin/content/hero")}
                  className="p-4 text-left border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <h3 className="font-semibold text-sm">Edit Hero Section</h3>
                  <p className="text-xs text-muted-foreground mt-1">Update homepage banner</p>
                </button>
                <button
                  onClick={() => router.push("/admin/content/services")}
                  className="p-4 text-left border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <h3 className="font-semibold text-sm">Manage Services</h3>
                  <p className="text-xs text-muted-foreground mt-1">Add or edit services</p>
                </button>
                <button
                  onClick={() => router.push("/admin/content/projects")}
                  className="p-4 text-left border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <h3 className="font-semibold text-sm">Update Projects</h3>
                  <p className="text-xs text-muted-foreground mt-1">Manage portfolio</p>
                </button>
                <button
                  onClick={() => router.push("/admin/content/about")}
                  className="p-4 text-left border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <h3 className="font-semibold text-sm">Edit About Us</h3>
                  <p className="text-xs text-muted-foreground mt-1">Update company info</p>
                </button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Website Preview */}
        <Card>
          <CardHeader>
            <CardTitle>Website Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-100 rounded-lg p-4 text-center">
              <p className="text-muted-foreground mb-4">Preview your live website</p>
              <button
                onClick={() => window.open("/", "_blank")}
                className="bg-accent text-white px-6 py-2 rounded-lg hover:bg-accent/90 transition-colors"
              >
                View Live Site
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
