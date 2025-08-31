import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { BookingForm } from "@/components/booking-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Phone, Mail, Clock, Plane, MessageSquare } from "lucide-react"
import Image from "next/image"

export default function ContactPage() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Head Office",
      details: ["Kingdom of Bahrain", "Manama Business District", "Building 123, Office 456"],
    },
    {
      icon: Phone,
      title: "Phone Numbers",
      details: ["+973 1234 5678", "+973 9876 5432", "Emergency: +973 2468 1357"],
    },
    {
      icon: Mail,
      title: "Email Addresses",
      details: ["info@avimaxx.aero", "bookings@avimaxx.aero", "support@avimaxx.aero"],
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Monday - Friday: 8:00 AM - 6:00 PM", "Saturday: 9:00 AM - 2:00 PM", "24/7 Emergency Support"],
    },
  ]

  const offices = [
    {
      city: "Manama",
      country: "Bahrain",
      address: "Manama Business District, Building 123",
      phone: "+973 1234 5678",
      email: "manama@avimaxx.aero",
      isHeadquarters: true,
      image: "/avimaxx-manama-headquarters-exterior.png",
    },
    {
      city: "Dubai",
      country: "UAE",
      address: "Dubai International Financial Centre",
      phone: "+971 4 123 4567",
      email: "dubai@avimaxx.aero",
      isHeadquarters: false,
      image: "/avimaxx-dubai-office-building.png",
    },
    {
      city: "Riyadh",
      country: "Saudi Arabia",
      address: "King Fahd Road, Business Center",
      phone: "+966 11 123 4567",
      email: "riyadh@avimaxx.aero",
      isHeadquarters: false,
      image: "/avimaxx-riyadh-office-exterior.png",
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
                src="/avimaxx-contact-hero-office-interior.png"
                alt="AVIMAXX Contact - Modern Office Interior"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="text-center text-white">
                  <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Get in Touch</h1>
                  <p className="text-xl max-w-3xl mx-auto text-pretty opacity-90">
                    Ready to experience premium aviation services? Contact our team of experts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <Card key={index} className="text-center group hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <info.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{info.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-muted-foreground text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Forms */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Contact Us or Book a Flight</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Choose how you'd like to get in touch with us. Send a general inquiry or request a specific flight
              booking.
            </p>
          </div>

          <Tabs defaultValue="contact" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="contact" className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                General Contact
              </TabsTrigger>
              <TabsTrigger value="booking" className="flex items-center gap-2">
                <Plane className="h-4 w-4" />
                Flight Booking
              </TabsTrigger>
            </TabsList>

            <TabsContent value="contact">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-center">Send us a Message</CardTitle>
                  <CardDescription className="text-center text-pretty">
                    Have a question or need more information? We'd love to hear from you.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ContactForm />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="booking">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-center">Request Flight Booking</CardTitle>
                  <CardDescription className="text-center text-pretty">
                    Fill out the details below and we'll provide you with a customized quote for your flight.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <BookingForm />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Offices</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Visit us at any of our regional offices across the Middle East.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {offices.map((office, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 relative overflow-hidden">
                {office.isHeadquarters && (
                  <div className="absolute -top-3 -right-3 z-10">
                    <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                      Headquarters
                    </div>
                  </div>
                )}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={office.image || "/placeholder.svg"}
                    alt={`AVIMAXX ${office.city} Office`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    {office.city}, {office.country}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Address</h4>
                    <p className="text-muted-foreground text-sm">{office.address}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Contact</h4>
                    <p className="text-muted-foreground text-sm">{office.phone}</p>
                    <p className="text-muted-foreground text-sm">{office.email}</p>
                  </div>
                  <Button variant="outline" className="w-full group bg-transparent">
                    <MapPin className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                    View on Map
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">24/7 Emergency Support</h2>
          <p className="text-lg opacity-90 mb-8 text-pretty">
            For urgent aviation support or emergency situations, our team is available around the clock.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              <Phone className="h-5 w-5 mr-2" />
              Emergency Hotline
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              <Mail className="h-5 w-5 mr-2" />
              Emergency Email
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
