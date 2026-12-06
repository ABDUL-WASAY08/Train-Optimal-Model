
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { LogOut, Settings, ChevronRight } from "lucide-react";
import { useAuthStore } from "../../zustand/useAuthStore";

function ClientNavbar({ onSettings }) {
  const navigate = useNavigate();
  const { logout } = useAuthStore();

  const handleLogout = async () => {
    const result = await logout();

    if (!result?.success) {
      toast.error(result?.error || "Sign out failed. Please try again.");
      return;
    }

    navigate("/Authorization", { replace: true });
  };

  const handleSettings = () => {
    if (typeof onSettings === "function") {
      onSettings();
    }
  };

  return (
    <header className="sticky top-0 z-30 w-full shrink-0 border-b border-slate-100 bg-white/90 backdrop-blur-lg">
      <div className="flex h-[66px] w-full items-center justify-end gap-2.5 px-4 sm:px-6 lg:px-8">

        {/* SETTINGS BUTTON */}
        <button
          type="button"
          onClick={handleSettings}
          className="group inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/60 hover:text-blue-600 hover:shadow-md active:translate-y-0 active:scale-95"
        >
          <Settings
            size={15}
            className="transition-transform duration-500 group-hover:rotate-45"
          />

          <span>Settings</span>

          <ChevronRight
            size={13}
            className="text-slate-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-blue-500"
          />
        </button>

        {/* SIGN OUT BUTTON */}
        <button
          type="button"
          onClick={handleLogout}
          className="group inline-flex cursor-pointer items-center gap-2 rounded-lg border border-blue-100 bg-blue-50/70 px-3.5 py-2 text-xs font-semibold text-blue-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-600 hover:text-white hover:shadow-md hover:shadow-blue-100 active:translate-y-0 active:scale-95"
        >
          <LogOut
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          />

          <span>Sign out</span>
        </button>
      </div>
    </header>
  );
}

export default ClientNavbar;
