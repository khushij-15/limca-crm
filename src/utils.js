export function initials(name = "") {
  return name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
}

export function fmtDate(d) {
  return new Date(d + "T00:00:00").toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long"
  });
}

export function fmtPrice(n) {
  return "₹" + Number(n || 0).toLocaleString("en-IN");
}

// Save to localStorage
export function saveDB(db) {
  try { localStorage.setItem("limca_db_v1", JSON.stringify(db)); } catch {}
}

// Load from localStorage
export function loadDB(initial) {
  try {
    const raw = localStorage.getItem("limca_db_v1");
    if (raw) return JSON.parse(raw);
  } catch {}
  return initial;
}
