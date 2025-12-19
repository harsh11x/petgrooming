import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockServices, formatPrice, formatDuration } from "@/lib/data"
import { Check, Clock, Dog, Cat, Rabbit } from "@/components/icons"

export default function PricingPage() {
  const groupedServices = {
    bathing: mockServices.filter((s) => s.category === "bathing"),
    styling: mockServices.filter((s) => s.category === "styling"),
    specialty: mockServices.filter((s) => s.category === "specialty"),
    addon: mockServices.filter((s) => s.category === "addon"),
  }

  const petTypeIcons = {
    dog: Dog,
    cat: Cat,
    rabbit: Rabbit,
    other: Dog,
  }

  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Transparent Pricing</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            No hidden fees. Pricing varies by pet size to ensure fair rates for all our furry friends.
          </p>
        </div>

        {/* Size Guide */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-center">Pet Size Guide</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <div className="rounded-lg bg-muted p-4 text-center">
                <p className="font-semibold">Small</p>
                <p className="text-sm text-muted-foreground">Under 20 lbs</p>
              </div>
              <div className="rounded-lg bg-muted p-4 text-center">
                <p className="font-semibold">Medium</p>
                <p className="text-sm text-muted-foreground">20-40 lbs</p>
              </div>
              <div className="rounded-lg bg-muted p-4 text-center">
                <p className="font-semibold">Large</p>
                <p className="text-sm text-muted-foreground">40-70 lbs</p>
              </div>
              <div className="rounded-lg bg-muted p-4 text-center">
                <p className="font-semibold">Extra Large</p>
                <p className="text-sm text-muted-foreground">Over 70 lbs</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Styling Services */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-foreground">Full Grooming Packages</h2>
          <p className="mt-2 text-muted-foreground">Complete grooming experiences for your pet</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {groupedServices.styling.map((service) => (
              <Card key={service.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{service.name}</CardTitle>
                      <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        {formatDuration(service.duration)}
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {service.petTypes.map((type) => {
                        const Icon = petTypeIcons[type]
                        return <Icon key={type} className="h-5 w-5 text-muted-foreground" />
                      })}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                  <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                    {(["small", "medium", "large", "extraLarge"] as const).map((size) => (
                      <div key={size} className="rounded-lg bg-muted p-2">
                        <p className="text-xs font-medium capitalize">{size === "extraLarge" ? "XL" : size}</p>
                        <p className="text-lg font-bold text-primary">{formatPrice(service.prices[size])}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 space-y-1">
                    {service.includes.slice(0, 4).map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Check className="h-4 w-4 text-primary" />
                        {item}
                      </div>
                    ))}
                  </div>
                  <Button asChild className="mt-4 w-full">
                    <Link href={`/book?service=${service.id}`}>Book Now</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Bathing Services */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-foreground">Bathing Services</h2>
          <p className="mt-2 text-muted-foreground">Keep your pet clean and fresh</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {groupedServices.bathing.map((service) => (
              <Card key={service.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{service.name}</CardTitle>
                      <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        {formatDuration(service.duration)}
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {service.petTypes.map((type) => {
                        const Icon = petTypeIcons[type]
                        return <Icon key={type} className="h-5 w-5 text-muted-foreground" />
                      })}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                  <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                    {(["small", "medium", "large", "extraLarge"] as const).map((size) => (
                      <div key={size} className="rounded-lg bg-muted p-2">
                        <p className="text-xs font-medium capitalize">{size === "extraLarge" ? "XL" : size}</p>
                        <p className="text-lg font-bold text-primary">{formatPrice(service.prices[size])}</p>
                      </div>
                    ))}
                  </div>
                  <Button asChild className="mt-4 w-full">
                    <Link href={`/book?service=${service.id}`}>Book Now</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Specialty Services */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-foreground">Specialty Services</h2>
          <p className="mt-2 text-muted-foreground">Specialized treatments for specific needs</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {groupedServices.specialty.map((service) => (
              <Card key={service.id}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{service.name}</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {formatDuration(service.duration)}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                  <div className="mt-3 text-center">
                    <p className="text-sm text-muted-foreground">Starting from</p>
                    <p className="text-2xl font-bold text-primary">{formatPrice(service.prices.small)}</p>
                  </div>
                  <Button asChild variant="outline" className="mt-4 w-full bg-transparent">
                    <Link href={`/book?service=${service.id}`}>Learn More</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Add-ons */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-foreground">Add-on Services</h2>
          <p className="mt-2 text-muted-foreground">Enhance any grooming session</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {groupedServices.addon.map((service) => (
              <Card key={service.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">{service.name}</h3>
                    <p className="text-sm text-muted-foreground">{formatDuration(service.duration)}</p>
                  </div>
                  <Badge variant="secondary">From {formatPrice(service.prices.small)}</Badge>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="mt-16 rounded-2xl bg-primary p-8 text-center md:p-12">
          <h2 className="text-2xl font-bold text-primary-foreground md:text-3xl">Ready to Book?</h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
            Schedule your pets grooming appointment today and give them the pampering they deserve.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-6">
            <Link href="/book">Book an Appointment</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
