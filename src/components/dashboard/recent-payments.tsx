import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

interface Payment {
  id: string;
  amount: number;
  method: string;
  paidAt: Date | null;
  invoice: {
    tenant: {
      user: { name: string | null };
    };
  };
}

export function RecentPayments({ payments }: { payments: Payment[] }) {
  return (
    <Card className="border">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">Recent Payments</CardTitle>
      </CardHeader>
      <CardContent>
        {payments.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-4">No payments yet</p>
        ) : (
          <div className="space-y-3">
            {payments.map((p) => (
              <div key={p.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{p.invoice.tenant.user.name}</p>
                    <p className="text-xs text-gray-400">{p.paidAt ? formatDate(p.paidAt) : "—"}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">{formatCurrency(p.amount)}</p>
                  <Badge variant="outline" className="text-xs">{p.method}</Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
