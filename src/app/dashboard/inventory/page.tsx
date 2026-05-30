import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Package } from "lucide-react";

export default async function InventoryPage() {
  const session = await getServerSession(authOptions);

  const properties = await prisma.property.findMany({
    where: { ownerId: session!.user.id },
    include: { rooms: { select: { id: true } } },
  });
  const roomIds = properties.flatMap((p: any) => p.rooms.map((r: any) => r.id));

  const items = await prisma.inventoryItem.findMany({
    where: { roomId: { in: roomIds } },
    include: { room: { select: { roomNumber: true } } },
    orderBy: { name: "asc" },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Inventory</h1>
        <p className="text-sm text-gray-500 mt-1">{items.length} items tracked</p>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed">
          <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No inventory items added yet</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="px-4 py-3 text-left font-medium text-gray-600">Item</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Room</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Quantity</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Condition</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Notes</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item: any) => (
                <tr key={item.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{item.name}</td>
                  <td className="px-4 py-3 text-gray-600">Room {item.room.roomNumber}</td>
                  <td className="px-4 py-3 text-gray-700">{item.quantity ?? 1}</td>
                  <td className="px-4 py-3">
                    <Badge variant={item.condition === "GOOD" ? "success" : item.condition === "DAMAGED" ? "destructive" : "warning"}>
                      {item.condition ?? "N/A"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{item.notes ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
