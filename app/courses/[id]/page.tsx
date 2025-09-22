"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Clock,
  Users,
  Star,
  Play,
  Download,
  CheckCircle,
  Lock,
  GraduationCap,
  ArrowLeft,
  Globe,
  Smartphone,
  Award,
} from "lucide-react"
import Link from "next/link"

export default function CourseDetailPage() {
  // Mock course data - in real app, this would come from params and API
  const course = {
    id: 1,
    title: "Digital Literacy Basics",
    description:
      "Master fundamental computer skills and digital safety practices essential for modern life. This comprehensive course covers everything from basic computer operations to internet safety, designed specifically for rural students with varying levels of technical experience.",
    level: "Beginner",
    duration: "4 weeks",
    lessons: 12,
    students: 1250,
    rating: 4.8,
    reviews: 324,
    language: "Punjabi",
    offline: true,
    progress: 0,
    category: "Digital Skills",
    instructor: {
      name: "Mrs. Simran Kaur",
      bio: "Experienced educator with 10+ years in rural digital literacy programs",
      avatar: "/teacher-profile-woman.jpg",
    },
    thumbnail: "/digital-literacy-computer-basics-classroom.jpg",
    whatYouWillLearn: [
      "Basic computer operations and file management",
      "Internet browsing and search techniques",
      "Email setup and communication",
      "Digital safety and privacy protection",
      "Online banking and digital payments basics",
      "Social media awareness and etiquette",
    ],
    requirements: [
      "Access to a computer or smartphone",
      "Basic reading skills in Punjabi or Hindi",
      "Willingness to learn and practice",
    ],
    modules: [
      {
        id: 1,
        title: "Getting Started with Computers",
        lessons: 3,
        duration: "45 min",
        completed: false,
        locked: false,
        topics: ["Computer basics", "Mouse and keyboard", "Desktop navigation"],
      },
      {
        id: 2,
        title: "File Management",
        lessons: 2,
        duration: "30 min",
        completed: false,
        locked: false,
        topics: ["Creating folders", "Saving files", "Organizing documents"],
      },
      {
        id: 3,
        title: "Internet Basics",
        lessons: 3,
        duration: "50 min",
        completed: false,
        locked: true,
        topics: ["Web browsers", "Search engines", "Bookmarks"],
      },
      {
        id: 4,
        title: "Email Communication",
        lessons: 2,
        duration: "35 min",
        completed: false,
        locked: true,
        topics: ["Email setup", "Sending messages", "Attachments"],
      },
      {
        id: 5,
        title: "Digital Safety",
        lessons: 2,
        duration: "40 min",
        completed: false,
        locked: true,
        topics: ["Password security", "Avoiding scams", "Privacy settings"],
      },
    ],
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/courses">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Courses
                </Link>
              </Button>
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">NAVIS</span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="outline" asChild>
                <Link href="/login">Sign In</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Course Header */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Badge variant="outline">{course.category}</Badge>
                <Badge variant="secondary">{course.language}</Badge>
                {course.offline && (
                  <Badge variant="secondary">
                    <Download className="h-3 w-3 mr-1" />
                    Offline Available
                  </Badge>
                )}
              </div>
              <h1 className="text-3xl font-bold text-balance mb-4">{course.title}</h1>
              <p className="text-lg text-muted-foreground text-pretty mb-6">{course.description}</p>

              <div className="flex items-center space-x-6 text-sm text-muted-foreground mb-6">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{course.rating}</span>
                  <span>({course.reviews} reviews)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>{course.students.toLocaleString()} students</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration}</span>
                </div>
                <Badge variant="secondary">{course.level}</Badge>
              </div>

              <div className="aspect-video rounded-lg overflow-hidden mb-8">
                <img
                  src={course.thumbnail || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* What You'll Learn */}
            <Card>
              <CardHeader>
                <CardTitle>What you'll learn</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-3">
                  {course.whatYouWillLearn.map((item, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <CheckCircle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Course Content */}
            <Card>
              <CardHeader>
                <CardTitle>Course Content</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {course.modules.length} modules • {course.lessons} lessons • {course.duration} total
                </p>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  {course.modules.map((module, index) => (
                    <div key={module.id} className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          {module.locked ? (
                            <Lock className="h-5 w-5 text-muted-foreground" />
                          ) : module.completed ? (
                            <CheckCircle className="h-5 w-5 text-accent" />
                          ) : (
                            <Play className="h-5 w-5 text-muted-foreground" />
                          )}
                          <div>
                            <h3 className="font-medium">{module.title}</h3>
                            <p className="text-sm text-muted-foreground">
                              {module.lessons} lessons • {module.duration}
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          disabled={module.locked}
                          className={module.locked ? "opacity-50" : ""}
                        >
                          {module.locked ? "Locked" : module.completed ? "Review" : "Start"}
                        </Button>
                      </div>
                      <div className="ml-8">
                        <div className="text-xs text-muted-foreground">Topics: {module.topics.join(" • ")}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Requirements */}
            <Card>
              <CardHeader>
                <CardTitle>Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {course.requirements.map((requirement, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground mt-2 flex-shrink-0" />
                      <span className="text-sm">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Enrollment Card */}
            <Card className="sticky top-4">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="text-2xl font-bold text-accent mb-2">Free Course</div>
                  <p className="text-sm text-muted-foreground">Supported by Punjab Education Department</p>
                </div>

                <div className="space-y-4">
                  <Button className="w-full bg-accent hover:bg-accent/90" size="lg">
                    <Play className="h-4 w-4 mr-2" />
                    Start Learning Now
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Download className="h-4 w-4 mr-2" />
                    Download for Offline
                  </Button>
                </div>

                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Duration</span>
                    <span className="font-medium">{course.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Lessons</span>
                    <span className="font-medium">{course.lessons}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Level</span>
                    <span className="font-medium">{course.level}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Language</span>
                    <span className="font-medium">{course.language}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Certificate</span>
                    <div className="flex items-center space-x-1">
                      <Award className="h-4 w-4 text-accent" />
                      <span className="font-medium">Yes</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Instructor */}
            <Card>
              <CardHeader>
                <CardTitle>Your Instructor</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start space-x-3">
                  <img
                    src={course.instructor.avatar || "/placeholder.svg"}
                    alt={course.instructor.name}
                    className="h-12 w-12 rounded-full"
                  />
                  <div>
                    <h3 className="font-medium">{course.instructor.name}</h3>
                    <p className="text-sm text-muted-foreground">{course.instructor.bio}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Features */}
            <Card>
              <CardHeader>
                <CardTitle>Course Features</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Download className="h-5 w-5 text-accent" />
                  <div>
                    <div className="font-medium text-sm">Offline Access</div>
                    <div className="text-xs text-muted-foreground">Download and learn anywhere</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Globe className="h-5 w-5 text-accent" />
                  <div>
                    <div className="font-medium text-sm">Local Language</div>
                    <div className="text-xs text-muted-foreground">Available in Punjabi</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Smartphone className="h-5 w-5 text-accent" />
                  <div>
                    <div className="font-medium text-sm">Mobile Friendly</div>
                    <div className="text-xs text-muted-foreground">Works on basic phones</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Award className="h-5 w-5 text-accent" />
                  <div>
                    <div className="font-medium text-sm">Certificate</div>
                    <div className="text-xs text-muted-foreground">Upon completion</div>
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
