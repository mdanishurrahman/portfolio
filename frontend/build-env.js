const fs = require('fs');
const path = require('path');

function loadEnvFile(filePath) {
  const env = {};
  if (!fs.existsSync(filePath)) return env;
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    val = val.replace(/^["']|["']$/g, '');
    env[key] = val;
  }
  return env;
}

const fileEnv = loadEnvFile(path.join(__dirname, '.env'));
const apiBaseUrl =
  process.env.API_BASE_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.VITE_API_URL ||
  fileEnv.API_BASE_URL ||
  'https://portfolio-gamma-bice-29.vercel.app';

const out = `// Auto-generated from frontend/.env (or Vercel Environment Variables)
window.__ENV__ = {
  API_BASE_URL: ${JSON.stringify(apiBaseUrl)}
};

window.getApiBase = function () {
  if (window.location.port === '5000') return '';
  if (
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1' ||
    window.location.protocol === 'file:'
  ) {
    return 'http://localhost:5000';
  }
  return (window.__ENV__ && window.__ENV__.API_BASE_URL) || '';
};
`;

fs.writeFileSync(path.join(__dirname, 'js', 'env.js'), out, 'utf8');
console.log('Generated frontend/js/env.js with API_BASE_URL =', apiBaseUrl);
