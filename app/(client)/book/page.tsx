"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import {
  mockServices,
  mockGroomers,
  mockPets,
  formatPrice,
  formatDuration,
  type Service,
  type Groomer,
  type Pet,
} from "@/lib/data"
import { Check, ChevronLeft, ChevronRight, Clock, Star, Dog, Calendar as CalendarIcon } from "@/components/icons"

const steps = [
  { id: 1, name: "Service" },
  { id: 2, name: "Date & Time" },
  { id: 3, name: "Pet" },
  { id: 4, name: "Groomer" },
  { id: 5, name: "Review" },
]

const timeSlots = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
]

export default function BookingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null)
  const [selectedGroomer, setSelectedGroomer] = useState<Groomer | null>(null)
  const [specialNotes, setSpecialNotes] = useState("")
  const [petSize, setPetSize] = useState<"small" | "medium" | "large" | "extraLarge">("medium")

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return selectedService !== null
      case 2:
        return selectedDate !== undefined && selectedTime !== null
      case 3:
        return selectedPet !== null
      case 4:
        return selectedGroomer !== null
      case 5:
        return true
      default:
        return false
    }
  }

  const getPrice = () => {
    if (!selectedService) return 0
    return selectedService.prices[petSize]
  }

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1)
  }

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const handleSubmit = () => {
    // Handle booking submission
    alert("Booking submitted! (This would connect to Supabase)")
  }

  return (
    <div className="py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Book an Appointment</h1>
          <p className="mt-2 text-muted-foreground">Schedule a grooming session for your pet in just a few steps.</p>
        </div>

        {/* Progress Steps */}
        <div className="mt-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                    currentStep > step.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : currentStep === step.id
                        ? "border-primary text-primary"
                        : "border-muted text-muted-foreground"
                  }`}
                >
                  {currentStep > step.id ? <Check className="h-5 w-5" /> : step.id}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`hidden h-0.5 w-12 sm:block lg:w-24 ${
                      currentStep > step.id ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between">
            {steps.map((step) => (
              <span
                key={step.id}
                className={`text-xs sm:text-sm ${currentStep >= step.id ? "text-foreground" : "text-muted-foreground"}`}
              >
                {step.name}
              </span>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <Card className="mt-8">
          <CardContent className="p-6">
            {/* Step 1: Select Service */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <CardHeader className="p-0">
                  <CardTitle>Select a Service</CardTitle>
                </CardHeader>
                <div className="grid gap-4 sm:grid-cols-2">
                  {mockServices.map((service) => (
                    <div
                      key={service.id}
                      onClick={() => setSelectedService(service)}
                      className={`cursor-pointer rounded-xl border-2 p-4 transition-all ${
                        selectedService?.id === service.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="flex gap-4">
                        <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg">
                          <Image
                            src={service.image || "/placeholder.svg"}
                            alt={service.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-foreground">{service.name}</h3>
                          <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            {formatDuration(service.duration)}
                          </div>
                          <div className="mt-1 text-sm font-medium text-primary">
                            From {formatPrice(service.prices.small)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pet Size Selection */}
                {selectedService && (
                  <div className="mt-6 border-t border-border pt-6">
                    <Label className="text-base font-medium">Pet Size</Label>
                    <RadioGroup
                      value={petSize}
                      onValueChange={(v) => setPetSize(v as typeof petSize)}
                      className="mt-3 grid grid-cols-4 gap-4"
                    >
                      {(["small", "medium", "large", "extraLarge"] as const).map((size) => (
                        <div key={size}>
                          <RadioGroupItem value={size} id={size} className="peer sr-only" />
                          <Label
                            htmlFor={size}
                            className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-muted bg-transparent p-4 hover:bg-muted peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5"
                          >
                            <span className="text-sm font-medium capitalize">
                              {size === "extraLarge" ? "X-Large" : size}
                            </span>
                            <span className="mt-1 text-sm font-semibold text-primary">
                              {formatPrice(selectedService.prices[size])}
                            </span>
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Select Date & Time */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <CardHeader className="p-0">
                  <CardTitle>Choose Date & Time</CardTitle>
                </CardHeader>
                <div className="grid gap-6 lg:grid-cols-2">
                  <div>
                    <Label className="text-base font-medium">Select Date</Label>
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => date < new Date() || date.getDay() === 0}
                      className="mt-2 rounded-lg border"
                    />
                  </div>
                  <div>
                    <Label className="text-base font-medium">Available Times</Label>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {timeSlots.map((time) => (
                        <Button
                          key={time}
                          variant={selectedTime === time ? "default" : "outline"}
                          onClick={() => setSelectedTime(time)}
                          className="h-12"
                        >
                          {time}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Select Pet */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <CardHeader className="p-0">
                  <CardTitle>Select Your Pet</CardTitle>
                </CardHeader>
                <div className="grid gap-4 sm:grid-cols-2">
                  {mockPets.map((pet) => (
                    <div
                      key={pet.id}
                      onClick={() => setSelectedPet(pet)}
                      className={`cursor-pointer rounded-xl border-2 p-4 transition-all ${
                        selectedPet?.id === pet.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="flex gap-4">
                        <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-full">
                          <Image src={pet.photo || "/placeholder.svg"} alt={pet.name} fill className="object-cover" />
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground">{pet.name}</h3>
                          <p className="text-sm text-muted-foreground">{pet.breed}</p>
                          <div className="mt-1 flex items-center gap-2">
                            <Badge variant="secondary" className="text-xs">
                              {pet.species}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{pet.weight} lbs</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full bg-transparent">
                  <Dog className="mr-2 h-4 w-4" />
                  Add New Pet
                </Button>
              </div>
            )}

            {/* Step 4: Select Groomer */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <CardHeader className="p-0">
                  <CardTitle>Choose Your Groomer</CardTitle>
                </CardHeader>
                <div className="space-y-4">
                  {mockGroomers.map((groomer) => (
                    <div
                      key={groomer.id}
                      onClick={() => setSelectedGroomer(groomer)}
                      className={`cursor-pointer rounded-xl border-2 p-4 transition-all ${
                        selectedGroomer?.id === groomer.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="flex gap-4">
                        <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-full">
                          <Image
                            src={groomer.avatar || "/placeholder.svg"}
                            alt={groomer.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="font-medium text-foreground">{groomer.name}</h3>
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 text-amber-500" filled />
                              <span className="text-sm font-medium">{groomer.rating}</span>
                            </div>
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{groomer.bio}</p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {groomer.specialties.map((specialty) => (
                              <Badge key={specialty} variant="secondary" className="text-xs">
                                {specialty}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 5: Review & Confirm */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <CardHeader className="p-0">
                  <CardTitle>Review Your Booking</CardTitle>
                </CardHeader>

                <div className="rounded-xl bg-muted/50 p-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    {/* Service */}
                    <div>
                      <Label className="text-muted-foreground">Service</Label>
                      <p className="mt-1 font-medium">{selectedService?.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatDuration(selectedService?.duration || 0)} • {petSize}
                      </p>
                    </div>

                    {/* Date & Time */}
                    <div>
                      <Label className="text-muted-foreground">Date & Time</Label>
                      <p className="mt-1 font-medium">
                        {selectedDate?.toLocaleDateString("en-US", {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                      <p className="text-sm text-muted-foreground">{selectedTime}</p>
                    </div>

                    {/* Pet */}
                    <div>
                      <Label className="text-muted-foreground">Pet</Label>
                      <div className="mt-1 flex items-center gap-2">
                        <div className="relative h-8 w-8 overflow-hidden rounded-full">
                          <Image
                            src={selectedPet?.photo || "/placeholder.svg"}
                            alt={selectedPet?.name || ""}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <span className="font-medium">{selectedPet?.name}</span>
                      </div>
                    </div>

                    {/* Groomer */}
                    <div>
                      <Label className="text-muted-foreground">Groomer</Label>
                      <div className="mt-1 flex items-center gap-2">
                        <div className="relative h-8 w-8 overflow-hidden rounded-full">
                          <Image
                            src={selectedGroomer?.avatar || "/placeholder.svg"}
                            alt={selectedGroomer?.name || ""}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <span className="font-medium">{selectedGroomer?.name}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Special Notes */}
                <div>
                  <Label htmlFor="notes">Special Instructions (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any special requests or notes for the groomer..."
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    className="mt-2"
                    rows={3}
                  />
                </div>

                {/* Total */}
                <div className="rounded-xl border border-primary bg-primary/5 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total</p>
                      <p className="text-3xl font-bold text-foreground">{formatPrice(getPrice())}</p>
                    </div>
                    <CalendarIcon className="h-12 w-12 text-primary" />
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div className="mt-6 flex items-center justify-between">
          <Button variant="outline" onClick={handleBack} disabled={currentStep === 1}>
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          {currentStep < 5 ? (
            <Button onClick={handleNext} disabled={!canProceed()}>
              Next
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} size="lg">
              Confirm Booking
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
