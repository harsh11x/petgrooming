import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockUsers, getUserPets, getUserAppointments, getServiceById, getGroomerById, getPetById } from "@/lib/data"
import { Calendar, Dog, Plus, ChevronRight, Star, Gift } from "@/components/icons"

export default function ClientDashboard() {
  const user = mockUsers[0]
  const pets = getUserPets(user.id)
  const appointments = getUserAppointments(user.id)

  // Get upcoming appointments (future dates)
  const upcomingAppointments = appointments
    .filter((apt) => apt.status !== "completed" && apt.status !== "cancelled")
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Welcome back, {user.name.split(" ")[0]}!</h1>
            <p className="mt-1 text-muted-foreground">Manage your appointments and pet profiles.</p>
          </div>
          <Button asChild>
            <Link href="/book">
              <Plus className="mr-2 h-4 w-4" />
              Book Appointment
            </Link>
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{upcomingAppointments.length}</p>
                <p className="text-sm text-muted-foreground">Upcoming Appointments</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                <Dog className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold">{pets.length}</p>
                <p className="text-sm text-muted-foreground">Registered Pets</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10">
                <Star className="h-6 w-6 text-amber-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">250</p>
                <p className="text-sm text-muted-foreground">Loyalty Points</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Upcoming Appointments */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Upcoming Appointments</CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/dashboard/appointments">
                    View All
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent>
                {upcomingAppointments.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingAppointments.slice(0, 3).map((appointment) => {
                      const pet = getPetById(appointment.petId)
                      const groomer = getGroomerById(appointment.groomerId)
                      const service = getServiceById(appointment.serviceIds[0])

                      return (
                        <div
                          key={appointment.id}
                          className="flex items-center gap-4 rounded-xl border border-border p-4"
                        >
                          <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-full">
                            <Image
                              src={pet?.photo || "/placeholder.svg"}
                              alt={pet?.name || "Pet"}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{pet?.name}</span>
                              <Badge
                                variant={appointment.status === "confirmed" ? "default" : "secondary"}
                                className="capitalize"
                              >
                                {appointment.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {service?.name} with {groomer?.name}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">
                              {new Date(appointment.date).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                              })}
                            </p>
                            <p className="text-sm text-muted-foreground">{appointment.startTime}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <div className="py-8 text-center">
                    <Calendar className="mx-auto h-12 w-12 text-muted-foreground" />
                    <p className="mt-4 text-muted-foreground">No upcoming appointments</p>
                    <Button asChild className="mt-4">
                      <Link href="/book">Book Now</Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* My Pets */}
          <div>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>My Pets</CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/dashboard/pets">
                    Manage
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pets.map((pet) => (
                    <div key={pet.id} className="flex items-center gap-3 rounded-lg border border-border p-3">
                      <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-full">
                        <Image src={pet.photo || "/placeholder.svg"} alt={pet.name} fill className="object-cover" />
                      </div>
                      <div>
                        <p className="font-medium">{pet.name}</p>
                        <p className="text-sm text-muted-foreground">{pet.breed}</p>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="/dashboard/pets/new">
                      <Plus className="mr-2 h-4 w-4" />
                      Add New Pet
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Loyalty Card */}
            <Card className="mt-4 overflow-hidden">
              <div className="bg-primary p-6">
                <div className="flex items-center gap-3">
                  <Gift className="h-8 w-8 text-primary-foreground" />
                  <div>
                    <p className="text-sm text-primary-foreground/80">Rewards Balance</p>
                    <p className="text-2xl font-bold text-primary-foreground">250 Points</p>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex justify-between text-sm text-primary-foreground/80">
                    <span>Progress to next reward</span>
                    <span>250 / 500</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-primary-foreground/20">
                    <div className="h-full w-1/2 rounded-full bg-primary-foreground" />
                  </div>
                </div>
              </div>
              <CardContent className="p-4">
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <Link href="/dashboard/rewards">View Rewards</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
