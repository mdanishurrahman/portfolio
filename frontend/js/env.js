// Auto-generated from frontend/.env (or Vercel Environment Variables)
window.__ENV__ = {
  API_BASE_URL: "https://portfolio-gamma-bice-29.vercel.app"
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
