import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import DummyBadge from "../../Components/DummyBadge";
import Navbar from "../../Components/Navbar";
import Sidebar from "../../Components/Sidebar";
import { useAuthStore } from "../../zustand/useAuthStore";

import Accounts from "./Accounts";
import Dashboard from "./dashboard";
import Marketplace from "./marketplace";
import MarketplaceProject from "./marketplaceProject";
import Repositories from "./Repositories";
import Setting from "./Setting";
import SetupProfileModal from "./SetupProfileModal";
import SharePortfolio from "./SharePortfolio";

const SIMPLE_SCREENS = {
  DASHBOARD: Dashboard,
  REPOSITORY: Repositories,
  "DEV MARKETPLACE": Marketplace,
  MARKETPLACE: Marketplace,
};

const PLACEHOLDER_SCREENS = {
  "AI ASSISTANT": {
    title: "AI Assistant",
    subtitle: "Repository-grounded conversational assistant (RAG).",
    message: "AI Chat interface is coming soon.",
  },
  "CODE ANALYSIS": {
    title: "Code Analysis",
    subtitle: "Quality, security and maintainability scoring.",
    message: "Code analysis engine is coming soon.",
  },
  "CODE IMPROVEMENT": {
    title: "Code Improvement",
    subtitle: "AI-suggested refactoring and optimization.",
    message: "Code improvement suggestions are coming soon.",
  },
  "README GENERATOR": {
    title: "README Generator",
    subtitle: "Auto-generate structured READMEs from repository AST.",
    message: "README generator module is coming soon.",
  },
  DOCUMENTATION: {
    title: "Documentation",
    subtitle: "Comprehensive project and API documentation generator.",
    message: "Documentation suite is coming soon.",
  },
  "MY BIDS": {
    title: "My Bids",
    subtitle: "Track and manage your submitted proposals.",
    message: "Bidding management panel is coming soon.",
  },
  "MY PROJECTS": {
    title: "Active Projects",
    subtitle: "Milestones, escrow, and active client contracts.",
    message: "Projects tracking dashboard is coming soon.",
  },
};

const DummyPlaceholder = ({ message }) => (
  <div className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200/90 bg-white p-10 text-center text-xs font-semibold text-slate-500 shadow-2xs">
    <DummyBadge />
    <span>{message}</span>
  </div>
);

const PlaceholderScreen = ({ title, subtitle, message }) => (
  <div className="mx-auto max-w-5xl space-y-4">
    <div>
      <h1 className="text-2xl font-black text-slate-900">{title}</h1>
      <p className="text-xs text-slate-500">{subtitle}</p>
    </div>
    <DummyPlaceholder message={message} />
  </div>
);

const UnknownScreen = ({ activeItem }) => (
  <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-10 text-center">
    <h1 className="text-lg font-bold text-slate-900">Screen not found</h1>
    <p className="mt-1 text-xs text-slate-500">
      No developer screen is configured for &quot;{activeItem}&quot;.
    </p>
  </div>
);

function MainScreen() {
  const location = useLocation();
  const navigate = useNavigate();
  const { projectId } = useParams();
  const [activeItem, setActiveItem] = useState(
    location.state?.activeItem || "PORTFOLIO",
  );
  const { user, loading: authLoading } = useAuthStore();

  const handleSelectItem = (item) => {
    setActiveItem(item);

    if (projectId) {
      navigate("/dashboard", { state: { activeItem: item } });
    }
  };

  const renderContent = () => {
    if (authLoading || !user) {
      return (
        <div className="flex h-full w-full items-center justify-center text-sm font-medium text-slate-400">
          Loading profile...
        </div>
      );
    }

    if (user.SetRepo === false || user.SetRepo == null) {
      return <SetupProfileModal />;
    }

    if (projectId) {
      return <MarketplaceProject key={projectId} />;
    }

    const selectedKey = String(activeItem).trim().toUpperCase();

    if (selectedKey === "PORTFOLIO" || selectedKey === "ACCOUNTS") {
      return <Accounts activeItem={activeItem} onSelect={setActiveItem} />;
    }

    if (selectedKey === "SETTINGS") {
      return <Setting />;
    }

    if (selectedKey === "SHAREPORTFOLIO") {
      return <SharePortfolio />;
    }

    const Screen = SIMPLE_SCREENS[selectedKey];
    if (Screen) {
      return <Screen />;
    }

    const placeholder = PLACEHOLDER_SCREENS[selectedKey];
    if (placeholder) {
      return <PlaceholderScreen {...placeholder} />;
    }

    return <UnknownScreen activeItem={activeItem} />;
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      {user?.SetRepo === true ? (
        <>
          <Sidebar
            activeItem={projectId ? "Dev MARKETPLACE" : activeItem}
            onSelect={handleSelectItem}
          />
          <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
            <Navbar onSelectTab={handleSelectItem} />
            <main className="min-w-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
              {renderContent()}
            </main>
          </div>
        </>
      ) : (
        <main className="flex h-full flex-1 items-center justify-center overflow-y-auto p-4">
          {renderContent()}
        </main>
      )}
    </div>
  );
}

export default MainScreen;
