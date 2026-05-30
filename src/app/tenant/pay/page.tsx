import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CreditCard, CheckCircle } from "lucide-react";

export default async function TenantPayPage() {
  const session = await getServerSession(authOptions);

  const tenant = await prisma.tenant.findFirst({
    where: { userId: session!.user.id, status: "ACTIVE" },
  });

  if (!tenant) {
    return <div className="p-6 text-gray-500">No active tenancy found.</div>;
  }

  const unpaidInvoices = await prisma.invoice.findMany({
    where: { tenantId: tenant.id, status: { in: ["SENT", "OVERDUE"] } },
    orderBy: { dueDate: "asc" },
  });

  const total = unpaidInvoices.reduce((s: number, i: any) => s + i.totalAmount, 0);

  return (
    <div className="p-6 space-y-6 max-w-xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Pay Rent</h1>
        <p className="text-sm text-gray-500 mt-1">Settle your outstanding invoices</p>
      </div>

      {unpaidInvoices.length === 0 ? (
        <div className="text-center py-20 bg-green-50 rounded-xl border border-green-200">
          <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
          <h3 className="font-semibold text-green-700">You&apos;re all clear!</h3>
          <p className="text-sm text-green-600">No outstanding invoices.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {unpaidInvoices.map((inv: any) => (
            <div key={inv.id} className="bg-white border rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">{inv.invoiceNumber}</p>
                <p className="text-sm text-gray-500">Due: {formatDate(inv.dueDate)}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="font-bold text-gray-900">{formatCurrency(inv.totalAmount)}</p>
                  <Badge variant={inv.status === "OVERDUE" ? "destructive" : "info"} className="text-xs">{inv.status}</Badge>
                </div>
              </div>
            </div>
          ))}

          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Amount Due</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(total)}</p>
            </div>
            <Button className="bg-indigo-600 hover:bg-indigo-700 h-12 px-6">
              <CreditCard className="w-4 h-4 mr-2" /> Pay with Razorpay
            </Button>
          </div>

          <p className="text-xs text-gray-400 text-center">
            Payments are secured by Razorpay. You can pay via UPI, card, net banking or wallets.
          </p>
        </div>
      )}
    </div>
  );
}
