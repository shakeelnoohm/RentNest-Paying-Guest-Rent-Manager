"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
  LayoutDashboard, Building2, Users, Receipt, CreditCard, BarChart3,
  MessageSquare, Bell, Wrench, Package, ClipboardList, Utensils,
  UserCheck, FileText, DollarSign, Calendar, LogOut, Settings,
  ChevronDown, Home, Shield
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const ownerNav = [
  { title: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { title: "Properties", href: "/dashboard/properties", icon: Building2 },
  { title: "Rooms", href: "/dashboard/rooms", icon: Home },
  { title: "Tenants", href: "/dashboard/tenants", icon: Users },
  { title: "Invoices", href: "/dashboard/invoices", icon: Receipt },
  { title: "Payments", href: "/dashboard/payments", icon: CreditCard },
  { title: "Expenses", href: "/dashboard/expenses", icon: DollarSign },
  { title: "Meter Readings", href: "/dashboard/meter-readings", icon: ClipboardList },
  { title: "Meal Plans", href: "/dashboard/meal-plans", icon: Utensils },
  { title: "Maintenance", href: "/dashboard/maintenance", icon: Wrench },
  { title: "Vendors", href: "/dashboard/vendors", icon: UserCheck },
  { title: "Inventory", href: "/dashboard/inventory", icon: Package },
  { title: "Visitors", href: "/dashboard/visitors", icon: Shield },
  { title: "Complaints", href: "/dashboard/complaints", icon: MessageSquare },
  { title: "Notice Board", href: "/dashboard/notices", icon: Bell },
  { title: "Occupancy", href: "/dashboard/occupancy", icon: Calendar },
  { title: "Leases", href: "/dashboard/leases", icon: FileText },
  { title: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { title: "Settings", href: "/dashboard/settings", icon: Settings },
];

const tenantNav = [
  { title: "My Dashboard", href: "/tenant", icon: LayoutDashboard },
  { title: "My Invoices", href: "/tenant/invoices", icon: Receipt },
  { title: "Pay Rent", href: "/tenant/pay", icon: CreditCard },
  { title: "Complaints", href: "/tenant/complaints", icon: MessageSquare },
  { title: "Notices", href: "/tenant/notices", icon: Bell },
  { title: "Documents", href: "/tenant/documents", icon: FileText },
  { title: "My Profile", href: "/tenant/profile", icon: Users },
];

export function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const isTenant = session?.user?.role === "TENANT";
  const navItems = isTenant ? tenantNav : ownerNav;

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col h-screen sticky top-0 overflow-hidden">
      {/* Logo */}
      <div className="p-4 border-b border-gray-700">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Building2 className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg">RentNest</span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 scrollbar-hide">
        <div className="px-3 space-y-0.5">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all",
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                )}
              >
                <item.icon className="w-4 h-4 flex-shrink-0" />
                {item.title}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* User */}
      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-medium flex-shrink-0">
            {session?.user?.name?.[0]?.toUpperCase() ?? "U"}
          </div>
          <div className="overflow-hidden">
            <div className="text-sm font-medium truncate">{session?.user?.name}</div>
            <div className="text-xs text-gray-400 truncate">{session?.user?.role}</div>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start text-gray-400 hover:text-white hover:bg-gray-800"
          onClick={() => signOut({ callbackUrl: "/login" })}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </Button>
      </div>
    </aside>
  );
}
