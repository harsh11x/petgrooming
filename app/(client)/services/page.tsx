import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockServices, formatPrice, formatDuration } from "@/lib/data"
import { Clock, Check, Dog, Cat, Rabbit } from "@/components/icons"

const categories = [
  { id: "all", name: "All Services" },
  { id: "bathing", name: "Bathing" },
  { id: "styling", name: "Styling" },
  { id: "specialty", name: "Specialty" },
  { id: "addon", name: "Add-ons" },
]

const petTypeIcons = {
  dog: Dog,
  cat: Cat,
  rabbit: Rabbit,
  other: Dog,
}

export default function ServicesPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Our Grooming Services</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Professional grooming services tailored to your pets needs. All services include gentle handling and premium
            products.
          </p>
        </div>

        {/* Services */}
        <Tabs defaultValue="all" className="mt-12">
          <TabsList className="mx-auto flex w-full max-w-2xl flex-wrap justify-center">
            {categories.map((category) => (
              <TabsTrigger key={category.id} value={category.id} className="min-w-[100px]">
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="mt-8">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {mockServices
                  .filter((s) => category.id === "all" || s.category === category.id)
                  .map((service) => (
                    <Card key={service.id} className="flex flex-col overflow-hidden">
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src={service.image || "/placeholder.svg?height=300&width=400&query=pet grooming"}
                          alt={service.name}
                          fill
                          className="object-cover"
                        />
                        <Badge className="absolute left-3 top-3 capitalize">{service.category}</Badge>
                      </div>
                      <CardHeader className="pb-2">
                        <div className="flex items-start justify-between">
                          <CardTitle className="text-xl">{service.name}</CardTitle>
                          <div className="flex gap-1">
                            {service.petTypes.map((type) => {
                              const Icon = petTypeIcons[type]
                              return <Icon key={type} className="h-5 w-5 text-muted-foreground" />
                            })}
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="flex flex-1 flex-col">
                        <p className="text-sm text-muted-foreground">{service.description}</p>

                        {/* Includes */}
                        <div className="mt-4 space-y-2">
                          <div className="text-sm font-medium text-foreground">Includes:</div>
                          <ul className="space-y-1">
                            {service.includes.slice(0, 4).map((item) => (
                              <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Check className="h-4 w-4 text-primary" />
                                {item}
                              </li>
                            ))}
                            {service.includes.length > 4 && (
                              <li className="text-sm text-primary">+{service.includes.length - 4} more</li>
                            )}
                          </ul>
                        </div>

                        {/* Pricing */}
                        <div className="mt-6 flex-1">
                          <div className="text-sm font-medium text-foreground">Pricing by Size:</div>
                          <div className="mt-2 grid grid-cols-4 gap-2 text-center text-xs">
                            <div className="rounded-lg bg-muted p-2">
                              <div className="font-medium">Small</div>
                              <div className="text-foreground">{formatPrice(service.prices.small)}</div>
                            </div>
                            <div className="rounded-lg bg-muted p-2">
                              <div className="font-medium">Medium</div>
                              <div className="text-foreground">{formatPrice(service.prices.medium)}</div>
                            </div>
                            <div className="rounded-lg bg-muted p-2">
                              <div className="font-medium">Large</div>
                              <div className="text-foreground">{formatPrice(service.prices.large)}</div>
                            </div>
                            <div className="rounded-lg bg-muted p-2">
                              <div className="font-medium">XL</div>
                              <div className="text-foreground">{formatPrice(service.prices.extraLarge)}</div>
                            </div>
                          </div>
                        </div>

                        {/* Footer */}
                        <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            {formatDuration(service.duration)}
                          </div>
                          <Button asChild size="sm">
                            <Link href={`/book?service=${service.id}`}>Book Now</Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  )
}
