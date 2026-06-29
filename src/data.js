export const TODAY = new Date().toISOString().split("T")[0];

export const STATUS_META = {
  confirmed: { label: "Confirmed", bg: "#EBF5F6", color: "#006D77" },
  completed:  { label: "Completed", bg: "#F0FFF4", color: "#38A169" },
  cancelled:  { label: "Cancelled", bg: "#FFF5F5", color: "#E53E3E" },
  noshow:     { label: "No-Show",   bg: "#FFFFF0", color: "#D69E2E" },
  pending:    { label: "Pending",   bg: "#FAF5FF", color: "#805AD5" },
};

export const INITIAL_DB = {
  users: [
    { id: 1, username: "admin",  password: "admin123", role: "admin",         name: "Dr. Ravi Sharma", color: "#006D77" },
    { id: 2, username: "rec",    password: "rec123",   role: "receptionist",  name: "Priya Mehta",     color: "#805AD5" },
    { id: 3, username: "staff",  password: "staff123", role: "staff",         name: "Anita Desai",     color: "#D69E2E", staffId: 1 },
    { id: 4, username: "staff2", password: "staff123", role: "staff",         name: "Rahul Patel",     color: "#38A169", staffId: 2 },
  ],
  staff: [
    { id: 1, name: "Anita Desai",  role: "Senior Therapist",  color: "#D69E2E", initials: "AD" },
    { id: 2, name: "Rahul Patel",  role: "Physiotherapist",   color: "#38A169", initials: "RP" },
    { id: 3, name: "Sonal Joshi",  role: "Nutritionist",      color: "#805AD5", initials: "SJ" },
    { id: 4, name: "Vikram Singh", role: "Yoga Instructor",   color: "#E53E3E", initials: "VS" },
  ],
  // price removed from services — price is now set per-appointment
  services: [
    { id: 1, name: "Consultation",    duration: 30, icon: "🩺" },
    { id: 2, name: "Physiotherapy",   duration: 60, icon: "💆" },
    { id: 3, name: "Nutrition Plan",  duration: 45, icon: "🥗" },
    { id: 4, name: "Yoga Session",    duration: 60, icon: "🧘" },
    { id: 5, name: "Massage Therapy", duration: 60, icon: "💆‍♀️" },
    { id: 6, name: "Laser Treatment", duration: 90, icon: "✨" },
  ],
  // clients start empty — user imports their own from Excel
  clients: [],
  // no dummy appointments
  appointments: [],
  nextId: { appt: 1, client: 1, staff: 5 },
};

export const STORAGE_KEY = "limca_db_v1";
