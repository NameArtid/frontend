import Sidebar from "../components/admin/Sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col lg:flex-row">
    {/* <div className="min-h-screen bg-gray-100 flex"> */}
      <Sidebar />

      {/* <main className="flex-1 p-6 md:p-10 overflow-y-auto">{children}</main> */}
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
