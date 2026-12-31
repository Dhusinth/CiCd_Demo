const http = require('node:http');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const page = fs.readFileSync(path.join(__dirname, 'index.html'));

module.exports = http.createServer((req, res) => {
  const send = (code, body, type = 'application/json') => {
    res.writeHead(code, { 'Content-Type': type });
    res.end(body);
  };
  const json = (code, data) => send(code, JSON.stringify(data));

  if (req.url === '/') return send(200, page, 'text/html; charset=utf-8');
  if (req.url === '/health') return json(200, { status: 'ok' });
  if (req.url === '/api/info') {
    return json(200, {
      version: process.env.APP_VERSION || 'local',
      host: os.hostname(),
      uptime: Math.floor(process.uptime()),
    });
  }
  json(404, { error: 'not found' });
});
