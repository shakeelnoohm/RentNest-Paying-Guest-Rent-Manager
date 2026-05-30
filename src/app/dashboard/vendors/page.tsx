import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { UserCheck, Phone, Mail } from "lucide-react";

export default async function VendorsPage() {
  const session = await getServerSession(authOptions);

  const properties = await prisma.property.findMany({
    where: { ownerId: session!.user.id },
    select: { id: true },
  });
  const propertyIds = properties.map((p: { id: string }) => p.id);

  const vendors = await prisma.vendor.findMany({
    where: { propertyId: { in: propertyIds } },
    orderBy: { name: "asc" },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Vendor Management</h1>
        <p className="text-sm text-gray-500 mt-1">{vendors.length} vendors registered</p>
      </div>

      {vendors.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed">
          <UserCheck className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No vendors added yet</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {vendors.map((v: any) => (
            <div key={v.id} className="bg-white rounded-xl border p-4 hover:shadow-sm transition-shadow">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-gray-900">{v.name}</h3>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{v.specialty}</span>
                </div>
                <Badge variant="outline" className="text-xs">{v.rating ? `⭐ ${v.rating}` : "No rating"}</Badge>
              </div>
              <div className="mt-3 space-y-1">
                {v.phone && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Phone className="w-3 h-3" /> {v.phone}
                  </div>
                )}
                {v.email && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Mail className="w-3 h-3" /> {v.email}
                  </div>
                )}
                {v.address && <div className="text-xs text-gray-400 mt-2">{v.address}</div>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
