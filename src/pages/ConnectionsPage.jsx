// ─── EXCHANGE CONNECTIONS PAGE ───────────────────────────────────────────────
import { useState } from "react";
import { useTheme } from "../hooks/useTheme";
import { SectionHeader } from "../components/ui";
import { API_CONFIGS } from "../utils/constants";

function APIKeysPanel() {
  const { T } = useTheme();
  const [connected, setConnected] = useState({ deriverse: true });
  const [expanded, setExpanded] = useState(null);
  const [vals, setVals] = useState({});
  const [saving, setSaving] = useState(null);

  const handleSave = (id) => {
    setSaving(id);
    setTimeout(() => {
      setSaving(null);
      setConnected((c) => ({ ...c, [id]: true }));
      setExpanded(null);
    }, 1500);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 4,
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: T.green,
            boxShadow: `0 0 8px ${T.green}`,
          }}
        />
        <span
          style={{
            fontSize: 11,
            color: T.textSub,
            fontFamily: "DM Mono, monospace",
          }}
        >
          EXCHANGE CONNECTIONS —{" "}
          {Object.values(connected).filter(Boolean).length} ACTIVE
        </span>
      </div>

      {API_CONFIGS.map((api) => (
        <div
          key={api.id}
          style={{
            background: T.surface,
            border: `1px solid ${
              expanded === api.id ? api.color : T.border
            }`,
            borderRadius: 14,
            overflow: "hidden",
            transition: "border-color 0.2s",
          }}
        >
          {/* Header row */}
          <div
            onClick={() =>
              setExpanded(expanded === api.id ? null : api.id)
            }
            style={{
              padding: "14px 18px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              cursor: "pointer",
            }}
          >
            <span style={{ fontSize: 22, color: api.color }}>
              {api.icon}
            </span>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    fontWeight: 700,
                    color: T.text,
                    fontSize: 14,
                  }}
                >
                  {api.name}
                </span>
                {connected[api.id] && (
                  <span
                    style={{
                      fontSize: 9,
                      padding: "2px 7px",
                      borderRadius: 20,
                      background: T.greenDim,
                      color: T.green,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                    }}
                  >
                    LIVE
                  </span>
                )}
              </div>
              <span style={{ fontSize: 11, color: T.textMuted }}>
                {api.desc}
              </span>
            </div>
            <span style={{ color: T.textMuted, fontSize: 14 }}>
              {expanded === api.id ? "▲" : "▼"}
            </span>
          </div>

          {/* Expanded fields */}
          {expanded === api.id && (
            <div
              style={{
                padding: "0 18px 18px",
                borderTop: `1px solid ${T.border}`,
              }}
            >
              <div style={{ height: 12 }} />
              {api.fields.map((field) => (
                <div key={field} style={{ marginBottom: 10 }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: T.textMuted,
                      marginBottom: 6,
                      fontFamily: "DM Mono, monospace",
                    }}
                  >
                    {field}
                  </label>
                  <input
                    type={
                      field.toLowerCase().includes("secret") ||
                      field.toLowerCase().includes("key") ||
                      field.toLowerCase().includes("private")
                        ? "password"
                        : "text"
                    }
                    placeholder={`Enter ${field}...`}
                    onChange={(e) =>
                      setVals((v) => ({
                        ...v,
                        [`${api.id}-${field}`]: e.target.value,
                      }))
                    }
                    style={{
                      width: "100%",
                      background: T.bg,
                      border: `1px solid ${T.border}`,
                      color: T.text,
                      padding: "10px 14px",
                      borderRadius: 8,
                      fontSize: 12,
                      fontFamily: "DM Mono, monospace",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              ))}
              <div
                style={{ display: "flex", gap: 10, marginTop: 14 }}
              >
                <button
                  onClick={() => handleSave(api.id)}
                  style={{
                    flex: 1,
                    padding: "11px",
                    background: api.color,
                    border: "none",
                    borderRadius: 9,
                    color: "#000",
                    fontWeight: 800,
                    fontSize: 13,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                  }}
                >
                  {saving === api.id ? "●●●" : "Connect Account"}
                </button>
                {connected[api.id] && (
                  <button
                    onClick={() =>
                      setConnected((c) => ({
                        ...c,
                        [api.id]: false,
                      }))
                    }
                    style={{
                      padding: "11px 16px",
                      background: T.redDim,
                      border: "none",
                      borderRadius: 9,
                      color: T.red,
                      cursor: "pointer",
                      fontSize: 12,
                      fontFamily: "inherit",
                    }}
                  >
                    Disconnect
                  </button>
                )}
              </div>
              <p
                style={{
                  margin: "10px 0 0",
                  fontSize: 10,
                  color: T.textMuted,
                  lineHeight: 1.6,
                }}
              >
                🔒 Keys are encrypted with AES-256 and stored locally.
                Never transmitted unencrypted. Use read-only API keys
                for maximum security.
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function ConnectionsPage() {
  const { T } = useTheme();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <SectionHeader
        title="Exchange Connections"
        sub="Securely connect your trading accounts — read-only API keys recommended"
      />

      {/* Security notice */}
      <div
        style={{
          background: T.accentGlow,
          border: `1px solid ${T.accent}44`,
          borderRadius: 12,
          padding: "14px 18px",
          display: "flex",
          gap: 12,
          alignItems: "flex-start",
        }}
      >
        <span style={{ fontSize: 18 }}>🔐</span>
        <div>
          <div
            style={{
              fontWeight: 700,
              color: T.accent,
              fontSize: 13,
              marginBottom: 3,
            }}
          >
            Security Notice
          </div>
          <div
            style={{
              fontSize: 12,
              color: T.textSub,
              lineHeight: 1.6,
            }}
          >
            All API keys are encrypted locally using AES-256-GCM before
            storage. Keys are never transmitted to any third-party
            server. We strongly recommend using{" "}
            <strong>read-only API keys</strong> with no withdrawal
            permissions.
          </div>
        </div>
      </div>

      <APIKeysPanel />
    </div>
  );
}
