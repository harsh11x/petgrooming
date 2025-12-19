import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockServices, formatPrice, formatDuration } from "@/lib/data"
import { Clock, ChevronRight } from "@/components/icons"

export function ServicesSection() {
  // Show first 4 services
  const featuredServices = mockServices.slice(0, 4)

  return (
    <section className="bg-muted/30 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Grooming Services</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            From basic baths to full spa treatments, we offer everything your pet needs to look and feel amazing.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((service) => (
            <Card key={service.id} className="group overflow-hidden transition-all hover:shadow-lg">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image || "/placeholder.svg?height=300&width=400&query=pet grooming service"}
                  alt={service.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <Badge className="absolute left-3 top-3 capitalize">{service.category}</Badge>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground">{service.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{service.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{formatDuration(service.duration)}</span>
                  </div>
                  <div className="text-sm font-semibold text-foreground">From {formatPrice(service.prices.small)}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/services" className="inline-flex items-center gap-2">
              View All Services
              <ChevronRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
