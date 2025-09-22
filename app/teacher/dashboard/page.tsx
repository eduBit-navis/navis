"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Users,
  BookOpen,
  TrendingUp,
  Clock,
  CheckCircle,
  Plus,
  Download,
  FileText,
  BarChart3,
  Calendar,
  Bell,
  Settings,
  LogOut,
  GraduationCap,
} from "lucide-react"
import Link from "next/link"

export default function TeacherDashboard() {
  const classes = [
    {
      id: 1,
      name: "Class 8A - Digital Literacy",
      students: 32,
      activeStudents: 28,
      avgProgress: 68,
      completionRate: 85,
      language: "Punjabi",
    },
    {
      id: 2,
      name: "Class 9B - Computer Fundamentals",
      students: 29,
      activeStudents: 25,
      avgProgress: 45,
      completionRate: 72,
      language: "Hindi",
    },
    {
      id: 3,
      name: "Class 10A - Basic Programming",
      students: 26,
      activeStudents: 22,
      avgProgress: 32,
      completionRate: 58,
      language: "English",
    },
  ]

  const recentActivity = [
    {
      student: "Rajveer Singh",
      action: "Completed Digital Safety Quiz",
      score: "92%",
      time: "2 hours ago",
      class: "Class 8A",
    },
    {
      student: "Priya Kaur",
      action: "Started Hardware Components lesson",
      score: null,
      time: "3 hours ago",
      class: "Class 9B",
    },
    {
      student: "Arjun Sharma",
      action: "Submitted Programming Exercise",
      score: "78%",
      time: "5 hours ago",
      class: "Class 10A",
    },
    {
      student: "Simran Dhillon",
      action: "Completed File Management lesson",
      score: "95%",
      time: "1 day ago",
      class: "Class 8A",
    },
  ]

  const pendingTasks = [
    { task: "Grade Digital Safety Quizzes", count: 12, priority: "high" },
    { task: "Review Programming Assignments", count: 8, priority: "medium" },
    { task: "Update Course Materials", count: 3, priority: "low" },
    { task: "Send Progress Reports", count: 5, priority: "high" },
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
                  <GraduationCap className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">NAVIS</span>
              </Link>
              <Badge variant="secondary" className="hidden sm:flex">
                Teacher Portal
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
              <h1 className="text-2xl font-bold">Welcome back, Mrs. Kaur!</h1>
              <p className="text-muted-foreground">Here's what's happening with your classes today</p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Reports
              </Button>
              <Button className="bg-accent hover:bg-accent/90">
                <Plus className="h-4 w-4 mr-2" />
                Create Assignment
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-accent" />
                  <div>
                    <div className="text-2xl font-bold">87</div>
                    <div className="text-xs text-muted-foreground">Total Students</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-accent" />
                  <div>
                    <div className="text-2xl font-bold">75</div>
                    <div className="text-xs text-muted-foreground">Active This Week</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  <div>
                    <div className="text-2xl font-bold">72%</div>
                    <div className="text-xs text-muted-foreground">Avg Completion</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-accent" />
                  <div>
                    <div className="text-2xl font-bold">23</div>
                    <div className="text-xs text-muted-foreground">Pending Tasks</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Class Overview */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Your Classes</h2>
              <div className="space-y-4">
                {classes.map((classItem) => (
                  <Card key={classItem.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="font-semibold">{classItem.name}</h3>
                            <Badge variant="outline" className="text-xs">
                              {classItem.language}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <div className="text-muted-foreground">Students</div>
                              <div className="font-medium">{classItem.students}</div>
                            </div>
                            <div>
                              <div className="text-muted-foreground">Active</div>
                              <div className="font-medium text-green-600">{classItem.activeStudents}</div>
                            </div>
                            <div>
                              <div className="text-muted-foreground">Avg Progress</div>
                              <div className="font-medium">{classItem.avgProgress}%</div>
                            </div>
                            <div>
                              <div className="text-muted-foreground">Completion</div>
                              <div className="font-medium">{classItem.completionRate}%</div>
                            </div>
                          </div>
                          <div className="mt-3">
                            <Progress value={classItem.avgProgress} className="h-2" />
                          </div>
                        </div>
                        <div className="flex space-x-2 ml-4">
                          <Button variant="outline" size="sm">
                            <BarChart3 className="h-4 w-4 mr-1" />
                            Analytics
                          </Button>
                          <Button size="sm" className="bg-accent hover:bg-accent/90">
                            View Class
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Recent Student Activity</h2>
              <Card>
                <CardContent className="p-0">
                  <div className="divide-y divide-border">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="p-4 hover:bg-muted/30 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-medium">{activity.student}</span>
                              <Badge variant="outline" className="text-xs">
                                {activity.class}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{activity.action}</p>
                          </div>
                          <div className="text-right">
                            {activity.score && (
                              <div className="text-sm font-medium text-accent mb-1">{activity.score}</div>
                            )}
                            <div className="text-xs text-muted-foreground">{activity.time}</div>
                          </div>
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
            {/* Pending Tasks */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>Pending Tasks</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {pendingTasks.map((task, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{task.task}</h4>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge
                          variant={
                            task.priority === "high"
                              ? "destructive"
                              : task.priority === "medium"
                                ? "default"
                                : "secondary"
                          }
                          className="text-xs"
                        >
                          {task.priority}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{task.count} items</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Assignment
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Generate Reports
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Manage Course Content
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Users className="h-4 w-4 mr-2" />
                  Student Progress
                </Button>
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5" />
                  <span>Upcoming</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-lg bg-muted/30">
                  <h4 className="font-medium text-sm">Parent-Teacher Meeting</h4>
                  <p className="text-xs text-muted-foreground">Tomorrow, 2:00 PM</p>
                </div>
                <div className="p-3 rounded-lg bg-muted/30">
                  <h4 className="font-medium text-sm">Digital Literacy Assessment</h4>
                  <p className="text-xs text-muted-foreground">Dec 28, 10:00 AM</p>
                </div>
                <div className="p-3 rounded-lg bg-muted/30">
                  <h4 className="font-medium text-sm">Teacher Training Workshop</h4>
                  <p className="text-xs text-muted-foreground">Dec 30, 9:00 AM</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
