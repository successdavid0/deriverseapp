import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "./hooks/useTheme";
import { SettingsProvider } from "./hooks/useSettings";
import { TradesProvider } from "./hooks/useTrades";
import { WalletProvider } from "./hooks/useWallet";
import { SidebarProvider } from "./hooks/useSidebar";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <SettingsProvider>
        <WalletProvider>
          <SidebarProvider>
            <TradesProvider>
              <App />
            </TradesProvider>
          </SidebarProvider>
        </WalletProvider>
      </SettingsProvider>
    </ThemeProvider>
  </StrictMode>
);
