import { useState, useRef } from "react";
import { initials } from "../utils";
import Modal from "./Modal";
import * as XLSX from "xlsx";

export default function ClientsPage({ data, user, onAdd, onBulkAdd, onSave, showToast }) {
  const [q,       setQ]       = useState("");
  const [modal,   setModal]   = useState(null);
  const [form,    setForm]    = useState({ name: "", phone: "", notes: "" });
  const [preview, setPreview] = useState([]);
  const [colMap,  setColMap]  = useState({ name: "", phone: "", notes: "" });
  const [headers, setHeaders] = useState([]);
  const [saving,  setSaving]  = useState(false);
  const fileRef = useRef();

  const canEdit = user.role !== "staff";

  const filtered = data.clients.filter(c =>
    c.name.toLowerCase().includes(q.toLowerCase()) || c.phone.includes(q)
  );

  function openAdd()   { setForm({ name: "", phone: "", notes: "" }); setModal("add"); }
  function openEdit(c) { setForm({ name: c.name, phone: c.phone, notes: c.notes || "" }); setModal(c); }

  async function save() {
    if (!form.name.trim() || !form.phone.trim()) { showToast("Name & phone required", "error"); return; }
    setSaving(true);
    if (modal === "add") await onAdd({ name: form.name.trim(), phone: form.phone.trim(), notes: form.notes || "" });
    else                 await onSave(modal.id, { name: form.name.trim(), phone: form.phone.trim(), notes: form.notes || "" });
    setSaving(false);
    setModal(null);
  }

  function handleFile(e) {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const wb   = XLSX.read(ev.target.result, { type: "binary" });
        const ws   = wb.Sheets[wb.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: "" });
        if (rows.length < 2) { showToast("File is empty", "error"); return; }
        const hdrs = rows[0].map(h => String(h).trim());
        setHeaders(hdrs);
        setPreview(rows.slice(1).filter(r => r.some(c => c !== "")));
        const det = kws => hdrs.find(h => kws.some(k => h.toLowerCase().includes(k))) || "";
        setColMap({
          name:  det(["name", "client", "patient", "full"]),
          phone: det(["phone", "mobile", "contact", "number", "cell", "whatsapp"]),
          notes: det(["note", "remark", "comment", "info"]),
        });
      } catch { showToast("Could not read file. Use .xlsx or .xls", "error"); }
    };
    reader.readAsBinaryString(file);
    e.target.value = "";
  }

  async function confirmImport() {
    if (!colMap.name || !colMap.phone) { showToast("Map Name and Phone columns", "error"); return; }
    const ni = headers.indexOf(colMap.name);
    const pi = headers.indexOf(colMap.phone);
    const oi = colMap.notes ? headers.indexOf(colMap.notes) : -1;
    const existing = new Set(data.clients.map(c => String(c.phone).replace(/\D/g, "")));
    const rows = []; let skipped = 0;
    preview.forEach(row => {
      const name  = String(row[ni] || "").trim();
      const phone = String(row[pi] || "").replace(/\D/g, "").trim();
      if (!name || !phone) { skipped++; return; }
      if (existing.has(phone)) { skipped++; return; }
      existing.add(phone);
      rows.push({ name, phone, notes: oi >= 0 ? String(row[oi] || "").trim() : "" });
    });
    if (rows.length === 0) { showToast("No new clients to import", "error"); return; }
    setSaving(true);
    const count = await onBulkAdd(rows);
    setSaving(false);
    setModal(null); setPreview([]); setHeaders([]);
    showToast(`✅ Imported ${count} clients${skipped ? ` (${skipped} skipped)` : ""}`, "success");
  }

  function downloadTemplate() {
    const ws = XLSX.utils.aoa_to_sheet([["Name", "Phone", "Notes"], ["Example Client", "9800000000", "Notes here"]]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Clients");
    XLSX.writeFile(wb, "limca-clients-template.xlsx");
  }
  console.log(canEdit)
  return (
    <div>
      {/* Search */}
      <div className="search-bar-wrap">
        <div className="search-inp-wrap">
          <span className="search-icon">🔍</span>
          <input className="search-inp" value={q} onChange={e => setQ(e.target.value)} placeholder="Search by name or phone..." />
        </div>
      </div>
      
      <div className="section">
        <div className="section-header">
          <span className="section-title">Clients ({filtered.length})</span>
          {canEdit && (
            <button
            onClick={() => setModal("addchoice")}
            className="add-client-btn"
            >
            + Add Client
          </button>
          )}
        </div>

        {/* Empty state */}
        {data.clients.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">👥</div>
            <div className="empty-text">No clients yet</div>
            <div className="empty-sub" style={{ marginBottom: 20 }}>Import from Excel or add one by one</div>
            {canEdit && (
              <button className="btn-book" style={{ maxWidth: 240 }} onClick={() => setModal("addchoice")}>
                + Add Client
              </button>
            )}
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <div className="empty-text">No clients match "{q}"</div>
          </div>
        ) : (
          filtered.map(c => {
            const count = data.appointments.filter(a => a.client_id === c.id && a.status !== "cancelled").length;
            return (
              <div key={c.id} className="client-card">
                <div className="client-avt">{initials(c.name)}</div>
                <div className="client-info">
                  <div className="client-name">{c.name}</div>
                  <div className="client-phone">📞 {c.phone}</div>
                  <div className="client-count">📋 {count} appointment{count !== 1 ? "s" : ""}</div>
                </div>
                <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                  <button className="client-wa" onClick={() => window.open(`https://wa.me/91${c.phone}`, "_blank")}>💬</button>
                  {canEdit && (
                    <button className="small-btn edit" onClick={() => openEdit(c)}>✏️</button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Choice Modal — Single or Excel */}
      <Modal open={modal === "addchoice"} onClose={() => setModal(null)}>
        <div className="modal-title">Add Clients</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: "8px 0" }}>
          <button className="qa-btn primary" style={{ borderRadius: 12, padding: "20px 16px" }}
            onClick={() => openAdd()}>
            <span style={{ fontSize: 28 }}>👤</span>
            <div className="qa-text">
              <strong>Single Client</strong>
              <span>Add one client manually</span>
            </div>
          </button>
          <button className="qa-btn secondary" style={{ borderRadius: 12, padding: "20px 16px" }}
            onClick={() => { setPreview([]); setHeaders([]); setModal("import"); }}>
            <span style={{ fontSize: 28 }}>📥</span>
            <div className="qa-text">
              <strong>Import from Excel</strong>
              <span>Bulk import from .xlsx file</span>
            </div>
          </button>
        </div>
      </Modal>

      {/* Add / Edit Modal — no delete button */}
      <Modal open={modal === "add" || (modal && typeof modal === "object" && modal !== "import" && modal.name !== undefined)} onClose={() => setModal(null)}>
        <div className="modal-title">{modal === "add" ? "Add Client" : "Edit Client"}</div>
        <div className="inp-group">
          <label>Name *</label>
          <input className="inp" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
        </div>
        <div className="inp-group">
          <label>Phone *</label>
          <input className="inp" type="tel" inputMode="numeric" pattern="[0-9]*"
            value={form.phone}
            onChange={e => setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })}
            placeholder="10-digit mobile" maxLength={10} />
        </div>
        <div className="inp-group">
          <label>Notes</label>
          <textarea className="inp" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Any notes..." />
        </div>
        <button className="btn-primary" onClick={save} disabled={saving}>
          {saving ? "Saving…" : modal === "add" ? "Add Client" : "Save Changes"}
        </button>
        <button className="ghost-btn" onClick={() => setModal(null)}>Cancel</button>
      </Modal>

      {/* Import Modal */}
      <Modal open={modal === "import"} onClose={() => setModal(null)}>
        <div className="modal-title">📥 Import Clients from Excel</div>
        {preview.length === 0 ? (
          <>
            <div style={{ background: "#F8F4EF", borderRadius: 12, padding: 16, marginBottom: 18, fontSize: 13, color: "#4A5568", lineHeight: 1.6 }}>
              <strong>How to import:</strong><br />
              1. Excel must have a header row (Name, Phone, Notes)<br />
              2. Duplicate phone numbers are skipped automatically
            </div>
            <button className="btn-add-new" style={{ marginBottom: 12 }} onClick={downloadTemplate}>
              📄 Download Template
            </button>
            <input ref={fileRef} type="file" accept=".xlsx,.xls,.csv" onChange={handleFile} style={{ display: "none" }} />
            <button className="btn-primary" onClick={() => fileRef.current?.click()}>
              📂 Choose Excel File
            </button>
          </>
        ) : (
          <>
            <div style={{ fontSize: 13, color: "#38A169", fontWeight: 600, marginBottom: 12 }}>
              ✅ Found {preview.length} rows. Map columns:
            </div>
            {[{ key: "name", label: "Name column *" }, { key: "phone", label: "Phone column *" }, { key: "notes", label: "Notes column" }].map(({ key, label }) => (
              <div className="inp-group" key={key}>
                <label>{label}</label>
                <select className="status-select" value={colMap[key]} onChange={e => setColMap(p => ({ ...p, [key]: e.target.value }))}>
                  <option value="">— Not mapped —</option>
                  {headers.map(h => <option key={h} value={h}>{h}</option>)}
                </select>
              </div>
            ))}
            <div style={{ fontSize: 12, fontWeight: 700, color: "#718096", textTransform: "uppercase", marginBottom: 8 }}>
              Preview (first 5 rows)
            </div>
            <div style={{ overflowX: "auto", marginBottom: 16 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                <thead>
                  <tr style={{ background: "#EBF5F6" }}>
                    {["Name", "Phone", "Notes"].map(h => (
                      <th key={h} style={{ padding: "6px 8px", textAlign: "left", color: "#006D77", fontWeight: 700 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {preview.slice(0, 5).map((row, i) => {
                    const ni = headers.indexOf(colMap.name);
                    const pi = headers.indexOf(colMap.phone);
                    const oi = headers.indexOf(colMap.notes);
                    return (
                      <tr key={i} style={{ borderBottom: "1px solid #E2E8F0" }}>
                        <td style={{ padding: "6px 8px" }}>{colMap.name  ? String(row[ni] || "") : "—"}</td>
                        <td style={{ padding: "6px 8px" }}>{colMap.phone ? String(row[pi] || "") : "—"}</td>
                        <td style={{ padding: "6px 8px" }}>{colMap.notes ? String(row[oi] || "") : "—"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <button className="btn-book" onClick={confirmImport} disabled={saving}>
              {saving ? "Importing…" : `Import ${preview.length} Clients →`}
            </button>
            <button className="ghost-btn" onClick={() => { setPreview([]); setHeaders([]); }}>
              ← Choose different file
            </button>
          </>
        )}
        <button className="ghost-btn" onClick={() => setModal(null)}>Cancel</button>
      </Modal>
    </div>
  );
}
