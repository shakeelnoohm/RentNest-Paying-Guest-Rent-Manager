import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Users, Phone, Home, Calendar } from "lucide-react";

const statusVariant: Record<string, string> = {
  ACTIVE: "success",
  CHECKED_OUT: "secondary",
  NOTICE_PERIOD: "warning",
  BLACKLISTED: "destructive",
};

export default async function TenantsPage() {
  const session = await getServerSession(authOptions);

  const properties = await prisma.property.findMany({ where: { ownerId: session!.user.id }, select: { id: true } });
  const propertyIds = properties.map((p) => p.id);

  const tenants = await prisma.tenant.findMany({
    where: { propertyId: { in: propertyIds } },
    include: {
      user: true,
      room: true,
      property: { select: { name: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tenants</h1>
          <p className="text-sm text-gray-500 mt-1">{tenants.filter(t => t.status === "ACTIVE").length} active tenants</p>
        </div>
        <Link href="/dashboard/tenants/new">
          <Button className="bg-indigo-600 hover:bg-indigo-700">
            <Plus className="w-4 h-4 mr-2" /> Add Tenant
          </Button>
        </Link>
      </div>

      {/* Status filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {["ALL", "ACTIVE", "NOTICE_PERIOD", "CHECKED_OUT", "BLACKLISTED"].map((s) => (
          <span key={s} className="px-3 py-1.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 cursor-pointer hover:bg-indigo-100 hover:text-indigo-700 transition-colors">
            {s.replace("_", " ")} {s === "ALL" ? `(${tenants.length})` : `(${tenants.filter(t => t.status === s).length})`}
          </span>
        ))}
      </div>

      {tenants.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed">
          <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="font-medium text-gray-700">No tenants yet</h3>
          <p className="text-sm text-gray-400 mb-4">Add your first tenant to get started</p>
          <Link href="/dashboard/tenants/new">
            <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
              <Plus className="w-4 h-4 mr-1" /> Add Tenant
            </Button>
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-xl border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="px-4 py-3 text-left font-medium text-gray-600">Tenant</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Room</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Rent</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Check-in</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tenants.map((tenant) => (
                <tr key={tenant.id} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold text-sm flex-shrink-0">
                        {tenant.user.name?.[0]?.toUpperCase() ?? "?"}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{tenant.user.name}</div>
                        <div className="text-xs text-gray-400 flex items-center gap-1">
                          <Phone className="w-3 h-3" /> {tenant.user.phone ?? "—"}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 text-gray-600">
                      <Home className="w-3.5 h-3.5" />
                      Room {tenant.room.roomNumber}
                    </div>
                    <div className="text-xs text-gray-400">{tenant.property.name}</div>
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900">{formatCurrency(tenant.rentAmount)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 text-gray-600">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDate(tenant.checkInDate)}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={statusVariant[tenant.status] as "success" | "secondary" | "warning" | "destructive"}>
                      {tenant.status.replace("_", " ")}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/dashboard/tenants/${tenant.id}`}>
                      <Button variant="ghost" size="sm" className="text-indigo-600 hover:text-indigo-700 h-7">View</Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
