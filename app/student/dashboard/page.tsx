"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  BookOpen,
  Clock,
  Trophy,
  Target,
  Play,
  CheckCircle,
  Star,
  Calendar,
  Download,
  Wifi,
  WifiOff,
  User,
  LogOut,
  Bell,
  Settings,
} from "lucide-react"
import Link from "next/link"

function useOnlineStatus() {
  // Fallback to true during SSR; in browser use navigator.onLine
  const getStatus = () =>
    typeof navigator !== "undefined" && typeof navigator.onLine === "boolean"
      ? navigator.onLine
      : true

  const [isOnline, setIsOnline] = useState<boolean>(getStatus())

  useEffect(() => {
    const update = () => setIsOnline(getStatus())
    window.addEventListener("online", update)
    window.addEventListener("offline", update)
    return () => {
      window.removeEventListener("online", update)
      window.removeEventListener("offline", update)
    }
  }, [])

  return isOnline
}

export default function StudentDashboard() {
  const isOnline = useOnlineStatus()

  const currentCourses = [
    {
      id: 1,
      title: "Digital Literacy Basics",
      progress: 75,
      totalLessons: 12,
      completedLessons: 9,
      nextLesson: "File Management",
      language: "Punjabi",
      offline: true,
    },
    {
      id: 2,
      title: "Computer Fundamentals",
      progress: 45,
      totalLessons: 15,
      completedLessons: 7,
      nextLesson: "Hardware Components",
      language: "Hindi",
      offline: true,
    },
    {
      id: 3,
      title: "Basic Programming",
      progress: 20,
      totalLessons: 20,
      completedLessons: 4,
      nextLesson: "Variables and Data Types",
      language: "English",
      offline: false,
    },
  ]

  const achievements = [
    { title: "First Steps", description: "Completed your first lesson", earned: true },
    { title: "Week Warrior", description: "7 days learning streak", earned: true },
    { title: "Quiz Master", description: "Scored 90% on 5 quizzes", earned: false },
    { title: "Course Completer", description: "Finished your first course", earned: false },
  ]

  const upcomingAssignments = [
    { title: "Digital Safety Quiz", dueDate: "Tomorrow", subject: "Digital Literacy" },
    { title: "Hardware Identification", dueDate: "Dec 28", subject: "Computer Fundamentals" },
    { title: "Practice Exercise", dueDate: "Dec 30", subject: "Basic Programming" },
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
                  <BookOpen className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">NAVIS</span>
              </Link>
              <Badge variant="secondary" className="hidden sm:flex">
                Student Portal
              </Badge>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm">
                {isOnline ? (
                  <>
                    <Wifi className="h-4 w-4 text-green-700" />
                    <span className="text-green-700">Online Mode</span>
                  </>
                ) : (
                  <>
                    <WifiOff className="h-4 w-4 text-red-700" />
                    <span className="text-red-700">Offline Mode</span>
                  </>
                )}
              </div>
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
          <div className="flex items-center space-x-4 mb-4">
            <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center">
              <User className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Welcome back, Rajveer!</h1>
              <p className="text-muted-foreground">Ready to continue your learning journey?</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Trophy className="h-5 w-5 text-accent" />
                  <div>
                    <div className="text-2xl font-bold">47</div>
                    <div className="text-xs text-muted-foreground">Points Earned</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Target className="h-5 w-5 text-accent" />
                  <div>
                    <div className="text-2xl font-bold">3</div>
                    <div className="text-xs text-muted-foreground">Courses Active</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-accent" />
                  <div>
                    <div className="text-2xl font-bold">12h</div>
                    <div className="text-xs text-muted-foreground">Time Spent</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  <div>
                    <div className="text-2xl font-bold">20</div>
                    <div className="text-xs text-muted-foreground">Lessons Done</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Continue Learning */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Continue Learning</h2>
              <div className="space-y-4">
                {currentCourses.map((course) => (
                  <Card key={course.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="font-semibold">{course.title}</h3>
                            <Badge variant="outline" className="text-xs">
                              {course.language}
                            </Badge>
                            {course.offline ? (
                              <Badge variant="secondary" className="text-xs">
                                <Download className="h-3 w-3 mr-1" />
                                Offline
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="text-xs">
                                <Wifi className="h-3 w-3 mr-1" />
                                Online
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">Next: {course.nextLesson}</p>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>
                                {course.completedLessons} of {course.totalLessons} lessons
                              </span>
                              <span>{course.progress}%</span>
                            </div>
                            <Progress value={course.progress} className="h-2" />
                          </div>
                        </div>
                        <Button className="ml-4 bg-accent hover:bg-accent/90">
                          <Play className="h-4 w-4 mr-2" />
                          Continue
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Achievements</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <Card key={index} className={achievement.earned ? "border-accent/50" : "opacity-60"}>
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`h-10 w-10 rounded-full flex items-center justify-center ${
                            achievement.earned ? "bg-accent/20" : "bg-muted"
                          }`}
                        >
                          {achievement.earned ? (
                            <Trophy className="h-5 w-5 text-accent" />
                          ) : (
                            <Star className="h-5 w-5 text-muted-foreground" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-medium">{achievement.title}</h3>
                          <p className="text-sm text-muted-foreground">{achievement.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Assignments */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5" />
                  <span>Upcoming</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingAssignments.map((assignment, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/30">
                    <div className="h-2 w-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm">{assignment.title}</h4>
                      <p className="text-xs text-muted-foreground">{assignment.subject}</p>
                      <p className="text-xs text-accent font-medium mt-1">Due: {assignment.dueDate}</p>
                    </div>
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
                  <BookOpen className="h-4 w-4 mr-2" />
                  Browse All Courses
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  Download for Offline
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Trophy className="h-4 w-4 mr-2" />
                  View All Achievements
                </Button>
              </CardContent>
            </Card>

            {/* Help & Support */}
            <Card>
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Having trouble with your lessons? Our support team is here to help.
                </p>
                <Button variant="outline" className="w-full bg-transparent">
                  Contact Support
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
