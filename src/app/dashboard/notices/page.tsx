"use client";

import { useState } from "react";
import { Bell, Plus, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const mockNotices = [
  { id: "1", title: "Water Supply Interruption", content: "Water supply will be interrupted on June 1st from 10 AM to 2 PM for pipe maintenance. Please store water accordingly.", type: "MAINTENANCE", priority: "HIGH", publishedAt: new Date(), targetRole: "ALL" },
  { id: "2", title: "Rent Due Reminder", content: "This is a reminder that rent for June 2026 is due by June 5th. Please pay on time to avoid late fees.", type: "PAYMENT", priority: "MEDIUM", publishedAt: new Date(Date.now() - 86400000), targetRole: "TENANT" },
  { id: "3", title: "New Meal Plan Available", content: "We are now offering a new dinner plan at ₹2,500/month. Contact the manager to subscribe.", type: "GENERAL", priority: "LOW", publishedAt: new Date(Date.now() - 172800000), targetRole: "ALL" },
];

const typeColors: Record<string, string> = {
  MAINTENANCE: "bg-yellow-50 border-yellow-200",
  PAYMENT: "bg-red-50 border-red-200",
  GENERAL: "bg-blue-50 border-blue-200",
  RULE: "bg-purple-50 border-purple-200",
  EMERGENCY: "bg-red-100 border-red-400",
};

const priorityVariant: Record<string, "default" | "warning" | "destructive" | "secondary"> = {
  LOW: "secondary",
  MEDIUM: "warning",
  HIGH: "destructive",
  URGENT: "destructive",
};

export default function NoticesPage() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", content: "", type: "GENERAL", priority: "MEDIUM" });
  const [notices, setNotices] = useState(mockNotices);

  function handlePost() {
    if (!form.title || !form.content) return;
    setNotices([{ ...form, id: Date.now().toString(), publishedAt: new Date(), targetRole: "ALL" }, ...notices]);
    setForm({ title: "", content: "", type: "GENERAL", priority: "MEDIUM" });
    setShowForm(false);
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notice Board</h1>
          <p className="text-sm text-gray-500 mt-1">Broadcast messages to all tenants</p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-700" onClick={() => setShowForm(!showForm)}>
          <Plus className="w-4 h-4 mr-2" /> Post Notice
        </Button>
      </div>

      {showForm && (
        <Card className="border-indigo-200 bg-indigo-50">
          <CardContent className="p-5 space-y-4">
            <h3 className="font-semibold text-gray-900">New Notice</h3>
            <input
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Notice title..."
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <textarea
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[80px]"
              placeholder="Notice content..."
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
            />
            <div className="flex gap-3">
              <select className="border rounded-lg px-3 py-2 text-sm" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                {["GENERAL", "MAINTENANCE", "PAYMENT", "RULE", "EMERGENCY"].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <select className="border rounded-lg px-3 py-2 text-sm" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                {["LOW", "MEDIUM", "HIGH", "URGENT"].map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
              <Button onClick={handlePost} className="bg-indigo-600 hover:bg-indigo-700 ml-auto">Post</Button>
              <Button variant="ghost" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {notices.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed">
          <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No notices posted yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notices.map((n) => (
            <div key={n.id} className={`rounded-xl border p-5 ${typeColors[n.type] ?? "bg-white border"}`}>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Megaphone className="w-4 h-4 text-indigo-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-gray-900">{n.title}</span>
                    <Badge variant={priorityVariant[n.priority]} className="text-xs">{n.priority}</Badge>
                    <span className="text-xs bg-white px-2 py-0.5 rounded border text-gray-500">{n.type}</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{n.content}</p>
                  <p className="text-xs text-gray-400 mt-2">
                    Posted {n.publishedAt.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
