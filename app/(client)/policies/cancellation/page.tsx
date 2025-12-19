import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AlertTriangle, Clock, DollarSign, Phone } from "@/components/icons"

export default function CancellationPolicyPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">Cancellation Policy</h1>
        <p className="mt-4 text-muted-foreground">Last updated: January 1, 2025</p>

        <div className="mt-8 space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-foreground">Overview</h2>
            <p className="mt-4 text-muted-foreground">
              At PawPerfect, we understand that life happens and schedules change. We have designed our cancellation
              policy to be fair to both our clients and our grooming team. Please review the following guidelines.
            </p>
          </section>

          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="mx-auto h-8 w-8 text-primary" />
                <h3 className="mt-4 font-semibold">24+ Hours Notice</h3>
                <p className="mt-2 text-sm text-muted-foreground">Full refund or free reschedule</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <AlertTriangle className="mx-auto h-8 w-8 text-amber-500" />
                <h3 className="mt-4 font-semibold">Under 24 Hours</h3>
                <p className="mt-2 text-sm text-muted-foreground">50% cancellation fee applies</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <DollarSign className="mx-auto h-8 w-8 text-destructive" />
                <h3 className="mt-4 font-semibold">No-Show</h3>
                <p className="mt-2 text-sm text-muted-foreground">Full service charge applies</p>
              </CardContent>
            </Card>
          </div>

          <section>
            <h2 className="text-2xl font-semibold text-foreground">Detailed Policy</h2>
            <div className="mt-4 space-y-4 text-muted-foreground">
              <div>
                <h3 className="font-medium text-foreground">Cancellations with 24+ Hours Notice</h3>
                <p className="mt-2">
                  If you need to cancel or reschedule your appointment, please do so at least 24 hours in advance. You
                  will receive a full refund of any deposit paid, or you may reschedule at no additional cost.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-foreground">Late Cancellations (Under 24 Hours)</h3>
                <p className="mt-2">
                  Cancellations made less than 24 hours before your appointment will incur a fee of 50% of the scheduled
                  service cost. This helps compensate our groomers for their reserved time.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-foreground">No-Shows</h3>
                <p className="mt-2">
                  If you do not show up for your appointment without prior notice, you will be charged the full amount
                  of the scheduled services. We wait 15 minutes past your appointment time before marking it as a
                  no-show.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground">How to Cancel or Reschedule</h2>
            <div className="mt-4 space-y-2 text-muted-foreground">
              <p>You can cancel or reschedule your appointment through any of these methods:</p>
              <ul className="list-disc space-y-1 pl-6">
                <li>Log into your account and manage your appointments online</li>
                <li>Call us at (555) 123-4567</li>
                <li>Email us at hello@pawperfect.com</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground">Exceptions</h2>
            <p className="mt-4 text-muted-foreground">
              We understand that emergencies happen. In cases of medical emergencies, severe weather, or other
              extenuating circumstances, please contact us as soon as possible. We will work with you on a case-by-case
              basis and may waive cancellation fees at our discretion.
            </p>
          </section>

          <Card className="bg-muted/50">
            <CardContent className="flex items-center gap-4 p-6">
              <Phone className="h-8 w-8 text-primary" />
              <div>
                <h3 className="font-semibold text-foreground">Questions about this policy?</h3>
                <p className="text-sm text-muted-foreground">Contact us and we will be happy to help.</p>
              </div>
              <Button asChild className="ml-auto">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
