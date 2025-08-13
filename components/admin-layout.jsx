"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Home, FileText, Settings, LogOut, Menu, X, ChevronDown, Eye, BarChart3 } from "lucide-react"

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [contentMenuOpen, setContentMenuOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  const handleLogout = () => {
    localStorage.removeItem("adminAuthenticated")
    router.push("/admin")
  }

  const navigation = [
    { name: "Dashboard", href: "/admin/dashboard", icon: Home },
    {
      name: "Content Management",
      icon: FileText,
      children: [
        { name: "Hero Section", href: "/admin/content/hero" },
        { name: "About Us", href: "/admin/content/about" },
        { name: "Services", href: "/admin/content/services" },
        { name: "Projects", href: "/admin/content/projects" },
        { name: "Contact Info", href: "/admin/content/contact" },
      ],
    },
    { name: "Logout", href: "/admin/settings", icon: Settings },
  ]

  const isActive = (href) => pathname === href

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" onClick={() => setSidebarOpen(false)}>
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm"></div>
        </div>
      )}
      <div className="flex gap-2">

      

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-72 min-h-96 bg-white shadow-2xl transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } transition-all duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 border-r border-gray-200`}
      >
        <div className="flex items-center justify-between h-20 px-6 bg-gradient-to-r from-primary to-gray-800 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-heading font-bold text-xl">BC</span>
            </div>
            <div>
              <span className="font-heading font-bold text-xl text-white">BuildCraft</span>
              <p className="text-xs text-gray-300 font-body">Admin Panel</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden text-white hover:bg-white/10"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="mt-8 px-4">
          <div className="space-y-2">
            {navigation.map((item) => (
              <div key={item.name}>
                {item.children ? (
                  <div>
                    <button
                      onClick={() => setContentMenuOpen(!contentMenuOpen)}
                      className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${
                        pathname.startsWith("/admin/content")
                          ? "bg-gradient-to-r from-accent to-accent/90 text-white shadow-lg"
                          : "text-gray-700 hover:bg-gray-100 hover:shadow-md"
                      }`}
                    >
                      <div className="flex items-center">
                        <item.icon className="mr-3 h-5 w-5 group-hover:scale-110 transition-transform" />
                        <span className="font-body">{item.name}</span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 transition-all duration-200 ${contentMenuOpen ? "rotate-180" : ""} group-hover:scale-110`}
                      />
                    </button>
                    {contentMenuOpen && (
                      <div className="mt-2 space-y-1 ml-4">
                        {item.children.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            className={`block pl-8 pr-4 py-2.5 text-sm rounded-lg transition-all duration-200 border-l-2 ${
                              isActive(child.href)
                                ? "bg-accent/10 text-accent font-medium border-accent shadow-sm"
                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 border-transparent hover:border-gray-300"
                            }`}
                          >
                            <span className="font-body">{child.name}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${
                      isActive(item.href)
                        ? "bg-gradient-to-r from-accent to-accent/90 text-white shadow-lg"
                        : "text-gray-700 hover:bg-gray-100 hover:shadow-md"
                    }`}
                  >
                    <item.icon className="mr-3 h-5 w-5 group-hover:scale-110 transition-transform" />
                    <span className="font-body">{item.name}</span>
                  </Link>
                )}
              </div>
            ))}
          </div>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200 bg-gradient-to-t from-gray-50 to-white">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open("/", "_blank")}
              className="flex items-center font-body border-accent/20 text-accent hover:bg-accent hover:text-white transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <Eye className="h-4 w-4 mr-2" />
              View Site
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-red-600 hover:text-red-700 hover:bg-red-50 transition-all duration-200 rounded-lg"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="w-full">
        <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200">
          <div className="flex items-center justify-between h-16 px-6">
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden hover:bg-gray-100 transition-colors"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5 text-accent" />
                <span className="text-sm font-medium text-gray-900 font-body">Admin Dashboard</span>
              </div>
            </div>
          </div>
        </div>

        <main className="p-6 min-h-screen">{children}</main>
      </div>

      </div>
    </div>
  )
}
