import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { mockDashboardStats } from "@/lib/data"

export function PopularServices() {
  const maxCount = Math.max(...mockDashboardStats.popularServices.map((s) => s.count))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Popular Services</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockDashboardStats.popularServices.map((service, index) => (
            <div key={service.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs font-medium">
                    {index + 1}
                  </span>
                  <span className="text-sm font-medium">{service.name}</span>
                </div>
                <span className="text-sm text-muted-foreground">{service.count} bookings</span>
              </div>
              <Progress value={(service.count / maxCount) * 100} className="h-2" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
