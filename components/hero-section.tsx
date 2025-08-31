"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"
import Image from "next/image"
import { ScrollReveal } from "@/components/scroll-reveal"
import { AnimatedCounter } from "@/components/animated-counter"
import { FloatingElements } from "@/components/floating-elements"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-secondary/30 to-background">
      <FloatingElements />

      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 border border-primary rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border border-accent rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-32 left-1/4 w-16 h-16 border border-primary rounded-full animate-pulse delay-2000"></div>
        <div className="absolute top-1/2 right-1/3 w-20 h-20 border border-accent rounded-full animate-pulse delay-500"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <ScrollReveal direction="left" duration={0.8}>
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight text-balance">
                  Premium Aviation
                  <span className="text-primary block relative">
                    Services
                    <div className="absolute -bottom-2 left-0 w-0 h-1 bg-accent animate-[slideRight_1.5s_ease-out_0.8s_forwards]"></div>
                  </span>
                  in Bahrain
                </h1>
                <p className="text-lg text-muted-foreground max-w-lg text-pretty opacity-0 animate-[fadeInUp_0.8s_ease-out_0.4s_forwards]">
                  AVIMAXX is a reputable Aviation service provider based in Kingdom Of Bahrain. We provide complete
                  Aviation solutions with the best consultation between cost, efficiency and reliability.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.6s_forwards]">
                <Button size="lg" className="bg-primary hover:bg-primary/90 group relative overflow-hidden">
                  <span className="relative z-10 flex items-center">
                    Explore Services
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </Button>
                <Button variant="outline" size="lg" className="group bg-transparent hover:bg-primary/5">
                  <Play className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                  Watch Video
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border opacity-0 animate-[fadeInUp_0.8s_ease-out_0.8s_forwards]">
                <div className="text-center group">
                  <div className="text-2xl font-bold text-primary group-hover:scale-110 transition-transform duration-300">
                    <AnimatedCounter end={15} suffix="+" />
                  </div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div className="text-center group">
                  <div className="text-2xl font-bold text-primary group-hover:scale-110 transition-transform duration-300">
                    <AnimatedCounter end={500} suffix="+" />
                  </div>
                  <div className="text-sm text-muted-foreground">Flights Managed</div>
                </div>
                <div className="text-center group">
                  <div className="text-2xl font-bold text-primary group-hover:scale-110 transition-transform duration-300">
                    24/7
                  </div>
                  <div className="text-sm text-muted-foreground">Support</div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Aircraft Image */}
          <ScrollReveal direction="right" duration={0.8} delay={200}>
            <div className="relative">
              <div className="relative z-10 animate-float">
                <Image
                  src="/modern-commercial-aircraft-flying-in-clear-blue-sk.png"
                  alt="AVIMAXX Aircraft"
                  width={600}
                  height={400}
                  className="w-full h-auto rounded-2xl shadow-2xl hover:shadow-3xl transition-shadow duration-500"
                  priority
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/20 rounded-full blur-xl animate-pulse delay-1000"></div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
