import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { FileText, Download } from "lucide-react";

export default async function TenantDocumentsPage() {
  const session = await getServerSession(authOptions);

  const tenant = await prisma.tenant.findFirst({
    where: { userId: session!.user.id, status: "ACTIVE" },
    select: { id: true },
  });

  const documents = tenant
    ? await prisma.tenantDocument.findMany({
        where: { tenantId: tenant.id },
        orderBy: { uploadedAt: "desc" },
      })
    : [];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Documents</h1>
        <p className="text-sm text-gray-500 mt-1">Your uploaded KYC and other documents</p>
      </div>

      {documents.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed">
          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No documents uploaded yet</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {documents.map((doc: any) => (
            <div key={doc.id} className="bg-white border rounded-xl p-4 hover:shadow-sm transition-shadow">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-indigo-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{doc.name}</p>
                  <p className="text-xs text-gray-400">{doc.type} · {formatDate(doc.uploadedAt)}</p>
                </div>
              </div>
              {doc.url && (
                <a href={doc.url} target="_blank" rel="noopener noreferrer"
                  className="mt-3 flex items-center gap-1 text-xs text-indigo-600 hover:underline">
                  <Download className="w-3 h-3" /> Download
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
