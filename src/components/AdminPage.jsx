import { useState } from "react";
import { initials } from "../utils";
import Modal from "./Modal";

const COLORS = ["#006D77","#D69E2E","#38A169","#805AD5","#E53E3E","#3182CE","#DD6B20","#2C7A7B"];

export default function AdminPage({ data, user, adminCfg,
  onAddStaff, onSaveStaff, onDeleteStaff,
  onAddService, onSaveService, onDeleteService,
  onAddReceptionist, onSaveReceptionist, onDeleteReceptionist,
  onSaveProfile, onLogout, showToast }) {

  const [modal,  setModal]  = useState(null);
  const [form,   setForm]   = useState({});
  const [saving, setSaving] = useState(false);
  const isAdmin = user.role === "admin";

  const totalRev  = data.appointments
    .filter(a => a.status === "completed" && a.price && String(a.price).toUpperCase() !== "ND")
    .reduce((s, a) => s + (parseFloat(a.price) || 0), 0);
  const totalAppt = data.appointments.length;
  const doneAppt  = data.appointments.filter(a => a.status === "completed").length;
  const pct       = totalAppt ? Math.round(doneAppt / totalAppt * 100) : 0;

  async function saveStaff() {
    if (!form.name?.trim() || !form.role?.trim()) { showToast("Name & role required", "error"); return; }
    setSaving(true);
    const row = { name: form.name.trim(), role: form.role.trim(), color: form.color || "#006D77", initials: initials(form.name) };
    if (form.id) await onSaveStaff(form.id, row);
    else         await onAddStaff(row);
    setSaving(false); setModal(null);
  }

  async function saveService() {
    if (!form.name?.trim() || !form.duration) { showToast("Name & duration required", "error"); return; }
    setSaving(true);
    const row = { name: form.name.trim(), duration: +form.duration, icon: form.icon || "🏥" };
    if (form.id) await onSaveService(form.id, row);
    else         await onAddService(row);
    setSaving(false); setModal(null);
  }

  async function saveReceptionist() {
    if (!form.name?.trim()) { showToast("Name required", "error"); return; }
    setSaving(true);
    if (form.id) await onSaveReceptionist(form.id, { name: form.name.trim() });
    else         await onAddReceptionist({ name: form.name.trim() });
    setSaving(false); setModal(null);
  }

  async function saveProfile() {
    if (!form.admin_name?.trim()) { showToast("Name required", "error"); return; }
    if (form.new_password && form.new_password !== form.confirm_password) { showToast("Passwords don't match", "error"); return; }
    setSaving(true);
    const row = { admin_name: form.admin_name.trim(), clinic_name: form.clinic_name?.trim() || adminCfg.clinic_name };
    if (form.new_password) row.password_hash = form.new_password;
    await onSaveProfile(row);
    setSaving(false); setModal(null);
  }

  // Non-admin profile
  if (!isAdmin) {
    return (
      <div>
        <div className="profile-row">
          <div className="profile-avt" style={{ background: "#006D77" }}>{initials(user.name)}</div>
          <div>
            <div className="profile-name">{user.name}</div>
            <div className="profile-role">{user.role === "receptionist" ? "🗂️ Receptionist" : "💆 Staff (View Only)"}</div>
          </div>
        </div>
        <div className="divider" />
        <div className="info-row"><span className="info-label">Access</span>
          <span className="info-value">{user.role === "receptionist" ? "Book & Manage" : "View Only"}</span></div>
        <div className="info-row"><span className="info-label">Total Appointments</span>
          <span className="info-value">{data.appointments.length}</span></div>
      </div>
    );
  }

  return (
    <div>
      {/* Admin profile card */}
      <div className="profile-row" style={{ borderBottom: "1px solid #E2E8F0" }}>
        <div className="profile-avt" style={{ background: "#006D77" }}>{initials(user.name)}</div>
        <div style={{ flex: 1 }}>
          <div className="profile-name">{user.name}</div>
          <div className="profile-role">👑 Super Admin</div>
        </div>
        <button className="small-btn edit" onClick={() => {
          setForm({ admin_name: adminCfg.admin_name, clinic_name: adminCfg.clinic_name, new_password: "", confirm_password: "" });
          setModal("profile");
        }}>Edit</button>
      </div>

      {/* Stats */}
      <div className="section" style={{ paddingBottom: 8 }}>
        <div className="section-title" style={{ marginBottom: 14 }}>Clinic Overview</div>
        <div className="stats-row">
          <div className="stat-card" style={{ background: "#EBF5F6" }}>
            <div className="stat-num" style={{ color: "#006D77" }}>{data.clients.length}</div>
            <div className="stat-lbl" style={{ color: "#83C5BE" }}>Clients</div>
          </div>
          <div className="stat-card" style={{ background: "#EBF5F6" }}>
            <div className="stat-num" style={{ color: "#006D77" }}>{pct}%</div>
            <div className="stat-lbl" style={{ color: "#83C5BE" }}>Completion</div>
          </div>
          <div className="stat-card" style={{ background: "#EBF5F6" }}>
            <div className="stat-num" style={{ color: "#006D77", fontSize: 15 }}>₹{totalRev.toLocaleString("en-IN")}</div>
            <div className="stat-lbl" style={{ color: "#83C5BE" }}>Revenue</div>
          </div>
        </div>
      </div>

      <div className="divider" style={{ margin: "8px 0" }} />

      {/* Receptionists */}
      <div className="admin-section" style={{ marginTop: 16 }}>
        <div className="admin-section-title">Receptionists ({data.receptionists.length})</div>
        {data.receptionists.map(r => (
          <div key={r.id} className="admin-card">
            <div className="admin-avt" style={{ background: "#805AD5" }}>{initials(r.name)}</div>
            <div className="admin-info"><div className="admin-name">{r.name}</div><div className="admin-role">Receptionist</div></div>
            <div className="admin-actions">
              <button className="small-btn edit" onClick={() => { setForm({ ...r }); setModal("receptionist"); }}>Edit</button>
              <button className="small-btn del"  onClick={async () => { setSaving(true); await onDeleteReceptionist(r.id); setSaving(false); }}>Remove</button>
            </div>
          </div>
        ))}
        <button className="add-card-btn" onClick={() => { setForm({ name: "" }); setModal("receptionist"); }}>➕ Add Receptionist</button>
      </div>

      <div className="divider" />

      {/* Staff */}
      <div className="admin-section" style={{ marginTop: 16 }}>
        <div className="admin-section-title">Therapists / Staff ({data.staff.length})</div>
        {data.staff.map(s => (
          <div key={s.id} className="admin-card">
            <div className="admin-avt" style={{ background: s.color || "#006D77" }}>{s.initials || initials(s.name)}</div>
            <div className="admin-info"><div className="admin-name">{s.name}</div><div className="admin-role">{s.role}</div></div>
            <div className="admin-actions">
              <button className="small-btn edit" onClick={() => { setForm({ ...s }); setModal("staff"); }}>Edit</button>
              <button className="small-btn del"  onClick={async () => { setSaving(true); await onDeleteStaff(s.id); setSaving(false); }}>Remove</button>
            </div>
          </div>
        ))}
        <button className="add-card-btn" onClick={() => { setForm({ name: "", role: "", color: "#006D77" }); setModal("staff"); }}>➕ Add Staff</button>
      </div>

      <div className="divider" />

      {/* Services */}
      <div className="admin-section" style={{ marginTop: 16 }}>
        <div className="admin-section-title">Services ({data.services.length})</div>
        <div style={{ fontSize: 12, color: "#718096", padding: "0 20px 10px" }}>Prices set per appointment. "Consultation" is the default.</div>
        {data.services.map(s => (
          <div key={s.id} className="admin-card">
            <div className="admin-avt" style={{ background: "#E9C46A", fontSize: 22 }}>{s.icon}</div>
            <div className="admin-info"><div className="admin-name">{s.name}</div><div className="admin-role">⏱ {s.duration} min</div></div>
            <div className="admin-actions">
              <button className="small-btn edit" onClick={() => { setForm({ ...s }); setModal("service"); }}>Edit</button>
              <button className="small-btn del"  onClick={async () => { setSaving(true); await onDeleteService(s.id); setSaving(false); }}>Remove</button>
            </div>
          </div>
        ))}
        <button className="add-card-btn" onClick={() => { setForm({ name: "", duration: "", icon: "" }); setModal("service"); }}>➕ Add Service</button>
      </div>

      {/* Sign out */}
      <div style={{ padding: "8px 20px 32px" }}>
        <button onClick={onLogout} style={{ width: "100%", padding: 14, background: "none", border: "1.5px solid #E2E8F0", borderRadius: 10, color: "#718096", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Sign Out</button>
      </div>

      {/* Profile Modal */}
      <Modal open={modal === "profile"} onClose={() => setModal(null)}>
        <div className="modal-title">👑 Edit Profile</div>
        <div className="inp-group"><label>Your Name</label>
          <input className="inp" value={form.admin_name || ""} onChange={e => setForm({ ...form, admin_name: e.target.value })} /></div>
        <div className="inp-group"><label>Clinic Name</label>
          <input className="inp" value={form.clinic_name || ""} onChange={e => setForm({ ...form, clinic_name: e.target.value })} /></div>
        <div style={{ height: 1, background: "#E2E8F0", margin: "8px 0 16px" }} />
        <div style={{ fontSize: 13, fontWeight: 700, color: "#4A5568", marginBottom: 12 }}>Change Password</div>
        <div className="inp-group"><label>New Password (leave blank to keep)</label>
          <input className="inp" type="password" value={form.new_password || ""} onChange={e => setForm({ ...form, new_password: e.target.value })} /></div>
        <div className="inp-group"><label>Confirm New Password</label>
          <input className="inp" type="password" value={form.confirm_password || ""} onChange={e => setForm({ ...form, confirm_password: e.target.value })} /></div>
        <button className="btn-primary" onClick={saveProfile} disabled={saving}>{saving ? "Saving…" : "Save Profile"}</button>
        <button className="ghost-btn" onClick={() => setModal(null)}>Cancel</button>
      </Modal>

      {/* Receptionist Modal */}
      <Modal open={modal === "receptionist"} onClose={() => setModal(null)}>
        <div className="modal-title">{form.id ? "Edit Receptionist" : "Add Receptionist"}</div>
        <div className="inp-group"><label>Name *</label>
          <input className="inp" value={form.name || ""} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Rukaiya" /></div>
        <button className="btn-primary" onClick={saveReceptionist} disabled={saving}>{saving ? "Saving…" : form.id ? "Save" : "Add"}</button>
        <button className="ghost-btn" onClick={() => setModal(null)}>Cancel</button>
      </Modal>

      {/* Staff Modal */}
      <Modal open={modal === "staff"} onClose={() => setModal(null)}>
        <div className="modal-title">{form.id ? "Edit Staff" : "Add Staff"}</div>
        <div className="inp-group"><label>Name *</label>
          <input className="inp" value={form.name || ""} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full name" /></div>
        <div className="inp-group"><label>Role / Department *</label>
          <input className="inp" value={form.role || ""} onChange={e => setForm({ ...form, role: e.target.value })} placeholder="e.g. Senior Therapist" /></div>
        <div className="inp-group"><label>Colour</label>
          <div className="color-swatches">
            {COLORS.map(c => <div key={c} className="color-swatch"
              style={{ background: c, border: form.color === c ? "3px solid #2D3748" : "3px solid transparent" }}
              onClick={() => setForm({ ...form, color: c })} />)}
          </div>
        </div>
        <button className="btn-primary" onClick={saveStaff} disabled={saving}>{saving ? "Saving…" : form.id ? "Save Changes" : "Add Staff"}</button>
        <button className="ghost-btn" onClick={() => setModal(null)}>Cancel</button>
      </Modal>

      {/* Service Modal */}
      <Modal open={modal === "service"} onClose={() => setModal(null)}>
        <div className="modal-title">{form.id ? "Edit Service" : "Add Service"}</div>
        <div className="inp-group"><label>Name *</label>
          <input className="inp" value={form.name || ""} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Laser Treatment" /></div>
        <div className="inp-group"><label>Duration (minutes) *</label>
          <input className="inp" type="number" value={form.duration || ""} onChange={e => setForm({ ...form, duration: e.target.value })} placeholder="e.g. 60" /></div>
        <div className="inp-group"><label>Icon (emoji)</label>
          <input className="inp" value={form.icon || ""} onChange={e => setForm({ ...form, icon: e.target.value })} placeholder="e.g. ✨" maxLength={2} /></div>
        <button className="btn-primary" onClick={saveService} disabled={saving}>{saving ? "Saving…" : form.id ? "Save Changes" : "Add Service"}</button>
        <button className="ghost-btn" onClick={() => setModal(null)}>Cancel</button>
      </Modal>
    </div>
  );
}
