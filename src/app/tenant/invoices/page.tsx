import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Receipt } from "lucide-react";

const statusVariant: Record<string, "default" | "success" | "warning" | "destructive" | "secondary" | "info"> = {
  PAID: "success",
  SENT: "warning",
  DRAFT: "secondary",
  OVERDUE: "destructive",
  PARTIALLY_PAID: "info",
  CANCELLED: "secondary",
};

export default async function TenantInvoicesPage() {
  const session = await getServerSession(authOptions);

  const tenant = await prisma.tenant.findFirst({
    where: { userId: session!.user.id, status: "ACTIVE" },
  });

  if (!tenant) {
    return <div className="p-6 text-gray-500">No active tenancy found.</div>;
  }

  const invoices = await prisma.invoice.findMany({
    where: { tenantId: tenant.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Invoices</h1>
        <p className="text-sm text-gray-500 mt-1">{invoices.length} invoices total</p>
      </div>

      {invoices.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed">
          <Receipt className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No invoices yet</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="px-4 py-3 text-left font-medium text-gray-600">Invoice #</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Month</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Amount</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Due Date</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv: any) => (
                <tr key={inv.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-xs text-gray-500">{inv.invoiceNumber}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {new Date(inv.month).toLocaleString("en-IN", { month: "long", year: "numeric" })}
                  </td>
                  <td className="px-4 py-3 font-semibold text-gray-900">{formatCurrency(inv.totalAmount)}</td>
                  <td className="px-4 py-3 text-gray-600">{formatDate(inv.dueDate)}</td>
                  <td className="px-4 py-3">
                    <Badge variant={statusVariant[inv.status]}>{inv.status.replace("_", " ")}</Badge>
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
