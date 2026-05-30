import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Home, Users, Wifi, Wind, Tv, Droplets } from "lucide-react";

const statusColors: Record<string, string> = {
  AVAILABLE: "success",
  OCCUPIED: "default",
  UNDER_MAINTENANCE: "warning",
  RESERVED: "info",
};

export default async function RoomsPage() {
  const session = await getServerSession(authOptions);

  const properties = await prisma.property.findMany({
    where: { ownerId: session!.user.id },
    include: {
      rooms: {
        include: {
          tenants: { where: { status: "ACTIVE" }, include: { user: true } },
          beds: true,
          photos: { where: { isPrimary: true } },
        },
        orderBy: [{ floor: "asc" }, { roomNumber: "asc" }],
      },
    },
  });

  const allRooms = properties.flatMap((p) => p.rooms.map((r) => ({ ...r, propertyName: p.name })));

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Rooms</h1>
          <p className="text-sm text-gray-500 mt-1">{allRooms.length} rooms across {properties.length} properties</p>
        </div>
        <Link href="/dashboard/rooms/new">
          <Button className="bg-indigo-600 hover:bg-indigo-700">
            <Plus className="w-4 h-4 mr-2" /> Add Room
          </Button>
        </Link>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total", value: allRooms.length, color: "bg-gray-100 text-gray-700" },
          { label: "Available", value: allRooms.filter((r) => r.status === "AVAILABLE").length, color: "bg-green-100 text-green-700" },
          { label: "Occupied", value: allRooms.filter((r) => r.status === "OCCUPIED").length, color: "bg-indigo-100 text-indigo-700" },
          { label: "Maintenance", value: allRooms.filter((r) => r.status === "UNDER_MAINTENANCE").length, color: "bg-yellow-100 text-yellow-700" },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl p-4 ${s.color}`}>
            <div className="text-2xl font-bold">{s.value}</div>
            <div className="text-sm">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Rooms Grid */}
      {allRooms.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed">
          <Home className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="font-medium text-gray-700">No rooms added yet</h3>
          <p className="text-sm text-gray-400 mb-4">Add your first room to get started</p>
          <Link href="/dashboard/rooms/new">
            <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
              <Plus className="w-4 h-4 mr-1" /> Add Room
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {allRooms.map((room) => (
            <Link key={room.id} href={`/dashboard/rooms/${room.id}`}>
              <Card className="border hover:shadow-md transition-all cursor-pointer group">
                <div className="h-32 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-t-lg flex items-center justify-center relative">
                  <Home className="w-10 h-10 text-indigo-200" />
                  <Badge
                    className={`absolute top-2 right-2 text-xs`}
                    variant={statusColors[room.status] as "success" | "default" | "warning" | "info" | "destructive" | "secondary" | "outline"}
                  >
                    {room.status.replace("_", " ")}
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
                        Room {room.roomNumber}
                      </h3>
                      <p className="text-xs text-gray-400">{room.propertyName} · Floor {room.floor}</p>
                    </div>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{room.type}</span>
                  </div>

                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    {room.isAC && <Wind className="w-3.5 h-3.5 text-blue-400" title="AC" />}
                    {room.hasWifi && <Wifi className="w-3.5 h-3.5 text-green-400" title="WiFi" />}
                    {room.hasTV && <Tv className="w-3.5 h-3.5 text-purple-400" title="TV" />}
                    {room.hasGeyser && <Droplets className="w-3.5 h-3.5 text-orange-400" title="Geyser" />}
                  </div>

                  <div className="flex items-center justify-between border-t pt-2 mt-2">
                    <span className="font-semibold text-gray-900">{formatCurrency(room.baseRent)}<span className="text-xs text-gray-400 font-normal">/mo</span></span>
                    <div className="flex items-center gap-1 text-xs text-gray-400">
                      <Users className="w-3 h-3" />
                      {room.tenants.length}/{room.capacity}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
