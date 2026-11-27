const http = require('http');

http.get('http://localhost:8088/index.html', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('HTTP Status:', res.statusCode, 'Data length:', data.length);
  });
});
