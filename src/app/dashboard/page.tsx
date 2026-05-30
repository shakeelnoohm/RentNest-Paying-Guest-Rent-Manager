import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Building2, Users, Receipt, TrendingUp, AlertCircle, CheckCircle2,
  Clock, Home, Wrench, MessageSquare
} from "lucide-react";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { OccupancyChart } from "@/components/dashboard/occupancy-chart";
import { RecentPayments } from "@/components/dashboard/recent-payments";
import { OverdueAlerts } from "@/components/dashboard/overdue-alerts";

async function getDashboardStats(userId: string) {
  const properties = await prisma.property.findMany({
    where: { ownerId: userId },
    include: {
      rooms: true,
      tenants: { where: { status: "ACTIVE" } },
    },
  });

  const propertyIds = properties.map((p) => p.id);
  const totalRooms = properties.reduce((s, p) => s + p.rooms.length, 0);
  const occupiedRooms = properties.reduce((s, p) => s + p.rooms.filter((r) => r.status === "OCCUPIED").length, 0);
  const totalTenants = properties.reduce((s, p) => s + p.tenants.length, 0);

  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  const [monthRevenue, overdueInvoices, openComplaints, pendingMaintenance, recentPayments] = await Promise.all([
    prisma.payment.aggregate({
      where: { status: "SUCCESS", createdAt: { gte: monthStart } },
      _sum: { amount: true },
    }),
    prisma.invoice.findMany({
      where: { status: "OVERDUE", tenant: { propertyId: { in: propertyIds } } },
      include: { tenant: { include: { user: true } } },
      orderBy: { dueDate: "asc" },
      take: 5,
    }),
    prisma.complaint.count({ where: { status: { in: ["OPEN", "IN_PROGRESS"] }, tenant: { propertyId: { in: propertyIds } } } }),
    prisma.maintenanceTask.count({ where: { status: { in: ["SCHEDULED", "IN_PROGRESS"] } } }),
    prisma.payment.findMany({
      where: { status: "SUCCESS" },
      include: { invoice: { include: { tenant: { include: { user: true } } } } },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  return {
    totalProperties: properties.length,
    totalRooms,
    occupiedRooms,
    vacantRooms: totalRooms - occupiedRooms,
    occupancyRate: totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0,
    totalTenants,
    monthRevenue: monthRevenue._sum.amount ?? 0,
    overdueInvoices,
    openComplaints,
    pendingMaintenance,
    recentPayments,
  };
}

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const stats = await getDashboardStats(session!.user.id);

  const statCards = [
    { title: "Total Properties", value: stats.totalProperties, icon: Building2, color: "text-blue-600 bg-blue-50", change: "+0 this month" },
    { title: "Total Rooms", value: stats.totalRooms, sub: `${stats.vacantRooms} vacant`, icon: Home, color: "text-purple-600 bg-purple-50", change: `${stats.occupancyRate}% occupied` },
    { title: "Active Tenants", value: stats.totalTenants, icon: Users, color: "text-green-600 bg-green-50", change: `${stats.occupiedRooms} rooms occupied` },
    { title: "Revenue (Month)", value: formatCurrency(stats.monthRevenue), icon: TrendingUp, color: "text-orange-600 bg-orange-50", change: "This month" },
    { title: "Overdue Invoices", value: stats.overdueInvoices.length, icon: AlertCircle, color: "text-red-600 bg-red-50", change: "Needs attention" },
    { title: "Open Complaints", value: stats.openComplaints, icon: MessageSquare, color: "text-yellow-600 bg-yellow-50", change: "Pending resolution" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">
          {new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((s) => (
          <Card key={s.title} className="border hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500">{s.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
                  <p className="text-xs text-gray-400 mt-1">{s.change}</p>
                </div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.color}`}>
                  <s.icon className="w-5 h-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Status Row */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-xs text-gray-500">Occupied Rooms</div>
              <div className="font-bold text-lg">{stats.occupiedRooms}</div>
            </div>
          </CardContent>
        </Card>
        <Card className="border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-50 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <div className="text-xs text-gray-500">Pending Maintenance</div>
              <div className="font-bold text-lg">{stats.pendingMaintenance}</div>
            </div>
          </CardContent>
        </Card>
        <Card className="border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
              <Wrench className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-xs text-gray-500">Occupancy Rate</div>
              <div className="font-bold text-lg">{stats.occupancyRate}%</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        <RevenueChart />
        <OccupancyChart occupancyRate={stats.occupancyRate} totalRooms={stats.totalRooms} occupiedRooms={stats.occupiedRooms} />
      </div>

      {/* Bottom Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        <RecentPayments payments={stats.recentPayments} />
        <OverdueAlerts invoices={stats.overdueInvoices} />
      </div>
    </div>
  );
}
