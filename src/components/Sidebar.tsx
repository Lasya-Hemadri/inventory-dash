"use client";

import { usePathname, useRouter } from "next/navigation";
import { CornerRightDown } from "lucide-react";
import { useState } from "react";

import SideBarNavItems from "./commons/SideBarNavItems";

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);

  const handleNavigate = (path: string) => {
    if (!path || path === " ") return;
    router.push(path);
  };

  const toggleSubMenu = (name: string) => {
    setOpenSubMenu(openSubMenu === name ? null : name);
  };

  return (
    <aside className="min-h-screen w-full bg-white text-black border-r shadow-sm">
      <nav className="p-2 space-y-1">
        {SideBarNavItems.map((item) => {
          const isActive = pathname.startsWith(item.path);
          const isSubMenuOpen = openSubMenu === item.name;

          return (
            <div key={item.name}>
              <div
                className={`flex items-center justify-between px-4 py-3 rounded-md cursor-pointer transition ${
                  isActive ? "bg-gray-200 font-medium" : "hover:bg-gray-100"
                }`}
                onClick={() =>
                  item.subItems
                    ? toggleSubMenu(item.name)
                    : handleNavigate(item.path)
                }
              >
                <div className="flex items-center gap-3">
                  <span className="text-gray-600">{item.icon}</span>
                  <span>{item.name}</span>
                </div>

                {item.subItems && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSubMenu(item.name);
                    }}
                    className={`transition-transform ${
                      isSubMenuOpen ? "rotate-90" : ""
                    }`}
                  >
                    <CornerRightDown size={18} className="text-gray-600" />
                  </button>
                )}
              </div>

              {item.subItems && isSubMenuOpen && (
                <div className="ml-7 mt-1 space-y-1">
                  {item.subItems.map((sub) => {
                    const subActive = pathname === sub.path;

                    return (
                      <div
                        key={sub.name}
                        onClick={() => handleNavigate(sub.path)}
                        className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm cursor-pointer transition ${
                          subActive
                            ? "bg-gray-200 font-medium"
                            : "hover:bg-gray-100 text-gray-700"
                        }`}
                      >
                        <span className="text-gray-600">{sub.icon}</span>
                        <span>{sub.name}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
