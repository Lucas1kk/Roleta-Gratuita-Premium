import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://lsuigerpjlmrrthqdwlp.supabase.co';
const supabaseAnonKey = 'sb_publishable_p3latkQ6iwNbM77Facq5dA_q8boqsT_';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
