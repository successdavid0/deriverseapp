// ─── WALLET CONTEXT ─────────────────────────────────────────────────────────
// Manages wallet connection state, wallet picker modal, balance, and profile.

import { useState, useCallback, createContext, useContext } from "react";

const WalletContext = createContext(null);

// All supported wallets with metadata
export const WALLETS = [
  { id: "phantom", name: "Phantom", icon: "👻", color: "#AB9FF2", tag: "Popular", type: "Solana" },
  { id: "metamask", name: "MetaMask", icon: "🦊", color: "#F6851B", tag: "Popular", type: "EVM" },
  { id: "rabby", name: "Rabby", icon: "🐰", color: "#7084FF", tag: "Popular", type: "EVM" },
  { id: "jupiter", name: "Jupiter", icon: "🪐", color: "#C7F284", tag: "Solana", type: "Solana" },
  { id: "coinbase", name: "Coinbase Wallet", icon: "🔵", color: "#0052FF", tag: "Popular", type: "EVM" },
  { id: "trustwallet", name: "Trust Wallet", icon: "🛡️", color: "#3375BB", tag: "Mobile", type: "Multi" },
  { id: "walletconnect", name: "WalletConnect", icon: "🔗", color: "#3B99FC", tag: "Universal", type: "Multi" },
  { id: "backpack", name: "Backpack", icon: "🎒", color: "#E33E3F", tag: "Solana", type: "Solana" },
  { id: "solflare", name: "Solflare", icon: "🔥", color: "#FC822B", tag: "Solana", type: "Solana" },
  { id: "okx", name: "OKX Wallet", icon: "⬡", color: "#FFFFFF", tag: "CEX", type: "Multi" },
  { id: "brave", name: "Brave Wallet", icon: "🦁", color: "#FB542B", tag: "Browser", type: "EVM" },
  { id: "ledger", name: "Ledger", icon: "🔐", color: "#000000", tag: "Hardware", type: "Multi" },
];

export function WalletProvider({ children }) {
  const [wallet, setWallet] = useState({
    connected: false,
    address: null,
    balance: null,
    displayName: null,
    walletId: null,
    walletName: null,
    connecting: false,
  });
  const [modalOpen, setModalOpen] = useState(false);

  const openWalletModal = useCallback(() => {
    setModalOpen(true);
  }, []);

  const closeWalletModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  const connectWallet = useCallback(async (walletId) => {
    const w = WALLETS.find((wl) => wl.id === walletId);
    if (!w) return;

    setModalOpen(false);
    setWallet((prev) => ({ ...prev, connecting: true, walletId, walletName: w.name }));

    // Simulate connection delay
    await new Promise((r) => setTimeout(r, 1500));

    // Fixed addresses per wallet type (deterministic, no randomness)
    const addresses = {
      Solana: "Gk7vR4…x9Qm",
      EVM: "0x71aF…c4E9",
      Multi: "0x71aF…c4E9",
    };

    setWallet({
      connected: true,
      address: addresses[w.type] || addresses.EVM,
      balance: 12847.53,
      displayName: w.name + " User",
      walletId,
      walletName: w.name,
      connecting: false,
    });
  }, []);

  const disconnectWallet = useCallback(() => {
    setWallet({
      connected: false,
      address: null,
      balance: null,
      displayName: null,
      walletId: null,
      walletName: null,
      connecting: false,
    });
  }, []);

  const value = {
    ...wallet,
    modalOpen,
    openWalletModal,
    closeWalletModal,
    connectWallet,
    disconnectWallet,
  };

  return (
    <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
  );
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error("useWallet must be used within WalletProvider");
  return ctx;
}
