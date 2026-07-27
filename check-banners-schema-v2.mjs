import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
dotenv.config();

const supabase = createClient(process.env.VITE_SUPABASE_URL, process.env.VITE_SUPABASE_ANON_KEY);

async function checkSchema() {
  const tables = ['banner_slides', 'banners', 'site_settings', 'settings'];
  
  for (const table of tables) {
    console.log(`\nChecking ${table} table...`);
    const { data, error } = await supabase.from(table).select('*').limit(1);
    if (error) {
      console.log(`Error or table not found (${table}):`, error.message);
    } else {
      console.log(`${table} columns:`, data.length > 0 ? Object.keys(data[0]) : '(Empty table)');
    }
  }

  console.log('\nChecking storage buckets...');
  const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets();
  if (bucketsError) {
    console.log('Error listing buckets:', bucketsError.message);
  } else {
    console.log('Buckets found:', buckets.map(b => b.name));
  }
}

checkSchema();
