"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import AdminLayout from "../../../components/admin-layout"
import { Button } from "../../../components/ui/button"
import { Input } from "../../../components/ui/input"
import { Textarea } from "../../../components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../components/ui/tabs"
import { Label } from "../../../components/ui/label"
import { Switch } from "../../../components/ui/switch"
import { Separator } from "../../../components/ui/separator"

export default function AdminSettings() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Site Configuration State
  const [siteConfig, setSiteConfig] = useState({
    siteName: "BuildCraft Construction",
    tagline: "Building Excellence Since 1995",
    description:
      "Professional construction services with over 25 years of experience in residential and commercial projects.",
    email: "info@buildcraft.com",
    phone: "+1 (555) 123-4567",
    address: "123 Construction Ave, Builder City, BC 12345",
  })

  // Social Media State
  const [socialMedia, setSocialMedia] = useState({
    facebook: "https://facebook.com/buildcraft",
    twitter: "https://twitter.com/buildcraft",
    linkedin: "https://linkedin.com/company/buildcraft",
    instagram: "https://instagram.com/buildcraft",
  })

  // SEO Settings State
  const [seoSettings, setSeoSettings] = useState({
    metaTitle: "BuildCraft Construction - Professional Building Services",
    metaDescription:
      "Leading construction company specializing in residential and commercial projects. Quality craftsmanship and reliable service.",
    keywords: "construction, building, residential, commercial, renovation, contractor",
  })

  // General Settings State
  const [generalSettings, setGeneralSettings] = useState({
    maintenanceMode: false,
    allowRegistration: true,
    emailNotifications: true,
    showTestimonials: true,
    showStats: true,
  })

  // Admin Account State
  const [adminAccount, setAdminAccount] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })

  useEffect(() => {
    const authStatus = localStorage.getItem("adminAuth")
    if (authStatus !== "true") {
      router.push("/admin")
      return
    }
    setIsAuthenticated(true)

    // Load saved settings
    const savedSiteConfig = localStorage.getItem("siteConfig")
    const savedSocialMedia = localStorage.getItem("socialMedia")
    const savedSeoSettings = localStorage.getItem("seoSettings")
    const savedGeneralSettings = localStorage.getItem("generalSettings")

    if (savedSiteConfig) setSiteConfig(JSON.parse(savedSiteConfig))
    if (savedSocialMedia) setSocialMedia(JSON.parse(savedSocialMedia))
    if (savedSeoSettings) setSeoSettings(JSON.parse(savedSeoSettings))
    if (savedGeneralSettings) setGeneralSettings(JSON.parse(savedGeneralSettings))
  }, [router])

  const handleSaveSettings = (settingsType) => {
    switch (settingsType) {
      case "site":
        localStorage.setItem("siteConfig", JSON.stringify(siteConfig))
        break
      case "social":
        localStorage.setItem("socialMedia", JSON.stringify(socialMedia))
        break
      case "seo":
        localStorage.setItem("seoSettings", JSON.stringify(seoSettings))
        break
      case "general":
        localStorage.setItem("generalSettings", JSON.stringify(generalSettings))
        break
      case "admin":
        if (adminAccount.newPassword !== adminAccount.confirmPassword) {
          alert("New passwords do not match!")
          return
        }
        if (adminAccount.newPassword.length < 6) {
          alert("Password must be at least 6 characters long!")
          return
        }
        // In a real app, you'd validate current password and update securely
        alert("Password updated successfully!")
        setAdminAccount({ currentPassword: "", newPassword: "", confirmPassword: "" })
        break
    }
    alert("Settings saved successfully!")
  }

  const handleResetSettings = (settingsType) => {
    switch (settingsType) {
      case "site":
        setSiteConfig({
          siteName: "BuildCraft Construction",
          tagline: "Building Excellence Since 1995",
          description:
            "Professional construction services with over 25 years of experience in residential and commercial projects.",
          email: "info@buildcraft.com",
          phone: "+1 (555) 123-4567",
          address: "123 Construction Ave, Builder City, BC 12345",
        })
        break
      case "social":
        setSocialMedia({
          facebook: "https://facebook.com/buildcraft",
          twitter: "https://twitter.com/buildcraft",
          linkedin: "https://linkedin.com/company/buildcraft",
          instagram: "https://instagram.com/buildcraft",
        })
        break
      case "seo":
        setSeoSettings({
          metaTitle: "BuildCraft Construction - Professional Building Services",
          metaDescription:
            "Leading construction company specializing in residential and commercial projects. Quality craftsmanship and reliable service.",
          keywords: "construction, building, residential, commercial, renovation, contractor",
        })
        break
      case "general":
        setGeneralSettings({
          maintenanceMode: false,
          allowRegistration: true,
          emailNotifications: true,
          showTestimonials: true,
          showStats: true,
        })
        break
    }
  }

  if (!isAuthenticated) {
    return <div>Loading...</div>
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-2">Manage your website configuration and preferences</p>
        </div>

        <Tabs defaultValue="site" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="site">Site Config</TabsTrigger>
            <TabsTrigger value="social">Social Media</TabsTrigger>
            <TabsTrigger value="seo">SEO Settings</TabsTrigger>
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="admin">Admin Account</TabsTrigger>
          </TabsList>

          {/* Site Configuration */}
          <TabsContent value="site">
            <Card>
              <CardHeader>
                <CardTitle>Site Configuration</CardTitle>
                <CardDescription>Update your website's basic information and contact details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="siteName">Site Name</Label>
                      <Input
                        id="siteName"
                        value={siteConfig.siteName}
                        onChange={(e) => setSiteConfig({ ...siteConfig, siteName: e.target.value })}
                        placeholder="Your company name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="tagline">Tagline</Label>
                      <Input
                        id="tagline"
                        value={siteConfig.tagline}
                        onChange={(e) => setSiteConfig({ ...siteConfig, tagline: e.target.value })}
                        placeholder="Your company tagline"
                      />
                    </div>
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={siteConfig.description}
                        onChange={(e) => setSiteConfig({ ...siteConfig, description: e.target.value })}
                        placeholder="Brief description of your company"
                        rows={4}
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={siteConfig.email}
                        onChange={(e) => setSiteConfig({ ...siteConfig, email: e.target.value })}
                        placeholder="contact@yourcompany.com"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        value={siteConfig.phone}
                        onChange={(e) => setSiteConfig({ ...siteConfig, phone: e.target.value })}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                    <div>
                      <Label htmlFor="address">Address</Label>
                      <Textarea
                        id="address"
                        value={siteConfig.address}
                        onChange={(e) => setSiteConfig({ ...siteConfig, address: e.target.value })}
                        placeholder="Your business address"
                        rows={3}
                      />
                    </div>
                  </div>
                </div>
                <Separator />
                <div className="flex gap-4">
                  <Button onClick={() => handleSaveSettings("site")}>Save Site Configuration</Button>
                  <Button variant="outline" onClick={() => handleResetSettings("site")}>
                    Reset to Default
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Social Media */}
          <TabsContent value="social">
            <Card>
              <CardHeader>
                <CardTitle>Social Media Links</CardTitle>
                <CardDescription>Update your social media profiles and links</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="facebook">Facebook</Label>
                    <Input
                      id="facebook"
                      value={socialMedia.facebook}
                      onChange={(e) => setSocialMedia({ ...socialMedia, facebook: e.target.value })}
                      placeholder="https://facebook.com/yourcompany"
                    />
                  </div>
                  <div>
                    <Label htmlFor="twitter">Twitter</Label>
                    <Input
                      id="twitter"
                      value={socialMedia.twitter}
                      onChange={(e) => setSocialMedia({ ...socialMedia, twitter: e.target.value })}
                      placeholder="https://twitter.com/yourcompany"
                    />
                  </div>
                  <div>
                    <Label htmlFor="linkedin">LinkedIn</Label>
                    <Input
                      id="linkedin"
                      value={socialMedia.linkedin}
                      onChange={(e) => setSocialMedia({ ...socialMedia, linkedin: e.target.value })}
                      placeholder="https://linkedin.com/company/yourcompany"
                    />
                  </div>
                  <div>
                    <Label htmlFor="instagram">Instagram</Label>
                    <Input
                      id="instagram"
                      value={socialMedia.instagram}
                      onChange={(e) => setSocialMedia({ ...socialMedia, instagram: e.target.value })}
                      placeholder="https://instagram.com/yourcompany"
                    />
                  </div>
                </div>
                <Separator />
                <div className="flex gap-4">
                  <Button onClick={() => handleSaveSettings("social")}>Save Social Media Links</Button>
                  <Button variant="outline" onClick={() => handleResetSettings("social")}>
                    Reset to Default
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* SEO Settings */}
          <TabsContent value="seo">
            <Card>
              <CardHeader>
                <CardTitle>SEO Settings</CardTitle>
                <CardDescription>Optimize your website for search engines</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="metaTitle">Meta Title</Label>
                    <Input
                      id="metaTitle"
                      value={seoSettings.metaTitle}
                      onChange={(e) => setSeoSettings({ ...seoSettings, metaTitle: e.target.value })}
                      placeholder="Your website title for search engines"
                    />
                  </div>
                  <div>
                    <Label htmlFor="metaDescription">Meta Description</Label>
                    <Textarea
                      id="metaDescription"
                      value={seoSettings.metaDescription}
                      onChange={(e) => setSeoSettings({ ...seoSettings, metaDescription: e.target.value })}
                      placeholder="Brief description for search engine results"
                      rows={3}
                    />
                  </div>
                  <div>
                    <Label htmlFor="keywords">Keywords</Label>
                    <Input
                      id="keywords"
                      value={seoSettings.keywords}
                      onChange={(e) => setSeoSettings({ ...seoSettings, keywords: e.target.value })}
                      placeholder="Comma-separated keywords"
                    />
                  </div>
                </div>
                <Separator />
                <div className="flex gap-4">
                  <Button onClick={() => handleSaveSettings("seo")}>Save SEO Settings</Button>
                  <Button variant="outline" onClick={() => handleResetSettings("seo")}>
                    Reset to Default
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* General Settings */}
          <TabsContent value="general">
            <Card>
              <CardHeader>
                <CardTitle>General Settings</CardTitle>
                <CardDescription>Configure general website behavior and features</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Maintenance Mode</Label>
                      <p className="text-sm text-gray-500">Enable to show maintenance page to visitors</p>
                    </div>
                    <Switch
                      checked={generalSettings.maintenanceMode}
                      onCheckedChange={(checked) =>
                        setGeneralSettings({ ...generalSettings, maintenanceMode: checked })
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Show Testimonials</Label>
                      <p className="text-sm text-gray-500">Display customer testimonials on the website</p>
                    </div>
                    <Switch
                      checked={generalSettings.showTestimonials}
                      onCheckedChange={(checked) =>
                        setGeneralSettings({ ...generalSettings, showTestimonials: checked })
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Show Statistics</Label>
                      <p className="text-sm text-gray-500">Display company statistics and achievements</p>
                    </div>
                    <Switch
                      checked={generalSettings.showStats}
                      onCheckedChange={(checked) => setGeneralSettings({ ...generalSettings, showStats: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Email Notifications</Label>
                      <p className="text-sm text-gray-500">Receive email notifications for form submissions</p>
                    </div>
                    <Switch
                      checked={generalSettings.emailNotifications}
                      onCheckedChange={(checked) =>
                        setGeneralSettings({ ...generalSettings, emailNotifications: checked })
                      }
                    />
                  </div>
                </div>
                <Separator />
                <div className="flex gap-4">
                  <Button onClick={() => handleSaveSettings("general")}>Save General Settings</Button>
                  <Button variant="outline" onClick={() => handleResetSettings("general")}>
                    Reset to Default
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Admin Account */}
          <TabsContent value="admin">
            <Card>
              <CardHeader>
                <CardTitle>Admin Account</CardTitle>
                <CardDescription>Update your admin account password and security settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4 max-w-md">
                  <div>
                    <Label htmlFor="currentPassword">Current Password</Label>
                    <Input
                      id="currentPassword"
                      type="password"
                      value={adminAccount.currentPassword}
                      onChange={(e) => setAdminAccount({ ...adminAccount, currentPassword: e.target.value })}
                      placeholder="Enter current password"
                    />
                  </div>
                  <div>
                    <Label htmlFor="newPassword">New Password</Label>
                    <Input
                      id="newPassword"
                      type="password"
                      value={adminAccount.newPassword}
                      onChange={(e) => setAdminAccount({ ...adminAccount, newPassword: e.target.value })}
                      placeholder="Enter new password"
                    />
                  </div>
                  <div>
                    <Label htmlFor="confirmPassword">Confirm New Password</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={adminAccount.confirmPassword}
                      onChange={(e) => setAdminAccount({ ...adminAccount, confirmPassword: e.target.value })}
                      placeholder="Confirm new password"
                    />
                  </div>
                </div>
                <Separator />
                <div className="flex gap-4">
                  <Button onClick={() => handleSaveSettings("admin")}>Update Password</Button>
                  <Button
                    variant="outline"
                    onClick={() => setAdminAccount({ currentPassword: "", newPassword: "", confirmPassword: "" })}
                  >
                    Clear Form
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}
