// Test backend connection
fetch('/api/pricing')
  .then(res => res.json())
  .then(data => console.log('Backend connected:', data))
  .catch(err => console.error('Backend connection failed:', err))
