// ─── SKELETON LOADING COMPONENTS ─────────────────────────────────────────────
// Reusable skeleton primitives that pulse to indicate loading state.

import { useTheme } from "../../hooks/useTheme";

function SkeletonPulse({ style, ...props }) {
  const { T } = useTheme();
  return (
    <div
      style={{
        background: `linear-gradient(90deg, ${T.border}00 0%, ${T.border} 50%, ${T.border}00 100%)`,
        backgroundSize: "200% 100%",
        animation: "shimmer 1.5s ease-in-out infinite",
        borderRadius: 8,
        ...style,
      }}
      {...props}
    />
  );
}

export function SkeletonCard({ height = 130 }) {
  const { T } = useTheme();
  return (
    <div
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 14,
        padding: "16px 18px",
        display: "flex",
        flexDirection: "column",
        gap: 10,
        height,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <SkeletonPulse style={{ width: 80, height: 12 }} />
        <SkeletonPulse style={{ width: 20, height: 20, borderRadius: 6 }} />
      </div>
      <SkeletonPulse style={{ width: "60%", height: 24 }} />
      <SkeletonPulse style={{ width: "40%", height: 10 }} />
      <SkeletonPulse style={{ width: "100%", height: 32, marginTop: "auto" }} />
    </div>
  );
}

export function SkeletonChart({ height = 200 }) {
  const { T } = useTheme();
  return (
    <div
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 16,
        padding: 20,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <SkeletonPulse style={{ width: 3, height: 22 }} />
          <SkeletonPulse style={{ width: 160, height: 16 }} />
        </div>
        <SkeletonPulse style={{ width: 200, height: 10 }} />
        <SkeletonPulse style={{ width: "100%", height, borderRadius: 10 }} />
      </div>
    </div>
  );
}

export function SkeletonTable() {
  const { T } = useTheme();
  return (
    <div
      style={{
        borderRadius: 14,
        border: `1px solid ${T.border}`,
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: T.surfaceAlt,
          padding: "12px 16px",
          display: "flex",
          gap: 16,
          borderBottom: `1px solid ${T.border}`,
        }}
      >
        {Array.from({ length: 8 }, (_, i) => (
          <SkeletonPulse
            key={i}
            style={{ width: 60 + Math.random() * 30, height: 10, flex: i < 2 ? "none" : 1 }}
          />
        ))}
      </div>
      {/* Rows */}
      {Array.from({ length: 8 }, (_, i) => (
        <div
          key={i}
          style={{
            background: i % 2 === 0 ? T.surface : T.surfaceAlt,
            padding: "12px 16px",
            display: "flex",
            gap: 16,
            alignItems: "center",
          }}
        >
          <SkeletonPulse style={{ width: 56, height: 12 }} />
          <SkeletonPulse style={{ width: 68, height: 14 }} />
          <SkeletonPulse style={{ width: 48, height: 20, borderRadius: 20 }} />
          <SkeletonPulse style={{ flex: 1, height: 12 }} />
          <SkeletonPulse style={{ flex: 1, height: 12 }} />
          <SkeletonPulse style={{ flex: 1, height: 12 }} />
          <SkeletonPulse style={{ width: 50, height: 12 }} />
          <SkeletonPulse style={{ width: 60, height: 22, borderRadius: 6 }} />
        </div>
      ))}
      {/* Footer */}
      <div
        style={{
          background: T.surfaceAlt,
          padding: "12px 16px",
          display: "flex",
          justifyContent: "space-between",
          borderTop: `1px solid ${T.border}`,
        }}
      >
        <SkeletonPulse style={{ width: 70, height: 12 }} />
        <div style={{ display: "flex", gap: 6 }}>
          {Array.from({ length: 5 }, (_, i) => (
            <SkeletonPulse key={i} style={{ width: 28, height: 28, borderRadius: 6 }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function SkeletonRow({ width = "100%", height = 14 }) {
  return <SkeletonPulse style={{ width, height }} />;
}

export function SkeletonPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Header skeleton */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <SkeletonPulse style={{ width: 3, height: 22 }} />
          <SkeletonPulse style={{ width: 180, height: 18 }} />
        </div>
        <SkeletonPulse style={{ width: 220, height: 12, marginLeft: 13 }} />
      </div>

      {/* Stat cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))",
          gap: 14,
        }}
      >
        {Array.from({ length: 8 }, (_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>

      {/* Chart skeleton */}
      <SkeletonChart height={200} />

      {/* Two-col skeleton */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <SkeletonChart height={160} />
        <SkeletonChart height={160} />
      </div>
    </div>
  );
}
