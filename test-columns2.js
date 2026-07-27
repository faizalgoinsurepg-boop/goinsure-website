const fs = require('fs');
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
  return `Test column '${col}': ` + (data.code === 'PGRST204' ? 'NOT FOUND' : data.code === '42501' ? 'EXISTS (RLS error)' : JSON.stringify(data));
}

async function run() {
  const results = [];
  results.push(await testColumn('image'));
  results.push(await testColumn('image_url'));
  results.push(await testColumn('imageUrl'));
  results.push(await testColumn('service_image'));
  results.push(await testColumn('icon'));
  results.push(await testColumn('picture'));
  results.push(await testColumn('logo'));
  results.push(await testColumn('short_description'));
  results.push(await testColumn('short_desc'));
  results.push(await testColumn('shortDesc'));
  results.push(await testColumn('service_type'));
  results.push(await testColumn('category'));
  fs.writeFileSync('out2.txt', results.join('\n'));
}
run();
