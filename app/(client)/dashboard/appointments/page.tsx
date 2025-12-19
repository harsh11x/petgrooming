import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockUsers, getUserAppointments, getServiceById, getGroomerById, getPetById, formatPrice } from "@/lib/data"
import { Calendar, Clock, MapPin, Plus } from "@/components/icons"

export default function AppointmentsPage() {
  const user = mockUsers[0]
  const appointments = getUserAppointments(user.id)

  const upcomingAppointments = appointments.filter((apt) => apt.status !== "completed" && apt.status !== "cancelled")
  const pastAppointments = appointments.filter((apt) => apt.status === "completed" || apt.status === "cancelled")

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
    confirmed: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    "in-progress": "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    completed: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400",
    cancelled: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
    "no-show": "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
  }

  return (
    <div className="py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Appointments</h1>
            <p className="mt-1 text-muted-foreground">View and manage your grooming appointments</p>
          </div>
          <Button asChild>
            <Link href="/book">
              <Plus className="mr-2 h-4 w-4" />
              New Booking
            </Link>
          </Button>
        </div>

        <Tabs defaultValue="upcoming" className="mt-8">
          <TabsList>
            <TabsTrigger value="upcoming">Upcoming ({upcomingAppointments.length})</TabsTrigger>
            <TabsTrigger value="past">Past ({pastAppointments.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="mt-6">
            {upcomingAppointments.length > 0 ? (
              <div className="space-y-4">
                {upcomingAppointments.map((appointment) => {
                  const pet = getPetById(appointment.petId)
                  const groomer = getGroomerById(appointment.groomerId)
                  const services = appointment.serviceIds.map((id) => getServiceById(id)).filter(Boolean)

                  return (
                    <Card key={appointment.id}>
                      <CardContent className="p-6">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                          <div className="flex items-center gap-4">
                            <div className="relative h-16 w-16 overflow-hidden rounded-full">
                              <Image
                                src={pet?.photo || "/placeholder.svg"}
                                alt={pet?.name || "Pet"}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-semibold text-foreground">{pet?.name}</h3>
                                <Badge className={statusColors[appointment.status]}>{appointment.status}</Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">{services.map((s) => s?.name).join(", ")}</p>
                              <p className="text-sm text-muted-foreground">with {groomer?.name}</p>
                            </div>
                          </div>

                          <div className="flex flex-col gap-2 text-sm md:items-end">
                            <div className="flex items-center gap-2 text-foreground">
                              <Calendar className="h-4 w-4" />
                              {new Date(appointment.date).toLocaleDateString("en-US", {
                                weekday: "long",
                                month: "long",
                                day: "numeric",
                              })}
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              {appointment.startTime} - {appointment.endTime}
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <MapPin className="h-4 w-4" />
                              123 Pet Street, Anytown
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4 md:flex-row md:items-center md:justify-between">
                          <div>
                            <span className="text-sm text-muted-foreground">Total: </span>
                            <span className="font-semibold">{formatPrice(appointment.totalPrice)}</span>
                            {appointment.deposit && (
                              <span className="ml-2 text-sm text-muted-foreground">
                                (Deposit paid: {formatPrice(appointment.deposit)})
                              </span>
                            )}
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="bg-transparent">
                              Reschedule
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="bg-transparent text-destructive hover:bg-destructive hover:text-destructive-foreground"
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <Calendar className="mx-auto h-12 w-12 text-muted-foreground" />
                  <h3 className="mt-4 text-lg font-medium">No upcoming appointments</h3>
                  <p className="mt-2 text-muted-foreground">Book a grooming session for your pet today!</p>
                  <Button asChild className="mt-4">
                    <Link href="/book">Book Now</Link>
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="past" className="mt-6">
            {pastAppointments.length > 0 ? (
              <div className="space-y-4">
                {pastAppointments.map((appointment) => {
                  const pet = getPetById(appointment.petId)
                  const groomer = getGroomerById(appointment.groomerId)
                  const services = appointment.serviceIds.map((id) => getServiceById(id)).filter(Boolean)

                  return (
                    <Card key={appointment.id} className="opacity-75">
                      <CardContent className="p-6">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                          <div className="flex items-center gap-4">
                            <div className="relative h-16 w-16 overflow-hidden rounded-full">
                              <Image
                                src={pet?.photo || "/placeholder.svg"}
                                alt={pet?.name || "Pet"}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-semibold text-foreground">{pet?.name}</h3>
                                <Badge className={statusColors[appointment.status]}>{appointment.status}</Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">{services.map((s) => s?.name).join(", ")}</p>
                              <p className="text-sm text-muted-foreground">with {groomer?.name}</p>
                            </div>
                          </div>

                          <div className="flex flex-col gap-2 text-sm md:items-end">
                            <div className="flex items-center gap-2 text-foreground">
                              <Calendar className="h-4 w-4" />
                              {new Date(appointment.date).toLocaleDateString("en-US", {
                                weekday: "long",
                                month: "long",
                                day: "numeric",
                              })}
                            </div>
                            <p className="font-semibold">{formatPrice(appointment.totalPrice)}</p>
                          </div>
                        </div>

                        <div className="mt-4 flex justify-end border-t border-border pt-4">
                          <Button variant="outline" size="sm" className="bg-transparent" asChild>
                            <Link href={`/book?service=${appointment.serviceIds[0]}`}>Book Again</Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground">No past appointments</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
