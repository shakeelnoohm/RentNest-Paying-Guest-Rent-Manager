import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CreditCard, TrendingUp, Banknote, Smartphone } from "lucide-react";

export default async function PaymentsPage() {
  const session = await getServerSession(authOptions);

  const properties = await prisma.property.findMany({
    where: { ownerId: session!.user.id },
    select: { id: true },
  });
  const propertyIds = properties.map((p: { id: string }) => p.id);

  const payments = await prisma.payment.findMany({
    where: {
      invoice: { tenant: { propertyId: { in: propertyIds } } },
    },
    include: {
      invoice: {
        include: {
          tenant: {
            include: {
              user: true,
              room: true,
              property: { select: { name: true } },
            },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const methodStats = payments.reduce(
    (acc: Record<string, number>, p: { method: string; amount: number }) => {
      acc[p.method] = (acc[p.method] ?? 0) + p.amount;
      return acc;
    },
    {}
  );

  const total = payments.reduce((s: number, p: { amount: number }) => s + p.amount, 0);

  const methodIcons: Record<string, React.ReactNode> = {
    RAZORPAY: <Smartphone className="w-4 h-4" />,
    CASH: <Banknote className="w-4 h-4" />,
    BANK_TRANSFER: <CreditCard className="w-4 h-4" />,
    UPI: <Smartphone className="w-4 h-4" />,
    CHEQUE: <CreditCard className="w-4 h-4" />,
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
        <p className="text-sm text-gray-500 mt-1">{payments.length} transactions recorded</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border bg-indigo-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-indigo-600" />
              <span className="text-xs text-gray-500">Total Collected</span>
            </div>
            <div className="text-xl font-bold text-gray-900">{formatCurrency(total)}</div>
          </CardContent>
        </Card>
        {Object.entries(methodStats).map(([method, amount]) => (
          <Card key={method} className="border">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1 text-gray-400">
                {methodIcons[method] ?? <CreditCard className="w-4 h-4" />}
                <span className="text-xs text-gray-500">{method.replace("_", " ")}</span>
              </div>
              <div className="text-xl font-bold text-gray-900">{formatCurrency(amount as number)}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="px-4 py-3 text-left font-medium text-gray-600">Tenant</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Invoice</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Amount</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Method</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Date</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p: any) => (
              <tr key={p.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div className="font-medium text-gray-900">{p.invoice.tenant.user.name}</div>
                  <div className="text-xs text-gray-400">{p.invoice.tenant.property.name} · Room {p.invoice.tenant.room.roomNumber}</div>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-gray-500">{p.invoice.invoiceNumber}</td>
                <td className="px-4 py-3 font-semibold text-gray-900">{formatCurrency(p.amount)}</td>
                <td className="px-4 py-3">
                  <Badge variant="outline" className="text-xs">{p.method.replace("_", " ")}</Badge>
                </td>
                <td className="px-4 py-3 text-gray-600">{formatDate(p.createdAt)}</td>
                <td className="px-4 py-3">
                  <Badge variant={p.status === "SUCCESS" ? "success" : p.status === "FAILED" ? "destructive" : "warning"}>
                    {p.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {payments.length === 0 && (
          <div className="text-center py-12 text-gray-400">No payments recorded yet</div>
        )}
      </div>
    </div>
  );
}
