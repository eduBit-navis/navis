"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  GraduationCap,
  MapPin,
  Users,
  BookOpen,
  Target,
  Heart,
  Award,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Prashant Kumar jha",
      role: "Team Lead",
      bio: "Professional software developer with 10+ years of experience.",
      image: "https://avatars.githubusercontent.com/u/72248353?v=4",
    },
    {
      name: "Garv Mukesh Goyal",
      role: "Co Lead",
      bio: "Experienced backend developer with 3+ years of experience in building scalable and secure backend systems and android apps",
      image: "/garv.jpeg",
    },
    {
      name: "Navya Trivedi",
      role: "Technology Coordinator",
      bio: "Software engineer dedicated to building accessible educational platforms",
      image: "/navya.jpeg?key=team=3",
    },
    {
      name: "Sneha Dash",
      role: "Frontend Developer",
      image:
        "https://media.licdn.com/dms/image/v2/D4D03AQHnINr_zvBfFw/profile-displayphoto-scale_400_400/B4DZlAw_jEIcAg-/0/1757728210155?e=1761177600&v=beta&t=dnBLdWurcyBs-PSCqAC1EL4KLi4GR8HwoNzZzT4PB3I",
    },
    {
      name: "Sandeep Kumar",
      role: "Human Resources",
      image: "/sandeep.jpeg",
    },
    {
      name: "Shreyashree Tiwari",
      role: "Community Manager",
      image: "/shreyashree.jpeg",
    },
  ];

  const milestones = [{ year: "2025", event: "Founded" }];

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
              <Button className="bg-accent hover:bg-accent/90" asChild>
                <Link href="/courses">Explore Courses</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            About NAVIS
          </Badge>
          <h1 className="text-4xl font-bold text-balance mb-6">
            Bridging the Digital Divide in{" "}
            <span className="text-accent">Rural Punjab</span>
          </h1>
          <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
            NAVIS (Next-gen Academy for Virtual Intelligence & Skills) is
            transforming education in rural areas by providing accessible,
            offline-capable digital learning experiences designed specifically
            for government schools in Nabha and surrounding regions.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="h-6 w-6 text-accent" />
                <span>Our Mission</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                To provide equitable access to quality digital education for
                rural students, empowering them with essential 21st-century
                skills regardless of their geographic location or economic
                background. We believe every student deserves the opportunity to
                thrive in our increasingly digital world.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Heart className="h-6 w-6 text-accent" />
                <span>Our Vision</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                A future where rural students in Punjab have the same digital
                opportunities as their urban counterparts, creating a generation
                of digitally literate citizens who can contribute meaningfully
                to India's growing technology sector and digital economy.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Problem Statement */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">
            The Challenge We're Addressing
          </h2>
          <Card className="bg-muted/30">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold mb-4 text-accent">
                    Infrastructure Challenges
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Limited internet connectivity in rural areas</li>
                    <li>• Outdated computer infrastructure in schools</li>
                    <li>• Lack of reliable electricity supply</li>
                    <li>• Insufficient technical support and maintenance</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-4 text-accent">
                    Educational Gaps
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Low digital literacy among students and teachers</li>
                    <li>• Language barriers in accessing digital content</li>
                    <li>• Limited access to quality educational resources</li>
                    <li>
                      • Growing gap between rural and urban education standards
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Our Solution */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">
            Our Innovative Solution
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Offline-First Design</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Complete courses work without internet, syncing when
                  connection is available. Perfect for areas with unreliable
                  connectivity.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Local Language Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Interactive lessons in Punjabi, Hindi, and English to ensure
                  better comprehension and cultural relevance.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <Award className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Teacher Empowerment</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Comprehensive training and dashboard tools that help educators
                  integrate digital learning effectively.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Impact Statistics */}
        {/*
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">
            Our Impact So Far
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-accent mb-2">15+</div>
                <div className="text-sm text-muted-foreground">
                  Schools Connected
                </div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-accent mb-2">
                  2,400+
                </div>
                <div className="text-sm text-muted-foreground">
                  Students Enrolled
                </div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-accent mb-2">150+</div>
                <div className="text-sm text-muted-foreground">
                  Teachers Trained
                </div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-accent mb-2">85%</div>
                <div className="text-sm text-muted-foreground">
                  Skill Improvement
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        */}

        {/* Timeline */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">Our Journey</h2>
          <Card>
            <CardContent className="p-8">
              <div className="space-y-6">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                      <div className="h-3 w-3 rounded-full bg-accent" />
                    </div>
                    <div>
                      <div className="font-semibold text-accent">
                        {milestone.year}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {milestone.event}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="h-24 w-24 rounded-full mx-auto mb-4"
                  />
                  <h3 className="font-semibold mb-1">{member.name}</h3>
                  <p className="text-sm text-accent mb-3">{member.role}</p>
                  <p className="text-xs text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Partnership */}
        <div className="mb-16">
          <Card className="bg-accent/5 border-accent/20">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">
                Partnership with Punjab Education Department
              </h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                NAVIS will be supported by the Punjab Education Department as
                part of their initiative to modernize rural education and bridge
                the digital divide across the state.
              </p>
              <div className="flex items-center justify-center space-x-2">
                <MapPin className="h-5 w-5 text-accent" />
                <a href="https://maps.app.goo.gl/KgnHGVeBSekrfM2WA">
                  <span className="font-medium">Nabha, Punjab, India</span>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Join Our Mission</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Whether you're a student, teacher, or school administrator, you can
            be part of transforming rural education in Punjab.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-accent hover:bg-accent/90" asChild>
              <Link href="/courses">Start Learning Today</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/support">Get Support</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
