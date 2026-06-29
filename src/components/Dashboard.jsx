import { TODAY } from "../data";
import { fmtDate } from "../utils";
import ApptCard from "./ApptCard";

export default function Dashboard({ data, user, setPage, openBooking, openEdit, onQuickStatus }) {
  const appts = data.appointments.filter(a => a.date === TODAY);
  const total     = appts.length;
  const upcoming  = appts.filter(a => a.status === "confirmed" || a.status === "pending").length;
  const completed = appts.filter(a => a.status === "completed").length;
  const todayRev  = appts
    .filter(a => a.status === "completed" && a.price && String(a.price).toUpperCase() !== "ND")
    .reduce((s, a) => s + (parseFloat(a.price) || 0), 0);

  function sendWhatsApp(appt) {
    const c = data.clients.find(x => x.id === appt.client_id);
    if (c) window.open(`https://wa.me/91${c.phone}?text=Hi ${c.name}, your appointment is on ${appt.date} at ${appt.time}. – LIMCA Mumbai`, "_blank");
  }

  const canBook = !!openBooking;

  return (
    <div>
      <div className="dash-hero">
        <div className="dash-date">📅 {fmtDate(TODAY)}</div>
        <div className="dash-greeting">Hello, {user.name.split(" ")[0]} 👋</div>
        <div className="stats-row">
          <div className="stat-card"><div className="stat-num">{total}</div><div className="stat-lbl">Today</div></div>
          <div className="stat-card"><div className="stat-num">{upcoming}</div><div className="stat-lbl">Upcoming</div></div>
          <div className="stat-card"><div className="stat-num">{completed}</div><div className="stat-lbl">Done</div></div>
        </div>
      </div>

      {canBook && (
        <div style={{ padding: "16px 20px 0" }}>
          <div className="quick-actions">
            <button className="qa-btn primary" onClick={openBooking}>
              <span className="qa-icon">📋</span>
              <div className="qa-text"><strong>New Booking</strong><span>Under 30 seconds</span></div>
            </button>
            <button className="qa-btn secondary" onClick={() => setPage("calendar")}>
              <span className="qa-icon">📅</span>
              <div className="qa-text"><strong>Calendar</strong><span>View all dates</span></div>
            </button>
          </div>
        </div>
      )}

      {todayRev > 0 && (
        <div className="section" style={{ paddingBottom: 0 }}>
          <div className="revenue-card">
            <div className="revenue-label">Today's Revenue</div>
            <div className="revenue-amt">₹{todayRev.toLocaleString("en-IN")}</div>
            <div className="revenue-sub">{completed} completed session{completed !== 1 ? "s" : ""}</div>
          </div>
        </div>
      )}

      <div className="section">
        <div className="section-header">
          <span className="section-title">Today's Appointments</span>
          <button className="section-link" onClick={() => setPage("calendar")}>See all →</button>
        </div>
        {appts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <div className="empty-text">No appointments today</div>
            <div className="empty-sub">{canBook ? "Tap + to book one" : "Check back later"}</div>
          </div>
        ) : (
          [...appts].sort((a, b) => a.time.localeCompare(b.time)).map(a => (
            <ApptCard key={a.id} appt={a} data={data}
              editable={canBook}
              onEdit={openEdit || (() => {})}
              onQuickStatus={onQuickStatus || (() => {})}
              onWhatsApp={sendWhatsApp}
            />
          ))
        )}
      </div>
    </div>
  );
}
