const url = 'https://qdrtixaxofxpftneppxy.supabase.co/rest/v1/services';
const key = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFkcnRpeGF4b2Z4cGZ0bmVwcHh5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ4NTA3ODIsImV4cCI6MjA5MDQyNjc4Mn0.i9EaxjKPb5zg7QqVX6rdnn3sgZIIrp_GPqYPjLohV1s';

fetch(url, {
  method: 'OPTIONS',
  headers: {
    'apikey': key,
    'Authorization': 'Bearer ' + key
  }
})
.then(res => {
  console.log("Headers:", [...res.headers.entries()]);
  return res.text();
})
.then(data => {
  console.log("OPTIONS response body:");
  console.log(data);
})
.catch(err => {
  console.error("Error fetching options:", err);
});
