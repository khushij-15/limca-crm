import { initials } from "../utils";
import StatusBadge from "./StatusBadge";

function fmtPrice(val) {
  if (!val || String(val).toUpperCase() === "ND") return "ND";
  const n = parseFloat(val);
  return isNaN(n) ? "ND" : "₹" + n.toLocaleString("en-IN");
}

function getServiceNames(serviceIds, services) {
  if (!serviceIds || serviceIds.length === 0) return "🩺 Consultation";
  const names = serviceIds.map(id => {
    const s = services.find(x => x.id === id);
    return s ? `${s.icon} ${s.name}` : null;
  }).filter(Boolean);
  return names.length > 0 ? names.join(", ") : "🩺 Consultation";
}

function formatTime12Hour(time) {
  if (!time) return "";

  const [hours, minutes] = time.split(":");
  const h = parseInt(hours, 10);

  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 || 12;

  return `${hour12}:${minutes} ${period}`;
}

export default function ApptCard({ appt, data, editable, onEdit, onQuickStatus, onWhatsApp }) {
  const client = data.clients.find(c => c.id === appt.client_id);
  const staff  = appt.staff_id ? data.staff.find(s => s.id === appt.staff_id) : null;
  if (!client) return null;

  const isActive = appt.status !== "cancelled" && appt.status !== "noshow";
  const svcLabel = getServiceNames(appt.service_ids, data.services);
  const priceLabel = fmtPrice(appt.price);
  return (
    <div className="appt-card" style={{ opacity: isActive ? 1 : 0.65 }}>
      <div className="appt-top">
        <div className="appt-avatar">{initials(client.name)}</div>
        <div className="appt-info">
          <div className="appt-name">{client.name}</div>
          <div className="appt-service">{svcLabel}</div>
          <div style={{ fontSize: 12, color: "#718096", marginTop: 2 }}>
            👤 {staff ? staff.name : "Not Decided"}
            {" · "}
            💰 {priceLabel}
          </div>
          {appt.created_by && (
            <div style={{ fontSize: 11, color: "#83C5BE", marginTop: 2 }}>
              Booked by {appt.created_by}
            </div>
          )}
        </div>
        {editable && (
          <div className="appt-actions">
            <button className="appt-action-btn" style={{ background: "#DCF8C6" }}
              onClick={() => onWhatsApp(appt)} title="WhatsApp">💬</button>
            <button className="appt-action-btn" style={{ background: "#EBF5F6" }}
              onClick={() => onEdit(appt)} title="Edit">✏️</button>
          </div>
        )}
      </div>

      {/* Quick status — only for receptionist/admin */}
      {editable && isActive && (
        <div className="appt-quick-status">
          <button className="qs-btn cancel" onClick={() => onQuickStatus(appt.id, "cancelled")}>✕ Cancel</button>
          <button className="qs-btn noshow" onClick={() => onQuickStatus(appt.id, "noshow")}>👻 No-Show</button>
          {appt.status !== "completed" && (
            <button className="qs-btn done" onClick={() => onQuickStatus(appt.id, "completed")}>✓ Done</button>
          )}
        </div>
      )}

      <div className="appt-bottom">
        <span className="appt-time">
  ⏰ {formatTime12Hour(appt.time)}
</span>
        <StatusBadge status={appt.status} />
      </div>
    </div>
  );
}
