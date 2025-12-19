import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PawPrint, Calendar, Gift } from "@/components/icons"

export function CTASection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div className="absolute inset-0 bg-primary" />
      <div className="absolute inset-0 bg-[url('/abstract-pet-pattern-subtle.jpg')] opacity-10" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-foreground/20">
            <PawPrint className="h-8 w-8 text-primary-foreground" />
          </div>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Ready to Pamper Your Pet?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/80">
            Book your appointment today and give your furry friend the spa day they deserve. New customers get 20% off
            their first visit!
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" variant="secondary" asChild className="min-w-[200px]">
              <Link href="/book" className="inline-flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Book Now
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="min-w-[200px] border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <Link href="/pricing" className="inline-flex items-center gap-2">
                <Gift className="h-5 w-5" />
                View Pricing
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
