const { spawn } = require('child_process');
const http = require('http');

const p = spawn('node', ['dist/server.cjs'], {
  env: { ...process.env, NODE_ENV: 'production', PORT: '3001' } /* Using a different port for testing */
});

p.stdout.on('data', d => process.stdout.write(d));
p.stderr.on('data', d => process.stderr.write(d));

setTimeout(() => {
  http.get('http://localhost:3001', (res) => {
    console.log('Status Code:', res.statusCode);
    res.on('data', () => {});
    res.on('end', () => p.kill());
  }).on('error', (e) => {
    console.error('Fetch error:', e);
    p.kill();
  });
}, 2000);
