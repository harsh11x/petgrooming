import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Star } from "@/components/icons"

const testimonials = [
  {
    id: 1,
    name: "Jennifer M.",
    pet: "Max, Golden Retriever",
    avatar: "/smiling-woman-glasses.png",
    rating: 5,
    text: "Absolutely wonderful experience! Max was nervous at first, but Emily made him feel so comfortable. He came out looking like a show dog!",
  },
  {
    id: 2,
    name: "Robert K.",
    pet: "Whiskers, Persian Cat",
    avatar: "/older-man-smiling.png",
    rating: 5,
    text: "Finding a groomer who understands cats is rare. Lisa is amazing with Whiskers - patient, gentle, and the results are always beautiful.",
  },
  {
    id: 3,
    name: "Amanda L.",
    pet: "Cooper & Daisy, Labradoodles",
    avatar: "/young-woman-curly-hair.png",
    rating: 5,
    text: "We bring both our dogs here and they love it! The online booking is so convenient and the staff remembers all their preferences.",
  },
]

export function TestimonialsSection() {
  return (
    <section className="bg-muted/30 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">What Pet Parents Say</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Dont just take our word for it - hear from our happy customers and their even happier pets.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="relative">
              <CardContent className="p-6">
                {/* Rating */}
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-amber-500" filled />
                  ))}
                </div>

                {/* Quote */}
                <p className="mt-4 text-muted-foreground">{testimonial.text}</p>

                {/* Author */}
                <div className="mt-6 flex items-center gap-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full bg-muted">
                    <Image
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.pet}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
