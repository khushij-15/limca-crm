import { useState, useEffect, useCallback } from "react";
import { TODAY, STATUS_META } from "./data";
import { initials } from "./utils";
import * as DB from "./db";
import CSS from "./styles";

import Modal             from "./components/Modal";
import { Toast, useToast } from "./components/Toast";
import BookingModal      from "./components/BookingModal";
import SearchModal       from "./components/SearchModal";
import Dashboard         from "./components/Dashboard";
import CalendarPage      from "./components/CalendarPage";
import ClientsPage       from "./components/ClientsPage";
import AdminPage         from "./components/AdminPage";

const EMPTY_DATA = { staff: [], services: [], clients: [], appointments: [], receptionists: [] };

export default function App() {
  const [splash,    setSplash]   = useState(true);
  const [user,      setUser]     = useState(null);
  const [data,      setData]     = useState(EMPTY_DATA);
  const [loading,   setLoading]  = useState(false);
  const [page,      setPage]     = useState("dashboard");
  const [modal,     setModal]    = useState(null);
  const { toast, showToast }     = useToast();

  const [loginRole, setLoginRole] = useState("admin");
  const [loginPass, setLoginPass] = useState("");
  const [selRecep,  setSelRecep]  = useState(null);
  const [adminCfg,  setAdminCfg]  = useState({ admin_name: "Dr Priya Lotwani", clinic_name: "LIMCA Mumbai" });

  // Splash
  useEffect(() => {
    const t = setTimeout(() => setSplash(false), 1800);
    return () => clearTimeout(t);
  }, []);

  // Restore session on refresh
  useEffect(() => {
    const saved = sessionStorage.getItem("limca_user");
    if (saved) { try { setUser(JSON.parse(saved)); } catch {} }
  }, []);

  // Save session on user change
  useEffect(() => {
    if (user) sessionStorage.setItem("limca_user", JSON.stringify(user));
  }, [user]);

  // Load admin config + all data needed for login screen
  useEffect(() => {
    async function init() {
      const [cfg, recs, appts, clients, services] = await Promise.all([
        DB.fetchAdminSettings(),
        DB.fetchReceptionists(),
        DB.fetchAppointments(),
        DB.fetchClients(),
        DB.fetchServices(),
      ]);
      if (cfg.data) setAdminCfg(cfg.data);
      setData(prev => ({
        ...prev,
        receptionists: recs.data      || [],
        appointments:  appts.data     || [],
        clients:       clients.data   || [],
        services:      services.data  || [],
      }));
    }
    init();
  }, []);

  // Load ALL data after login
  const loadAll = useCallback(async () => {
    setLoading(true);
    const [staff, services, clients, appointments, receptionists] = await Promise.all([
      DB.fetchStaff(),
      DB.fetchServices(),
      DB.fetchClients(),
      DB.fetchAppointments(),
      DB.fetchReceptionists(),
    ]);
    setData({
      staff:         staff.data         || [],
      services:      services.data      || [],
      clients:       clients.data       || [],
      appointments:  appointments.data  || [],
      receptionists: receptionists.data || [],
    });
    setLoading(false);
  }, []);

  useEffect(() => { if (user) loadAll(); }, [user, loadAll]);

  // Auth
  async function doLogin() {
    if (loginRole === "admin") {
      const { data: cfg } = await DB.fetchAdminSettings();
      if (!cfg || loginPass !== cfg.password_hash) {
        showToast("Wrong password", "error"); return;
      }
      setAdminCfg(cfg);
      setUser({ name: cfg.admin_name, role: "admin" });
    } else if (loginRole === "receptionist") {
      if (!selRecep) { showToast("Select your name", "error"); return; }
      setUser({ name: selRecep, role: "receptionist", receptionistName: selRecep });
    } else {
      setUser({ name: "Staff", role: "staff" });
    }
  }

  function doLogout() {
    sessionStorage.removeItem("limca_user");
    setUser(null); setLoginPass(""); setSelRecep(null);
    setPage("dashboard"); setModal(null);
  }

  // Data helpers
  async function addAppt(row) {
    const { data: appt, error } = await DB.insertAppointment(row);
    if (error) { showToast("❌ " + error.message, "error"); return; }
    setData(prev => ({ ...prev, appointments: [appt, ...prev.appointments] }));
    showToast("✅ Appointment booked!", "success");
  }

  async function saveAppt(id, row) {
    const { data: appt, error } = await DB.updateAppointment(id, row);
    if (error) { showToast("❌ " + error.message, "error"); return; }
    setData(prev => ({ ...prev, appointments: prev.appointments.map(a => a.id === id ? appt : a) }));
    showToast("✅ Updated!", "success");
  }

  async function quickStatus(id, status) {
    const { data: appt, error } = await DB.updateAppointment(id, { status });
    if (error) { showToast("❌ " + error.message, "error"); return; }
    setData(prev => ({ ...prev, appointments: prev.appointments.map(a => a.id === id ? appt : a) }));
    const msgs = { cancelled: "Cancelled", noshow: "Marked No-Show", completed: "Marked Done", confirmed: "Confirmed" };
    showToast(msgs[status] || "Updated", status === "cancelled" ? "error" : "success");
  }

  async function addClient(row) {
    const { data: c, error } = await DB.insertClient(row);
    if (error) { showToast("❌ " + error.message, "error"); return null; }
    setData(prev => ({ ...prev, clients: [...prev.clients, c].sort((a, b) => a.name.localeCompare(b.name)) }));
    return c;
  }

  async function bulkAddClients(rows) {
    const { data: cs, error } = await DB.insertClients(rows);
    if (error) { showToast("❌ " + error.message, "error"); return 0; }
    setData(prev => ({ ...prev, clients: [...prev.clients, ...cs].sort((a, b) => a.name.localeCompare(b.name)) }));
    return cs.length;
  }

  async function saveClient(id, row) {
    const { data: c, error } = await DB.updateClient(id, row);
    if (error) { showToast("❌ " + error.message, "error"); return; }
    setData(prev => ({ ...prev, clients: prev.clients.map(x => x.id === id ? c : x) }));
    showToast("✅ Client updated!", "success");
  }

  async function addStaff(row) {
    const { data: s, error } = await DB.insertStaff(row);
    if (error) { showToast("❌ " + error.message, "error"); return; }
    setData(prev => ({ ...prev, staff: [...prev.staff, s].sort((a, b) => a.name.localeCompare(b.name)) }));
    showToast("✅ Staff added!", "success");
  }

  async function saveStaff(id, row) {
    const { data: s, error } = await DB.updateStaff(id, row);
    if (error) { showToast("❌ " + error.message, "error"); return; }
    setData(prev => ({ ...prev, staff: prev.staff.map(x => x.id === id ? s : x) }));
    showToast("✅ Staff updated!", "success");
  }

  async function removeStaff(id) {
    const { error } = await DB.deleteStaff(id);
    if (error) { showToast("❌ " + error.message, "error"); return; }
    setData(prev => ({ ...prev, staff: prev.staff.filter(s => s.id !== id) }));
    showToast("Staff removed", "error");
  }

  async function addService(row) {
    const { data: s, error } = await DB.insertService(row);
    if (error) { showToast("❌ " + error.message, "error"); return; }
    setData(prev => ({ ...prev, services: [...prev.services, s] }));
    showToast("✅ Service added!", "success");
  }

  async function saveService(id, row) {
    const { data: s, error } = await DB.updateService(id, row);
    if (error) { showToast("❌ " + error.message, "error"); return; }
    setData(prev => ({ ...prev, services: prev.services.map(x => x.id === id ? s : x) }));
    showToast("✅ Service updated!", "success");
  }

  async function removeService(id) {
    const { error } = await DB.deleteService(id);
    if (error) { showToast("❌ " + error.message, "error"); return; }
    setData(prev => ({ ...prev, services: prev.services.filter(s => s.id !== id) }));
    showToast("Service removed", "error");
  }

  async function addReceptionist(row) {
    const { data: r, error } = await DB.insertReceptionist(row);
    if (error) { showToast("❌ " + error.message, "error"); return; }
    setData(prev => ({ ...prev, receptionists: [...prev.receptionists, r] }));
    showToast("✅ Receptionist added!", "success");
  }

  async function saveReceptionist(id, row) {
    const { data: r, error } = await DB.updateReceptionist(id, row);
    if (error) { showToast("❌ " + error.message, "error"); return; }
    setData(prev => ({ ...prev, receptionists: prev.receptionists.map(x => x.id === id ? r : x) }));
    showToast("✅ Updated!", "success");
  }

  async function removeReceptionist(id) {
    const { error } = await DB.deleteReceptionist(id);
    if (error) { showToast("❌ " + error.message, "error"); return; }
    setData(prev => ({ ...prev, receptionists: prev.receptionists.filter(r => r.id !== id) }));
    showToast("Receptionist removed", "error");
  }

  async function saveAdminProfile(row) {
    const { data: cfg, error } = await DB.updateAdminSettings(row);
    if (error) { showToast("❌ " + error.message, "error"); return; }
    setAdminCfg(cfg);
    setUser(prev => ({ ...prev, name: cfg.admin_name }));
    showToast("✅ Profile updated!", "success");
  }

  const canBook = user?.role === "admin" || user?.role === "receptionist";

  const NAV = [
    { id: "dashboard", icon: "🏠", label: "Home" },
    { id: "calendar",  icon: "📅", label: "Calendar" },
    ...(canBook ? [{ id: "_fab", icon: "➕", label: "Book", fab: true }] : []),
    { id: "clients",   icon: "👥", label: "Clients" },
    { id: "admin",     icon: user?.role === "admin" ? "⚙️" : "👤", label: user?.role === "admin" ? "Admin" : "Profile" },
  ];

  // ── Splash ──────────────────────────────────────────────────────────────────
  if (splash) return (
    <>
      <style>{CSS}</style>
      <div className="crm-root">
        <div className="splash">
          <div className="splash-logo"><span>LM</span></div>
          <h1>{adminCfg.clinic_name}</h1>
          <p>Appointment Manager</p>
          <div className="splash-bar" />
        </div>
      </div>
    </>
  );

  // ── Login ───────────────────────────────────────────────────────────────────
  if (!user) {
    const todayAppts = data.appointments
      .filter(a => a.date === TODAY && a.status !== "cancelled")
      .sort((a, b) => a.time.localeCompare(b.time));

    return (
      <>
        <style>{CSS}</style>
        <div className="crm-root">
          <Toast toast={toast} />
          <div className="login-screen">
            <div className="login-header">
              <div className="login-logo"><span>LM</span></div>
              <h1>{adminCfg.clinic_name}</h1>
              <p>Clinic Appointment Manager</p>
            </div>
            <div className="login-card">
              <h2>Welcome 👋</h2>
              <p>Select your role to continue</p>

              {/* Today's appointments — shown first */}
              {todayAppts.length > 0 && (
                <div style={{ marginBottom: 20, marginTop: 8 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#4A5568", marginBottom: 10 }}>
                    📅 Today's Appointments ({todayAppts.length})
                  </div>
                  {todayAppts.map(a => {
                    const c = data.clients.find(x => x.id === a.client_id);
                    const svcIds = a.service_ids || [];
                    const svcName = svcIds.length > 0
                      ? svcIds.map(id => data.services.find(s => s.id === id)?.name).filter(Boolean).join(", ")
                      : "Consultation";
                    if (!c) return null;
                    return (
                      <div key={a.id} style={{
                        background: "#F8F4EF", borderRadius: 10, padding: "10px 14px",
                        marginBottom: 8, display: "flex", alignItems: "center", justifyContent: "space-between"
                      }}>
                        <div>
                          <div style={{ fontSize: 14, fontWeight: 700 }}>{c.name}</div>
                          <div style={{ fontSize: 12, color: "#718096" }}>{svcName}</div>
                        </div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: "#006D77" }}>⏰ {a.time}</div>
                      </div>
                    );
                  })}
                  <div style={{ height: 1, background: "#E2E8F0", margin: "16px 0" }} />
                </div>
              )}

              {/* Role selector */}
              <div style={{ marginBottom: 22 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: "#4A5568", marginBottom: 8, display: "block" }}>
                  I am a
                </label>
                <div className="role-grid">
                  {[["admin","👑","Super Admin"],["receptionist","🗂️","Receptionist"],["staff","💆","Staff"]].map(([r,ic,lb]) => (
                    <div key={r} className={`role-btn ${loginRole === r ? "sel" : ""}`}
                      onClick={() => {
                        if (r === "staff") {
                          setUser({ name: "Staff", role: "staff" });
                          return;
                        }
                        setLoginRole(r);
                        setSelRecep(null);
                      }}>
                      <div className="role-icon">{ic}</div>
                      <div className="role-name">{lb}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Admin password */}
              {loginRole === "admin" && (
                <div className="inp-group">
                  <label>Password</label>
                  <input className="inp" type="password" value={loginPass}
                    onChange={e => setLoginPass(e.target.value)}
                    placeholder="Enter admin password"
                    onKeyDown={e => e.key === "Enter" && doLogin()} />
                </div>
              )}

              {/* Receptionist name picker */}
              {loginRole === "receptionist" && (
                <div className="inp-group">
                  <label>Select your name</label>
                  <div className="staff-list">
                    {data.receptionists.length === 0 ? (
                      <div style={{ color: "#718096", fontSize: 13, padding: 12 }}>
                        No receptionists added yet. Admin can add them.
                      </div>
                    ) : (
                      data.receptionists.map(r => (
                        <div key={r.id} className={`staff-card ${selRecep === r.name ? "sel" : ""}`}
                          onClick={() => {
                            setSelRecep(r.name);
                            setUser({ name: r.name, role: "receptionist", receptionistName: r.name });
                          }}>
                          <div className="staff-avt" style={{ background: "#805AD5" }}>{initials(r.name)}</div>
                          <div style={{ fontWeight: 700, fontSize: 15 }}>{r.name}</div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* Staff info */}
              {loginRole === "staff" && (
                <div style={{ background: "#EBF5F6", borderRadius: 10, padding: 14, marginBottom: 16, fontSize: 13, color: "#4A5568" }}>
                  💆 Staff can view all appointments. Booking is done by reception.
                </div>
              )}

              {/* Sign in button — only for admin */}
              {loginRole === "admin" && (
                <button className="btn-primary" onClick={doLogin}>Sign In →</button>
              )}
            </div>
          </div>
        </div>
      </>
    );
  }

  // ── Loading ─────────────────────────────────────────────────────────────────
  if (loading) return (
    <>
      <style>{CSS}</style>
      <div className="crm-root">
        <div className="splash">
          <div className="splash-logo"><span>LM</span></div>
          <p style={{ color: "#83C5BE", marginTop: 20 }}>Loading…</p>
          <div className="splash-bar" />
        </div>
      </div>
    </>
  );

  // ── Main App ────────────────────────────────────────────────────────────────
  return (
    <>
      <style>{CSS}</style>
      <div className="crm-root">
        <Toast toast={toast} />

        {/* Top nav — back button always visible */}
        <div className="topnav">
          <div className="topnav-left">
            <button className="icon-btn"
              onClick={() => { if (page !== "dashboard") setPage("dashboard"); else doLogout(); }}
              title="Back" style={{ fontSize: 24, fontWeight: 700 }}>
              ‹
            </button>
            <div>
              <div className="nav-title">{adminCfg.clinic_name}</div>
              <div className="nav-sub">{user.name} · {user.role}</div>
            </div>
          </div>
          <div className="topnav-right">
            <button className="icon-btn" onClick={() => setModal("search")} title="Search">🔍</button>
            <button className="icon-btn" onClick={() => setPage("admin")} title="Profile">👤</button>
          </div>
        </div>

        {/* Pages */}
        <div className="page">
          {page === "dashboard" && (
            <Dashboard data={data} user={user} setPage={setPage}
              openBooking={canBook ? () => setModal("booking") : null}
              openEdit={canBook ? a => setModal(a) : null}
              onQuickStatus={canBook ? quickStatus : null}
            />
          )}
          {page === "calendar" && (
            <CalendarPage data={data} user={user}
              openEdit={canBook ? a => setModal(a) : null}
              onQuickStatus={canBook ? quickStatus : null}
            />
          )}
          {page === "clients" && (
            <ClientsPage data={data} user={user}
              onAdd={addClient} onBulkAdd={bulkAddClients}
              onSave={saveClient} showToast={showToast}
            />
          )}
          {page === "admin" && (
            <AdminPage data={data} user={user} adminCfg={adminCfg}
              onAddStaff={addStaff} onSaveStaff={saveStaff} onDeleteStaff={removeStaff}
              onAddService={addService} onSaveService={saveService} onDeleteService={removeService}
              onAddReceptionist={addReceptionist} onSaveReceptionist={saveReceptionist} onDeleteReceptionist={removeReceptionist}
              onSaveProfile={saveAdminProfile} onLogout={doLogout}
              showToast={showToast}
            />
          )}
        </div>

        {/* Bottom nav */}
        <div className="bottomnav">
          {NAV.map(item => {
            if (item.fab) return (
              <button key="fab" className="nav-item fab" onClick={() => setModal("booking")}>
                <div className="fab-circle">➕</div>
              </button>
            );
            return (
              <button key={item.id}
                className={`nav-item ${page === item.id ? "active" : ""}`}
                onClick={() => setPage(item.id)}>
                <span className="n-icon">{item.icon}</span>
                <span className="n-label">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Booking / Edit modal */}
        {canBook && (modal === "booking" || (modal && typeof modal === "object")) && (
          <Modal open onClose={() => setModal(null)}>
            <BookingModal data={data} user={user}
              editAppt={typeof modal === "object" ? modal : null}
              onAdd={addAppt} onSave={saveAppt} onAddClient={addClient}
              onClose={() => setModal(null)}
            />
          </Modal>
        )}

        {/* Search modal */}
        {modal === "search" && (
          <SearchModal data={data} onClose={() => setModal(null)}
            openEdit={canBook ? a => setModal(a) : null} />
        )}
      </div>
    </>
  );
}