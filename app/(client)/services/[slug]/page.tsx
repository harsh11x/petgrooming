import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockServices, formatPrice, formatDuration } from "@/lib/data"
import { Clock, Check, Dog, Cat, Rabbit, ArrowLeft } from "@/components/icons"

const slugToServiceMap: Record<string, string> = {
  "full-grooming": "service-1",
  "bath-brush": "service-2",
  "nail-care": "service-3",
  special: "service-4",
}

const petTypeIcons = {
  dog: Dog,
  cat: Cat,
  rabbit: Rabbit,
  other: Dog,
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const serviceId = slugToServiceMap[slug]
  const service = mockServices.find((s) => s.id === serviceId)

  // If specific slug not found, try to find by category or show first specialty service
  const displayService =
    service ||
    mockServices.find((s) => s.category === "specialty" || s.name.toLowerCase().includes(slug.replace("-", " ")))

  if (!displayService) {
    notFound()
  }

  const relatedServices = mockServices
    .filter((s) => s.id !== displayService.id && s.category === displayService.category)
    .slice(0, 3)

  return (
    <div className="py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/services">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Services
          </Link>
        </Button>

        {/* Service Header */}
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src={displayService.image || "/placeholder.svg?height=400&width=600&query=pet grooming service"}
              alt={displayService.name}
              fill
              className="object-cover"
            />
          </div>

          <div>
            <Badge className="capitalize">{displayService.category}</Badge>
            <h1 className="mt-4 text-3xl font-bold text-foreground">{displayService.name}</h1>

            <div className="mt-4 flex items-center gap-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-5 w-5" />
                <span>{formatDuration(displayService.duration)}</span>
              </div>
              <div className="flex gap-1">
                {displayService.petTypes.map((type) => {
                  const Icon = petTypeIcons[type]
                  return (
                    <div key={type} className="flex items-center gap-1">
                      <Icon className="h-5 w-5 text-muted-foreground" />
                    </div>
                  )
                })}
              </div>
            </div>

            <p className="mt-4 text-muted-foreground">{displayService.description}</p>

            {/* Pricing */}
            <Card className="mt-6">
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground">Pricing by Pet Size</h3>
                <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                  {(["small", "medium", "large", "extraLarge"] as const).map((size) => (
                    <div key={size} className="rounded-lg bg-muted p-3">
                      <p className="text-xs font-medium capitalize text-muted-foreground">
                        {size === "extraLarge" ? "XL" : size}
                      </p>
                      <p className="mt-1 text-lg font-bold text-primary">{formatPrice(displayService.prices[size])}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Button asChild size="lg" className="mt-6 w-full">
              <Link href={`/book?service=${displayService.id}`}>Book This Service</Link>
            </Button>
          </div>
        </div>

        {/* What's Included */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-foreground">What is Included</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {displayService.includes.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-lg border border-border p-4">
                <Check className="h-5 w-5 text-primary" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-foreground">Related Services</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {relatedServices.map((relatedService) => (
                <Card key={relatedService.id} className="overflow-hidden">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={relatedService.image || "/placeholder.svg?height=200&width=300&query=pet grooming"}
                      alt={relatedService.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-foreground">{relatedService.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      From {formatPrice(relatedService.prices.small)}
                    </p>
                    <Button asChild variant="outline" size="sm" className="mt-4 w-full bg-transparent">
                      <Link href={`/book?service=${relatedService.id}`}>Book Now</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
