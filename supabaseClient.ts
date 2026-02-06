
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://cgghbpjsvjuzvqadlvkv.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_7PMLMFWccnILDDtxdQIrwQ_i5wIo1x3';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
