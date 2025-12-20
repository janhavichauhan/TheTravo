import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

// Replace these with your actual Supabase Project URL and Anon Key
const SUPABASE_URL = 'https://hofdoqylglwwjmlcuhxd.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_ddiWYBn8NXhG6IAQPB56qQ_RlPp9DLM';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
