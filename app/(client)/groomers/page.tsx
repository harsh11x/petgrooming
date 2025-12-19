import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockGroomers } from "@/lib/data"
import { Star, Award, Calendar } from "@/components/icons"

export default function GroomersPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Meet Our Groomers</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Our certified professionals are passionate about pets and committed to providing the best grooming
            experience.
          </p>
        </div>

        {/* Groomers Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {mockGroomers.map((groomer) => (
            <Card key={groomer.id} className="overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={groomer.avatar || "/placeholder.svg?height=400&width=500&query=professional pet groomer"}
                  alt={groomer.name}
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{groomer.name}</h3>
                    <p className="text-sm text-muted-foreground">{groomer.experience} years experience</p>
                  </div>
                  <div className="flex items-center gap-1 rounded-full bg-amber-100 px-2 py-1 dark:bg-amber-900/30">
                    <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                    <span className="text-sm font-medium text-amber-700 dark:text-amber-400">{groomer.rating}</span>
                  </div>
                </div>

                <p className="mt-4 text-sm text-muted-foreground line-clamp-3">{groomer.bio}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {groomer.specialties.map((specialty) => (
                    <Badge key={specialty} variant="secondary">
                      {specialty}
                    </Badge>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <Award className="h-4 w-4" />
                  <span>{groomer.certifications.join(", ")}</span>
                </div>

                <div className="mt-4 text-sm text-muted-foreground">
                  <span className="font-medium">{groomer.reviewCount}</span> reviews
                </div>

                <Button asChild className="mt-6 w-full">
                  <Link href={`/book?groomer=${groomer.id}`}>
                    <Calendar className="mr-2 h-4 w-4" />
                    Book with {groomer.name.split(" ")[0]}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
