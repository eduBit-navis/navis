"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import {
  BookOpen,
  Clock,
  Users,
  Star,
  Search,
  Filter,
  Play,
  Download,
  GraduationCap,
  Globe,
  Smartphone,
  Wifi,
} from "lucide-react"
import Link from "next/link"

export default function CoursesPage() {
  const courses = [
    {
      id: 1,
      title: "Digital Literacy Basics",
      description: "Learn fundamental computer skills and digital safety for everyday use",
      level: "Beginner",
      duration: "4 weeks",
      lessons: 12,
      students: 1250,
      rating: 4.8,
      language: "Punjabi",
      offline: true,
      progress: 0,
      category: "Digital Skills",
      instructor: "Mrs. Simran Kaur",
      thumbnail: "/digital-literacy-computer-basics.jpg",
    },
    {
      id: 2,
      title: "Computer Fundamentals",
      description: "Understanding hardware, software, and basic computer operations",
      level: "Beginner",
      duration: "6 weeks",
      lessons: 15,
      students: 980,
      rating: 4.7,
      language: "Hindi",
      offline: true,
      progress: 45,
      category: "Computer Science",
      instructor: "Mr. Rajesh Kumar",
      thumbnail: "/computer-hardware-components.jpg",
    },
    {
      id: 3,
      title: "Basic Programming",
      description: "Introduction to programming concepts using simple visual tools",
      level: "Intermediate",
      duration: "8 weeks",
      lessons: 20,
      students: 650,
      rating: 4.6,
      language: "English",
      offline: false,
      progress: 20,
      category: "Programming",
      instructor: "Ms. Priya Sharma",
      thumbnail: "/programming-code-blocks-visual.jpg",
    },
    {
      id: 4,
      title: "Internet Safety & Ethics",
      description: "Stay safe online and understand digital citizenship",
      level: "Beginner",
      duration: "3 weeks",
      lessons: 10,
      students: 1100,
      rating: 4.9,
      language: "Punjabi",
      offline: true,
      progress: 0,
      category: "Digital Safety",
      instructor: "Mrs. Harpreet Kaur",
      thumbnail: "/internet-safety-shield-protection.jpg",
    },
    {
      id: 5,
      title: "Microsoft Office Basics",
      description: "Learn Word, Excel, and PowerPoint for school and work",
      level: "Beginner",
      duration: "5 weeks",
      lessons: 18,
      students: 850,
      rating: 4.5,
      language: "Hindi",
      offline: true,
      progress: 0,
      category: "Productivity",
      instructor: "Mr. Amit Singh",
      thumbnail: "/microsoft-office-documents-spreadsheet.jpg",
    },
    {
      id: 6,
      title: "Digital Communication",
      description: "Email, messaging, and professional online communication",
      level: "Beginner",
      duration: "4 weeks",
      lessons: 14,
      students: 720,
      rating: 4.4,
      language: "English",
      offline: false,
      progress: 0,
      category: "Communication",
      instructor: "Ms. Neha Gupta",
      thumbnail: "/email-communication-messaging.jpg",
    },
  ]

  const categories = [
    "All",
    "Digital Skills",
    "Computer Science",
    "Programming",
    "Digital Safety",
    "Productivity",
    "Communication",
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
                Course Catalog
              </Badge>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="outline" asChild>
                <Link href="/login">Sign In</Link>
              </Button>
              <Button className="bg-accent hover:bg-accent/90" asChild>
                <Link href="/student/dashboard">My Courses</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-balance mb-4">
            Explore Our <span className="text-accent">Course Catalog</span>
          </h1>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto mb-8">
            Discover interactive courses designed specifically for rural students. Learn at your own pace with offline
            support and local language options.
          </p>

          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search courses..." className="pl-10" />
            </div>
            <Button variant="outline" className="sm:w-auto bg-transparent">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map((category) => (
            <Button
              key={category}
              variant={category === "All" ? "default" : "outline"}
              size="sm"
              className={category === "All" ? "bg-accent hover:bg-accent/90" : ""}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Course Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Card key={course.id} className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={course.thumbnail || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge variant="secondary" className="bg-background/90 text-foreground">
                    {course.language}
                  </Badge>
                  {course.offline ? (
                    <Badge variant="secondary" className="bg-background/90 text-foreground">
                      <Download className="h-3 w-3 mr-1" />
                      Offline
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="bg-background/90">
                      <Wifi className="h-3 w-3 mr-1" />
                      Online
                    </Badge>
                  )}
                </div>
                {course.progress > 0 && (
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-background/90 rounded-lg p-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span>Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-1" />
                    </div>
                  </div>
                )}
              </div>

              <CardHeader className="pb-3">
                <div className="flex items-start justify-between mb-2">
                  <Badge variant="outline" className="text-xs">
                    {course.category}
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{course.rating}</span>
                  </div>
                </div>
                <CardTitle className="text-lg leading-tight">{course.title}</CardTitle>
                <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <BookOpen className="h-4 w-4" />
                        <span>{course.lessons} lessons</span>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {course.level}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-1 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{course.students.toLocaleString()} students</span>
                    </div>
                    <span className="text-xs text-muted-foreground">by {course.instructor}</span>
                  </div>

                  <div className="flex gap-2 pt-2">
                    {course.progress > 0 ? (
                      <Button className="flex-1 bg-accent hover:bg-accent/90" asChild>
                        <Link href={`/courses/${course.id}`}>
                          <Play className="h-4 w-4 mr-2" />
                          Continue
                        </Link>
                      </Button>
                    ) : (
                      <Button className="flex-1 bg-accent hover:bg-accent/90" asChild>
                        <Link href={`/courses/${course.id}`}>
                          <Play className="h-4 w-4 mr-2" />
                          Start Course
                        </Link>
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      Preview
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Section */}
        <div className="mt-16 py-12 border-t border-border/40">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-4">Why Choose NAVIS Courses?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our courses are specifically designed for rural students with limited connectivity and diverse learning
              needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Download className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Offline Learning</h3>
              <p className="text-sm text-muted-foreground">
                Download courses and learn without internet connectivity. Perfect for areas with poor network coverage.
              </p>
            </div>

            <div className="text-center">
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Globe className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Local Languages</h3>
              <p className="text-sm text-muted-foreground">
                Courses available in Punjabi, Hindi, and English to ensure better understanding and engagement.
              </p>
            </div>

            <div className="text-center">
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Smartphone className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Mobile Optimized</h3>
              <p className="text-sm text-muted-foreground">
                Works perfectly on basic smartphones and low-end devices commonly used in rural areas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
