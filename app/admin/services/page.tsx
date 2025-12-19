"use client"

import { useState } from "react"
import Image from "next/image"
import { AdminHeader } from "@/components/admin/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { mockServices, formatPrice, formatDuration } from "@/lib/data"
import { Search, Plus, Edit, Trash, Clock, Dog, Cat, Rabbit } from "@/components/icons"

const petTypeIcons = {
  dog: Dog,
  cat: Cat,
  rabbit: Rabbit,
  other: Dog,
}

export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [services, setServices] = useState(mockServices.map((s) => ({ ...s, active: true })))

  const filteredServices = services.filter(
    (service) =>
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.category.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const toggleService = (id: string) => {
    setServices(services.map((s) => (s.id === id ? { ...s, active: !s.active } : s)))
  }

  return (
    <div className="min-h-screen">
      <AdminHeader title="Services" />

      <main className="p-6">
        {/* Header */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Service
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Add New Service</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Service Name</Label>
                        <Input id="name" placeholder="Full Grooming Package" className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="category">Category</Label>
                        <Input id="category" placeholder="styling" className="mt-1" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea id="description" placeholder="Describe the service..." className="mt-1" />
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                      <div>
                        <Label htmlFor="small">Small Price</Label>
                        <Input id="small" type="number" placeholder="65" className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="medium">Medium Price</Label>
                        <Input id="medium" type="number" placeholder="85" className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="large">Large Price</Label>
                        <Input id="large" type="number" placeholder="105" className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="xlarge">XL Price</Label>
                        <Input id="xlarge" type="number" placeholder="125" className="mt-1" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="duration">Duration (minutes)</Label>
                      <Input id="duration" type="number" placeholder="90" className="mt-1 max-w-[200px]" />
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline">Cancel</Button>
                      <Button>Save Service</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>

        {/* Services Table */}
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Price Range</TableHead>
                  <TableHead>Pet Types</TableHead>
                  <TableHead>Active</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredServices.map((service) => (
                  <TableRow key={service.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-16 overflow-hidden rounded-lg">
                          <Image
                            src={service.image || "/placeholder.svg"}
                            alt={service.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-medium">{service.name}</p>
                          <p className="max-w-xs truncate text-sm text-muted-foreground">{service.description}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="capitalize">
                        {service.category}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        {formatDuration(service.duration)}
                      </div>
                    </TableCell>
                    <TableCell>
                      {formatPrice(service.prices.small)} - {formatPrice(service.prices.extraLarge)}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        {service.petTypes.map((type) => {
                          const Icon = petTypeIcons[type]
                          return <Icon key={type} className="h-5 w-5 text-muted-foreground" />
                        })}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Switch checked={service.active} onCheckedChange={() => toggleService(service.id)} />
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-destructive">
                          <Trash className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
