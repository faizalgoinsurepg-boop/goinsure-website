const url = 'https://qdrtixaxofxpftneppxy.supabase.co/rest/v1/services?select=*';
const key = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFkcnRpeGF4b2Z4cGZ0bmVwcHh5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ4NTA3ODIsImV4cCI6MjA5MDQyNjc4Mn0.i9EaxjKPb5zg7QqVX6rdnn3sgZIIrp_GPqYPjLohV1s';

async function testColumn(col) {
  const bodyRef = { title: 'test' };
  if (col) bodyRef[col] = 'test';
  
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'apikey': key,
      'Authorization': 'Bearer ' + key,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    },
    body: JSON.stringify(bodyRef)
  });
  
  const data = await res.json();
  console.log(`Test column '${col}':`, data.code === 'PGRST204' ? 'NOT FOUND' : data.code === '42501' ? 'EXISTS (RLS error)' : data);
}

async function run() {
  await testColumn('image');
  await testColumn('image_url');
  await testColumn('imageUrl');
  await testColumn('service_image');
  await testColumn('icon');
  await testColumn('picture');
  await testColumn('logo');
  await testColumn('short_description');
  await testColumn('short_desc');
  await testColumn('shortDesc');
  await testColumn('service_type');
  await testColumn('category');
}
run();
