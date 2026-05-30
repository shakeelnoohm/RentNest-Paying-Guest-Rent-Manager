import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDate, formatCurrency } from "@/lib/utils";
import { Zap } from "lucide-react";

export default async function MetersPage() {
  const session = await getServerSession(authOptions);

  const properties = await prisma.property.findMany({
    where: { ownerId: session!.user.id },
    include: { rooms: { select: { id: true } } },
  });
  const roomIds = properties.flatMap((p: any) => p.rooms.map((r: any) => r.id));

  const readings = await prisma.meterReading.findMany({
    where: { roomId: { in: roomIds } },
    include: {
      room: { select: { roomNumber: true } },
    },
    orderBy: { readingDate: "desc" },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Meter Readings</h1>
        <p className="text-sm text-gray-500 mt-1">Electricity & utility usage tracking</p>
      </div>

      {readings.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed">
          <Zap className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No meter readings recorded yet</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="px-4 py-3 text-left font-medium text-gray-600">Room</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Month</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Elec. Units</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Elec. Charge</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Water Units</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Water Charge</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Date</th>
              </tr>
            </thead>
            <tbody>
              {readings.map((r: any) => (
                <tr key={r.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-600">Room {r.room.roomNumber}</td>
                  <td className="px-4 py-3 text-gray-600">{new Date(r.month).toLocaleString("en-IN", { month: "short", year: "numeric" })}</td>
                  <td className="px-4 py-3 text-gray-700">{r.electricityUnits}</td>
                  <td className="px-4 py-3 font-medium text-gray-900">{formatCurrency(r.electricityCharge)}</td>
                  <td className="px-4 py-3 text-gray-700">{r.waterUnits}</td>
                  <td className="px-4 py-3 font-medium text-gray-900">{formatCurrency(r.waterCharge)}</td>
                  <td className="px-4 py-3 text-gray-600">{formatDate(r.readingDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
