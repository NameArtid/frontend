"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, History, LogOut, Repeat } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const isAdmin = pathname.startsWith("/admin");
  const isHomeActive =
    pathname === "/admin" || pathname === "/admin/create";
  const isHistoryActive = pathname === "/admin/history";

  const activeClass =
    "flex items-center gap-2 bg-gray-200 text-gray-900 px-3 py-2 rounded-md";

  const normalClass =
    "flex items-center gap-2 text-gray-700 px-3 py-2 rounded-md hover:bg-gray-100 transition";

  return (
    <>
      {/* ✅ Mobile Top Navbar */}
      <div className="lg:hidden w-full bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex justify-between items-center">
          <h1 className="font-bold text-sm">
            {isAdmin ? "Admin" : "User"}
          </h1>

          <div className="flex gap-3 text-sm">
            {isAdmin && (
              <>
                <Link href="/admin" className={isHomeActive ? "font-semibold" : ""}>
                  Home
                </Link>
                <Link
                  href="/admin/history"
                  className={isHistoryActive ? "font-semibold" : ""}
                >
                  History
                </Link>
              </>
            )}

            <Link href={isAdmin ? "/user" : "/admin"}>
              {isAdmin ? "User" : "Admin"}
            </Link>
          </div>
        </div>
      </div>

      {/* ✅ Sidebar (Tablet + Desktop only) */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-gray-200 flex-col justify-between p-6">
        <div>
          <h1 className="text-xl font-bold mb-8 text-gray-900">
            {isAdmin ? "Admin" : "User"}
          </h1>

          <nav className="space-y-3 text-sm">
            {isAdmin && (
              <>
                <Link href="/admin">
                  <div className={isHomeActive ? activeClass : normalClass}>
                    <Home size={16} />
                    Home
                  </div>
                </Link>

                <Link href="/admin/history">
                  <div
                    className={
                      isHistoryActive ? activeClass : normalClass
                    }
                  >
                    <History size={16} />
                    History
                  </div>
                </Link>
              </>
            )}

            <Link href={isAdmin ? "/user" : "/admin"}>
              <div className={normalClass}>
                <Repeat size={16} />
                {isAdmin ? "Switch to user" : "Switch to Admin"}
              </div>
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-100 transition text-sm cursor-pointer">
          <LogOut size={16} />
          Logout
        </div>
      </aside>
    </>
  );
}