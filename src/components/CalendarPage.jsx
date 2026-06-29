import { useState, useRef } from "react";
import { TODAY } from "../data";
import { fmtDate } from "../utils";
import ApptCard from "./ApptCard";

export default function CalendarPage({ data, user, openEdit, onQuickStatus }) {
  const [calDate,  setCalDate]  = useState(new Date(TODAY + "T00:00:00"));
  const [selected, setSelected] = useState(TODAY);
  const [calOpen,  setCalOpen]  = useState(true);
  const apptRef = useRef();

  const DAY_HDR   = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const first     = new Date(calDate.getFullYear(), calDate.getMonth(), 1);
  const last      = new Date(calDate.getFullYear(), calDate.getMonth() + 1, 0);
  const monthName = calDate.toLocaleDateString("en-IN", { month: "long", year: "numeric" });

  const cells = [];
  for (let i = 0; i < first.getDay(); i++) cells.push(null);
  for (let d = 1; d <= last.getDate(); d++) cells.push(d);

  const dayAppts = data.appointments.filter(a => a.date === selected && a.status !== "cancelled");
  const canBook  = !!openEdit;

  function selectDate(ds) {
    setSelected(ds);
    setCalOpen(false);
    setTimeout(() => apptRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  }

  function sendWhatsApp(appt) {
    const c = data.clients.find(x => x.id === appt.client_id);
    if (c) window.open(`https://wa.me/91${c.phone}?text=Hi ${c.name}, your appointment is on ${appt.date} at ${appt.time}. – LIMCA Mumbai`, "_blank");
  }

  return (
    <div>
      {/* Calendar toggle header */}
      <div className="cal-header" style={{ cursor: "pointer" }} onClick={() => setCalOpen(o => !o)}>
        <div className="cal-month-nav" onClick={e => e.stopPropagation()}>
          <button className="cal-nav-btn" onClick={() => setCalDate(p => new Date(p.getFullYear(), p.getMonth() - 1, 1))}>‹</button>
          <span className="cal-month" onClick={() => setCalOpen(o => !o)}>{monthName} {calOpen ? "▲" : "▼"}</span>
          <button className="cal-nav-btn" onClick={() => setCalDate(p => new Date(p.getFullYear(), p.getMonth() + 1, 1))}>›</button>
        </div>

        {calOpen && (
          <div className="cal-grid" onClick={e => e.stopPropagation()}>
            {DAY_HDR.map(d => <div key={d} className="cal-day-header">{d}</div>)}
            {cells.map((d, i) => {
              if (!d) return <div key={"e" + i} />;
              const ds = [calDate.getFullYear(), String(calDate.getMonth() + 1).padStart(2, "0"), String(d).padStart(2, "0")].join("-");
              const hasAppts = data.appointments.some(a => a.date === ds && a.status !== "cancelled");
              return (
                <div key={d} className={`cal-day ${ds === TODAY ? "today" : ""} ${ds === selected ? "selected" : ""}`}
                  onClick={() => selectDate(ds)}>
                  <span className="day-num">{d}</span>
                  {hasAppts && <div className="day-dot" />}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Appointments */}
      <div className="day-appts" ref={apptRef}>
        <div className="day-appts-title" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span>{fmtDate(selected)}</span>
          {!calOpen && <button onClick={() => setCalOpen(true)}
            style={{ fontSize: 12, color: "#006D77", fontWeight: 600, background: "none", border: "none", cursor: "pointer" }}>
            Show Calendar ▼
          </button>}
        </div>
        {dayAppts.length === 0 ? (
          <div className="empty-state" style={{ padding: "32px 0" }}>
            <div className="empty-icon">📭</div>
            <div className="empty-text">No appointments</div>
          </div>
        ) : (
          [...dayAppts].sort((a, b) => a.time.localeCompare(b.time)).map(a => (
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