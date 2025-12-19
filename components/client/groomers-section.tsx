import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockGroomers } from "@/lib/data"
import { Star, ChevronRight } from "@/components/icons"

export function GroomersSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Meet Our Expert Groomers</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Our certified professionals are passionate about pets and dedicated to providing exceptional care.
          </p>
        </div>

        {/* Groomers Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {mockGroomers.map((groomer) => (
            <Card key={groomer.id} className="overflow-hidden">
              <div className="relative aspect-square overflow-hidden bg-muted">
                <Image src={groomer.avatar || "/placeholder.svg"} alt={groomer.name} fill className="object-cover" />
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{groomer.name}</h3>
                    <p className="text-sm text-muted-foreground">{groomer.experience} years experience</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-amber-500" filled />
                    <span className="text-sm font-medium">{groomer.rating}</span>
                    <span className="text-sm text-muted-foreground">({groomer.reviewCount})</span>
                  </div>
                </div>

                <p className="mt-3 text-sm text-muted-foreground line-clamp-2">{groomer.bio}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {groomer.specialties.slice(0, 3).map((specialty) => (
                    <Badge key={specialty} variant="secondary" className="text-xs">
                      {specialty}
                    </Badge>
                  ))}
                </div>

                <Button asChild variant="outline" className="mt-4 w-full bg-transparent">
                  <Link href={`/groomers/${groomer.id}`}>View Profile</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/groomers" className="inline-flex items-center gap-2">
              Meet the Full Team
              <ChevronRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
