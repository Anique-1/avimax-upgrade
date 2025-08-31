import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plane, Shield, Clock, Users, Wrench, FileText, Headphones, Award, CheckCircle, ArrowRight } from "lucide-react"
import Image from "next/image"

export default function ServicesPage() {
  const mainServices = [
    {
      icon: Plane,
      title: "Aircraft Management",
      description: "Complete end-to-end aircraft management services ensuring optimal performance and compliance.",
      image: "/aircraft-management-operations-center.png",
      features: [
        "Fleet Management",
        "Operational Planning",
        "Performance Monitoring",
        "Cost Optimization",
        "Regulatory Compliance",
      ],
      price: "Custom Quote",
    },
    {
      icon: Shield,
      title: "Safety & Compliance",
      description: "Comprehensive safety management and regulatory compliance services for aviation operations.",
      image: "/aviation-safety-training-classroom.png",
      features: [
        "Safety Management Systems",
        "Risk Assessment",
        "Audit Services",
        "Training Programs",
        "Documentation Management",
      ],
      price: "From $5,000",
    },
    {
      icon: Wrench,
      title: "Maintenance Services",
      description: "Professional aircraft maintenance services with certified technicians and quality assurance.",
      image: "/aircraft-maintenance-technicians-working.png",
      features: [
        "Scheduled Maintenance",
        "Unscheduled Repairs",
        "Component Overhaul",
        "Inspection Services",
        "Parts Management",
      ],
      price: "Hourly Rates",
    },
    {
      icon: Users,
      title: "Crew Management",
      description: "Complete crew management solutions including scheduling, training, and certification tracking.",
      image: "/flight-crew-briefing-room.png",
      features: [
        "Crew Scheduling",
        "Training Coordination",
        "Certification Management",
        "Performance Tracking",
        "Compliance Monitoring",
      ],
      price: "Monthly Plans",
    },
  ]

  const additionalServices = [
    {
      icon: FileText,
      title: "Documentation Services",
      description: "Complete aircraft documentation and record management services.",
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Round-the-clock technical and operational support services.",
    },
    {
      icon: Award,
      title: "Consulting Services",
      description: "Expert aviation consulting for operational efficiency and growth.",
    },
    {
      icon: Clock,
      title: "Emergency Response",
      description: "Rapid response services for aircraft emergencies and AOG situations.",
    },
  ]

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-background via-secondary/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="relative w-full h-64 md:h-80 mb-8 rounded-2xl overflow-hidden">
              <Image
                src="/avimaxx-services-overview-hangar.png"
                alt="AVIMAXX Aviation Services Overview"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="text-center text-white">
                  <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Comprehensive Aviation Services</h1>
                  <p className="text-xl max-w-3xl mx-auto text-pretty opacity-90">
                    From aircraft management to safety consulting, AVIMAXX provides complete aviation solutions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {mainServices.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={`${service.title} - AVIMAXX Services`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-white/90 text-foreground">
                      {service.price}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center mb-4">
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <service.icon className="h-7 w-7 text-primary" />
                    </div>
                  </div>
                  <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                  <CardDescription className="text-base text-pretty">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full group">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Additional Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Comprehensive support services to complement our core aviation offerings.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <Card key={index} className="text-center group hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                  <CardDescription className="text-pretty">{service.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8 text-pretty">
            Contact our aviation experts today to discuss your specific requirements and get a customized solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Request Quote
            </Button>
            <Button variant="outline" size="lg">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
