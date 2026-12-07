'use strict';

const http = require('node:http');
const { URL } = require('node:url');

const students = [
  { id: 'SV001', name: 'Nguyen Van A', grade: 'K20' },
  { id: 'SV002', name: 'Tran Thi B', grade: 'K20' },
  { id: 'SV003', name: 'Le Van C', grade: 'K21' },
];

function createServer({ version = process.env.APP_VERSION || 'v1' } = {}) {
  return http.createServer((req, res) => {
    const requestUrl = new URL(req.url, 'http://localhost');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') {
      res.writeHead(204).end();
      return;
    }

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    if (requestUrl.pathname === '/api/students') {
      res.writeHead(200).end(JSON.stringify({ success: true, data: students, version }));
      return;
    }
    if (requestUrl.pathname === '/api/health') {
      res.writeHead(200).end(JSON.stringify({ status: 'OK', service: 'student-api', version }));
      return;
    }
    if (requestUrl.pathname === '/api/version') {
      res.writeHead(200).end(JSON.stringify({ version }));
      return;
    }
    res.writeHead(404).end(JSON.stringify({ error: 'Not found' }));
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  createServer().listen(port, '0.0.0.0', () => console.log(`Student API ${process.env.APP_VERSION || 'v1'} listening on :${port}`));
}

module.exports = { createServer, students };
