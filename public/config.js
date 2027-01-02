(function () {
  var isLocal =
    window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

  // Replace YOUR-API-DOMAIN with your deployed HTTPS backend domain (e.g. placementprep-api.up.railway.app)
  var prodHost = 'placementprep-api-7g71.onrender.com';

  window.__PLACEMENTPREP_CONFIG__ = isLocal
    ? {
        apiBaseUrl: 'http://localhost:5100/api',
        hubUrl: 'http://localhost:5100/hubs/community',
      }
    : prodHost
      ? {
          apiBaseUrl: 'https://' + prodHost + '/api',
          hubUrl: 'https://' + prodHost + '/hubs/community',
        }
      : {};
})();
