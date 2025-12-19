import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Award, Users, Clock, PawPrint, Star } from "@/components/icons"

const values = [
  {
    icon: Heart,
    title: "Pet-First Approach",
    description: "Every decision we make starts with whats best for your furry family members.",
  },
  {
    icon: Award,
    title: "Excellence in Grooming",
    description: "Our certified groomers undergo continuous training to master the latest techniques.",
  },
  {
    icon: Users,
    title: "Community Focused",
    description: "We partner with local shelters and support pet adoption initiatives.",
  },
  {
    icon: Clock,
    title: "Respect Your Time",
    description: "Efficient scheduling and transparent communication keep you informed.",
  },
]

const milestones = [
  { year: "2018", event: "PawPerfect founded with a single grooming station" },
  { year: "2019", event: "Expanded to a full salon with 5 grooming stations" },
  { year: "2020", event: "Launched online booking and contactless services" },
  { year: "2021", event: "Opened second location downtown" },
  { year: "2022", event: "Introduced cat grooming spa services" },
  { year: "2023", event: "Reached 10,000 happy pets groomed" },
  { year: "2024", event: "Launched mobile grooming services" },
]

export default function AboutPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
            <PawPrint className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl">About PawPerfect</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Where passion for pets meets professional grooming excellence. We have been making pets look and feel their
            best since 2018.
          </p>
        </div>

        {/* Story */}
        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src="/pet-grooming-salon-interior-modern.jpg" alt="PawPerfect Salon" fill className="object-cover" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-foreground">Our Story</h2>
            <div className="mt-6 space-y-4 text-muted-foreground">
              <p>
                PawPerfect was born from a simple observation: pet owners deserve better. After years of working in the
                pet care industry, our founder Sarah noticed a gap between what pet parents wanted and what was
                available.
              </p>
              <p>
                Too often, grooming felt like a stressful experience for both pets and their owners. Long waits,
                inconsistent quality, and lack of transparency were the norm. We set out to change that.
              </p>
              <p>
                Today, PawPerfect is more than just a grooming salon. We are a community of pet lovers dedicated to
                providing exceptional care in a calm, welcoming environment. Every pet that walks through our doors
                receives the same love and attention we would give our own.
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mt-24">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground">Our Values</h2>
            <p className="mt-4 text-muted-foreground">The principles that guide everything we do</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <Card key={value.title}>
                <CardContent className="p-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mt-4 font-semibold text-foreground">{value.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-24 rounded-2xl bg-primary p-8 md:p-12">
          <div className="grid gap-8 text-center md:grid-cols-4">
            <div>
              <p className="text-4xl font-bold text-primary-foreground">10,000+</p>
              <p className="mt-2 text-primary-foreground/80">Happy Pets Groomed</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary-foreground">4.9</p>
              <div className="mt-2 flex items-center justify-center gap-1">
                <Star className="h-5 w-5 fill-primary-foreground text-primary-foreground" />
                <span className="text-primary-foreground/80">Average Rating</span>
              </div>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary-foreground">6</p>
              <p className="mt-2 text-primary-foreground/80">Years of Experience</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary-foreground">15</p>
              <p className="mt-2 text-primary-foreground/80">Certified Groomers</p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-24">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground">Our Journey</h2>
            <p className="mt-4 text-muted-foreground">Key milestones in our growth</p>
          </div>
          <div className="mt-12">
            <div className="relative">
              <div className="absolute left-1/2 h-full w-0.5 -translate-x-1/2 bg-border" />
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div
                    key={milestone.year}
                    className={`flex items-center gap-4 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
                  >
                    <div className={`w-1/2 ${index % 2 === 0 ? "text-right pr-8" : "text-left pl-8"}`}>
                      <p className="text-lg font-bold text-primary">{milestone.year}</p>
                      <p className="text-muted-foreground">{milestone.event}</p>
                    </div>
                    <div className="relative z-10 flex h-4 w-4 items-center justify-center rounded-full bg-primary" />
                    <div className="w-1/2" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 text-center">
          <h2 className="text-3xl font-bold text-foreground">Ready to Experience the Difference?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Join thousands of happy pet parents who trust PawPerfect for their grooming needs.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/book">Book an Appointment</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-transparent">
              <Link href="/groomers">Meet Our Team</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
