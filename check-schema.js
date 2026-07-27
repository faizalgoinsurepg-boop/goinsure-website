const url = 'https://qdrtixaxofxpftneppxy.supabase.co/rest/v1/?apikey=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFkcnRpeGF4b2Z4cGZ0bmVwcHh5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ4NTA3ODIsImV4cCI6MjA5MDQyNjc4Mn0.i9EaxjKPb5zg7QqVX6rdnn3sgZIIrp_GPqYPjLohV1s';

fetch(url)
.then(res => res.json())
.then(data => {
  const schema = data.definitions.services;
  console.log("Services schema properties:");
  console.log(JSON.stringify(schema, null, 2));
})
.catch(err => {
  console.error("Error fetching schema:", err);
});
