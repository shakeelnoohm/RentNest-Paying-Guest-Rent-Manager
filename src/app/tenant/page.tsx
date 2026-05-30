import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Receipt, CreditCard, MessageSquare, Bell, Home, Calendar } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function TenantDashboard() {
  const session = await getServerSession(authOptions);

  const tenant = await prisma.tenant.findFirst({
    where: { userId: session!.user.id, status: "ACTIVE" },
    include: {
      user: true,
      room: true,
      property: { select: { name: true, address: true } },
      invoices: {
        orderBy: { createdAt: "desc" },
        take: 5,
      },
    },
  });

  if (!tenant) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Home className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h2 className="text-lg font-semibold text-gray-700">No active tenancy found</h2>
          <p className="text-sm text-gray-400">Please contact your PG owner</p>
        </div>
      </div>
    );
  }

  const unpaidInvoices = tenant.invoices.filter((i) => ["SENT", "OVERDUE"].includes(i.status));
  const totalDue = unpaidInvoices.reduce((s, i) => s + i.totalAmount, 0);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome, {tenant.user.name?.split(" ")[0]}!</h1>
        <p className="text-sm text-gray-500 mt-1">Your tenant dashboard</p>
      </div>

      {/* Room Info */}
      <Card className="border bg-indigo-50">
        <CardContent className="p-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center">
              <Home className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Room {tenant.room.roomNumber} · {tenant.property.name}</h3>
              <p className="text-sm text-gray-500">{tenant.property.address}</p>
              <p className="text-sm text-gray-500">Check-in: {formatDate(tenant.checkInDate)} · Rent: {formatCurrency(tenant.rentAmount)}/mo</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Amount Due", value: formatCurrency(totalDue), icon: Receipt, color: totalDue > 0 ? "text-red-600 bg-red-50" : "text-green-600 bg-green-50" },
          { label: "Monthly Rent", value: formatCurrency(tenant.rentAmount), icon: CreditCard, color: "text-indigo-600 bg-indigo-50" },
          { label: "Invoices", value: tenant.invoices.length, icon: Receipt, color: "text-blue-600 bg-blue-50" },
          { label: "Check-in", value: formatDate(tenant.checkInDate), icon: Calendar, color: "text-purple-600 bg-purple-50" },
        ].map((s) => (
          <Card key={s.label} className="border">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${s.color}`}>
                  <s.icon className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs text-gray-500">{s.label}</span>
              </div>
              <div className="font-bold text-gray-900">{s.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pay Now Banner */}
      {totalDue > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="font-semibold text-red-700">You have {unpaidInvoices.length} unpaid invoice{unpaidInvoices.length > 1 ? "s" : ""}</p>
            <p className="text-sm text-red-500">Total due: {formatCurrency(totalDue)}</p>
          </div>
          <Link href="/tenant/pay">
            <Button className="bg-red-600 hover:bg-red-700">Pay Now</Button>
          </Link>
        </div>
      )}

      {/* Recent Invoices */}
      <Card className="border">
        <CardHeader className="pb-2 flex flex-row items-center justify-between">
          <CardTitle className="text-base font-semibold">Recent Invoices</CardTitle>
          <Link href="/tenant/invoices">
            <Button variant="ghost" size="sm" className="text-indigo-600 h-7 text-xs">View all</Button>
          </Link>
        </CardHeader>
        <CardContent>
          {tenant.invoices.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-4">No invoices yet</p>
          ) : (
            <div className="space-y-3">
              {tenant.invoices.map((inv) => (
                <div key={inv.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{inv.invoiceNumber}</p>
                    <p className="text-xs text-gray-400">Due: {formatDate(inv.dueDate)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-gray-900">{formatCurrency(inv.totalAmount)}</span>
                    <Badge variant={inv.status === "PAID" ? "success" : inv.status === "OVERDUE" ? "destructive" : "warning"}>
                      {inv.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { href: "/tenant/pay", icon: CreditCard, label: "Pay Rent", color: "bg-indigo-600 text-white hover:bg-indigo-700" },
          { href: "/tenant/complaints", icon: MessageSquare, label: "Raise Complaint", color: "bg-white border text-gray-700 hover:bg-gray-50" },
          { href: "/tenant/notices", icon: Bell, label: "View Notices", color: "bg-white border text-gray-700 hover:bg-gray-50" },
          { href: "/tenant/documents", icon: Receipt, label: "My Documents", color: "bg-white border text-gray-700 hover:bg-gray-50" },
        ].map((a) => (
          <Link key={a.href} href={a.href}>
            <div className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-colors cursor-pointer ${a.color}`}>
              <a.icon className="w-5 h-5" />
              <span className="text-sm font-medium">{a.label}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
