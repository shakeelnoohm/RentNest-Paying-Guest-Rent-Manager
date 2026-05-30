import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Wrench } from "lucide-react";

const statusVariant: Record<string, "default" | "success" | "warning" | "destructive" | "secondary" | "info"> = {
  SCHEDULED: "info",
  IN_PROGRESS: "warning",
  COMPLETED: "success",
  CANCELLED: "secondary",
};

export default async function MaintenancePage() {
  const session = await getServerSession(authOptions);

  const properties = await prisma.property.findMany({
    where: { ownerId: session!.user.id },
    select: { id: true },
  });
  const propertyIds = properties.map((p: { id: string }) => p.id);

  const tasks = await prisma.maintenanceTask.findMany({
    where: { propertyId: { in: propertyIds } },
    include: {
      property: { select: { name: true } },
      assignedTo: { select: { name: true } },
    },
    orderBy: { scheduledDate: "asc" },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Maintenance</h1>
        <p className="text-sm text-gray-500 mt-1">{tasks.filter((t: any) => t.status !== "COMPLETED").length} pending tasks</p>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {["SCHEDULED", "IN_PROGRESS", "COMPLETED", "CANCELLED"].map((s) => (
          <div key={s} className="bg-white rounded-lg border p-3 text-center">
            <div className="text-2xl font-bold text-gray-900">{tasks.filter((t: any) => t.status === s).length}</div>
            <div className="text-xs text-gray-500">{s.replace("_", " ")}</div>
          </div>
        ))}
      </div>

      {tasks.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed">
          <Wrench className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No maintenance tasks scheduled</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="px-4 py-3 text-left font-medium text-gray-600">Task</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Property</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Category</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Scheduled</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Assigned To</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((t: any) => (
                <tr key={t.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-900">{t.title}</div>
                    {t.description && <div className="text-xs text-gray-400 truncate max-w-[200px]">{t.description}</div>}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{t.property.name}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{t.category ?? "General"}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{t.scheduledDate ? formatDate(t.scheduledDate) : "—"}</td>
                  <td className="px-4 py-3 text-gray-600">{t.assignedTo?.name ?? "Unassigned"}</td>
                  <td className="px-4 py-3">
                    <Badge variant={statusVariant[t.status]}>{t.status.replace("_", " ")}</Badge>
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
