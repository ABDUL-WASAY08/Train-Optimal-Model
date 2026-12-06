import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { CreditCard, LogOut } from "lucide-react";
import { useAuthStore } from "../../zustand/useAuthStore";

function AdminNavbar({ onPayments }) {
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

  const handlePayments = () => {
    if (typeof onPayments === "function") onPayments();
  };

  return (
    <header className="sticky top-0 z-30 w-full shrink-0 bg-transparent">
      <div className="flex h-16 w-full items-center justify-end gap-2 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={handlePayments}
          className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-600 active:scale-95"
        >
          <CreditCard size={15} />
          Payments
        </button>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 active:scale-95"
        >
          <LogOut size={15} />
          Sign out
        </button>
      </div>
    </header>
  );
}

export default AdminNavbar;
