import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qdrtixaxofxpftneppxy.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFkcnRpeGF4b2Z4cGZ0bmVwcHh5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ4NTA3ODIsImV4cCI6MjA5MDQyNjc4Mn0.i9EaxjKPb5zg7QqVX6rdnn3sgZIIrp_GPqYPjLohV1s';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function run() {
  const { data, error } = await supabase.from('services').select('*').limit(1);
  if (error) {
    console.error('Error fetching services:', error);
  } else {
    console.log('Columns in services:', Object.keys(data[0] || {}));
    if (data[0]) console.log('Sample data:', data[0]);
  }
}

run();
