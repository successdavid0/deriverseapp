// ─── TRADE JOURNAL PAGE ─────────────────────────────────────────────────────
import { useTrades } from "../hooks/useTrades";
import { SectionHeader, TradeTable } from "../components/ui";

export default function TradeJournalPage({ onAnnotate }) {
  const { filteredTrades } = useTrades();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <SectionHeader
        title="Trade Journal"
        sub={`${filteredTrades.length} trades — click rows to annotate`}
      />
      <TradeTable trades={filteredTrades} onAnnotate={onAnnotate} />
    </div>
  );
}
