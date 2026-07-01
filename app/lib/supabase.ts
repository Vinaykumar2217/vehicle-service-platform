import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://vjpsmovpswfcgcxuqlnf.supabase.co";

const supabaseKey ="sb_publishable_UmzY-6pujz1kDOnoufNDqA_WxQwsaF9";

export const supabase = createClient(supabaseUrl, supabaseKey);