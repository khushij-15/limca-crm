import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://tlrtdhshdbuttomegptf.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_tVA37466EG57GIpe7h6bRQ_B9jq-6C6";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
