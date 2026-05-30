import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Receipt, Download } from "lucide-react";

const statusVariant: Record<string, "default" | "success" | "warning" | "destructive" | "secondary" | "outline" | "info"> = {
  PAID: "success",
  SENT: "warning",
  OVERDUE: "destructive",
  PARTIALLY_PAID: "info",
  CANCELLED: "secondary",
};

export default async function InvoicesPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter } = await searchParams;
  const session = await getServerSession(authOptions);

  const properties = await prisma.property.findMany({
    where: { ownerId: session!.user.id },
    select: { id: true },
  });
  const propertyIds = properties.map((p) => p.id);

  const where = {
    tenant: { propertyId: { in: propertyIds } },
    ...(filter === "overdue" ? { status: "OVERDUE" as const } : {}),
    ...(filter === "pending" ? { status: "SENT" as const } : {}),
    ...(filter === "paid" ? { status: "PAID" as const } : {}),
  };

  const invoices = await prisma.invoice.findMany({
    where,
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

  const total = invoices.reduce((s, i) => s + i.totalAmount, 0);
  const paid = invoices.filter((i) => i.status === "PAID").reduce((s, i) => s + i.totalAmount, 0);
  const pending = invoices.filter((i) => ["SENT", "OVERDUE"].includes(i.status)).reduce((s, i) => s + i.totalAmount, 0);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Invoices</h1>
          <p className="text-sm text-gray-500 mt-1">{invoices.length} invoices</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" /> Export
          </Button>
          <Link href="/dashboard/invoices/new">
            <Button className="bg-indigo-600 hover:bg-indigo-700">
              <Plus className="w-4 h-4 mr-2" /> New Invoice
            </Button>
          </Link>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Billed", value: formatCurrency(total), color: "bg-gray-50 border" },
          { label: "Collected", value: formatCurrency(paid), color: "bg-green-50 border border-green-100" },
          { label: "Outstanding", value: formatCurrency(pending), color: "bg-red-50 border border-red-100" },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl p-4 ${s.color}`}>
            <div className="text-sm text-gray-500">{s.label}</div>
            <div className="text-xl font-bold text-gray-900 mt-1">{s.value}</div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {[
          { label: "All", value: "" },
          { label: "Sent/Unpaid", value: "pending" },
          { label: "Overdue", value: "overdue" },
          { label: "Paid", value: "paid" },
        ].map((f) => (
          <Link key={f.value} href={f.value ? `/dashboard/invoices?filter=${f.value}` : "/dashboard/invoices"}>
            <span className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${filter === f.value || (!filter && !f.value) ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-indigo-100"}`}>
              {f.label}
            </span>
          </Link>
        ))}
      </div>

      {/* Table */}
      {invoices.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed">
          <Receipt className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No invoices found</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="px-4 py-3 text-left font-medium text-gray-600">Invoice #</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Tenant</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Room</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Amount</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Due Date</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-gray-500">{inv.invoiceNumber}</td>
                  <td className="px-4 py-3 font-medium text-gray-900">{inv.tenant.user.name}</td>
                  <td className="px-4 py-3 text-gray-600">
                    Room {inv.tenant.room.roomNumber}
                    <div className="text-xs text-gray-400">{inv.tenant.property.name}</div>
                  </td>
                  <td className="px-4 py-3 font-semibold text-gray-900">{formatCurrency(inv.totalAmount)}</td>
                  <td className="px-4 py-3 text-gray-600">{formatDate(inv.dueDate)}</td>
                  <td className="px-4 py-3">
                    <Badge variant={statusVariant[inv.status]}>{inv.status.replace("_", " ")}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/dashboard/invoices/${inv.id}`}>
                      <Button variant="ghost" size="sm" className="text-indigo-600 h-7">View</Button>
                    </Link>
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
