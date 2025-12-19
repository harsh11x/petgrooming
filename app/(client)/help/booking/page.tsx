import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock, CreditCard, User, Dog, CheckCircle, ArrowRight } from "@/components/icons"

const bookingSteps = [
  {
    icon: Dog,
    title: "1. Select Your Pet",
    description:
      "Choose which of your registered pets needs grooming. You can add new pets to your profile at any time.",
  },
  {
    icon: CheckCircle,
    title: "2. Choose Services",
    description:
      "Browse our services and select the ones your pet needs. You can combine multiple services in one visit.",
  },
  {
    icon: User,
    title: "3. Pick a Groomer",
    description: "Select your preferred groomer or let us assign the best available one for your pets needs.",
  },
  {
    icon: Calendar,
    title: "4. Select Date & Time",
    description: "View available time slots and choose one that works for your schedule.",
  },
  {
    icon: CreditCard,
    title: "5. Confirm & Pay",
    description: "Review your booking details and pay the deposit to secure your appointment.",
  },
]

const tips = [
  "Book at least 1-2 weeks in advance for your preferred time slots",
  "Morning appointments are often calmer for anxious pets",
  "Consider bundling services for better value",
  "Keep your pets vaccination records up to date",
  "Let us know about any special needs when booking",
]

export default function BookingHelpPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Booking Help</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Everything you need to know about booking your pets grooming appointment.
          </p>
        </div>

        {/* Booking Steps */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-foreground">How to Book</h2>
          <div className="mt-6 space-y-4">
            {bookingSteps.map((step) => (
              <Card key={step.title}>
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <step.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-1 text-muted-foreground">{step.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Tips */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Booking Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {tips.map((tip, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 text-primary" />
                  <span className="text-muted-foreground">{tip}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Preparation */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-foreground">Preparing for Your Appointment</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Before You Arrive</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-muted-foreground">
                <p>Make sure your pet has had a potty break</p>
                <p>Avoid feeding 2 hours before the appointment</p>
                <p>Bring any required medication</p>
                <p>Have vaccination records ready (first visit)</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">What to Bring</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-muted-foreground">
                <p>Leash and collar (dogs)</p>
                <p>Carrier (cats and small pets)</p>
                <p>Any special treats your pet loves</p>
                <p>Comfort item if your pet is anxious</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl bg-primary p-8 text-center md:p-12">
          <h2 className="text-2xl font-bold text-primary-foreground">Ready to Book?</h2>
          <p className="max-w-xl text-primary-foreground/80">
            Schedule your pets grooming appointment now and give them the pampering they deserve.
          </p>
          <Button asChild variant="secondary" size="lg">
            <Link href="/book">
              Book Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Contact */}
        <Card className="mt-12">
          <CardContent className="flex flex-col items-center gap-4 p-6 text-center md:flex-row md:text-left">
            <Clock className="h-10 w-10 text-primary" />
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">Need Help Booking?</h3>
              <p className="text-muted-foreground">
                Call us at (555) 123-4567 and our team will help you schedule the perfect appointment.
              </p>
            </div>
            <Button variant="outline" asChild className="bg-transparent">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
