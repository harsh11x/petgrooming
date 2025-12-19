import { AdminHeader } from "@/components/admin/header"
import { StatsCard } from "@/components/admin/stats-card"
import { RevenueChart } from "@/components/admin/revenue-chart"
import { AppointmentsChart } from "@/components/admin/appointments-chart"
import { RecentAppointments } from "@/components/admin/recent-appointments"
import { PopularServices } from "@/components/admin/popular-services"
import { mockDashboardStats, formatPrice } from "@/lib/data"
import { Calendar, DollarSign, Users, Star } from "@/components/icons"

export default function AdminDashboard() {
  return (
    <div className="min-h-screen">
      <AdminHeader title="Dashboard" />

      <main className="p-6">
        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Today's Appointments"
            value={mockDashboardStats.todayAppointments}
            change="+12%"
            changeType="positive"
            icon={Calendar}
            iconColor="text-primary"
          />
          <StatsCard
            title="Weekly Revenue"
            value={formatPrice(mockDashboardStats.weeklyRevenue)}
            change="+8%"
            changeType="positive"
            icon={DollarSign}
            iconColor="text-green-600"
          />
          <StatsCard
            title="Total Customers"
            value={mockDashboardStats.totalCustomers}
            change="+23"
            changeType="positive"
            icon={Users}
            iconColor="text-blue-600"
          />
          <StatsCard
            title="Average Rating"
            value={mockDashboardStats.averageRating}
            change="0.1"
            changeType="positive"
            icon={Star}
            iconColor="text-amber-500"
          />
        </div>

        {/* Charts Row */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <RevenueChart />
          <AppointmentsChart />
        </div>

        {/* Bottom Row */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <RecentAppointments />
          <PopularServices />
        </div>
      </main>
    </div>
  )
}
