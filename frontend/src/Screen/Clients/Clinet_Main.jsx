import { useState } from "react";
import { toast } from "sonner";
import ClientSidebar from "./client_Sidebar";
import ClientNavbar from "./ClientNavbar";
import ClientDashboard from "./clientDashboard";
import DeveloperMarket from "./DeveloperMarket";
import ClientAccounts from "./ClientAccounts";
import CreateProject from "./CreateProject";
import MyProjects from "./MyProjects";
import { useAuthStore } from "../../zustand/useAuthStore";
import { getClientProfileCompletion } from "./useClientStore";

function Clinet_Main() {
  const { user } = useAuthStore();
  const [activeItem, setActiveItem] = useState("Dashboard");

  const completion = getClientProfileCompletion(user);
  const isLocked = Boolean(user) && completion.percent < 100;
  const displayItem = isLocked ? "Accounts" : activeItem;

  const handleSelect = (label) => {
    if (isLocked && label.toUpperCase() !== "ACCOUNTS") {
      toast.error("Complete your company details to unlock this section.");
      setActiveItem("Accounts");
      return;
    }
    setActiveItem(label);
  };

  const renderContent = () => {
    switch (displayItem.toUpperCase()) {
      case "DASHBOARD":
        return <ClientDashboard onNavigate={handleSelect} />;

      case "MY PROJECTS":
        return <MyProjects />;

      case "DEVELOPER MARKET":
        return <DeveloperMarket />;

      case "CREATE PROJECT":
        return <CreateProject />;

      case "ACCOUNTS":
        return <ClientAccounts />;

      default:
        return (
          <div className="mx-auto max-w-5xl space-y-4 p-8">
            <div>
              <h1 className="text-2xl font-black text-slate-900">{displayItem}</h1>
              <p className="text-xs text-slate-500">This section is coming soon.</p>
            </div>
            <div className="rounded-2xl border border-slate-200/90 bg-white p-10 text-center text-xs font-semibold text-slate-500 shadow-2xs">
              {displayItem} module is under construction.
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <ClientSidebar
        activeItem={displayItem}
        onSelect={handleSelect}
        locked={isLocked}
      />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <ClientNavbar onSettings={() => handleSelect("Accounts")} />
        <main className="min-w-0 flex-1 overflow-y-auto">{renderContent()}</main>
      </div>
    </div>
  );
}

export default Clinet_Main;
