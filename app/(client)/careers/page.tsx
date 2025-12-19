import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, MapPin, Heart, Award, Users, TrendingUp } from "@/components/icons"

const openPositions = [
  {
    id: 1,
    title: "Senior Pet Groomer",
    department: "Grooming",
    location: "Main Salon",
    type: "Full-time",
    description:
      "Looking for an experienced groomer to join our team. Must have 3+ years experience and certification.",
  },
  {
    id: 2,
    title: "Junior Pet Groomer",
    department: "Grooming",
    location: "Downtown Location",
    type: "Full-time",
    description: "Entry-level position with training provided. Must love animals and have basic grooming knowledge.",
  },
  {
    id: 3,
    title: "Receptionist",
    department: "Customer Service",
    location: "Main Salon",
    type: "Part-time",
    description: "Friendly individual to manage bookings, greet customers, and provide excellent customer service.",
  },
  {
    id: 4,
    title: "Mobile Grooming Driver",
    department: "Mobile Services",
    location: "On the Road",
    type: "Full-time",
    description:
      "Valid drivers license required. Will operate our mobile grooming van and assist with grooming services.",
  },
]

const benefits = [
  { icon: Heart, title: "Health Insurance", description: "Comprehensive medical, dental, and vision coverage" },
  { icon: TrendingUp, title: "Career Growth", description: "Training programs and certification sponsorship" },
  { icon: Users, title: "Great Team", description: "Work with passionate animal lovers" },
  { icon: Award, title: "Competitive Pay", description: "Above-market wages plus tips" },
]

export default function CareersPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Join Our Pack</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Love animals? So do we! Join the PawPerfect team and turn your passion for pets into a rewarding career.
          </p>
        </div>

        {/* Benefits */}
        <div className="mt-16">
          <h2 className="text-center text-2xl font-bold text-foreground">Why Work With Us?</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <Card key={benefit.title}>
                <CardContent className="p-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mt-4 font-semibold text-foreground">{benefit.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Open Positions */}
        <div className="mt-16">
          <h2 className="text-center text-2xl font-bold text-foreground">Open Positions</h2>
          <p className="mt-2 text-center text-muted-foreground">Find your perfect role</p>
          <div className="mt-8 space-y-4">
            {openPositions.map((position) => (
              <Card key={position.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-semibold text-foreground">{position.title}</h3>
                        <Badge variant="secondary">{position.type}</Badge>
                      </div>
                      <p className="mt-2 text-muted-foreground">{position.description}</p>
                      <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Briefcase className="h-4 w-4" />
                          {position.department}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {position.location}
                        </span>
                      </div>
                    </div>
                    <Button>Apply Now</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-2xl bg-muted p-8 text-center md:p-12">
          <h2 className="text-2xl font-bold text-foreground">Dont See Your Role?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            We are always looking for talented people who love animals. Send us your resume and we will keep you in mind
            for future opportunities.
          </p>
          <Button asChild className="mt-6">
            <Link href="/contact">Send Your Resume</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
