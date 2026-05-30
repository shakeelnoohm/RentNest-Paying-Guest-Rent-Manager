import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { UtensilsCrossed } from "lucide-react";

export default async function MealsPage() {
  const session = await getServerSession(authOptions);

  const properties = await prisma.property.findMany({
    where: { ownerId: session!.user.id },
    select: { id: true },
  });
  const propertyIds = properties.map((p: { id: string }) => p.id);

  const mealPlans = await prisma.mealPlan.findMany({
    where: { tenant: { propertyId: { in: propertyIds } } },
    include: {
      tenant: { include: { user: true, room: true } },
    },
    orderBy: { month: "desc" },
  });

  const totalRevenue = mealPlans.reduce((s: number, m: any) => s + m.monthlyFee, 0);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Meal Plans</h1>
          <p className="text-sm text-gray-500 mt-1">{mealPlans.length} subscriptions · {formatCurrency(totalRevenue)} monthly</p>
        </div>
      </div>

      {mealPlans.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed">
          <UtensilsCrossed className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No meal plan subscriptions yet</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="px-4 py-3 text-left font-medium text-gray-600">Tenant</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Room</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Meal Type</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Month</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Days</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Fee</th>
              </tr>
            </thead>
            <tbody>
              {mealPlans.map((m: any) => (
                <tr key={m.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{m.tenant.user.name}</td>
                  <td className="px-4 py-3 text-gray-600">Room {m.tenant.room.roomNumber}</td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="text-xs">{m.mealType}</Badge>
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {new Date(m.month).toLocaleString("en-IN", { month: "long", year: "numeric" })}
                  </td>
                  <td className="px-4 py-3 text-gray-700">{m.daysOpted}</td>
                  <td className="px-4 py-3 font-semibold text-gray-900">{formatCurrency(m.monthlyFee)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
