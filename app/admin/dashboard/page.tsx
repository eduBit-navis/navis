"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  GraduationCap,
  BookOpen,
  TrendingUp,
  MapPin,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  Settings,
  UserPlus,
  Download,
  Bell,
  LogOut,
  Shield,
  WifiOff,
  Database,
} from "lucide-react"
import Link from "next/link"

export default function AdminDashboard() {
  const schools = [
    {
      id: 1,
      name: "Government Senior Secondary School, Nabha",
      students: 450,
      teachers: 18,
      activeUsers: 380,
      connectivity: "Good",
      lastSync: "2 hours ago",
      status: "active",
    },
    {
      id: 2,
      name: "Government High School, Bhadson",
      students: 320,
      teachers: 12,
      activeUsers: 280,
      connectivity: "Poor",
      lastSync: "1 day ago",
      status: "warning",
    },
    {
      id: 3,
      name: "Government Primary School, Amloh",
      students: 180,
      teachers: 8,
      activeUsers: 150,
      connectivity: "Offline",
      lastSync: "3 days ago",
      status: "offline",
    },
  ]

  const systemMetrics = [
    { label: "Total Students", value: "2,847", change: "+12%", trend: "up" },
    { label: "Active Teachers", value: "156", change: "+5%", trend: "up" },
    { label: "Schools Connected", value: "15", change: "0%", trend: "stable" },
    { label: "Course Completion", value: "78%", change: "+8%", trend: "up" },
  ]

  const recentAlerts = [
    {
      type: "warning",
      message: "3 schools haven't synced in 24+ hours",
      time: "2 hours ago",
      action: "Check connectivity",
    },
    {
      type: "info",
      message: "New course materials uploaded successfully",
      time: "4 hours ago",
      action: "Review content",
    },
    {
      type: "success",
      message: "Monthly backup completed",
      time: "1 day ago",
      action: "View report",
    },
    {
      type: "warning",
      message: "Low storage space on server",
      time: "2 days ago",
      action: "Manage storage",
    },
  ]

  const topPerformingSchools = [
    { name: "Govt. Sr. Sec. School, Nabha", completion: 92, students: 450 },
    { name: "Govt. High School, Rajpura", completion: 88, students: 380 },
    { name: "Govt. High School, Samana", completion: 85, students: 290 },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <Shield className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">NAVIS</span>
              </Link>
              <Badge variant="secondary" className="hidden sm:flex">
                Admin Panel
              </Badge>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold">System Overview</h1>
              <p className="text-muted-foreground">
                Monitor and manage the NAVIS education platform across all schools
              </p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
              <Button variant="outline">
                <Database className="h-4 w-4 mr-2" />
                Backup System
              </Button>
              <Button className="bg-accent hover:bg-accent/90">
                <UserPlus className="h-4 w-4 mr-2" />
                Add School
              </Button>
            </div>
          </div>

          {/* System Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {systemMetrics.map((metric, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold">{metric.value}</div>
                      <div className="text-xs text-muted-foreground">{metric.label}</div>
                    </div>
                    <div
                      className={`text-sm font-medium ${
                        metric.trend === "up"
                          ? "text-green-600"
                          : metric.trend === "down"
                            ? "text-red-600"
                            : "text-muted-foreground"
                      }`}
                    >
                      {metric.change}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Schools Overview */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Connected Schools</h2>
              <div className="space-y-4">
                {schools.map((school) => (
                  <Card key={school.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="font-semibold">{school.name}</h3>
                            <Badge
                              variant={
                                school.status === "active"
                                  ? "default"
                                  : school.status === "warning"
                                    ? "secondary"
                                    : "destructive"
                              }
                              className="text-xs"
                            >
                              {school.status === "active" ? (
                                <>
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Online
                                </>
                              ) : school.status === "warning" ? (
                                <>
                                  <AlertTriangle className="h-3 w-3 mr-1" />
                                  Warning
                                </>
                              ) : (
                                <>
                                  <WifiOff className="h-3 w-3 mr-1" />
                                  Offline
                                </>
                              )}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-3">
                            <div>
                              <div className="text-muted-foreground">Students</div>
                              <div className="font-medium">{school.students}</div>
                            </div>
                            <div>
                              <div className="text-muted-foreground">Teachers</div>
                              <div className="font-medium">{school.teachers}</div>
                            </div>
                            <div>
                              <div className="text-muted-foreground">Active Users</div>
                              <div className="font-medium text-green-600">{school.activeUsers}</div>
                            </div>
                            <div>
                              <div className="text-muted-foreground">Connectivity</div>
                              <div
                                className={`font-medium ${
                                  school.connectivity === "Good"
                                    ? "text-green-600"
                                    : school.connectivity === "Poor"
                                      ? "text-yellow-600"
                                      : "text-red-600"
                                }`}
                              >
                                {school.connectivity}
                              </div>
                            </div>
                          </div>
                          <div className="text-xs text-muted-foreground">Last sync: {school.lastSync}</div>
                        </div>
                        <div className="flex space-x-2 ml-4">
                          <Button variant="outline" size="sm">
                            <BarChart3 className="h-4 w-4 mr-1" />
                            Analytics
                          </Button>
                          <Button size="sm" className="bg-accent hover:bg-accent/90">
                            Manage
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* System Alerts */}
            <div>
              <h2 className="text-xl font-semibold mb-4">System Alerts</h2>
              <Card>
                <CardContent className="p-0">
                  <div className="divide-y divide-border">
                    {recentAlerts.map((alert, index) => (
                      <div key={index} className="p-4 hover:bg-muted/30 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-start space-x-3">
                            <div
                              className={`h-2 w-2 rounded-full mt-2 ${
                                alert.type === "warning"
                                  ? "bg-yellow-500"
                                  : alert.type === "success"
                                    ? "bg-green-500"
                                    : alert.type === "error"
                                      ? "bg-red-500"
                                      : "bg-blue-500"
                              }`}
                            />
                            <div className="flex-1">
                              <p className="text-sm font-medium">{alert.message}</p>
                              <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            {alert.action}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Top Performing Schools */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5" />
                  <span>Top Performers</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {topPerformingSchools.map((school, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium truncate">{school.name}</span>
                      <span className="text-accent">{school.completion}%</span>
                    </div>
                    <Progress value={school.completion} className="h-2" />
                    <div className="text-xs text-muted-foreground">{school.students} students</div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>System Management</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add New School
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <GraduationCap className="h-4 w-4 mr-2" />
                  Manage Teachers
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Course Management
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  System Reports
                </Button>
              </CardContent>
            </Card>

            {/* System Status */}
            <Card>
              <CardHeader>
                <CardTitle>System Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Server Status</span>
                  <Badge variant="default" className="bg-green-600">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Online
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Database</span>
                  <Badge variant="default" className="bg-green-600">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Healthy
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Backup Status</span>
                  <Badge variant="secondary">
                    <Clock className="h-3 w-3 mr-1" />
                    Scheduled
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Storage Usage</span>
                  <span className="text-sm font-medium">68%</span>
                </div>
                <Progress value={68} className="h-2" />
              </CardContent>
            </Card>

            {/* Regional Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5" />
                  <span>Regional Stats</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Nabha District</span>
                  <span className="font-medium">8 schools</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Patiala District</span>
                  <span className="font-medium">5 schools</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Fatehgarh Sahib</span>
                  <span className="font-medium">2 schools</span>
                </div>
                <div className="pt-2 border-t border-border">
                  <div className="flex justify-between text-sm font-medium">
                    <span>Total Coverage</span>
                    <span>15 schools</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
