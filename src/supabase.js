import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://ivemdyvgvtoajrhbkcww.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml2ZW1keXZndnRvYWpyaGJrY3d3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI2NTczNDcsImV4cCI6MjA5ODIzMzM0N30.YhxmAI7IoLYHoYekOu2N_qjc4TXFn6FCkCIB_sdZDWE";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
