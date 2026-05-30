import { Bell } from "lucide-react";

export default function TenantNoticesPage() {
  const mockNotices = [
    { id: "1", title: "Water Supply Interruption", content: "Water will be off on June 1st from 10 AM–2 PM for maintenance.", type: "MAINTENANCE", date: "30 May 2026" },
    { id: "2", title: "Rent Due Reminder", content: "June rent is due by June 5th. Pay on time to avoid late fees.", type: "PAYMENT", date: "28 May 2026" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Notices</h1>
        <p className="text-sm text-gray-500 mt-1">Announcements from your PG owner</p>
      </div>

      {mockNotices.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed">
          <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No notices yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {mockNotices.map((n) => (
            <div key={n.id} className="bg-white rounded-xl border p-5 hover:shadow-sm transition-shadow">
              <div className="flex items-start justify-between gap-3">
                <div className="w-9 h-9 bg-indigo-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Bell className="w-4 h-4 text-indigo-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-gray-900">{n.title}</span>
                    <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded">{n.type}</span>
                  </div>
                  <p className="text-sm text-gray-600">{n.content}</p>
                  <p className="text-xs text-gray-400 mt-2">{n.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
