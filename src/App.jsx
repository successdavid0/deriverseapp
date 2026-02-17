// ─── DERIVERSE ANALYTICS PRO ─────────────────────────────────────────────────
// Main application shell: layout, navigation, page routing, and global state.

import { useState, useEffect, createContext, useContext } from "react";
import { useTheme } from "./hooks/useTheme";
import { useTrades } from "./hooks/useTrades";
import { useWallet } from "./hooks/useWallet";
import { useSidebar } from "./hooks/useSidebar";
import { Sidebar, MobileNav, TopBar } from "./components/layout";
import { FilterBar, SkeletonPage } from "./components/ui";
import ConnectPrompt from "./components/ui/ConnectPrompt";
import AlertBanner from "./components/ui/AlertBanner";
import AnnotateModal from "./components/modals/AnnotateModal";
import WalletModal from "./components/modals/WalletModal";
import SignOutModal from "./components/modals/SignOutModal";
import {
  OverviewPage,
  PnlPage,
  TradeJournalPage,
  RiskPage,
  TimeAnalysisPage,
  FeeTrackerPage,
  ConnectionsPage,
  SettingsPage,
} from "./pages";

// Expose sign-out modal trigger via context so the sidebar can open it
const SignOutContext = createContext(null);
export function useSignOut() {
  return useContext(SignOutContext);
}

function AppContent() {
  const { T } = useTheme();
  const { handleAnnotate } = useTrades();
  const { connected } = useWallet();
  const { sidebarWidth } = useSidebar();
  const [activeTab, setActiveTab] = useState("overview");
  const [annotateTrade, setAnnotateTrade] = useState(null);
  const [loading, setLoading] = useState(true);
  const [signOutOpen, setSignOutOpen] = useState(false);

  // Simulate initial data loading with skeleton state
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  // Show skeleton when switching tabs
  const [tabLoading, setTabLoading] = useState(false);
  const handleTabChange = (tab) => {
    if (tab === activeTab) return;
    setTabLoading(true);
    setActiveTab(tab);
    setTimeout(() => setTabLoading(false), 400);
  };

  // Pages that don't show the global filter bar
  const noFilterPages = ["api", "settings"];
  // Pages accessible without wallet connection
  const publicPages = ["api", "settings"];
  const needsWallet = !publicPages.includes(activeTab) && !connected;

  const renderPage = () => {
    if (needsWallet) return <ConnectPrompt />;
    if (loading || tabLoading) return <SkeletonPage />;

    switch (activeTab) {
      case "overview":
        return <OverviewPage />;
      case "pnl":
        return <PnlPage />;
      case "trades":
        return <TradeJournalPage onAnnotate={setAnnotateTrade} />;
      case "risk":
        return <RiskPage />;
      case "time":
        return <TimeAnalysisPage />;
      case "fees":
        return <FeeTrackerPage />;
      case "api":
        return <ConnectionsPage />;
      case "settings":
        return <SettingsPage />;
      default:
        return <OverviewPage />;
    }
  };

  return (
    <SignOutContext.Provider value={() => setSignOutOpen(true)}>
      <div
        style={{
          minHeight: "100vh",
          background: T.gradBg,
          color: T.text,
          fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
          transition: "all 0.3s ease",
        }}
      >
        {/* Desktop sidebar */}
        <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />

        {/* Mobile bottom nav */}
        <MobileNav activeTab={activeTab} onTabChange={handleTabChange} />

        {/* Main content area */}
        <main
          className="main-content"
          style={{
            marginLeft: sidebarWidth,
            minHeight: "100vh",
            padding: "24px 28px",
            maxWidth: "100%",
            boxSizing: "border-box",
            paddingBottom: 80,
            transition: "margin-left 0.25s cubic-bezier(0.4,0,0.2,1)",
          }}
        >
          <TopBar activeTab={activeTab} />

          {/* Global filter bar (hidden when wallet not connected) */}
          {!noFilterPages.includes(activeTab) && connected && (
            <div
              style={{
                background: T.surface,
                border: `1px solid ${T.border}`,
                borderRadius: 12,
                padding: "12px 16px",
                marginBottom: 20,
              }}
            >
              <FilterBar />
            </div>
          )}

          {/* Page content */}
          <div
            key={activeTab}
            style={{ animation: loading ? "none" : "slideIn 0.2s ease" }}
          >
            {renderPage()}
          </div>
        </main>

        {/* Trade annotation modal */}
        <AnnotateModal
          trade={annotateTrade}
          onSave={handleAnnotate}
          onClose={() => setAnnotateTrade(null)}
        />

        {/* Wallet selection modal */}
        <WalletModal />

        {/* Sign out confirmation modal */}
        <SignOutModal
          open={signOutOpen}
          onClose={() => setSignOutOpen(false)}
        />

        {/* Floating alert toasts */}
        <AlertBanner />
      </div>
    </SignOutContext.Provider>
  );
}

export default function App() {
  return <AppContent />;
}
