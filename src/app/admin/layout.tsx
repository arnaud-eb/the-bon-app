import { AdminNav } from "@/components/admin/AdminNav";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // TODO: should we control access first, safeguard?
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <h1 className="font-flex text-bluepurple text-2xl font-bold">
            Admin Dashboard
          </h1>
          <p className="text-bluepurple/70">Manage applications and events</p>
          <div className="border-b border-gray-200">
            <AdminNav />
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
