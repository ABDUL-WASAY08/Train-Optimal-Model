import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  Bug,
  CreditCard,
  FolderKanban,
  Settings,
  Users,
} from "lucide-react";
import DummyBadge from "../../Components/DummyBadge";
import AdminSidebar from "./AdminSidebar";
import AdminNavbar from "./AdminNavbar";
import AdminDashboard from "./adminDashboard";
import AllUser from "./AllUser";

const PLACEHOLDER_META = {
  USERS: {
    title: "Users",
    subtitle: "Manage developer and client accounts across the platform.",
    message: "User management module is coming soon.",
    icon: Users,
  },
  PROJECTS: {
    title: "Projects",
    subtitle: "Oversee every project posted on the platform.",
    message: "Project oversight module is coming soon.",
    icon: FolderKanban,
  },
  PAYMENTS: {
    title: "Payments",
    subtitle: "Track transactions, payouts, and escrow activity.",
    message: "Payment management module is coming soon.",
    icon: CreditCard,
  },
  COMPLAINTS: {
    title: "Complaints",
    subtitle: "Review and resolve disputes raised by users.",
    message: "Complaint management module is coming soon.",
    icon: AlertTriangle,
  },
  "BUG REPORTS": {
    title: "Bug Reports",
    subtitle: "Monitor issues reported by the community.",
    message: "Bug report module is coming soon.",
    icon: Bug,
  },
  "SYSTEM ACTIVITY": {
    title: "System Activity",
    subtitle: "Audit logs and platform health at a glance.",
    message: "System activity module is coming soon.",
    icon: Activity,
  },
  SETTINGS: {
    title: "Settings",
    subtitle: "Configure platform-wide preferences.",
    message: "Admin settings module is coming soon.",
    icon: Settings,
  },
};

function PlaceholderScreen({ title, subtitle, message, icon: Icon }) {
  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <Icon size={22} className="text-indigo-600" />
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>
          <DummyBadge />
        </div>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      </div>

      <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-500">
          <Icon size={23} />
        </div>
        <p className="text-sm font-semibold text-slate-600">{message}</p>
        <DummyBadge />
      </div>
    </div>
  );
}

function Main() {
  const [activeItem, setActiveItem] = useState("Dashboard");

  const renderContent = () => {
    switch (String(activeItem || "").toUpperCase()) {
      case "DASHBOARD":
        return <AdminDashboard onNavigate={setActiveItem} />;

      case "USERS":
        return <AllUser />;

      case "PROJECTS":
      case "PAYMENTS":
      case "COMPLAINTS":
      case "BUG REPORTS":
      case "SYSTEM ACTIVITY":
      case "SETTINGS": {
        const meta = PLACEHOLDER_META[String(activeItem).toUpperCase()];
        return <PlaceholderScreen {...meta} />;
      }

      default:
        return <AdminDashboard onNavigate={setActiveItem} />;
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <AdminSidebar activeItem={activeItem} onSelect={setActiveItem} />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <AdminNavbar onPayments={() => setActiveItem("Payments")} />
        <main className="min-w-0 flex-1 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default Main;
