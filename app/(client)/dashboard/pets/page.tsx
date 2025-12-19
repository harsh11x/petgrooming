"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { mockUsers, getUserPets } from "@/lib/data"
import { Plus, Edit, Calendar, Weight, Cake, Shield, AlertTriangle } from "@/components/icons"

export default function PetsPage() {
  const user = mockUsers[0]
  const pets = getUserPets(user.id)
  const [isAddPetOpen, setIsAddPetOpen] = useState(false)

  return (
    <div className="py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Pets</h1>
            <p className="mt-1 text-muted-foreground">Manage your pet profiles and health records</p>
          </div>
          <Dialog open={isAddPetOpen} onOpenChange={setIsAddPetOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Pet
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Pet</DialogTitle>
                <DialogDescription>Add your furry friend to your profile</DialogDescription>
              </DialogHeader>
              <form className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Pet Name</Label>
                    <Input id="name" placeholder="Enter pet name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="species">Species</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select species" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dog">Dog</SelectItem>
                        <SelectItem value="cat">Cat</SelectItem>
                        <SelectItem value="rabbit">Rabbit</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="breed">Breed</Label>
                    <Input id="breed" placeholder="Enter breed" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age">Age (years)</Label>
                    <Input id="age" type="number" placeholder="Enter age" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight (lbs)</Label>
                    <Input id="weight" type="number" placeholder="Enter weight" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="allergies">Allergies</Label>
                  <Input id="allergies" placeholder="Enter any allergies (comma separated)" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Behavior Notes</Label>
                  <Textarea id="notes" placeholder="Any special notes about your pet's behavior" />
                </div>
                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="bg-transparent"
                    onClick={() => setIsAddPetOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit">Add Pet</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="mt-8 space-y-6">
          {pets.map((pet) => (
            <Card key={pet.id}>
              <CardContent className="p-6">
                <div className="flex flex-col gap-6 md:flex-row">
                  {/* Pet Photo */}
                  <div className="relative h-40 w-40 flex-shrink-0 overflow-hidden rounded-2xl">
                    <Image src={pet.photo || "/placeholder.svg"} alt={pet.name} fill className="object-cover" />
                  </div>

                  {/* Pet Info */}
                  <div className="flex-1 space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-2xl font-bold text-foreground">{pet.name}</h2>
                          <Badge variant="secondary" className="capitalize">
                            {pet.species}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground">{pet.breed}</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                      <div className="flex items-center gap-2">
                        <Cake className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Age</p>
                          <p className="font-medium">{pet.age} years</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Weight className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Weight</p>
                          <p className="font-medium">{pet.weight} lbs</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div
                          className={`h-4 w-4 rounded-full ${pet.gender === "male" ? "bg-blue-500" : "bg-pink-500"}`}
                        />
                        <div>
                          <p className="text-sm text-muted-foreground">Gender</p>
                          <p className="font-medium capitalize">{pet.gender}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-4 w-4 rounded-full" style={{ backgroundColor: pet.color.toLowerCase() }} />
                        <div>
                          <p className="text-sm text-muted-foreground">Color</p>
                          <p className="font-medium">{pet.color}</p>
                        </div>
                      </div>
                    </div>

                    {/* Vaccinations */}
                    <div>
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium">Vaccinations</span>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {pet.vaccinations.map((vax) => (
                          <Badge key={vax.name} variant="outline">
                            {vax.name} - expires {new Date(vax.expiresAt).toLocaleDateString()}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Allergies */}
                    {pet.allergies.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-amber-500" />
                          <span className="text-sm font-medium">Allergies</span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {pet.allergies.map((allergy) => (
                            <Badge key={allergy} variant="destructive">
                              {allergy}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Notes */}
                    {pet.behaviorNotes && (
                      <div className="rounded-lg bg-muted p-3">
                        <p className="text-sm text-muted-foreground">
                          <span className="font-medium text-foreground">Behavior Notes:</span> {pet.behaviorNotes}
                        </p>
                      </div>
                    )}

                    <Button asChild>
                      <Link href={`/book?pet=${pet.id}`}>
                        <Calendar className="mr-2 h-4 w-4" />
                        Book Appointment for {pet.name}
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
