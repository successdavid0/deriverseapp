// ─── SETTINGS PAGE ──────────────────────────────────────────────────────────
// All settings are functional — backed by useSettings context + localStorage.

import { useState } from "react";
import { useTheme } from "../hooks/useTheme";
import { useWallet } from "../hooks/useWallet";
import { useSettings, DEFAULT_SETTINGS } from "../hooks/useSettings";
import { useTrades } from "../hooks/useTrades";
import { SectionHeader } from "../components/ui";

function Toggle({ value, onChange, theme }) {
  const T = theme;
  return (
    <button
      onClick={() => onChange(!value)}
      style={{
        width: 40,
        height: 22,
        borderRadius: 11,
        border: "none",
        background: value ? T.green : T.border,
        cursor: "pointer",
        position: "relative",
        transition: "background 0.2s",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: 16,
          height: 16,
          borderRadius: "50%",
          background: "#fff",
          position: "absolute",
          top: 3,
          left: value ? 21 : 3,
          transition: "left 0.2s",
          boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
        }}
      />
    </button>
  );
}

function SettingRow({ label, description, children, theme }) {
  const T = theme;
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px 0",
        borderBottom: `1px solid ${T.border}`,
        gap: 16,
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: T.text }}>{label}</div>
        {description && (
          <div style={{ fontSize: 11, color: T.textMuted, marginTop: 3, lineHeight: 1.5 }}>
            {description}
          </div>
        )}
      </div>
      {children}
    </div>
  );
}

function SettingSection({ title, children, theme }) {
  const T = theme;
  return (
    <div
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 14,
        padding: "6px 20px",
        marginBottom: 16,
      }}
    >
      <div
        style={{
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: T.textMuted,
          fontFamily: "DM Mono, monospace",
          padding: "14px 0 4px",
        }}
      >
        {title}
      </div>
      {children}
    </div>
  );
}

