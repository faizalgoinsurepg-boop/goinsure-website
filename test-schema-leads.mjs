import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
dotenv.config();

const url = process.env.VITE_SUPABASE_URL;
const key = process.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(url, key);

async function checkLeads() {
  const { data, error } = await supabase.from('quote_requests').select('*').limit(1);
  if (error) {
    console.error('Error fetching leads:', error);
  } else if (data && data.length > 0) {
    console.log('Columns found:', Object.keys(data[0]));
  } else {
    console.log('No leads found to inspect columns.');
  }
}

checkLeads();
