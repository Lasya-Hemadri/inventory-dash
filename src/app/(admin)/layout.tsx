import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div
      className={`min-h-screen flex flex-col w-full bg-slate-50 ${inter.className}`}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 w-full drop-shadow-md bg-white">
        <Header heading="InventoryDash" />
      </header>

      {/* Main area */}
      <div className="flex flex-1 w-full">
        {/* Sidebar */}
        <aside className="hidden md:block w-[15rem] border-r bg-white text-black drop-shadow-md">
          <div className="h-[calc(100vh-4rem)] overflow-y-auto">
            <Sidebar />
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4">
          {children}
        </main>
      </div>
    </div>
  );
}
