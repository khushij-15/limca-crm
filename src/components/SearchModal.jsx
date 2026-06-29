import { useState, useEffect, useRef } from "react";
import Modal from "./Modal";
import StatusBadge from "./StatusBadge";

export default function SearchModal({ data, onClose, openEdit }) {
  const [q, setQ] = useState("");
  const inp = useRef();
  useEffect(() => { setTimeout(() => inp.current?.focus(), 150); }, []);

  const clients = q.length >= 2 ? data.clients.filter(c =>
    c.name.toLowerCase().includes(q.toLowerCase()) || c.phone.includes(q)) : [];

  const appts = q.length >= 2 ? data.appointments.filter(a => {
    const c = data.clients.find(x => x.id === a.client_id);
    return c && (c.name.toLowerCase().includes(q.toLowerCase()) || c.phone.includes(q) || a.date.includes(q));
  }).slice(0, 6) : [];

  return (
    <Modal open onClose={onClose}>
      <div className="modal-title">🔍 Search</div>
      <div className="search-inp-wrap" style={{ marginBottom: 16 }}>
        <span className="search-icon">🔍</span>
        <input ref={inp} className="search-inp" value={q} onChange={e => setQ(e.target.value)} placeholder="Search clients, appointments..." />
      </div>
      {q.length < 2 && <div style={{ textAlign: "center", padding: "24px 0", color: "#718096" }}>Start typing to search...</div>}
      {q.length >= 2 && clients.length === 0 && appts.length === 0 && (
        <div style={{ textAlign: "center", padding: "24px 0", color: "#718096" }}>No results for "{q}"</div>
      )}
      {clients.length > 0 && <>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#718096", textTransform: "uppercase", marginBottom: 8 }}>Clients</div>
        {clients.map(c => (
          <div key={c.id} className="sri" style={{ border: "1.5px solid #E2E8F0", borderRadius: 10, marginBottom: 6 }} onClick={onClose}>
            <div className="sri-name">{c.name}</div>
            <div className="sri-phone">📞 {c.phone}</div>
          </div>
        ))}
      </>}
      {appts.length > 0 && <>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#718096", textTransform: "uppercase", margin: "14px 0 8px" }}>Appointments</div>
        {appts.map(a => {
          const c = data.clients.find(x => x.id === a.client_id);
          const s = data.services.find(x => x.id === a.service_id);
          return (
            <div key={a.id} className="sri" style={{ border: "1.5px solid #E2E8F0", borderRadius: 10, marginBottom: 6 }}
              onClick={() => { onClose(); openEdit(a); }}>
              <div className="sri-name">{c?.name} — {s?.name || "General"}</div>
              <div className="sri-phone" style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 3 }}>
                📅 {a.date} · ⏰ {a.time} · <StatusBadge status={a.status} />
              </div>
            </div>
          );
        })}
      </>}
    </Modal>
  );
}
