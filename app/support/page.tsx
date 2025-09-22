"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  GraduationCap,
  ArrowLeft,
  HelpCircle,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
  BookOpen,
  Users,
  Settings,
  Download,
  AlertCircle,
  CheckCircle,
} from "lucide-react"
import Link from "next/link"

export default function SupportPage() {
  const faqs = [
    {
      question: "How do I access courses offline?",
      answer:
        "Click the 'Download for Offline' button on any course page. Once downloaded, you can access all lessons without internet connection. Your progress will sync when you reconnect.",
    },
    {
      question: "What languages are courses available in?",
      answer:
        "Our courses are available in Punjabi, Hindi, and English. You can switch languages in your profile settings or select your preferred language when starting a course.",
    },
    {
      question: "I forgot my student ID or password. What should I do?",
      answer:
        "Contact your teacher or school administrator to reset your credentials. They can provide you with a new student ID or help reset your password.",
    },
    {
      question: "Why can't I access some lessons?",
      answer:
        "Lessons are unlocked progressively as you complete previous modules. This ensures you build skills step by step. Complete the current lesson to unlock the next one.",
    },
    {
      question: "How do I get my completion certificate?",
      answer:
        "Certificates are automatically generated when you complete all lessons in a course with a passing grade. You can download them from your student dashboard.",
    },
    {
      question: "The app is running slowly on my phone. What can I do?",
      answer:
        "Try closing other apps, clearing your browser cache, or downloading the offline version which runs faster on low-end devices.",
    },
  ]

  const supportCategories = [
    {
      icon: BookOpen,
      title: "Course Help",
      description: "Issues with lessons, assignments, or course content",
      topics: ["Can't access lessons", "Video not playing", "Assignment submission", "Progress not saving"],
    },
    {
      icon: Users,
      title: "Account Issues",
      description: "Login problems, password reset, profile updates",
      topics: ["Forgot password", "Can't log in", "Update profile", "Account locked"],
    },
    {
      icon: Settings,
      title: "Technical Support",
      description: "App performance, connectivity, device compatibility",
      topics: ["App crashes", "Slow performance", "Offline sync issues", "Device compatibility"],
    },
    {
      icon: Download,
      title: "Offline Learning",
      description: "Downloading courses, offline access, sync problems",
      topics: ["Download failed", "Offline content missing", "Sync not working", "Storage issues"],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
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

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            Support Center
          </Badge>
          <h1 className="text-4xl font-bold text-balance mb-6">
            How can we <span className="text-accent">help you?</span>
          </h1>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Get the support you need to make the most of your NAVIS learning experience. We're here to help students,
            teachers, and administrators.
          </p>
        </div>

        {/* Quick Help Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {supportCategories.map((category, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="text-center">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <category.icon className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-lg">{category.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{category.description}</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {category.topics.map((topic, topicIndex) => (
                    <div
                      key={topicIndex}
                      className="text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      • {topic}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* FAQ Section */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-start space-x-2">
                        <HelpCircle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                        <span>{faq.question}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{faq.answer}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageCircle className="h-5 w-5 text-accent" />
                  <span>Still Need Help?</span>
                </CardTitle>
                <p className="text-muted-foreground">
                  Can't find what you're looking for? Send us a message and we'll get back to you within 24 hours.
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="Enter your full name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email or Phone</Label>
                    <Input id="email" placeholder="Enter your contact information" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="school">School Name</Label>
                  <Input id="school" placeholder="Enter your school name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Issue Category</Label>
                  <select className="w-full h-10 px-3 py-2 text-sm border border-input bg-background rounded-md">
                    <option>Select a category</option>
                    <option>Course Help</option>
                    <option>Account Issues</option>
                    <option>Technical Support</option>
                    <option>Offline Learning</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Describe Your Issue</Label>
                  <Textarea
                    id="message"
                    placeholder="Please describe your issue in detail. Include any error messages you've seen."
                    rows={4}
                  />
                </div>
                <Button className="w-full bg-accent hover:bg-accent/90">Send Message</Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Mail className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <div className="font-medium">Email Support</div>
                    <div className="text-sm text-muted-foreground">the.navis.project@gmail.com</div>
                    <div className="text-xs text-muted-foreground">Response within 24 hours</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Phone className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <div className="font-medium">Phone Support</div>
                    <div className="text-sm text-muted-foreground">+91-92017 70995</div>
                    <div className="text-xs text-muted-foreground">Mon-Fri, 9 AM - 5 PM</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <div className="font-medium">Office Address</div>
                    <div className="text-sm text-muted-foreground">
                      VIT Chennai
                      <br />
                      Chennai, Tamil Nadu 6
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Support Hours */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5" />
                  <span>Support Hours</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Monday - Friday</span>
                  <span className="font-medium">9:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Saturday</span>
                  <span className="font-medium">10:00 AM - 2:00 PM</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Sunday</span>
                  <span className="text-muted-foreground">Closed</span>
                </div>
                <div className="pt-2 border-t border-border">
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-green-500" />
                    <span className="text-sm font-medium">Currently Online</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* System Status */}
            <Card>
              <CardHeader>
                <CardTitle>System Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Platform Status</span>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-green-600">Operational</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Course Delivery</span>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-green-600">Normal</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Offline Sync</span>
                  <div className="flex items-center space-x-1">
                    <AlertCircle className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm text-yellow-600">Delayed</span>
                  </div>
                </div>
                <div className="pt-2 border-t border-border">
                  <Link href="#" className="text-xs text-accent hover:underline">
                    View detailed status →
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Quick Tips */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Tips</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-lg bg-muted/30">
                  <h4 className="font-medium text-sm mb-1">Slow Internet?</h4>
                  <p className="text-xs text-muted-foreground">
                    Download courses for offline access to learn without interruption.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-muted/30">
                  <h4 className="font-medium text-sm mb-1">Can't Find a Course?</h4>
                  <p className="text-xs text-muted-foreground">
                    Use the search function or filter by language and difficulty level.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-muted/30">
                  <h4 className="font-medium text-sm mb-1">Progress Not Saving?</h4>
                  <p className="text-xs text-muted-foreground">
                    Make sure you're logged in and have a stable connection when completing lessons.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
