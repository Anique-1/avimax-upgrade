import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plane, Shield, Clock, Users, ArrowRight } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"
import Image from "next/image"

export function ServicesPreview() {
  const services = [
    {
      icon: Plane,
      title: "Aircraft Management",
      description:
        "Complete aircraft management services including maintenance, operations, and regulatory compliance.",
      features: ["Maintenance Planning", "Flight Operations", "Regulatory Compliance"],
      image: "/aircraft-management-preview.png",
    },
    {
      icon: Shield,
      title: "Safety Consulting",
      description: "Expert safety consulting services to ensure the highest standards of aviation safety.",
      features: ["Safety Audits", "Risk Assessment", "Training Programs"],
      image: "/safety-consulting-preview.png",
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock support for all your aviation needs with rapid response times.",
      features: ["Emergency Response", "Technical Support", "Flight Coordination"],
      image: "/support-center-preview.png",
    },
    {
      icon: Users,
      title: "Crew Services",
      description: "Professional crew management and training services for optimal flight operations.",
      features: ["Crew Scheduling", "Training Programs", "Certification Management"],
      image: "/crew-services-preview.png",
    },
  ]

  return (
    <section className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-1/4 w-2 h-2 bg-primary rounded-full animate-ping"></div>
        <div className="absolute bottom-20 right-1/3 w-1 h-1 bg-accent rounded-full animate-ping delay-1000"></div>
        <div className="absolute top-1/2 left-1/6 w-1.5 h-1.5 bg-primary rounded-full animate-ping delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Comprehensive Aviation Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            From aircraft management to safety consulting, we provide end-to-end aviation services tailored to your
            specific needs.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => (
            <ScrollReveal key={index} direction="up" delay={index * 100}>
              <Card className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative h-32 overflow-hidden">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={`${service.title} Preview`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                </div>

                <CardHeader className="relative z-10">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                    <service.icon className="h-6 w-6 text-primary group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-pretty">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-muted-foreground flex items-center group-hover:text-foreground transition-colors duration-300"
                      >
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 group-hover:scale-125 transition-transform duration-300"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal direction="up" delay={400} className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 group relative overflow-hidden">
            <span className="relative z-10 flex items-center">
              View All Services
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
          </Button>
        </ScrollReveal>
      </div>
    </section>
  )
}
