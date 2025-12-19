import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockAppointments, getPetById, getGroomerById, getServiceById } from "@/lib/data"
import { ChevronRight } from "@/components/icons"

const statusColors = {
  pending: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  confirmed: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  "in-progress": "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  completed: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  cancelled: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  "no-show": "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400",
}

export function RecentAppointments() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Appointments</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/admin/appointments">
            View All
            <ChevronRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockAppointments.slice(0, 5).map((appointment) => {
            const pet = getPetById(appointment.petId)
            const groomer = getGroomerById(appointment.groomerId)
            const service = getServiceById(appointment.serviceIds[0])

            return (
              <div key={appointment.id} className="flex items-center gap-4">
                <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-full">
                  <Image
                    src={pet?.photo || "/placeholder.svg"}
                    alt={pet?.name || "Pet"}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="truncate font-medium text-foreground">{pet?.name}</p>
                  <p className="truncate text-sm text-muted-foreground">
                    {service?.name} • {groomer?.name}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">
                    {new Date(appointment.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </p>
                  <p className="text-xs text-muted-foreground">{appointment.startTime}</p>
                </div>
                <Badge variant="secondary" className={statusColors[appointment.status]}>
                  {appointment.status}
                </Badge>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
