import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, TrendingDown, Users, Home } from "lucide-react";
import { RevenueChart } from "@/components/dashboard/revenue-chart";

export default async function AnalyticsPage() {
  const session = await getServerSession(authOptions);

  const properties = await prisma.property.findMany({
    where: { ownerId: session!.user.id },
    include: { rooms: true, tenants: true },
  });

  const propertyIds = properties.map((p) => p.id);
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);

  const [thisMonthPayments, lastMonthPayments, totalExpenses, overdueCount, allTenants] = await Promise.all([
    prisma.payment.aggregate({ where: { status: "SUCCESS", createdAt: { gte: monthStart } }, _sum: { amount: true } }),
    prisma.payment.aggregate({ where: { status: "SUCCESS", createdAt: { gte: lastMonthStart, lt: monthStart } }, _sum: { amount: true } }),
    prisma.expense.aggregate({ where: { propertyId: { in: propertyIds }, date: { gte: monthStart } }, _sum: { amount: true } }),
    prisma.invoice.count({ where: { status: "OVERDUE", tenant: { propertyId: { in: propertyIds } } } }),
    prisma.tenant.count({ where: { propertyId: { in: propertyIds }, status: "ACTIVE" } }),
  ]);

  const thisRevenue = thisMonthPayments._sum.amount ?? 0;
  const lastRevenue = lastMonthPayments._sum.amount ?? 0;
  const revenueChange = lastRevenue > 0 ? (((thisRevenue - lastRevenue) / lastRevenue) * 100).toFixed(1) : "0";
  const totalRooms = properties.reduce((s, p) => s + p.rooms.length, 0);
  const occupiedRooms = properties.reduce((s, p) => s + p.rooms.filter((r) => r.status === "OCCUPIED").length, 0);
  const expenses = totalExpenses._sum.amount ?? 0;
  const profit = thisRevenue - expenses;

  const kpis = [
    { title: "Revenue (Month)", value: formatCurrency(thisRevenue), icon: TrendingUp, sub: `${revenueChange}% vs last month`, color: "text-green-600 bg-green-50" },
    { title: "Expenses (Month)", value: formatCurrency(expenses), icon: TrendingDown, sub: "Operating costs", color: "text-red-600 bg-red-50" },
    { title: "Net Profit", value: formatCurrency(profit), icon: BarChart3, sub: "Revenue − Expenses", color: profit >= 0 ? "text-indigo-600 bg-indigo-50" : "text-red-600 bg-red-50" },
    { title: "Occupancy Rate", value: `${totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0}%`, icon: Home, sub: `${occupiedRooms}/${totalRooms} rooms`, color: "text-blue-600 bg-blue-50" },
    { title: "Active Tenants", value: allTenants, icon: Users, sub: "Currently staying", color: "text-purple-600 bg-purple-50" },
    { title: "Overdue Invoices", value: overdueCount, icon: TrendingDown, sub: "Needs collection", color: "text-orange-600 bg-orange-50" },
  ];

  const propertyStats = properties.map((p) => {
    const occ = p.rooms.filter((r) => r.status === "OCCUPIED").length;
    const rate = p.rooms.length > 0 ? Math.round((occ / p.rooms.length) * 100) : 0;
    return { name: p.name, total: p.rooms.length, occupied: occ, rate };
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics & Reports</h1>
        <p className="text-sm text-gray-500 mt-1">Business performance overview</p>
      </div>

      {/* KPI Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {kpis.map((k) => (
          <Card key={k.title} className="border hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500">{k.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{k.value}</p>
                  <p className="text-xs text-gray-400 mt-1">{k.sub}</p>
                </div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${k.color}`}>
                  <k.icon className="w-5 h-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Revenue Chart */}
      <RevenueChart />

      {/* Per-Property Occupancy */}
      <Card className="border">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Occupancy by Property</CardTitle>
        </CardHeader>
        <CardContent>
          {propertyStats.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-4">No properties found</p>
          ) : (
            <div className="space-y-4">
              {propertyStats.map((p) => (
                <div key={p.name}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700">{p.name}</span>
                    <span className="text-gray-500">{p.occupied}/{p.total} rooms · {p.rate}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-indigo-500 h-2 rounded-full transition-all"
                      style={{ width: `${p.rate}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
