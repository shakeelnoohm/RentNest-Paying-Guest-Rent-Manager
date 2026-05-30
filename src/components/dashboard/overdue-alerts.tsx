import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDate, daysOverdue } from "@/lib/utils";
import { AlertTriangle } from "lucide-react";

interface OverdueInvoice {
  id: string;
  totalAmount: number;
  dueDate: Date;
  tenant: {
    user: { name: string | null };
  };
}

export function OverdueAlerts({ invoices }: { invoices: OverdueInvoice[] }) {
  return (
    <Card className="border">
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-base font-semibold">Overdue Invoices</CardTitle>
        {invoices.length > 0 && (
          <Link href="/dashboard/invoices?filter=overdue">
            <Button variant="ghost" size="sm" className="text-xs h-7">View all</Button>
          </Link>
        )}
      </CardHeader>
      <CardContent>
        {invoices.length === 0 ? (
          <div className="text-center py-4">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <AlertTriangle className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-sm text-gray-500">No overdue invoices 🎉</p>
          </div>
        ) : (
          <div className="space-y-3">
            {invoices.map((inv) => {
              const days = daysOverdue(inv.dueDate);
              return (
                <div key={inv.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{inv.tenant.user.name}</p>
                      <p className="text-xs text-gray-400">Due {formatDate(inv.dueDate)}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-red-600">{formatCurrency(inv.totalAmount)}</p>
                    <Badge variant="destructive" className="text-xs">{days}d overdue</Badge>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
