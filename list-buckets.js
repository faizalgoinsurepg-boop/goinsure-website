const url = 'https://qdrtixaxofxpftneppxy.supabase.co/storage/v1/bucket';
const key = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFkcnRpeGF4b2Z4cGZ0bmVwcHh5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ4NTA3ODIsImV4cCI6MjA5MDQyNjc4Mn0.i9EaxjKPb5zg7QqVX6rdnn3sgZIIrp_GPqYPjLohV1s';

fetch(url, {
  headers: {
    'apikey': key,
    'Authorization': 'Bearer ' + key
  }
})
.then(res => res.json())
.then(data => {
  console.log("Buckets response:");
  console.log(JSON.stringify(data, null, 2));
})
.catch(err => {
  console.error("Error fetching buckets:", err);
});
