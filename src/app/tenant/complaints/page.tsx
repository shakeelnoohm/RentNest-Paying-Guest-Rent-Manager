"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Plus, MessageSquare } from "lucide-react";

export default function TenantComplaintsPage() {
  const { data: session } = useSession();
  const { toast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", category: "MAINTENANCE", priority: "MEDIUM" });
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (!form.title || !form.description) {
      toast({ title: "Missing fields", description: "Please fill title and description.", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/tenant/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        toast({ title: "Complaint submitted", description: "We'll look into it soon." });
        setForm({ title: "", description: "", category: "MAINTENANCE", priority: "MEDIUM" });
        setShowForm(false);
      } else {
        throw new Error();
      }
    } catch {
      toast({ title: "Error", description: "Failed to submit complaint.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Complaints</h1>
          <p className="text-sm text-gray-500 mt-1">Raise and track your complaints</p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-700" onClick={() => setShowForm(!showForm)}>
          <Plus className="w-4 h-4 mr-2" /> New Complaint
        </Button>
      </div>

      {showForm && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-5 space-y-4">
          <h3 className="font-semibold text-gray-900">Submit a Complaint</h3>
          <div className="space-y-2">
            <Label>Title</Label>
            <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. AC not working" />
          </div>
          <div className="space-y-2">
            <Label>Description</Label>
            <textarea
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[80px]"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe your issue..."
            />
          </div>
          <div className="flex gap-3">
            <select className="border rounded-lg px-3 py-2 text-sm" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {["MAINTENANCE", "CLEANLINESS", "NOISE", "SECURITY", "FACILITIES", "OTHER"].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select className="border rounded-lg px-3 py-2 text-sm" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
              {["LOW", "MEDIUM", "HIGH", "URGENT"].map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            <Button className="ml-auto bg-indigo-600 hover:bg-indigo-700" onClick={handleSubmit} disabled={loading}>
              {loading ? "Submitting..." : "Submit"}
            </Button>
            <Button variant="ghost" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </div>
      )}

      <div className="text-center py-20 bg-white rounded-xl border border-dashed">
        <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500">Your complaints will appear here</p>
        <p className="text-sm text-gray-400 mt-1">Click &quot;New Complaint&quot; to raise one</p>
      </div>
    </div>
  );
}
