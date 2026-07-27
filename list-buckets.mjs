import * as dotenv from 'dotenv';
dotenv.config();

const url = process.env.VITE_SUPABASE_URL + '/storage/v1/bucket';
const key = process.env.VITE_SUPABASE_ANON_KEY || '';

fetch(url, {
  headers: {
    'apikey': key,
    'Authorization': 'Bearer ' + key,
  }
})
  .then(res => res.json())
  .then(data => console.log('Buckets:', data))
  .catch(err => console.error(err));
