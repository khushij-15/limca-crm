import { useState } from "react";
import { TODAY, STATUS_META } from "../data";
import { fmtDate } from "../utils";

const STEPS = [
  { n: 1, label: "Client" },
  { n: 2, label: "Date & Time" },
  { n: 3, label: "Services" },
  { n: 4, label: "Confirm" },
];

// Price validation: must be a positive number OR exactly "ND"
function validatePrice(val) {
  if (val.trim().toUpperCase() === "ND") return true;
  const n = parseFloat(val);
  return !isNaN(n) && n >= 0;
}

function fmtPrice(val) {
  if (!val || val.toString().toUpperCase() === "ND") return "ND";
  return "₹" + Number(val).toLocaleString("en-IN");
}

function StepDots({ step }) {
  return (
    <div className="step-indicator">
      {STEPS.map((s, i) => (
        <span key={s.n} style={{ display: "contents" }}>
          {i > 0 && <div className={`step-line ${step > s.n - 1 ? "done" : ""}`} />}
          <div className={`step-dot ${step > s.n ? "done" : step === s.n ? "active" : "pend"}`}>
            {step > s.n ? "✓" : s.n}
          </div>
        </span>
      ))}
    </div>
  );
}

export default function BookingModal({ data, user, editAppt, onAdd, onSave, onAddClient, onClose }) {
  const isEdit = !!editAppt;

  // service_ids stored as array; default to empty (user must pick)
  const [step,       setStep]     = useState(isEdit ? "edit" : 1);
  const [clientId,   setClient]   = useState(editAppt?.client_id || null);
  const [serviceIds, setSvcIds]   = useState(editAppt?.service_ids || []);
  const [staffId,    setStaff]    = useState(editAppt?.staff_id || "__nd__"); // "__nd__" = Not Decided
  const [date,       setDate]     = useState(editAppt?.date || TODAY);
  const [time,       setTime]     = useState(editAppt?.time || "09:00");
  const [price,      setPrice]    = useState(editAppt?.price ?? "ND");
  const [priceErr,   setPriceErr] = useState("");
  const [notes,      setNotes]    = useState(editAppt?.notes || "");
  const [status,     setStatus]   = useState(editAppt?.status || "confirmed");
  const [clientQ,    setClientQ]  = useState(editAppt ? (data.clients.find(c => c.id === editAppt.client_id)?.name || "") : "");
  const [showDrop,   setShowDrop] = useState(false);
  const [newCli,     setNewCli]   = useState(null);
  const [done,       setDone]     = useState(false);
  const [saving,     setSaving]   = useState(false);

  const client = clientId ? data.clients.find(c => c.id === clientId) : null;

  // helpers
  function toggleSvc(id) {
    setSvcIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }

  function getServiceNames() {
    if (!serviceIds || serviceIds.length === 0) return "Consultation";
    return serviceIds.map(id => {
      const s = data.services.find(x => x.id === id);
      return s ? s.name : "";
    }).filter(Boolean).join(", ");
  }

  function selectClient(c) {
    setClient(c.id); setClientQ(c.name); setShowDrop(false); setNewCli(null);
    if (!isEdit) setStep(2);
  }

  async function addNewClient() {
    if (!newCli?.name?.trim() || !newCli?.phone?.trim()) return;
    setSaving(true);
    const c = await onAddClient({ name: newCli.name.trim(), phone: newCli.phone.trim(), notes: "" });
    setSaving(false);
    if (!c) return;
    setClient(c.id); setClientQ(c.name); setNewCli(null);
    if (!isEdit) setStep(2);
  }

  function checkPrice() {
    const v = price.trim().toUpperCase();
    if (!v) { setPriceErr("Enter a number or ND"); return false; }
    if (v === "ND") { setPriceErr(""); return true; }
    if (isNaN(parseFloat(v)) || parseFloat(v) < 0) { setPriceErr("Enter a valid number or ND"); return false; }
    setPriceErr(""); return true;
  }

  async function confirm() {
    if (!clientId || !time) return;
    if (!checkPrice()) return;
    setSaving(true);
    const finalPrice = price.trim().toUpperCase() === "ND" ? "ND" : String(parseFloat(price.trim()));
    const row = {
      client_id:   clientId,
      service_ids: serviceIds.length > 0 ? serviceIds : [],   // empty = Consultation
      staff_id:    staffId === "__nd__" ? null : staffId,
      date, time,
      price:       finalPrice,
      status, notes,
      created_by:  user.receptionistName || user.name,
    };
    if (isEdit) await onSave(editAppt.id, row);
    else        await onAdd(row);
    setSaving(false);
    setDone(true);
  }

  if (done) return (
    <div className="success-screen">
      <div className="success-icon">✅</div>
      <div className="success-title">{isEdit ? "Appointment Updated!" : "Booking Confirmed!"}</div>
      <div className="success-sub">{client?.name}<br />{getServiceNames()} · {date} at {time}</div>
      <button className="btn-book" style={{ maxWidth: 280 }} onClick={onClose}>Done</button>
    </div>
  );

  // ── EDIT MODE ─────────────────────────────────────────────────────────────
  if (isEdit) return (
    <div className="booking-modal">
      <div className="modal-title">Edit Appointment</div>

      <div className="inp-group"><label>Status</label>
        <select className="status-select" value={status} onChange={e => setStatus(e.target.value)}>
          {Object.entries(STATUS_META).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
      </div>

      <div className="inp-group"><label>Date</label>
        <input type="date" className="date-inp" value={date} onChange={e => setDate(e.target.value)} />
      </div>

      <div className="inp-group"><label>Time</label>
        <input type="time" className="time-inp" value={time} onChange={e => setTime(e.target.value)} />
      </div>

      <div className="inp-group">
        <label>Services — select one or more (default: Consultation)</label>
        <div className="service-grid">
          {data.services.map(s => (
            <div key={s.id} className={`service-card ${serviceIds.includes(s.id) ? "sel" : ""}`}
              onClick={() => toggleSvc(s.id)}>
              <div className="svc-icon">{s.icon}</div>
              <div className="svc-name">{s.name}</div>
              <div className="svc-dur">⏱ {s.duration} min</div>
            </div>
          ))}
        </div>
        {serviceIds.length === 0 && (
          <div style={{ fontSize: 12, color: "#718096", marginTop: 6 }}>None selected → defaults to Consultation</div>
        )}
      </div>

      <div className="inp-group">
        <label>Therapist</label>
        <select className="status-select" value={staffId} onChange={e => setStaff(e.target.value)}>
          <option value="__nd__">Not Decided</option>
          {data.staff.map(s => <option key={s.id} value={s.id}>{s.name} · {s.role}</option>)}
        </select>
      </div>

      <div className="inp-group">
        <label>Price (₹ or type ND)</label>
        <input className="inp price-inp" value={price}
          onChange={e => { setPrice(e.target.value); setPriceErr(""); }}
          onBlur={checkPrice}
          placeholder="e.g. 1500 or ND" />
        {priceErr && <div style={{ color: "#E53E3E", fontSize: 12, marginTop: 4 }}>⚠️ {priceErr}</div>}
      </div>

      <div className="inp-group"><label>Notes</label>
        <textarea className="inp" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Optional notes..." />
      </div>

      <button className="btn-book" onClick={confirm} disabled={saving}>{saving ? "Saving…" : "Save Changes"}</button>
    </div>
  );

  // ── NEW BOOKING ───────────────────────────────────────────────────────────
  return (
    <div className="booking-modal">
      <StepDots step={step} />

      {/* STEP 1 — Client */}
      {step === 1 && <>
        <div className="step-title">Who is the client?</div>
        <div className="step-sub">Search your client list or add a new one</div>
        <div className="client-search">
          <div className="inp-group">
            <label>Search by name or phone</label>
            <input className="inp" value={clientQ} placeholder="Type to search..." autoFocus
              onChange={e => { setClientQ(e.target.value); setShowDrop(true); setClient(null); }}
              onFocus={() => setShowDrop(true)} />
            {showDrop && clientQ.length >= 1 && (
              <div className="search-results">
                {data.clients
                  .filter(c => c.name.toLowerCase().includes(clientQ.toLowerCase()) || c.phone.includes(clientQ))
                  .map(c => (
                    <div key={c.id} className="sri" onClick={() => selectClient(c)}>
                      <div className="sri-name">{c.name}</div>
                      <div className="sri-phone">📞 {c.phone}</div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>

        {!newCli ? (
          <button className="btn-add-new" onClick={() => { setNewCli({ name: "", phone: "" }); setShowDrop(false); }}>
            ➕ Add New Client
          </button>
        ) : (
          <div className="new-client-form">
            <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 12, color: "#006D77" }}>➕ New Client</div>
            <div className="inp-group"><label>Name *</label>
              <input className="inp" value={newCli.name} autoFocus
                onChange={e => setNewCli({ ...newCli, name: e.target.value })} placeholder="Full name" /></div>
            <div className="inp-group"><label>Phone *</label>
              <input className="inp" type="tel" inputMode="numeric" pattern="[0-9]*"
                value={newCli.phone}
                onChange={e => setNewCli({ ...newCli, phone: e.target.value.replace(/\D/g, "") })}
                placeholder="Mobile number" maxLength={10} /></div>
            <button className="btn-primary" onClick={addNewClient} disabled={saving}>
              {saving ? "Adding…" : "Add & Continue →"}
            </button>
            <button className="ghost-btn" onClick={() => setNewCli(null)}>Cancel</button>
          </div>
        )}

        {clientId && !newCli && (
          <button className="btn-book" style={{ marginTop: 16 }} onClick={() => setStep(2)}>
            Continue with {client?.name} →
          </button>
        )}
      </>}

      {/* STEP 2 — Date & Time */}
      {step === 2 && <>
        <button className="btn-back" onClick={() => setStep(1)}>← Back</button>
        <div className="step-title">Date & Time</div>
        <div className="step-sub">Multiple bookings at the same time are allowed.</div>
        <div className="inp-group"><label>Date</label>
          <input type="date" className="date-inp" value={date} onChange={e => setDate(e.target.value)} />
        </div>
        <div className="inp-group"><label>Time</label>
          <input type="time" className="time-inp" value={time} onChange={e => setTime(e.target.value)} />
          <div className="time-hint">📌 No slot restrictions</div>
        </div>
        <button className="btn-book" disabled={!time} style={{ marginTop: 8 }} onClick={() => setStep(3)}>
          Continue →
        </button>
      </>}

      {/* STEP 3 — Services, Staff, Price */}
      {step === 3 && <>
        <button className="btn-back" onClick={() => setStep(2)}>← Back</button>
        <div className="step-title">Services, Therapist & Price</div>

        {/* Multiple service selection */}
        <div className="inp-group">
          <label>Services — select one or more</label>
          <div style={{ fontSize: 12, color: "#718096", marginBottom: 8 }}>
            Leave all unselected to default to Consultation
          </div>
          <div className="service-grid">
            {data.services.map(s => (
              <div key={s.id} className={`service-card ${serviceIds.includes(s.id) ? "sel" : ""}`}
                onClick={() => toggleSvc(s.id)}>
                <div className="svc-icon">{s.icon}</div>
                <div className="svc-name">{s.name}</div>
                <div className="svc-dur">⏱ {s.duration} min</div>
                {serviceIds.includes(s.id) && (
                  <div style={{ fontSize: 11, color: "#006D77", fontWeight: 700, marginTop: 4 }}>✓ Selected</div>
                )}
              </div>
            ))}
          </div>
          {serviceIds.length > 0 && (
            <div style={{ fontSize: 12, color: "#006D77", fontWeight: 600, marginTop: 8 }}>
              Selected: {getServiceNames()}
            </div>
          )}
        </div>

        {/* Staff — required, default Not Decided */}
        <div className="inp-group">
          <label>Therapist</label>
          <select className="status-select" value={staffId} onChange={e => setStaff(e.target.value)}>
            <option value="__nd__">Not Decided</option>
            {data.staff.map(s => (
              <option key={s.id} value={s.id}>{s.name} · {s.role}</option>
            ))}
          </select>
        </div>

        {/* Price — required, number or ND */}
        <div className="inp-group">
          <label>Price *</label>
          <input className="inp price-inp" value={price}
            onChange={e => { setPrice(e.target.value); setPriceErr(""); }}
            onBlur={checkPrice}
            placeholder="Enter amount (e.g. 1500) or type ND" />
          <div style={{ fontSize: 12, color: priceErr ? "#E53E3E" : "#718096", marginTop: 4 }}>
            {priceErr ? `⚠️ ${priceErr}` : "Enter a number or ND (Not Decided)"}
          </div>
        </div>

        <button className="btn-book" style={{ marginTop: 8 }} onClick={() => {
          if (!checkPrice()) return;
          setStep(4);
        }}>
          Continue →
        </button>
      </>}

      {/* STEP 4 — Confirm */}
      {step === 4 && <>
        <button className="btn-back" onClick={() => setStep(3)}>← Back</button>
        <div className="step-title">Confirm Booking</div>
        <div className="booking-summary">
          <div className="summary-row">
            <span className="summary-label">Client</span>
            <span className="summary-value">{client?.name}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Phone</span>
            <span className="summary-value">📞 {client?.phone}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Date</span>
            <span className="summary-value">{fmtDate(date)}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Time</span>
            <span className="summary-value">{time}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Services</span>
            <span className="summary-value">{serviceIds.length === 0 ? "Consultation (default)" : getServiceNames()}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Therapist</span>
            <span className="summary-value">
              {staffId === "__nd__" ? "Not Decided" : data.staff.find(s => s.id === staffId)?.name || "Not Decided"}
            </span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Price</span>
            <span className="summary-value" style={{ color: price.toUpperCase() === "ND" ? "#718096" : "#006D77", fontWeight: 800 }}>
              {price.toUpperCase() === "ND" ? "ND (Not Decided)" : `₹${parseFloat(price).toLocaleString("en-IN")}`}
            </span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Booked by</span>
            <span className="summary-value">{user.receptionistName || user.name}</span>
          </div>
        </div>
        <div className="inp-group"><label>Notes (optional)</label>
          <textarea className="inp" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Any special instructions..." />
        </div>
        <button className="btn-book" onClick={confirm} disabled={saving}>
          {saving ? "Booking…" : "Confirm Booking ✓"}
        </button>
      </>}
    </div>
  );
}
