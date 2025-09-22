import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Users,
  Globe,
  Smartphone,
  Wifi,
  GraduationCap,
  ChevronRight,
  Play,
  Star,
  Award,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">NAVIS</span>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <Link
                href="#features"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Features
              </Link>
              <Link
                href="#impact"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Impact
              </Link>
              <Link
                href="/about"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                About
              </Link>
              <Button variant="outline" size="sm" asChild>
                <Link href="/login">Teacher Login</Link>
              </Button>
              <Button
                size="sm"
                className="bg-accent hover:bg-accent/90"
                asChild
              >
                <Link href="/login">Student Access</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  Next-gen Academy for Virtual Intelligence & Skills
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance leading-tight">
                  {"Empowering rural education through "}
                  <span className="text-accent">digital innovation</span>
                </h1>
                <p className="text-xl text-muted-foreground text-pretty max-w-2xl">
                  {
                    "Bridging the digital divide in Nabha and surrounding rural areas. Interactive learning platform designed for low-connectivity environments and diverse learning needs."
                  }
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  asChild
                >
                  <Link href="/courses">
                    Start Learning
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg">
                  <Play className="mr-2 h-4 w-4" />
                  Watch Demo
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <Card className="animate-float">
                  <CardHeader className="pb-3">
                    <div className="flex items-center space-x-2">
                      <BookOpen className="h-5 w-5 text-accent" />
                      <CardTitle className="text-sm">
                        Digital Literacy
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">85%</div>
                    <p className="text-xs text-muted-foreground">
                      Improvement Rate
                    </p>
                  </CardContent>
                </Card>
                <Card
                  className="animate-float"
                  style={{ animationDelay: "0.5s" }}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center space-x-2">
                      <Users className="h-5 w-5 text-accent" />
                      <CardTitle className="text-sm">Active Students</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">Enrolling...</div>
                    <p className="text-xs text-muted-foreground">
                      Across multiple schools
                    </p>
                  </CardContent>
                </Card>
                <Card
                  className="animate-float"
                  style={{ animationDelay: "1s" }}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center space-x-2">
                      <Globe className="h-5 w-5 text-accent" />
                      <CardTitle className="text-sm">Offline Access</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">100%</div>
                    <p className="text-xs text-muted-foreground">
                      Content Available
                    </p>
                  </CardContent>
                </Card>
                <Card
                  className="animate-float"
                  style={{ animationDelay: "1.5s" }}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center space-x-2">
                      <Award className="h-5 w-5 text-accent" />
                      <CardTitle className="text-sm">Completion Rate</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">~70%</div>
                    <p className="text-xs text-muted-foreground">
                      Course Success
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-balance">
              {"Built for rural schools, "}
              <span className="text-accent">designed for success</span>
            </h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              {
                "Every feature is crafted to work seamlessly in low-connectivity environments while delivering engaging educational experiences."
              }
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Wifi className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Offline-First Design</CardTitle>
                <CardDescription>
                  {
                    "Complete lessons and activities work without internet. Sync when connection is available."
                  }
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Globe className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Local Language Support</CardTitle>
                <CardDescription>
                  {
                    "Interactive lessons in Punjabi, Hindi, and English to improve engagement and comprehension."
                  }
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Smartphone className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Low-End Device Optimized</CardTitle>
                <CardDescription>
                  {
                    "Runs smoothly on basic smartphones and older computers with minimal system requirements."
                  }
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <BookOpen className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Interactive Learning Modules</CardTitle>
                <CardDescription>
                  {
                    "Gamified lessons, quizzes, and hands-on activities that make learning engaging and memorable."
                  }
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Teacher Dashboard</CardTitle>
                <CardDescription>
                  {
                    "Comprehensive tools for tracking student progress, managing assignments, and generating reports."
                  }
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Progress Analytics</CardTitle>
                <CardDescription>
                  {
                    "Real-time insights into learning patterns, skill development, and areas needing attention."
                  }
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-bold text-balance">
                  {"Transforming education in "}
                  <span className="text-accent">rural Punjab</span>
                </h2>
                <p className="text-lg text-muted-foreground text-pretty">
                  {
                    "NAVIS addresses the critical gap in digital education infrastructure, ensuring that geography doesn't determine educational opportunity."
                  }
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <Star className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">
                      Bridging the Digital Divide
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {
                        "Providing equal access to quality digital education resources regardless of internet connectivity or device limitations."
                      }
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <Star className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Empowering Teachers</h3>
                    <p className="text-muted-foreground text-sm">
                      {
                        "Comprehensive training and tools that help educators integrate digital learning into their teaching methods effectively."
                      }
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <Star className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Future-Ready Skills</h3>
                    <p className="text-muted-foreground text-sm">
                      {
                        "Preparing students with essential digital literacy and 21st-century skills for better employment opportunities."
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <Card className="text-center p-6">
                  <div className="text-3xl font-bold text-accent mb-2">15+</div>
                  <div className="text-sm text-muted-foreground">
                    Schools Connected
                  </div>
                </Card>
                <Card className="text-center p-6">
                  <div className="text-3xl font-bold text-accent mb-2">
                    150+
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Teachers Trained
                  </div>
                </Card>
              </div>
              <div className="space-y-6 mt-8">
                <Card className="text-center p-6">
                  <div className="text-3xl font-bold text-accent mb-2">
                    2,400+
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Students Enrolled
                  </div>
                </Card>
                <Card className="text-center p-6">
                  <div className="text-3xl font-bold text-accent mb-2">85%</div>
                  <div className="text-sm text-muted-foreground">
                    Skill Improvement
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-balance">
                {"Ready to transform education in your school?"}
              </h2>
              <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
                {
                  "Join the growing network of schools using NAVIS to provide world-class digital education to rural students."
                }
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                asChild
              >
                <Link href="/courses">
                  Get Started Today
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/support">Schedule Demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">NAVIS</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {
                  "Next-gen Academy for Virtual Intelligence & Skills - Empowering rural education through digital innovation."
                }
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Platform</h3>
              <div className="space-y-2 text-sm">
                <Link
                  href="/student/dashboard"
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  Student Portal
                </Link>
                <Link
                  href="/teacher/dashboard"
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  Teacher Dashboard
                </Link>
                <Link
                  href="/admin/dashboard"
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  Admin Panel
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Resources</h3>
              <div className="space-y-2 text-sm">
                <Link
                  href="/courses"
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  Course Catalog
                </Link>
                <Link
                  href="/about"
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  About NAVIS
                </Link>
                <Link
                  href="/support"
                  className="block text-muted-foreground hover:text-foreground transition-colors"
                >
                  Support Center
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Contact</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Punjab Education Department</p>
                <p>Nabha, Punjab, India</p>
                <p>support@navis-edu.in</p>
              </div>
            </div>
          </div>

          <div className="border-t border-border/40 mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>
              © 2025 NAVIS - Next-gen Academy for Virtual Intelligence &
              Skills. Built for rural schools, designed for success.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
