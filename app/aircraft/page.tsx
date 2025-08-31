import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Gauge, MapPin, Star, ArrowRight } from "lucide-react"
import Image from "next/image"

export default function AircraftPage() {
  const aircraftCategories = [
    {
      category: "Light Jets",
      description: "Perfect for short to medium-range flights with exceptional efficiency.",
      aircraft: [
        {
          name: "Citation CJ3+",
          image: "/citation-cj3-plus-in-flight-against-blue-sky.png",
          passengers: "7-8",
          range: "2,040 nm",
          speed: "416 kts",
          features: ["Advanced Avionics", "Spacious Cabin", "Excellent Performance"],
          price: "$3,500/hour",
        },
        {
          name: "Phenom 300E",
          image: "/embraer-phenom-300e-flying-over-mountains.png",
          passengers: "9-10",
          range: "2,010 nm",
          speed: "464 kts",
          features: ["Modern Interior", "Fuel Efficient", "Quiet Cabin"],
          price: "$3,800/hour",
        },
      ],
    },
    {
      category: "Mid-Size Jets",
      description: "Ideal balance of range, comfort, and performance for business travel.",
      aircraft: [
        {
          name: "Citation Latitude",
          image: "/citation-latitude-on-tarmac-at-sunset.png",
          passengers: "8-9",
          range: "2,700 nm",
          speed: "446 kts",
          features: ["Flat Floor Cabin", "Large Windows", "Advanced Systems"],
          price: "$4,200/hour",
        },
        {
          name: "Hawker 900XP",
          image: "/hawker-900xp-business-jet-in-hangar.png",
          passengers: "8-9",
          range: "2,930 nm",
          speed: "450 kts",
          features: ["Proven Reliability", "Comfortable Seating", "Good Range"],
          price: "$3,900/hour",
        },
      ],
    },
    {
      category: "Heavy Jets",
      description: "Long-range aircraft with maximum comfort and luxury amenities.",
      aircraft: [
        {
          name: "Gulfstream G550",
          image: "/gulfstream-g550-flying-above-clouds.png",
          passengers: "14-16",
          range: "6,750 nm",
          speed: "488 kts",
          features: ["Ultra Long Range", "Luxury Interior", "Advanced Technology"],
          price: "$6,500/hour",
        },
        {
          name: "Global 6000",
          image: "/bombardier-global-6000-on-runway.png",
          passengers: "13-17",
          range: "6,000 nm",
          speed: "488 kts",
          features: ["Spacious Cabin", "Excellent Range", "Premium Comfort"],
          price: "$6,200/hour",
        },
      ],
    },
  ]

  const specifications = [
    { icon: Users, label: "Passengers", key: "passengers" },
    { icon: MapPin, label: "Range", key: "range" },
    { icon: Gauge, label: "Speed", key: "speed" },
  ]

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-background via-secondary/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Premium Aircraft Fleet</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Discover our carefully curated fleet of modern aircraft, each maintained to the highest standards and
              equipped with the latest technology for your comfort and safety.
            </p>
          </div>
        </div>
      </section>

      {/* Aircraft Categories */}
      {aircraftCategories.map((category, categoryIndex) => (
        <section key={categoryIndex} className={`py-16 ${categoryIndex % 2 === 1 ? "bg-secondary/30" : ""}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">{category.category}</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">{category.description}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {category.aircraft.map((aircraft, index) => (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={aircraft.image || "/placeholder.svg"}
                      alt={aircraft.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-primary text-primary-foreground">{aircraft.price}</Badge>
                    </div>
                  </div>

                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-2xl">{aircraft.name}</CardTitle>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-accent fill-current" />
                        <Star className="h-4 w-4 text-accent fill-current" />
                        <Star className="h-4 w-4 text-accent fill-current" />
                        <Star className="h-4 w-4 text-accent fill-current" />
                        <Star className="h-4 w-4 text-accent fill-current" />
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    {/* Specifications */}
                    <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-secondary/50 rounded-lg">
                      {specifications.map((spec, specIndex) => (
                        <div key={specIndex} className="text-center">
                          <spec.icon className="h-5 w-5 text-primary mx-auto mb-1" />
                          <div className="text-sm font-medium text-foreground">
                            {aircraft[spec.key as keyof typeof aircraft]}
                          </div>
                          <div className="text-xs text-muted-foreground">{spec.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Features */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-foreground mb-3">Key Features</h4>
                      <div className="flex flex-wrap gap-2">
                        {aircraft.features.map((feature, featureIndex) => (
                          <Badge key={featureIndex} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button className="flex-1 group">
                        Book Now
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                      <Button variant="outline" className="flex-1 bg-transparent">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Fleet Stats */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Fleet by Numbers</h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto text-pretty">
              Comprehensive fleet statistics showcasing our commitment to excellence and safety.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">25+</div>
              <div className="text-lg opacity-90">Aircraft Available</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">99.8%</div>
              <div className="text-lg opacity-90">Dispatch Reliability</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-lg opacity-90">Maintenance Support</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-lg opacity-90">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Fly?</h2>
          <p className="text-lg text-muted-foreground mb-8 text-pretty">
            Contact our team to discuss your travel requirements and find the perfect aircraft for your journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Request Quote
            </Button>
            <Button variant="outline" size="lg">
              View Availability
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