export default function SettingsPage() {
  const { themeName, T, toggleTheme } = useTheme();
  const { connected, walletName, address } = useWallet();
  const { settings, updateSetting, resetSettings, exportData, pushAlert } = useSettings();
  const { filteredTrades, clearTrades, restoreTrades } = useTrades();
  const [confirmClear, setConfirmClear] = useState(false);

  const update = (key, val) => updateSetting(key, val);

  const handleExport = () => {
    if (!filteredTrades.length) {
      pushAlert({ type: "warning", title: "No Data", message: "No trades to export with current filters." });
      return;
    }
    exportData(filteredTrades);
  };

  const handleClearData = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    clearTrades();
    setConfirmClear(false);
  };

  const handleReset = () => {
    resetSettings();
    pushAlert({ type: "success", title: "Settings Reset", message: "All preferences restored to defaults." });
  };

  const handleRestoreDemo = () => {
    restoreTrades();
    pushAlert({ type: "success", title: "Data Restored", message: "180 demo trades have been restored." });
  };

  const selectStyle = {
    background: T.surfaceAlt,
    border: `1px solid ${T.border}`,
    color: T.text,
    padding: "7px 12px",
    borderRadius: 8,
    fontSize: 12,
    fontFamily: "DM Mono, monospace",
    cursor: "pointer",
    outline: "none",
  };

  const inputStyle = {
    background: T.surfaceAlt,
    border: `1px solid ${T.border}`,
    color: T.text,
    padding: "7px 12px",
    borderRadius: 8,
    fontSize: 12,
    fontFamily: "DM Mono, monospace",
    width: 80,
    textAlign: "right",
    outline: "none",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 680 }}>
      <SectionHeader title="Settings" sub="Customize your trading dashboard experience" />

      {/* ─── Display ──────────────────────────────────────────── */}
      <SettingSection title="Display" theme={T}>
        <SettingRow label="Theme" description="Switch between dark and light mode" theme={T}>
          <button
            onClick={toggleTheme}
            style={{
              padding: "7px 16px", borderRadius: 8, border: `1px solid ${T.border}`,
              background: T.surfaceAlt, color: T.text, fontSize: 12, fontWeight: 600,
              cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6,
            }}
          >
            {themeName === "dark" ? "☀️ Light" : "🌙 Dark"}
          </button>
        </SettingRow>

        <SettingRow label="Base Currency" description="Display all values in this currency" theme={T}>
          <select value={settings.currency} onChange={(e) => update("currency", e.target.value)} style={selectStyle}>
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
            <option value="BTC">BTC (₿)</option>
          </select>
        </SettingRow>

        <SettingRow label="P&L Display" description="Show net (after fees) or gross P&L" theme={T}>
          <select value={settings.pnlDisplay} onChange={(e) => update("pnlDisplay", e.target.value)} style={selectStyle}>
            <option value="net">Net (after fees)</option>
            <option value="gross">Gross (before fees)</option>
          </select>
        </SettingRow>

        <SettingRow label="Compact Numbers" description="Show 12.09k instead of $12,094.52" theme={T}>
          <Toggle value={settings.compactNumbers} onChange={(v) => update("compactNumbers", v)} theme={T} />
        </SettingRow>

        <SettingRow label="Show Sparklines" description="Mini charts inside stat cards" theme={T}>
          <Toggle value={settings.showSparklines} onChange={(v) => update("showSparklines", v)} theme={T} />
        </SettingRow>

        <SettingRow label="Animate Charts" description="Smooth transitions on chart updates" theme={T}>
          <Toggle value={settings.animateCharts} onChange={(v) => update("animateCharts", v)} theme={T} />
        </SettingRow>
      </SettingSection>

      {/* ─── Risk Management ─────────────────────────────────── */}
      <SettingSection title="Risk Management" theme={T}>
        <SettingRow label="Drawdown Alerts" description="Get alerted when drawdown exceeds threshold" theme={T}>
          <Toggle value={settings.drawdownAlerts} onChange={(v) => update("drawdownAlerts", v)} theme={T} />
        </SettingRow>

        {settings.drawdownAlerts && (
          <SettingRow label="Drawdown Threshold" description="Alert when drawdown exceeds this %" theme={T}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input
                type="number" value={settings.drawdownThreshold}
                onChange={(e) => update("drawdownThreshold", parseInt(e.target.value) || 0)}
                style={inputStyle} min={1} max={50}
              />
              <span style={{ fontSize: 12, color: T.textMuted }}>%</span>
            </div>
          </SettingRow>
        )}

        <SettingRow label="Daily Loss Limit" description="Warn when daily losses reach this amount" theme={T}>
          <Toggle value={settings.dailyLossAlertEnabled} onChange={(v) => update("dailyLossAlertEnabled", v)} theme={T} />
        </SettingRow>

        {settings.dailyLossAlertEnabled && (
          <SettingRow label="Daily Loss Amount" description="Maximum acceptable daily loss" theme={T}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 12, color: T.textMuted }}>$</span>
              <input
                type="number" value={settings.dailyLossLimit}
                onChange={(e) => update("dailyLossLimit", parseInt(e.target.value) || 0)}
                style={inputStyle} min={0}
              />
            </div>
          </SettingRow>
        )}

        <SettingRow label="Default Leverage" description="Pre-fill leverage for position size calculator" theme={T}>
          <select value={settings.defaultLeverage} onChange={(e) => update("defaultLeverage", parseInt(e.target.value))} style={selectStyle}>
            {[1, 2, 3, 5, 10, 15, 20, 25, 50].map((l) => (
              <option key={l} value={l}>{l}x</option>
            ))}
          </select>
        </SettingRow>
      </SettingSection>

      {/* ─── Notifications ───────────────────────────────────── */}
      <SettingSection title="Notifications" theme={T}>
        <SettingRow label="Trade Notifications" description="Show toast when a trade is recorded or imported" theme={T}>
          <Toggle value={settings.tradeNotifications} onChange={(v) => update("tradeNotifications", v)} theme={T} />
        </SettingRow>

        <SettingRow label="Sound Effects" description="Play sounds for alerts and notifications" theme={T}>
          <Toggle value={settings.soundEnabled} onChange={(v) => update("soundEnabled", v)} theme={T} />
        </SettingRow>

        <SettingRow label="Test Notification" description="Send a test alert to verify your settings" theme={T}>
          <button
            onClick={() => pushAlert({ type: "info", title: "Test Alert", message: "Notifications are working correctly!" })}
            style={{
              padding: "7px 14px", borderRadius: 8, border: `1px solid ${T.border}`,
              background: T.surfaceAlt, color: T.textSub, fontSize: 12, fontWeight: 600,
              cursor: "pointer", fontFamily: "inherit",
            }}
          >
            Send Test
          </button>
        </SettingRow>
      </SettingSection>

      {/* ─── Data & Sync ─────────────────────────────────────── */}
      <SettingSection title="Data & Sync" theme={T}>
        <SettingRow label="Auto-Refresh" description="Automatically refresh trade data from exchanges" theme={T}>
          <Toggle value={settings.autoRefresh} onChange={(v) => update("autoRefresh", v)} theme={T} />
        </SettingRow>

        {settings.autoRefresh && (
          <SettingRow label="Refresh Interval" description="How often to sync with exchanges" theme={T}>
            <select value={settings.refreshInterval} onChange={(e) => update("refreshInterval", parseInt(e.target.value))} style={selectStyle}>
              <option value={10}>10 seconds</option>
              <option value={30}>30 seconds</option>
              <option value={60}>1 minute</option>
              <option value={300}>5 minutes</option>
            </select>
          </SettingRow>
        )}

        <SettingRow label="Default Timeframe" description="Default date range filter on page load" theme={T}>
          <select value={settings.defaultTimeframe} onChange={(e) => update("defaultTimeframe", e.target.value)} style={selectStyle}>
            {["1D", "7D", "30D", "90D", "ALL"].map((tf) => (
              <option key={tf} value={tf}>{tf}</option>
            ))}
          </select>
        </SettingRow>

        <SettingRow label="Export Format" description="Default format for data exports" theme={T}>
          <select value={settings.exportFormat} onChange={(e) => update("exportFormat", e.target.value)} style={selectStyle}>
            <option value="csv">CSV</option>
            <option value="json">JSON</option>
            <option value="xlsx">Excel (.xlsx)</option>
          </select>
        </SettingRow>

        <SettingRow label="Export Trades" description={`Download ${filteredTrades.length} filtered trades`} theme={T}>
          <button
            onClick={handleExport}
            style={{
              padding: "7px 14px", borderRadius: 8, border: `1px solid ${T.green}44`,
              background: T.greenDim, color: T.green, fontSize: 12, fontWeight: 700,
              cursor: "pointer", fontFamily: "inherit",
            }}
          >
            Export {settings.exportFormat.toUpperCase()}
          </button>
        </SettingRow>
      </SettingSection>

      {/* ─── Security ────────────────────────────────────────── */}
      <SettingSection title="Security" theme={T}>
        <SettingRow label="Session-Only Keys" description="API keys held only in memory — never persisted to storage" theme={T}>
          <Toggle value={settings.sessionOnly} onChange={(v) => update("sessionOnly", v)} theme={T} />
        </SettingRow>

        <SettingRow label="Connected Wallet" theme={T}>
          {connected ? (
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  padding: "5px 10px", borderRadius: 8, background: T.greenDim,
                  border: `1px solid ${T.green}33`, fontSize: 11, fontFamily: "DM Mono, monospace",
                  color: T.green, fontWeight: 600,
                }}
              >
                {walletName}
              </div>
              <span style={{ fontSize: 10, color: T.textMuted, fontFamily: "DM Mono, monospace" }}>
                {address}
              </span>
            </div>
          ) : (
            <span style={{ fontSize: 12, color: T.textMuted }}>Not connected</span>
          )}
        </SettingRow>
      </SettingSection>

      {/* ─── Danger Zone ─────────────────────────────────────── */}
      <div
        style={{
          background: T.surface, border: `1px solid ${T.red}33`,
          borderRadius: 14, padding: "6px 20px 16px",
        }}
      >
        <div
          style={{
            fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
            color: T.red, fontFamily: "DM Mono, monospace", padding: "14px 0 8px",
          }}
        >
          Danger Zone
        </div>

        <SettingRow label="Clear All Trade Data" description="Permanently delete all imported trades and annotations" theme={T}>
          <div style={{ display: "flex", gap: 8 }}>
            {confirmClear && (
              <button
                onClick={() => setConfirmClear(false)}
                style={{
                  padding: "8px 12px", borderRadius: 8, border: `1px solid ${T.border}`,
                  background: T.surfaceAlt, color: T.textSub, fontSize: 11, cursor: "pointer", fontFamily: "inherit",
                }}
              >
                Cancel
              </button>
            )}
            <button
              onClick={handleClearData}
              style={{
                padding: "8px 16px", borderRadius: 8,
                border: `1px solid ${T.red}44`, background: confirmClear ? T.red : T.redDim,
                color: confirmClear ? "#fff" : T.red, fontSize: 12, fontWeight: 700,
                cursor: "pointer", fontFamily: "inherit",
              }}
            >
              {confirmClear ? "Confirm Clear" : "Clear Data"}
            </button>
          </div>
        </SettingRow>

        {filteredTrades.length === 0 && (
          <SettingRow label="Restore Demo Data" description="Load 180 synthetic demo trades back" theme={T}>
            <button
              onClick={handleRestoreDemo}
              style={{
                padding: "8px 16px", borderRadius: 8, border: `1px solid ${T.border}`,
                background: T.surfaceAlt, color: T.textSub, fontSize: 12, fontWeight: 600,
                cursor: "pointer", fontFamily: "inherit",
              }}
            >
              Restore
            </button>
          </SettingRow>
        )}

        <SettingRow label="Reset All Settings" description="Restore all preferences to their defaults" theme={T}>
          <button
            onClick={handleReset}
            style={{
              padding: "8px 16px", borderRadius: 8, border: `1px solid ${T.border}`,
              background: T.surfaceAlt, color: T.textSub, fontSize: 12, fontWeight: 600,
              cursor: "pointer", fontFamily: "inherit",
            }}
          >
            Reset
          </button>
        </SettingRow>
      </div>
    </div>
  );
}
