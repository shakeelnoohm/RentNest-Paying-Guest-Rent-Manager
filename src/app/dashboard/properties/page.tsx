import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Building2, Home, Users, MapPin } from "lucide-react";

export default async function PropertiesPage() {
  const session = await getServerSession(authOptions);

  const properties = await prisma.property.findMany({
    where: { ownerId: session!.user.id },
    include: {
      rooms: true,
      tenants: { where: { status: "ACTIVE" } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Properties</h1>
          <p className="text-sm text-gray-500 mt-1">{properties.length} PG properties</p>
        </div>
        <Link href="/dashboard/properties/new">
          <Button className="bg-indigo-600 hover:bg-indigo-700">
            <Plus className="w-4 h-4 mr-2" /> Add Property
          </Button>
        </Link>
      </div>

      {properties.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed">
          <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="font-medium text-gray-700">No properties yet</h3>
          <p className="text-sm text-gray-400 mb-4">Add your first PG property to get started</p>
          <Link href="/dashboard/properties/new">
            <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
              <Plus className="w-4 h-4 mr-1" /> Add Property
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {properties.map((p) => {
            const occupiedRooms = p.rooms.filter((r) => r.status === "OCCUPIED").length;
            const occupancyRate = p.rooms.length > 0 ? Math.round((occupiedRooms / p.rooms.length) * 100) : 0;

            return (
              <Link key={p.id} href={`/dashboard/properties/${p.id}`}>
                <Card className="border hover:shadow-lg transition-all cursor-pointer group">
                  <div className="h-32 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-t-lg flex items-center justify-center">
                    <Building2 className="w-12 h-12 text-white/60" />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">{p.name}</h3>
                      <Badge variant={p.isActive ? "success" : "secondary"} className="text-xs">
                        {p.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                    {p.address && (
                      <div className="flex items-center gap-1 text-xs text-gray-400 mb-3">
                        <MapPin className="w-3 h-3" />
                        <span className="line-clamp-1">{p.address}</span>
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-3 pt-3 border-t">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-blue-50 rounded-lg flex items-center justify-center">
                          <Home className="w-3.5 h-3.5 text-blue-600" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{p.rooms.length}</div>
                          <div className="text-xs text-gray-400">Rooms</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-green-50 rounded-lg flex items-center justify-center">
                          <Users className="w-3.5 h-3.5 text-green-600" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{p.tenants.length}</div>
                          <div className="text-xs text-gray-400">Tenants</div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3">
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>Occupancy</span>
                        <span>{occupancyRate}%</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-1.5">
                        <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${occupancyRate}%` }} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
