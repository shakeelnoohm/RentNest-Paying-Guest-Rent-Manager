import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { FileText } from "lucide-react";

const statusVariant: Record<string, "default" | "success" | "warning" | "destructive" | "secondary" | "info"> = {
  DRAFT: "secondary",
  ACTIVE: "success",
  EXPIRED: "warning",
  TERMINATED: "destructive",
};

export default async function LeasesPage() {
  const session = await getServerSession(authOptions);

  const properties = await prisma.property.findMany({
    where: { ownerId: session!.user.id },
    select: { id: true },
  });
  const propertyIds = properties.map((p: { id: string }) => p.id);

  const leases = await prisma.lease.findMany({
    where: { tenant: { propertyId: { in: propertyIds } } },
    include: {
      tenant: {
        include: {
          user: true,
          room: true,
          property: { select: { name: true } },
        },
      },
    },
    orderBy: { startDate: "desc" },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Lease Agreements</h1>
        <p className="text-sm text-gray-500 mt-1">{leases.filter((l: any) => l.status === "ACTIVE").length} active leases</p>
      </div>

      {leases.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed">
          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No lease agreements yet</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="px-4 py-3 text-left font-medium text-gray-600">Tenant</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Room</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Start Date</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">End Date</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Signed</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">PDF</th>
              </tr>
            </thead>
            <tbody>
              {leases.map((lease: any) => (
                <tr key={lease.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-900">{lease.tenant.user.name}</div>
                    <div className="text-xs text-gray-400">{lease.tenant.property.name}</div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">Room {lease.tenant.room.roomNumber}</td>
                  <td className="px-4 py-3 text-gray-600">{formatDate(lease.startDate)}</td>
                  <td className="px-4 py-3 text-gray-600">{lease.endDate ? formatDate(lease.endDate) : "Open-ended"}</td>
                  <td className="px-4 py-3">
                    <Badge variant={lease.signedByTenant ? "success" : "warning"} className="text-xs">
                      {lease.signedByTenant ? "Signed" : "Pending"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={statusVariant[lease.status]}>{lease.status}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    {lease.pdfUrl ? (
                      <a href={lease.pdfUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline text-xs">
                        Download
                      </a>
                    ) : (
                      <span className="text-gray-400 text-xs">Not generated</span>
                    )}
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
