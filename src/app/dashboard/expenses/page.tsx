import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { DollarSign } from "lucide-react";

export default async function ExpensesPage() {
  const session = await getServerSession(authOptions);

  const properties = await prisma.property.findMany({
    where: { ownerId: session!.user.id },
    select: { id: true },
  });
  const propertyIds = properties.map((p: { id: string }) => p.id);

  const expenses = await prisma.expense.findMany({
    where: { propertyId: { in: propertyIds } },
    include: { property: { select: { name: true } } },
    orderBy: { date: "desc" },
  });

  const total = expenses.reduce((s: number, e: { amount: number }) => s + e.amount, 0);
  const byCategory = expenses.reduce((acc: Record<string, number>, e: { category: string; amount: number }) => {
    acc[e.category] = (acc[e.category] ?? 0) + e.amount;
    return acc;
  }, {});

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Expense Tracker</h1>
        <p className="text-sm text-gray-500 mt-1">Track all PG expenses</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border bg-red-50">
          <CardContent className="p-4">
            <div className="text-xs text-gray-500 mb-1">Total Expenses</div>
            <div className="text-xl font-bold text-gray-900">{formatCurrency(total)}</div>
          </CardContent>
        </Card>
        {Object.entries(byCategory).slice(0, 3).map(([cat, amt]) => (
          <Card key={cat} className="border">
            <CardContent className="p-4">
              <div className="text-xs text-gray-500 mb-1">{cat}</div>
              <div className="text-xl font-bold text-gray-900">{formatCurrency(amt as number)}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {expenses.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed">
          <DollarSign className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No expenses recorded yet</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="px-4 py-3 text-left font-medium text-gray-600">Description</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Category</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Property</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Amount</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Date</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((e: any) => (
                <tr key={e.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{e.description}</td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="text-xs">{e.category}</Badge>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{e.property.name}</td>
                  <td className="px-4 py-3 font-semibold text-red-600">{formatCurrency(e.amount)}</td>
                  <td className="px-4 py-3 text-gray-600">{formatDate(e.date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
