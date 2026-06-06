const { spawn } = require('child_process');

const p = spawn('npx', ['node', 'dist/server.cjs'], {
  env: { ...process.env, process: undefined, NODE_ENV: 'production', PORT: '3001' }
});
p.stdout.on('data', d => process.stdout.write(d));
p.stderr.on('data', d => process.stderr.write(d));
p.on('exit', code => console.log('Exited with', code));

setTimeout(() => p.kill(), 3000);
