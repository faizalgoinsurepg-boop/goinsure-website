import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
dotenv.config();

const supabase = createClient(process.env.VITE_SUPABASE_URL, process.env.VITE_SUPABASE_ANON_KEY);

async function checkSchema() {
  console.log('Checking banner_slides table...');
  const { data: slides, error: slidesError } = await supabase.from('banner_slides').select('*').limit(1);
  if (slidesError) {
    console.log('Error or table not found (banner_slides):', slidesError.message);
  } else {
    console.log('banner_slides columns:', Object.keys(slides[0] || {}));
  }

  console.log('\nChecking site_settings table...');
  const { data: settings, error: settingsError } = await supabase.from('site_settings').select('*').limit(1);
  if (settingsError) {
    console.log('Error or table not found (site_settings):', settingsError.message);
  } else {
    console.log('site_settings columns:', Object.keys(settings[0] || {}));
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
