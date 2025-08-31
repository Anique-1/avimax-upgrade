"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Send, CheckCircle, Users, MapPin } from "lucide-react"
import { format } from "date-fns"

export function BookingForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [departureDate, setDepartureDate] = useState<Date>()
  const [returnDate, setReturnDate] = useState<Date>()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsLoading(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="text-center py-12">
        <CheckCircle className="h-16 w-16 text-primary mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-foreground mb-2">Booking Request Received!</h3>
        <p className="text-muted-foreground mb-6 text-pretty">
          Thank you for your booking request. Our team will review your requirements and send you a detailed quote
          within 2 hours.
        </p>
        <Button onClick={() => setIsSubmitted(false)} variant="outline">
          Submit Another Request
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Personal Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Users className="h-5 w-5 text-primary" />
          Contact Information
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="bookingFirstName">First Name *</Label>
            <Input id="bookingFirstName" placeholder="Enter your first name" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bookingLastName">Last Name *</Label>
            <Input id="bookingLastName" placeholder="Enter your last name" required />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="bookingEmail">Email Address *</Label>
            <Input id="bookingEmail" type="email" placeholder="Enter your email" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bookingPhone">Phone Number *</Label>
            <Input id="bookingPhone" type="tel" placeholder="Enter your phone number" required />
          </div>
        </div>
      </div>

      {/* Flight Details */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" />
          Flight Details
        </h3>

        <div className="space-y-2">
          <Label htmlFor="tripType">Trip Type *</Label>
          <Select required>
            <SelectTrigger>
              <SelectValue placeholder="Select trip type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="one-way">One Way</SelectItem>
              <SelectItem value="round-trip">Round Trip</SelectItem>
              <SelectItem value="multi-leg">Multi-Leg</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="departure">Departure Airport *</Label>
            <Input id="departure" placeholder="e.g., BAH - Bahrain International" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="destination">Destination Airport *</Label>
            <Input id="destination" placeholder="e.g., DXB - Dubai International" required />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label>Departure Date *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {departureDate ? format(departureDate, "PPP") : "Select departure date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={departureDate}
                  onSelect={setDepartureDate}
                  disabled={(date) => date < new Date()}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
          <div className="space-y-2">
            <Label>Return Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {returnDate ? format(returnDate, "PPP") : "Select return date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={returnDate}
                  onSelect={setReturnDate}
                  disabled={(date) => date < new Date()}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label htmlFor="passengers">Number of Passengers *</Label>
            <Select required>
              <SelectTrigger>
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 20 }, (_, i) => (
                  <SelectItem key={i + 1} value={String(i + 1)}>
                    {i + 1} {i === 0 ? "Passenger" : "Passengers"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="departureTime">Preferred Departure Time</Label>
            <Input id="departureTime" type="time" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="aircraftType">Preferred Aircraft Type</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light-jet">Light Jet</SelectItem>
                <SelectItem value="mid-size-jet">Mid-Size Jet</SelectItem>
                <SelectItem value="heavy-jet">Heavy Jet</SelectItem>
                <SelectItem value="turboprop">Turboprop</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Additional Requirements */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Additional Requirements</h3>

        <div className="space-y-2">
          <Label htmlFor="specialRequests">Special Requests or Requirements</Label>
          <Textarea
            id="specialRequests"
            placeholder="Please describe any special requirements, catering preferences, ground transportation needs, etc."
            className="min-h-24"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="budget">Estimated Budget Range</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select budget range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="under-10k">Under $10,000</SelectItem>
                <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                <SelectItem value="over-100k">Over $100,000</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="urgency">Booking Urgency</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select urgency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="flexible">Flexible</SelectItem>
                <SelectItem value="within-week">Within a week</SelectItem>
                <SelectItem value="within-48h">Within 48 hours</SelectItem>
                <SelectItem value="urgent">Urgent (ASAP)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox id="bookingTerms" required />
        <Label htmlFor="bookingTerms" className="text-sm text-muted-foreground">
          I agree to the booking terms and conditions *
        </Label>
      </div>

      <Button type="submit" size="lg" className="w-full group" disabled={isLoading}>
        {isLoading ? (
          "Submitting Request..."
        ) : (
          <>
            Request Quote
            <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </>
        )}
      </Button>

      <p className="text-xs text-muted-foreground text-center text-pretty">
        By submitting this form, you'll receive a detailed quote within 2 hours. Our team will contact you to confirm
        all details before finalizing your booking.
      </p>
    </form>
  )
}
