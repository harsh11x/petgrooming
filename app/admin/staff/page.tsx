"use client"

import { useState } from "react"
import Image from "next/image"
import { AdminHeader } from "@/components/admin/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { mockGroomers } from "@/lib/data"
import { Search, Plus, Star, Edit } from "@/components/icons"

export default function StaffPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const filteredGroomers = mockGroomers.filter(
    (groomer) =>
      groomer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      groomer.specialties.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  // Mock performance data
  const getPerformanceData = (groomerId: string) => ({
    appointmentsThisMonth: Math.floor(Math.random() * 50) + 30,
    revenue: Math.floor(Math.random() * 5000) + 3000,
    completionRate: Math.floor(Math.random() * 10) + 90,
  })

  return (
    <div className="min-h-screen">
      <AdminHeader title="Staff Management" />

      <main className="p-6">
        {/* Header */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search staff..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  Grid
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  List
                </Button>
              </div>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Staff
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Staff Grid */}
        <div className={viewMode === "grid" ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3" : "space-y-4"}>
          {filteredGroomers.map((groomer) => {
            const performance = getPerformanceData(groomer.id)

            return viewMode === "grid" ? (
              <Card key={groomer.id} className="overflow-hidden">
                <div className="relative h-32 bg-primary/10">
                  <Image
                    src={groomer.avatar || "/placeholder.svg"}
                    alt={groomer.name}
                    fill
                    className="object-cover opacity-30"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Avatar className="h-20 w-20 border-4 border-background shadow-lg">
                      <AvatarImage src={groomer.avatar || "/placeholder.svg"} alt={groomer.name} />
                      <AvatarFallback>
                        {groomer.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                </div>
                <CardContent className="pt-6 text-center">
                  <h3 className="text-lg font-semibold">{groomer.name}</h3>
                  <div className="mt-1 flex items-center justify-center gap-1">
                    <Star className="h-4 w-4 text-amber-500" filled />
                    <span className="font-medium">{groomer.rating}</span>
                    <span className="text-sm text-muted-foreground">({groomer.reviewCount} reviews)</span>
                  </div>
                  <div className="mt-3 flex flex-wrap justify-center gap-2">
                    {groomer.specialties.slice(0, 2).map((specialty) => (
                      <Badge key={specialty} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="mt-6 grid grid-cols-3 gap-4 border-t pt-4">
                    <div>
                      <p className="text-lg font-semibold">{performance.appointmentsThisMonth}</p>
                      <p className="text-xs text-muted-foreground">Appointments</p>
                    </div>
                    <div>
                      <p className="text-lg font-semibold">${(performance.revenue / 1000).toFixed(1)}k</p>
                      <p className="text-xs text-muted-foreground">Revenue</p>
                    </div>
                    <div>
                      <p className="text-lg font-semibold">{performance.completionRate}%</p>
                      <p className="text-xs text-muted-foreground">Completion</p>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <Button variant="outline" className="flex-1 bg-transparent">
                      View Profile
                    </Button>
                    <Button variant="outline" size="icon" className="bg-transparent">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card key={groomer.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={groomer.avatar || "/placeholder.svg"} alt={groomer.name} />
                      <AvatarFallback>
                        {groomer.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{groomer.name}</h3>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-amber-500" filled />
                          <span className="text-sm">{groomer.rating}</span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{groomer.experience} years experience</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {groomer.specialties.map((specialty) => (
                          <Badge key={specialty} variant="secondary" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="hidden text-right md:block">
                      <p className="text-sm text-muted-foreground">This Month</p>
                      <p className="text-lg font-semibold">{performance.appointmentsThisMonth} appointments</p>
                      <p className="text-sm text-muted-foreground">${performance.revenue.toLocaleString()} revenue</p>
                    </div>
                    <Button variant="outline" className="bg-transparent">
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </main>
    </div>
  )
}
