import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { Shield } from "lucide-react";

export default async function VisitorsPage() {
  const session = await getServerSession(authOptions);

  const properties = await prisma.property.findMany({
    where: { ownerId: session!.user.id },
    select: { id: true },
  });
  const propertyIds = properties.map((p: { id: string }) => p.id);

  const visitors = await prisma.visitor.findMany({
    where: { propertyId: { in: propertyIds } },
    include: {
      property: { select: { name: true } },
    },
    orderBy: { entryTime: "desc" },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Visitor Log</h1>
        <p className="text-sm text-gray-500 mt-1">{visitors.length} visitor entries</p>
      </div>

      {visitors.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed">
          <Shield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No visitor entries yet</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="px-4 py-3 text-left font-medium text-gray-600">Visitor Name</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Property</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Purpose</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Entry Time</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Exit Time</th>
              </tr>
            </thead>
            <tbody>
              {visitors.map((v: any) => (
                <tr key={v.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-900">{v.visitorName}</div>
                    {v.visitorPhone && <div className="text-xs text-gray-400">{v.visitorPhone}</div>}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{v.property.name}</td>
                  <td className="px-4 py-3 text-gray-500">{v.purpose ?? "—"}</td>
                  <td className="px-4 py-3 text-gray-500">{v.status}</td>
                  <td className="px-4 py-3 text-gray-600">{formatDate(v.entryTime)}</td>
                  <td className="px-4 py-3 text-gray-600">{v.exitTime ? formatDate(v.exitTime) : <span className="text-green-600 text-xs font-medium">Still in</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
