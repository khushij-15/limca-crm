import { supabase } from "./supabase";

// STAFF
export async function fetchStaff() {
  return supabase.from("staff").select("*").order("name");
}
export async function insertStaff(row) {
  return supabase.from("staff").insert(row).select().single();
}
export async function updateStaff(id, row) {
  return supabase.from("staff").update(row).eq("id", id).select().single();
}
export async function deleteStaff(id) {
  return supabase.from("staff").delete().eq("id", id);
}

// SERVICES
export async function fetchServices() {
  return supabase.from("services").select("*").order("name");
}
export async function insertService(row) {
  return supabase.from("services").insert(row).select().single();
}
export async function updateService(id, row) {
  return supabase.from("services").update(row).eq("id", id).select().single();
}
export async function deleteService(id) {
  return supabase.from("services").delete().eq("id", id);
}

// CLIENTS — no email
export async function fetchClients() {
  return supabase.from("clients").select("*").order("name");
}
export async function insertClient(row) {
  return supabase.from("clients").insert(row).select().single();
}
export async function insertClients(rows) {
  return supabase.from("clients").insert(rows).select();
}
export async function updateClient(id, row) {
  return supabase.from("clients").update(row).eq("id", id).select().single();
}
export async function deleteClient(id) {
  return supabase.from("clients").delete().eq("id", id);
}

// RECEPTIONISTS
export async function fetchReceptionists() {
  return supabase.from("receptionists").select("*").order("name");
}
export async function insertReceptionist(row) {
  return supabase.from("receptionists").insert(row).select().single();
}
export async function updateReceptionist(id, row) {
  return supabase.from("receptionists").update(row).eq("id", id).select().single();
}
export async function deleteReceptionist(id) {
  return supabase.from("receptionists").delete().eq("id", id);
}

// APPOINTMENTS — service_ids is jsonb array, price is text
export async function fetchAppointments() {
  return supabase.from("appointments").select("*").order("date", { ascending: false });
}
export async function insertAppointment(row) {
  return supabase.from("appointments").insert(row).select().single();
}
export async function updateAppointment(id, row) {
  return supabase.from("appointments").update(row).eq("id", id).select().single();
}
export async function deleteAppointment(id) {
  return supabase.from("appointments").delete().eq("id", id);
}

// ADMIN SETTINGS
export async function fetchAdminSettings() {
  return supabase.from("admin_settings").select("*").eq("id", 1).single();
}
export async function updateAdminSettings(row) {
  return supabase.from("admin_settings").update(row).eq("id", 1).select().single();
}
