import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Target, Eye, Heart, Award, Shield, Zap, Mail, Linkedin, Phone } from "lucide-react"
import Image from "next/image"

export default function AboutPage() {
  const values = [
    {
      icon: Shield,
      title: "Safety First",
      description:
        "Safety is our top priority in every aspect of our operations, ensuring the highest standards of aviation safety.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "We strive for excellence in all our services, continuously improving and exceeding industry standards.",
    },
    {
      icon: Heart,
      title: "Integrity",
      description: "We conduct business with the highest level of integrity, transparency, and ethical standards.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description:
        "We embrace innovative technologies and solutions to enhance our aviation services and client experience.",
    },
  ]

  const milestones = [
    {
      year: "2008",
      title: "Company Founded",
      description:
        "AVIMAXX was established in the Kingdom of Bahrain with a vision to provide premium aviation services.",
    },
    {
      year: "2012",
      title: "Fleet Expansion",
      description: "Expanded our aircraft fleet and established partnerships with leading aviation manufacturers.",
    },
    {
      year: "2016",
      title: "Regional Growth",
      description: "Extended operations across the Middle East region, serving clients in multiple countries.",
    },
    {
      year: "2020",
      title: "Digital Innovation",
      description: "Implemented advanced digital systems for fleet management and customer service excellence.",
    },
    {
      year: "2024",
      title: "Industry Leadership",
      description: "Recognized as a leading aviation service provider with 500+ successful operations.",
    },
  ]

  const teamMembers = [
    {
      name: "Ahmed Al-Rashid",
      position: "Chief Executive Officer",
      image: "/professional-middle-eastern-ceo-in-aviation-suit.png",
      bio: "With over 20 years in aviation management, Ahmed leads AVIMAXX with a vision for excellence and innovation.",
      specialties: ["Strategic Leadership", "Aviation Management", "Business Development"],
      contact: { email: "ahmed@avimaxx.aero", linkedin: "#" },
    },
    {
      name: "Sarah Johnson",
      position: "Chief Operations Officer",
      image: "/professional-female-aviation-executive-portrait.png",
      bio: "Sarah brings 15 years of operational excellence in aviation, ensuring seamless service delivery.",
      specialties: ["Operations Management", "Safety Systems", "Quality Assurance"],
      contact: { email: "sarah@avimaxx.aero", linkedin: "#" },
    },
    {
      name: "Captain Mohammed Hassan",
      position: "Chief Pilot & Safety Officer",
      image: "/experienced-airline-pilot-in-uniform-portrait.png",
      bio: "A veteran pilot with 25 years of flying experience, ensuring the highest safety standards.",
      specialties: ["Flight Operations", "Safety Management", "Pilot Training"],
      contact: { email: "mohammed@avimaxx.aero", phone: "+973-XXXX-XXXX" },
    },
    {
      name: "Elena Rodriguez",
      position: "Head of Maintenance",
      image: "/female-aircraft-maintenance-engineer-portrait.png",
      bio: "Elena oversees all maintenance operations with expertise in modern aircraft systems and compliance.",
      specialties: ["Aircraft Maintenance", "Technical Operations", "Regulatory Compliance"],
      contact: { email: "elena@avimaxx.aero", linkedin: "#" },
    },
    {
      name: "David Chen",
      position: "Director of Customer Relations",
      image: "/professional-asian-aviation-manager-portrait.png",
      bio: "David ensures exceptional customer experience and manages client relationships across the region.",
      specialties: ["Customer Service", "Account Management", "Business Relations"],
      contact: { email: "david@avimaxx.aero", linkedin: "#" },
    },
    {
      name: "Fatima Al-Zahra",
      position: "Finance Director",
      image: "/professional-middle-eastern-female-executive.png",
      bio: "Fatima manages financial operations and strategic planning with expertise in aviation economics.",
      specialties: ["Financial Management", "Strategic Planning", "Risk Assessment"],
      contact: { email: "fatima@avimaxx.aero", linkedin: "#" },
    },
  ]

  const stats = [
    { number: "15+", label: "Years of Excellence" },
    { number: "500+", label: "Successful Operations" },
    { number: "25+", label: "Aircraft Managed" },
    { number: "50+", label: "Expert Team Members" },
  ]

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-background via-secondary/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground text-balance">About AVIMAXX</h1>
              <p className="text-xl text-muted-foreground text-pretty">
                Since 2008, AVIMAXX has been at the forefront of aviation excellence in the Kingdom of Bahrain,
                providing comprehensive aviation solutions that combine safety, efficiency, and reliability.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Our Services
                </Button>
                <Button variant="outline" size="lg">
                  Contact Us
                </Button>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/avimaxx-team-in-front-of-aircraft-hangar.png"
                alt="AVIMAXX Team"
                width={600}
                height={400}
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="p-8 border-l-4 border-l-primary">
              <CardHeader className="pb-4">
                <div className="flex items-center mb-4">
                  <Target className="h-8 w-8 text-primary mr-3" />
                  <CardTitle className="text-2xl">Our Mission</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-muted-foreground text-pretty">
                  To provide exceptional aviation services that exceed our clients' expectations while maintaining the
                  highest standards of safety, reliability, and professionalism in every aspect of our operations.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 border-l-4 border-l-accent">
              <CardHeader className="pb-4">
                <div className="flex items-center mb-4">
                  <Eye className="h-8 w-8 text-accent mr-3" />
                  <CardTitle className="text-2xl">Our Vision</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-muted-foreground text-pretty">
                  To be the leading aviation service provider in the Middle East, recognized for our innovation,
                  excellence, and commitment to advancing the aviation industry through superior service delivery.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              The principles that guide our decisions and shape our culture at AVIMAXX.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center group hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-pretty">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Journey</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Key milestones in AVIMAXX's growth and development over the years.
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-border"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                    <Card className="group hover:shadow-lg transition-all duration-300">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary" className="text-sm font-semibold">
                            {milestone.year}
                          </Badge>
                        </div>
                        <CardTitle className="text-xl">{milestone.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground text-pretty">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Timeline dot */}
                  <div className="relative z-10 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg"></div>

                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Meet Our Leadership Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Our experienced team of aviation professionals dedicated to delivering exceptional service.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <CardHeader>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-primary font-medium">{member.position}</CardDescription>
                </CardHeader>

                <CardContent>
                  <p className="text-muted-foreground mb-4 text-pretty">{member.bio}</p>

                  <div className="mb-4">
                    <h4 className="font-semibold text-sm text-foreground mb-2">Specialties</h4>
                    <div className="flex flex-wrap gap-1">
                      {member.specialties.map((specialty, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {member.contact.email && (
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        <Mail className="h-4 w-4 mr-1" />
                        Email
                      </Button>
                    )}
                    {member.contact.linkedin && (
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        <Linkedin className="h-4 w-4 mr-1" />
                        LinkedIn
                      </Button>
                    )}
                    {member.contact.phone && (
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        <Phone className="h-4 w-4 mr-1" />
                        Call
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">AVIMAXX by the Numbers</h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto text-pretty">
              Our achievements and milestones that demonstrate our commitment to excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
