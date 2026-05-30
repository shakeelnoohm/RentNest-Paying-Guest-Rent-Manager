import Link from "next/link";
import { Building2, Users, Receipt, ShieldCheck, BarChart3, Smartphone, ArrowRight, CheckCircle2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  { icon: Building2, title: "Room Management", desc: "Manage rooms, beds, amenities, photos and availability across all your PG properties.", color: "text-blue-600 bg-blue-50" },
  { icon: Users, title: "Tenant Management", desc: "Onboard tenants digitally, manage KYC, track check-in/out and maintain complete profiles.", color: "text-purple-600 bg-purple-50" },
  { icon: Receipt, title: "Smart Billing", desc: "Auto-generate invoices, split utilities, apply late fees, GST billing, and bulk generation.", color: "text-green-600 bg-green-50" },
  { icon: ShieldCheck, title: "Online & Offline Payments", desc: "Accept payments via Razorpay, UPI, card, net banking or record offline cash payments.", color: "text-orange-600 bg-orange-50" },
  { icon: BarChart3, title: "Analytics & Reports", desc: "Track occupancy rates, revenue, P&L, outstanding dues and export reports in PDF/Excel.", color: "text-red-600 bg-red-50" },
  { icon: Smartphone, title: "Tenant Portal & PWA", desc: "Tenants get their own portal to pay rent, raise complaints, view invoices on mobile.", color: "text-teal-600 bg-teal-50" },
];

const stats = [
  { value: "500+", label: "PG Properties" },
  { value: "12,000+", label: "Tenants Managed" },
  { value: "₹2Cr+", label: "Rent Collected" },
  { value: "99.9%", label: "Uptime" },
];

const testimonials = [
  { name: "Priya Sharma", role: "PG Owner, Bengaluru", content: "RentNest transformed how I manage my 3 PGs. Rent collection is now 100% on time.", rating: 5 },
  { name: "Rahul Mehta", role: "Hostel Manager, Pune", content: "The automated invoice and WhatsApp reminder system saves me hours every month.", rating: 5 },
  { name: "Deepa Nair", role: "Property Owner, Chennai", content: "Best investment for my PG business. Tenants love the portal for paying online.", rating: 5 },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="border-b bg-white/95 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">RentNest</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-600">
            <Link href="#features" className="hover:text-indigo-600 transition-colors">Features</Link>
            <Link href="#pricing" className="hover:text-indigo-600 transition-colors">Pricing</Link>
            <Link href="#testimonials" className="hover:text-indigo-600 transition-colors">Reviews</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">Get Started Free</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-6 bg-indigo-100 text-indigo-700 hover:bg-indigo-100 border-0">
            🚀 New: WhatsApp Rent Reminders & GST Billing
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Manage Your PG Like a{" "}
            <span className="text-indigo-600">Pro</span>
          </h1>
          <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            The complete PG & paying guest management platform. Rooms, tenants, rent, invoices, 
            complaints, maintenance — all in one beautiful dashboard.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-base px-8">
                Start Free Trial <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/demo">
              <Button size="lg" variant="outline" className="text-base px-8">
                View Live Demo
              </Button>
            </Link>
          </div>
          <p className="mt-4 text-sm text-gray-400">No credit card required · 14-day free trial · Setup in 5 minutes</p>
        </div>

        {/* Dashboard Preview */}
        <div className="max-w-5xl mx-auto mt-16 px-4">
          <div className="bg-white rounded-2xl shadow-2xl border overflow-hidden">
            <div className="bg-gray-50 border-b px-4 py-3 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <div className="flex-1 mx-4 bg-white rounded border text-xs text-gray-400 px-3 py-1">app.rentnest.in/dashboard</div>
            </div>
            <div className="p-6 bg-gradient-to-br from-slate-50 to-indigo-50 min-h-[300px]">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {[
                  { label: "Total Rooms", value: "24", color: "bg-blue-500" },
                  { label: "Active Tenants", value: "19", color: "bg-green-500" },
                  { label: "Revenue (Month)", value: "₹1.9L", color: "bg-purple-500" },
                  { label: "Pending Dues", value: "₹22K", color: "bg-orange-500" },
                ].map((s) => (
                  <div key={s.label} className="bg-white rounded-xl p-4 shadow-sm border">
                    <div className={`w-8 h-1 rounded ${s.color} mb-2`} />
                    <div className="text-2xl font-bold text-gray-900">{s.value}</div>
                    <div className="text-xs text-gray-500">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 bg-white rounded-xl p-4 shadow-sm border h-32 flex items-center justify-center">
                  <div className="w-full space-y-2">
                    {[80, 60, 90, 45, 70].map((w, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="text-xs text-gray-400 w-8">Room {i + 1}</div>
                        <div className="flex-1 bg-gray-100 rounded-full h-2">
                          <div className="bg-indigo-500 h-2 rounded-full" style={{ width: `${w}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm border h-32 flex flex-col gap-2">
                  <div className="text-xs font-medium text-gray-600">Recent Payments</div>
                  {["Rahul - ₹8,000", "Priya - ₹12,000", "Amit - ₹6,500"].map((p) => (
                    <div key={p} className="text-xs text-gray-500 flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400" /> {p}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-4xl font-bold text-white">{s.value}</div>
                <div className="text-indigo-200 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-indigo-100 text-indigo-700 border-0">Features</Badge>
            <h2 className="text-4xl font-bold text-gray-900">Everything you need to run your PG</h2>
            <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
              From room allocation to rent collection, we've built every feature PG owners actually need.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f) => (
              <Card key={f.title} className="border hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                    <f.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-lg mb-2">{f.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Extended feature list */}
          <div className="mt-16 bg-indigo-50 rounded-2xl p-8">
            <h3 className="font-bold text-xl text-gray-900 mb-6 text-center">And much more...</h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
              {[
                "Multi-PG Management", "Lease Agreement (PDF)", "Expense Tracker",
                "Visitor Log", "Meal Plan Management", "Vendor Management",
                "Inventory Tracking", "Housekeeping Schedule", "Meter Reading Log",
                "Notice Board", "Complaint Ticketing", "Document Vault (KYC)",
                "Occupancy Calendar", "Advance Deposit Tracking", "Late Fee Automation",
                "Bulk Invoice Generation", "WhatsApp Reminders", "Audit Log",
                "Role-Based Access", "Data Export (CSV/PDF)", "PWA Mobile App",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900">Loved by PG owners across India</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <Card key={t.name} className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 italic">&ldquo;{t.content}&rdquo;</p>
                  <div>
                    <div className="font-semibold text-gray-900">{t.name}</div>
                    <div className="text-sm text-gray-500">{t.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-indigo-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to simplify your PG management?</h2>
          <p className="text-indigo-200 text-lg mb-8">Join 500+ PG owners who've modernized their operations with RentNest.</p>
          <Link href="/register">
            <Button size="lg" className="bg-white text-indigo-600 hover:bg-indigo-50 text-base px-10">
              Get Started Free <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
          <p className="mt-4 text-indigo-300 text-sm">14-day free trial · No credit card · Cancel anytime</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-white">RentNest</span>
            </div>
            <p className="text-sm">© 2025 RentNest. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
              <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
