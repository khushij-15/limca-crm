import { STATUS_META } from "../data";

export default function StatusBadge({ status }) {
  const m = STATUS_META[status] || STATUS_META.pending;
  return (
    <span className="status-badge" style={{ background: m.bg, color: m.color }}>
      {m.label}
    </span>
  );
}
