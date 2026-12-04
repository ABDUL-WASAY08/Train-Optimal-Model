import { useState } from "react";

import {
  Boxes,
  Briefcase,
  CreditCard,
  FolderCheck,
  LayoutDashboard,
  PersonStanding,
  PlusSquare,
  Settings,
  Cat,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "My Projects", icon: FolderCheck },
  { label: "Create Project", icon: PlusSquare },
  { label: "Models Market", icon: Boxes },
  { label: "Developer Market", icon: PersonStanding },
  { label: "Bids", icon: Briefcase },
  { label: "Payments", icon: CreditCard },
  { label: "Accounts", icon: Settings },
];

function ClientSidebar({ activeItem, onSelect, locked = false }) {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={toggleSidebar}
          className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-xs md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:sticky top-0 left-0 z-50
          flex h-screen flex-col justify-between
          bg-[#131B2E] text-white
          border-r border-slate-800/80
          transition-all duration-300 ease-in-out
          shrink-0
          ${
            isOpen
              ? "w-64 translate-x-0"
              : "w-64 -translate-x-full md:w-20 md:translate-x-0"
          }
        `}
      >
        <div className="flex h-full flex-col">

          {/* Header */}
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-800/80 px-4">

            {isOpen ? (
              <div className="flex items-center gap-2.5 truncate">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-600 shadow-md shadow-indigo-500/20">
                  <Cat size={18} />
                </span>

                <div className="truncate leading-tight">
                  <p className="text-sm font-black tracking-wider">
                    TOM
                  </p>
                  <p className="text-[10px] font-medium text-indigo-300/80">
                    Client Portal
                  </p>
                </div>
              </div>
            ) : (
              <span className="mx-auto hidden h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 shadow-md shadow-indigo-500/20 md:flex">
                <Cat size={18} />
              </span>
            )}

            <button
              onClick={toggleSidebar}
              className="rounded-xl p-1.5 text-slate-400 transition-colors hover:bg-slate-800/60 hover:text-white"
              aria-label="Toggle navigation"
            >
              {isOpen ? (
                <ChevronLeft size={18} />
              ) : (
                <ChevronRight size={18} />
              )}
            </button>
          </div>

          {/* Navigation */}
          <nav className="custom-scrollbar flex-1 space-y-1 overflow-y-auto p-3">
            {NAV_ITEMS.map(({ label, icon: Icon }) => {
              const isActive =
                activeItem?.toUpperCase() === label.toUpperCase();
              const isItemLocked =
                locked && label.toUpperCase() !== "ACCOUNTS";

              return (
                <button
                  key={label}
                  onClick={() => onSelect(label)}
                  disabled={isItemLocked}
                  title={
                    isItemLocked
                      ? "Complete your account details to unlock"
                      : !isOpen
                        ? label
                        : undefined
                  }
                  className={`
                    flex w-full items-center gap-3 rounded-xl
                    px-3 py-2.5 text-xs font-bold tracking-wide
                    transition-all
                    ${
                      isActive
                        ? "border border-indigo-500/50 bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                        : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
                    }
                    ${isOpen ? "justify-start" : "md:justify-center"}
                    ${isItemLocked ? "cursor-not-allowed opacity-40 hover:bg-transparent hover:text-slate-300" : ""}
                  `}
                >
                  <Icon
                    size={18}
                    className={`shrink-0 ${
                      isActive ? "text-white" : "text-indigo-400"
                    }`}
                  />

                  {isOpen && (
                    <span className="truncate uppercase">
                      {label}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="border-t border-slate-800/80 p-3">
            <p className="text-center text-[10px] text-slate-500">
              {isOpen ? "© 2026 TOM — Train Optimal Model" : "TOM"}
            </p>
          </div>

        </div>
      </aside>
    </>
  );
}

export default ClientSidebar;