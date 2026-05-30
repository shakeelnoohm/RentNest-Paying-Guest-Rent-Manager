import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { MessageSquare } from "lucide-react";

const statusVariant: Record<string, "default" | "success" | "warning" | "destructive" | "secondary" | "info"> = {
  OPEN: "destructive",
  IN_PROGRESS: "warning",
  RESOLVED: "success",
  CLOSED: "secondary",
};

const priorityVariant: Record<string, "default" | "success" | "warning" | "destructive" | "secondary" | "info"> = {
  LOW: "secondary",
  MEDIUM: "warning",
  HIGH: "destructive",
  URGENT: "destructive",
};

export default async function ComplaintsPage() {
  const session = await getServerSession(authOptions);

  const properties = await prisma.property.findMany({
    where: { ownerId: session!.user.id },
    select: { id: true },
  });
  const propertyIds = properties.map((p: { id: string }) => p.id);

  const complaints = await prisma.complaint.findMany({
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
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Complaints & Tickets</h1>
        <p className="text-sm text-gray-500 mt-1">
          {complaints.filter((c: any) => c.status === "OPEN").length} open · {complaints.length} total
        </p>
      </div>

      {/* Status summary */}
      <div className="grid grid-cols-4 gap-3">
        {["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"].map((s) => (
          <div key={s} className="bg-white rounded-lg border p-3 text-center">
            <div className="text-2xl font-bold text-gray-900">
              {complaints.filter((c: any) => c.status === s).length}
            </div>
            <div className="text-xs text-gray-500">{s.replace("_", " ")}</div>
          </div>
        ))}
      </div>

      {complaints.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed">
          <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No complaints filed yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {complaints.map((c: any) => (
            <div key={c.id} className="bg-white rounded-xl border p-4 hover:shadow-sm transition-shadow">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-gray-900">{c.title}</span>
                    <Badge variant={priorityVariant[c.priority]} className="text-xs">{c.priority}</Badge>
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-2">{c.description}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span>{c.tenant.user.name}</span>
                    <span>·</span>
                    <span>Room {c.tenant.room.roomNumber}, {c.tenant.property.name}</span>
                    <span>·</span>
                    <span>{formatDate(c.createdAt)}</span>
                    {c.category && <><span>·</span><span>{c.category}</span></>}
                  </div>
                </div>
                <Badge variant={statusVariant[c.status]}>{c.status.replace("_", " ")}</Badge>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
